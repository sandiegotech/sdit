/**
 * The SDIT Card as an Apple Wallet pass.
 *
 * A .pkpass is a zip of pass.json, a few images, manifest.json (the SHA-1 of
 * every other file) and signature (a detached CMS signature of the manifest,
 * made with the Institute's Pass Type ID certificate and carrying Apple's
 * WWDR intermediate). Wallet refuses a pass whose signature does not check.
 *
 * The certificate, its private key and the WWDR certificate are PEM text in
 * SSM Parameter Store under PASS_PARAMS (…/cert, …/key, …/wwdr), read once per
 * warm function. Until PASS_TYPE_ID and those parameters exist the route
 * answers 503 and the app hides nothing: it says the Card is not ready.
 *
 * Both the signature and the zip are written by hand here so the function
 * keeps shipping with no dependencies: the CMS structure is fixed and small,
 * and a zip of stored (uncompressed) files is a few headers.
 */

import { createHash, createPrivateKey, sign, X509Certificate } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import { SSMClient, GetParametersCommand } from '@aws-sdk/client-ssm';
import { DEGREE_DAYS, levelAt } from './levels.mjs';

const TEAM_ID = '926H9QR62L';
const ORGANIZATION = 'San Diego Institute of Technology';
const SITE = 'learn.sandiegotech.org';
const ROLES = { subscriber: 'Subscriber', visitor: 'Visitor', student: 'Student', fellow: 'Fellow', professor: 'Professor' };

export const enabled = () => !!(process.env.PASS_TYPE_ID && process.env.PASS_PARAMS);

// ── The signer ───────────────────────────────────────────────────────────────

let signer;   // a promise, so concurrent cold requests share one read

async function loadSigner() {
  const prefix = process.env.PASS_PARAMS.replace(/\/+$/, '');
  const names = ['cert', 'key', 'wwdr'].map((n) => `${prefix}/${n}`);
  const r = await new SSMClient({}).send(new GetParametersCommand({ Names: names, WithDecryption: true }));
  const found = Object.fromEntries((r.Parameters || []).map((p) => [p.Name.slice(prefix.length + 1), p.Value]));
  if (!found.cert || !found.key || !found.wwdr) throw new Error('pass signing parameters are missing');
  return {
    cert: new X509Certificate(found.cert).raw,
    wwdr: new X509Certificate(found.wwdr).raw,
    key: createPrivateKey(found.key),
  };
}

function getSigner() {
  if (!signer) signer = loadSigner().catch((err) => { signer = null; throw err; });
  return signer;
}

// ── DER ──────────────────────────────────────────────────────────────────────

function der(tag, ...parts) {
  const body = Buffer.concat(parts);
  const n = body.length;
  const len = n < 0x80 ? Buffer.from([n])
    : n < 0x100 ? Buffer.from([0x81, n])
    : Buffer.from([0x82, n >> 8, n & 0xff]);
  return Buffer.concat([Buffer.from([tag]), len, body]);
}
const SEQ = (...p) => der(0x30, ...p);
const SET = (...p) => der(0x31, ...p);
const INT = (n) => der(0x02, Buffer.from([n]));
const OCTETS = (b) => der(0x04, b);
const NULL = Buffer.from([0x05, 0x00]);

/** An OID from dotted text. */
function OID(text) {
  const parts = text.split('.').map(Number);
  const bytes = [parts[0] * 40 + parts[1]];
  for (const v of parts.slice(2)) {
    const stack = [v & 0x7f];
    for (let rest = v >>> 7; rest > 0; rest >>>= 7) stack.unshift((rest & 0x7f) | 0x80);
    bytes.push(...stack);
  }
  return der(0x06, Buffer.from(bytes));
}

const OIDS = {
  data: OID('1.2.840.113549.1.7.1'),
  signedData: OID('1.2.840.113549.1.7.2'),
  contentType: OID('1.2.840.113549.1.9.3'),
  messageDigest: OID('1.2.840.113549.1.9.4'),
  signingTime: OID('1.2.840.113549.1.9.5'),
  sha256: OID('2.16.840.1.101.3.4.2.1'),
  rsa: OID('1.2.840.113549.1.1.1'),
};

/** One element at `at`: its whole bytes, its contents, and where the next begins. */
function read(buf, at) {
  let len = buf[at + 1], head = 2;
  if (len & 0x80) {
    const n = len & 0x7f;
    len = 0;
    for (let i = 0; i < n; i++) len = (len << 8) | buf[at + 2 + i];
    head = 2 + n;
  }
  const end = at + head + len;
  return { tag: buf[at], whole: buf.subarray(at, end), body: buf.subarray(at + head, end), next: end };
}

/** The issuer name and serial number of a certificate, as they are encoded in it. */
function issuerAndSerial(cert) {
  const tbs = read(read(cert, 0).body, 0).body;
  let el = read(tbs, 0);
  if (el.tag === 0xa0) el = read(tbs, el.next);       // [0] version, when present
  const serial = el;
  const sigAlg = read(tbs, serial.next);
  const issuer = read(tbs, sigAlg.next);
  return SEQ(issuer.whole, serial.whole);
}

function utcTime(date) {
  const p = (n) => String(n).padStart(2, '0');
  const text = p(date.getUTCFullYear() % 100) + p(date.getUTCMonth() + 1) + p(date.getUTCDate())
    + p(date.getUTCHours()) + p(date.getUTCMinutes()) + p(date.getUTCSeconds()) + 'Z';
  return der(0x17, Buffer.from(text, 'ascii'));
}

/** A detached CMS (PKCS #7) signature of `content`, DER. */
export function cmsSign(content, { cert, wwdr, key }, now = new Date()) {
  const digest = createHash('sha256').update(content).digest();
  const sha256 = SEQ(OIDS.sha256, NULL);
  // DER wants a SET OF in byte order.
  const attrs = [
    SEQ(OIDS.contentType, SET(OIDS.data)),
    SEQ(OIDS.signingTime, SET(utcTime(now))),
    SEQ(OIDS.messageDigest, SET(OCTETS(digest))),
  ].sort(Buffer.compare);
  // What is signed is the attributes as a SET; what is sent tags them [0].
  const signature = sign('sha256', SET(...attrs), key);
  const signerInfo = SEQ(
    INT(1),
    issuerAndSerial(cert),
    sha256,
    der(0xa0, ...attrs),
    SEQ(OIDS.rsa, NULL),
    OCTETS(signature),
  );
  const signedData = SEQ(
    INT(1),
    SET(sha256),
    SEQ(OIDS.data),
    der(0xa0, wwdr, cert),
    SET(signerInfo),
  );
  return SEQ(OIDS.signedData, der(0xa0, signedData));
}

// ── Zip ──────────────────────────────────────────────────────────────────────

/** A zip of stored files. `files` is [[name, Buffer], …]. */
export function zip(files) {
  const locals = [], central = [];
  let offset = 0;
  for (const [name, data] of files) {
    const nameBytes = Buffer.from(name, 'utf8');
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(20, 4);            // version needed
    head.writeUInt16LE(0x0800, 6);        // names are UTF-8
    head.writeUInt16LE(0, 8);             // stored
    head.writeUInt32LE(0x00210000, 10);   // 1980-01-01, so the same pass is the same bytes
    head.writeUInt32LE(crc32(data), 14);
    head.writeUInt32LE(data.length, 18);
    head.writeUInt32LE(data.length, 22);
    head.writeUInt16LE(nameBytes.length, 26);
    locals.push(head, nameBytes, data);

    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    head.copy(entry, 8, 6, 30);           // flags through name length, as above
    entry.writeUInt32LE(offset, 42);
    central.push(entry, nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, dir, end]);
}

// ── The pass ─────────────────────────────────────────────────────────────────

const ART_DIR = new URL('../pass/', import.meta.url);
let art;
function artwork() {
  if (!art) art = readdirSync(ART_DIR).filter((f) => f.endsWith('.png')).sort().map((f) => [f, readFileSync(new URL(f, ART_DIR))]);
  return art;
}

function monthYear(iso) {
  const d = iso ? new Date(iso) : null;
  if (!d || isNaN(d)) return '';
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'America/Los_Angeles' });
}

/**
 * pass.json for one learner. `card` is { email, name, role, since, handle,
 * isPublic, days, courses }. The face: role and name, the level, days done,
 * when they began; the level sets the colour. A public profile adds its QR.
 */
export function passJson(card) {
  const level = levelAt(card.days);
  const complete = level.n === 7;
  const role = ROLES[card.role] || 'Member';
  const rgb = (c) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  const address = card.handle ? `${SITE}/${card.handle}` : null;
  const since = monthYear(card.since);

  const pass = {
    formatVersion: 1,
    passTypeIdentifier: process.env.PASS_TYPE_ID,
    teamIdentifier: TEAM_ID,
    serialNumber: createHash('sha256').update(String(card.email).toLowerCase()).digest('hex').slice(0, 32),
    organizationName: ORGANIZATION,
    description: 'SDIT Card',
    logoText: 'SDIT',
    backgroundColor: rgb(level.color),
    foregroundColor: 'rgb(255, 255, 255)',
    // On the gold of the finished degree, gold labels would vanish.
    labelColor: complete ? 'rgb(255, 255, 255)' : 'rgb(210, 177, 92)',
    sharingProhibited: true,
    generic: {
      headerFields: [{ key: 'level', label: 'LEVEL', value: String(level.n), textAlignment: 'PKTextAlignmentRight' }],
      primaryFields: [{ key: 'name', label: role.toUpperCase(), value: card.name || 'SDIT Learner' }],
      secondaryFields: [
        { key: 'standing', label: 'STANDING', value: level.name },
        { key: 'days', label: 'DAYS', value: complete ? `All ${DEGREE_DAYS}` : `${card.days} of ${DEGREE_DAYS}`, textAlignment: 'PKTextAlignmentRight' },
      ],
      auxiliaryFields: [
        ...(since ? [{ key: 'since', label: 'LEARNING SINCE', value: since }] : []),
        { key: 'courses', label: 'COURSES', value: String(card.courses), textAlignment: 'PKTextAlignmentRight' },
      ],
      backFields: [
        { key: 'institute', label: ORGANIZATION, value: 'The open curriculum: a four-year degree, written out as daily lessons.' },
        ...(address ? [{ key: 'page', label: 'Your page', value: `https://${address}` }] : []),
        { key: 'account', label: 'Account', value: card.email },
        { key: 'update', label: 'Keeping it current', value: 'This Card shows where you stood when you added it. Add it again from the Curriculum app to bring it up to date.' },
      ],
    },
  };
  if (address && card.isPublic) {
    pass.barcodes = [{ format: 'PKBarcodeFormatQR', message: `https://${address}`, messageEncoding: 'iso-8859-1', altText: address }];
  }
  return pass;
}

/** The signed .pkpass for one learner, as bytes. */
export async function build(card, now = new Date()) {
  return assemble(passJson(card), await getSigner(), now);
}

export function assemble(pass, keys, now = new Date()) {
  const files = [['pass.json', Buffer.from(JSON.stringify(pass))], ...artwork()];
  const manifest = {};
  for (const [name, data] of files) manifest[name] = createHash('sha1').update(data).digest('hex');
  const manifestBytes = Buffer.from(JSON.stringify(manifest));
  return zip([...files, ['manifest.json', manifestBytes], ['signature', cmsSign(manifestBytes, keys, now)]]);
}
