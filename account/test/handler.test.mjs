// Run: node --import ./account/test/hooks.mjs --test account/test/
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

process.env.TABLE_NAME = 'test';
process.env.WORK_BUCKET = 'work-test';
process.env.SESSION_SECRET = 'test-secret';
process.env.MAIL_FROM = '';
process.env.ALLOW_ORIGIN = 'https://learn.sandiegotech.org';

let handler, stub;
before(async () => {
  ({ handler } = await import('../src/index.mjs'));
  stub = await import('./aws-stub.mjs');
});

function ev(method, path, { body, cookies, token, query } = {}) {
  return {
    rawPath: path,
    requestContext: { http: { method } },
    headers: { origin: 'https://learn.sandiegotech.org', ...(token ? { authorization: `Bearer ${token}` } : {}) },
    cookies,
    queryStringParameters: query,
    body: body ? JSON.stringify(body) : undefined,
  };
}

async function signIn(email) {
  const logs = [];
  const orig = console.log;
  console.log = (m) => logs.push(String(m));
  try {
    const r = await handler(ev('POST', '/auth/request', { body: { email } }));
    assert.equal(r.statusCode, 200);
  } finally { console.log = orig; }
  const code = logs.join('\n').match(/sign-in code for .+: (\d{6})/)[1];
  return handler(ev('POST', '/auth/verify', { body: { email, code } }));
}

const cookieOf = (r) => r.cookies.find((c) => c.startsWith('sdit_session=')).split(';')[0];

test('verify sets an HttpOnly, Secure, Lax session cookie and still returns the token', async () => {
  const r = await signIn('a@example.com');
  assert.equal(r.statusCode, 200);
  const set = r.cookies.find((c) => c.startsWith('sdit_session='));
  assert.match(set, /HttpOnly/);
  assert.match(set, /Secure/);
  assert.match(set, /SameSite=Lax/);
  assert.ok(JSON.parse(r.body).token);
});

test('the cookie authenticates, and so does the bearer token', async () => {
  const r = await signIn('b@example.com');
  const me1 = await handler(ev('GET', '/me', { cookies: [cookieOf(r)] }));
  assert.equal(me1.statusCode, 200);
  const me2 = await handler(ev('GET', '/me', { token: JSON.parse(r.body).token }));
  assert.equal(me2.statusCode, 200);
  const none = await handler(ev('GET', '/me'));
  assert.equal(none.statusCode, 401);
  const forged = await handler(ev('GET', '/me', { cookies: ['sdit_session=a.b.c'] }));
  assert.equal(forged.statusCode, 401);
});

test('signout expires the cookie', async () => {
  const r = await handler(ev('POST', '/auth/signout'));
  assert.equal(r.statusCode, 200);
  assert.match(r.cookies[0], /^sdit_session=; .*Max-Age=0/);
});

test('/work/all returns every answer, across pages, and only the caller\'s', async () => {
  const r = await signIn('c@example.com');
  const cookies = [cookieOf(r)];
  const answers = [
    ['/begin', 'commitment', '2027-01-04'],
    ['/begin', 'education', 'Seeing clearly.'],
    ['/courses/HUM-101/day-01', 'answer', 'My phone.'],
    ['/gates/semester-1', 'education', 'Making things that last.'],
  ];
  for (const [lesson, heading, content] of answers) {
    const p = await handler(ev('PUT', '/work', { cookies, body: { lesson, heading, content } }));
    assert.equal(p.statusCode, 200);
  }
  const other = await signIn('d@example.com');
  await handler(ev('PUT', '/work', { cookies: [cookieOf(other)], body: { lesson: '/begin', heading: 'education', content: 'not yours' } }));

  stub.setPageSize(2);                       // force pagination
  const all = await handler(ev('GET', '/work/all', { cookies }));
  stub.setPageSize(1000);
  assert.equal(all.statusCode, 200);
  const got = JSON.parse(all.body).responses;
  assert.equal(got.length, 4);
  assert.deepEqual(got.map((x) => x.content).sort(), answers.map((a) => a[2]).sort());
  assert.ok(got.every((x) => x.updatedAt));

  const anon = await handler(ev('GET', '/work/all'));
  assert.equal(anon.statusCode, 401);
});

test('a wrong code is refused and counted; the right one still works', async () => {
  const email = 'e@example.com';
  const logs = []; const orig = console.log; console.log = (m) => logs.push(String(m));
  try { await handler(ev('POST', '/auth/request', { body: { email } })); } finally { console.log = orig; }
  const code = logs.join('\n').match(/: (\d{6})/)[1];
  const wrong = String((Number(code) + 1) % 1000000).padStart(6, '0');
  const bad = await handler(ev('POST', '/auth/verify', { body: { email, code: wrong } }));
  assert.equal(bad.statusCode, 400);
  const good = await handler(ev('POST', '/auth/verify', { body: { email, code } }));
  assert.equal(good.statusCode, 200);
});

// ── Public portfolios ───────────────────────────────────────────────────────

const snap = (text) => ({ name: 'Ana', answers: [{ lesson: '/begin', heading: 'education', content: text, at: '2027-01-04T10:00:00Z' }] });

test('publishing claims a handle, and the public read shows only what was published', async () => {
  const r = await signIn('p1@example.com');
  const cookies = [cookieOf(r)];
  // A private answer that was never published must not appear.
  await handler(ev('PUT', '/work', { cookies, body: { lesson: '/begin', heading: 'believe', content: 'private' } }));
  const pub = await handler(ev('PUT', '/portfolio', { cookies, body: { handle: 'ana-r', edition: 'short', snapshot: snap('Seeing clearly.') } }));
  assert.equal(pub.statusCode, 200);
  const read = await handler(ev('GET', '/portfolio/ana-r'));
  assert.equal(read.statusCode, 200);
  const body = JSON.parse(read.body);
  assert.deepEqual(Object.keys(body.editions), ['short']);
  assert.equal(body.editions.short.snapshot.answers[0].content, 'Seeing clearly.');
  assert.ok(!read.body.includes('p1@example.com'), 'the public read never carries the email');
  assert.ok(!read.body.includes('private'), 'unpublished answers never appear');
  const mine = JSON.parse((await handler(ev('GET', '/portfolio/mine', { cookies }))).body);
  assert.equal(mine.handle, 'ana-r');
  assert.deepEqual(mine.published.map((p) => p.edition), ['short']);
});

test('a handle belongs to one learner; reserved and malformed handles are refused', async () => {
  const other = await signIn('p2@example.com');
  const cookies = [cookieOf(other)];
  const taken = await handler(ev('PUT', '/portfolio', { cookies, body: { handle: 'ana-r', edition: 'short', snapshot: snap('x') } }));
  assert.equal(taken.statusCode, 409);
  for (const h of ['api', 'ab', 'Has Space', '-dash', 'double--dash']) {
    const r = await handler(ev('PUT', '/portfolio', { cookies, body: { handle: h, edition: 'short', snapshot: snap('x') } }));
    assert.equal(r.statusCode, 400, h);
  }
  const anon = await handler(ev('PUT', '/portfolio', { body: { handle: 'ghost', edition: 'short', snapshot: snap('x') } }));
  assert.equal(anon.statusCode, 401);
});

test('unpublishing takes an edition down; a handle with nothing published is not found', async () => {
  const r = await signIn('p1@example.com');
  const cookies = [cookieOf(r)];
  const down = await handler(ev('POST', '/portfolio/unpublish', { cookies, body: { edition: 'short' } }));
  assert.equal(down.statusCode, 200);
  assert.equal((await handler(ev('GET', '/portfolio/ana-r'))).statusCode, 404);
  assert.equal((await handler(ev('GET', '/portfolio/nobody-here'))).statusCode, 404);
});

test('an oversized snapshot is refused', async () => {
  const r = await signIn('p3@example.com');
  const big = { name: '', answers: [{ lesson: '/x', heading: 'answer', content: 'x'.repeat(320 * 1024) }] };
  const res = await handler(ev('PUT', '/portfolio', { cookies: [cookieOf(r)], body: { handle: 'big-one', edition: 'expanded', snapshot: big } }));
  assert.equal(res.statusCode, 400);
});

// ── Files behind the made things ─────────────────────────────────────────────

test('an upload is a signed put link under the learner\'s own prefix, checked once it lands', async () => {
  const r = await signIn('f1@example.com');
  const cookies = [cookieOf(r)];
  const no = await handler(ev('POST', '/work/upload', { cookies, body: { course: 'ART-310', name: 'tide.exe', type: 'application/x-msdownload' } }));
  assert.equal(no.statusCode, 400);
  const link = JSON.parse((await handler(ev('POST', '/work/upload', { cookies, body: { course: 'ART-310', name: 'Tide Clock (1).JPG', type: 'image/jpeg' } }))).body);
  assert.match(link.key, /^u\/[0-9a-f]{20}\/ART-310\/[0-9a-f]{12}-Tide-Clock-1.JPG$/);
  assert.ok(!link.key.includes('f1@'), 'the key never carries the email');
  assert.match(link.url, /verb=put/);
  assert.equal(link.kind, 'image');

  // Nothing arrived yet.
  const early = await handler(ev('POST', '/work/upload/complete', { cookies, body: { key: link.key } }));
  assert.equal(early.statusCode, 400);
  // Too big for its kind: deleted and refused.
  stub.bucket.set(link.key, { ContentType: 'image/jpeg', ContentLength: 21 * 1024 * 1024 });
  const big = await handler(ev('POST', '/work/upload/complete', { cookies, body: { key: link.key } }));
  assert.equal(big.statusCode, 400);
  assert.ok(!stub.bucket.has(link.key));
  // Accepted.
  stub.bucket.set(link.key, { ContentType: 'image/jpeg', ContentLength: 240000 });
  const done = JSON.parse((await handler(ev('POST', '/work/upload/complete', { cookies, body: { key: link.key } }))).body);
  assert.deepEqual(done.file, { key: link.key, name: 'Tide-Clock-1.JPG', type: 'image/jpeg', size: 240000, kind: 'image' });

  // Only the owner can read or delete it.
  const other = await signIn('f2@example.com');
  const theirs = JSON.parse((await handler(ev('POST', '/work/file-urls', { cookies: [cookieOf(other)], body: { keys: [link.key] } }))).body);
  assert.deepEqual(theirs.urls, {});
  const mine = JSON.parse((await handler(ev('POST', '/work/file-urls', { cookies, body: { keys: [link.key] } }))).body);
  assert.match(mine.urls[link.key], /verb=get/);
  assert.equal((await handler(ev('POST', '/work/file/delete', { cookies: [cookieOf(other)], body: { key: link.key } }))).statusCode, 400);
  assert.equal((await handler(ev('POST', '/work/file/delete', { cookies, body: { key: link.key } }))).statusCode, 200);
  assert.ok(!stub.bucket.has(link.key));
});

test('publishing copies the files behind the made things to p/<handle>/<course>/; copies are shared across editions and swept when nothing shows them', async () => {
  const r = await signIn('f3@example.com');
  const cookies = [cookieOf(r)];
  const link = JSON.parse((await handler(ev('POST', '/work/upload', { cookies, body: { course: 'CAP-402', name: 'deck.pdf', type: 'application/pdf' } }))).body);
  stub.bucket.set(link.key, { ContentType: 'application/pdf', ContentLength: 5000 });
  const stranger = 'u/0000000000000000dead/CAP-402/abcdefabcdef-secret.pdf';
  stub.bucket.set(stranger, { ContentType: 'application/pdf', ContentLength: 10 });
  const rec = { title: 'Cheap Eyes', form: 'build', words: 'x', files: [
    { key: link.key, name: 'deck.pdf', type: 'application/pdf', size: 5000, kind: 'pdf' },
    { key: stranger, name: 'secret.pdf', type: 'application/pdf', size: 10, kind: 'pdf' },
  ] };
  const snap = () => ({ name: 'F', answers: [{ lesson: '/courses/CAP-402/made', heading: 'made-thing', content: JSON.stringify(rec), at: '2030-05-01' }] });
  const pub = await handler(ev('PUT', '/portfolio', { cookies, body: { handle: 'f-three', edition: 'short', snapshot: snap() } }));
  assert.equal(pub.statusCode, 200);
  const base = link.key.split('/').pop();
  const copy = `p/f-three/CAP-402/${base}`;
  assert.ok(stub.bucket.has(copy), 'copied under the handle and course');
  const shown = JSON.parse(JSON.parse((await handler(ev('GET', '/portfolio/f-three'))).body).editions.short.snapshot.answers[0].content);
  assert.deepEqual(shown.files.map((f) => f.url), [`/work/${copy}`]);
  assert.ok(!JSON.stringify(shown).includes('u/'), 'no private key leaks into the public snapshot');
  assert.ok(!JSON.stringify(shown).includes('secret'), 'a file the learner does not own is left out');

  // A second edition showing the same file shares the copy.
  assert.equal((await handler(ev('PUT', '/portfolio', { cookies, body: { handle: 'f-three', edition: 'volume-8', snapshot: snap() } }))).statusCode, 200);
  assert.equal([...stub.bucket.keys()].filter((k) => k.startsWith('p/f-three/')).length, 1, 'one public copy, not two');
  // Taking one edition down keeps the copy while the other still shows it.
  assert.equal((await handler(ev('POST', '/portfolio/unpublish', { cookies, body: { edition: 'short' } }))).statusCode, 200);
  assert.ok(stub.bucket.has(copy), 'still shown by volume-8');
  // Republishing without the file sweeps it.
  const bare = { name: 'F', answers: [{ lesson: '/courses/CAP-402/made', heading: 'made-thing', content: JSON.stringify({ ...rec, files: [] }), at: '2030-05-01' }] };
  assert.equal((await handler(ev('PUT', '/portfolio', { cookies, body: { handle: 'f-three', edition: 'volume-8', snapshot: bare } }))).statusCode, 200);
  assert.ok(!stub.bucket.has(copy), 'no edition shows it any more');
  assert.ok(stub.bucket.has(link.key), 'the learner\'s own file stays');
});

test('/work?lesson= returns when each answer was saved', async () => {
  const r = await signIn('f4@example.com');
  const cookies = [cookieOf(r)];
  await handler(ev('PUT', '/work', { cookies, body: { lesson: '/courses/HUM-101/made', heading: 'made-thing', content: '{"title":"x"}' } }));
  const got = JSON.parse((await handler(ev('GET', '/work', { cookies, query: { lesson: '/courses/HUM-101/made' } }))).body);
  assert.equal(got.responses['made-thing'], '{"title":"x"}');
  assert.match(got.updatedAt['made-thing'], /^\d{4}-\d{2}-\d{2}T/);
});

// ── The Card's own details, and the public profile ─────────────────────────

const put = (cookies, body) => handler(ev('PUT', '/me', { cookies, body }));
const bodyOf = (r) => JSON.parse(r.body);

test('a new Card has no name or address and is private; PUT /me sets them', async () => {
  const r = await signIn('card1@example.com');
  const cookies = [cookieOf(r)];
  const fresh = bodyOf(r).profile;
  assert.equal(fresh.name, '');
  assert.equal(fresh.handle, null);
  assert.equal(fresh.public, false);
  assert.match(fresh.since, /^\d{4}-/);

  const named = await put(cookies, { name: '  Ana   Reyes ' });
  assert.equal(named.statusCode, 200);
  assert.equal(bodyOf(named).profile.name, 'Ana Reyes');

  assert.equal((await put(cookies, { public: true })).statusCode, 400, 'public needs an address first');
  const set = await put(cookies, { handle: 'Ana-Reyes', public: true });
  assert.equal(set.statusCode, 200);
  assert.deepEqual([bodyOf(set).profile.handle, bodyOf(set).profile.public], ['ana-reyes', true]);

  const me = bodyOf(await handler(ev('GET', '/me', { cookies }))).profile;
  assert.deepEqual([me.name, me.handle, me.public], ['Ana Reyes', 'ana-reyes', true]);
  assert.equal((await put(undefined, { name: 'x' })).statusCode, 401);
  assert.equal((await put(cookies, { name: 'x'.repeat(61) })).statusCode, 400);
});

test('the public profile shows progress and never the email or the answers', async () => {
  const r = await signIn('card2@example.com');
  const cookies = [cookieOf(r)];
  await handler(ev('PUT', '/work', { cookies, body: { lesson: '/courses/HUM-101/day-01', heading: 'q', content: 'a private answer' } }));
  await handler(ev('PUT', '/work', { cookies, body: { lesson: '/begin', heading: 'q', content: 'a Day 0 answer' } }));
  await handler(ev('POST', '/enroll', { cookies, body: { course: 'HUM-101' } }));
  await put(cookies, { name: 'Ben Ito', handle: 'ben-ito' });
  assert.equal((await handler(ev('GET', '/profile/ben-ito'))).statusCode, 404, 'private until switched on');

  await put(cookies, { public: true });
  const res = await handler(ev('GET', '/profile/ben-ito'));
  assert.equal(res.statusCode, 200);
  const p = bodyOf(res);
  assert.equal(p.name, 'Ben Ito');
  assert.deepEqual(p.courses, ['HUM-101']);
  // Course days only, and not when they were worked.
  assert.deepEqual(p.lessons, [{ lesson: '/courses/HUM-101/day-01' }]);
  assert.ok(!/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/.test(JSON.stringify(p.lessons)));
  assert.ok(!res.body.includes('card2@example.com'));
  assert.ok(!res.body.includes('a private answer'));

  await put(cookies, { public: false });
  assert.equal((await handler(ev('GET', '/profile/ben-ito'))).statusCode, 404);
  assert.equal((await handler(ev('GET', '/profile/no-such-one'))).statusCode, 404);
});

test('an address can be changed, frees the old one, and cannot be taken or reserved', async () => {
  const a = [cookieOf(await signIn('card3@example.com'))];
  const b = [cookieOf(await signIn('card4@example.com'))];
  assert.equal((await put(a, { handle: 'first-name', public: true })).statusCode, 200);
  assert.equal((await put(b, { handle: 'first-name' })).statusCode, 409);
  for (const h of ['courses', 'accreditation', 'api', 'ab', 'Bad_Handle', 'a--b']) {
    assert.equal((await put(b, { handle: h })).statusCode, 400, h);
  }
  assert.equal((await put(a, { handle: 'second-name' })).statusCode, 200);
  assert.equal((await handler(ev('GET', '/profile/first-name'))).statusCode, 404);
  assert.equal((await handler(ev('GET', '/profile/second-name'))).statusCode, 200);
  assert.equal((await put(b, { handle: 'first-name' })).statusCode, 200, 'the old address is free again');
});

test('an address with a published Portfolio cannot move until the editions come down', async () => {
  const cookies = [cookieOf(await signIn('card5@example.com'))];
  const snapshot = { name: 'P', about: '', answers: [] };
  assert.equal((await handler(ev('PUT', '/portfolio', { cookies, body: { handle: 'p-five', edition: 'short', snapshot } }))).statusCode, 200);
  assert.equal((await put(cookies, { handle: 'p-five-b' })).statusCode, 409);
  await handler(ev('POST', '/portfolio/unpublish', { cookies, body: { edition: 'short' } }));
  assert.equal((await put(cookies, { handle: 'p-five-b' })).statusCode, 200);
});

// ── The Card in Apple Wallet ───────────────────────────────────────────────

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

/** The files of a stored-only zip, by name. */
function unzip(buf) {
  const files = {};
  let at = 0;
  while (buf.readUInt32LE(at) === 0x04034b50) {
    const size = buf.readUInt32LE(at + 18), nameLen = buf.readUInt16LE(at + 26), extra = buf.readUInt16LE(at + 28);
    const name = buf.subarray(at + 30, at + 30 + nameLen).toString('utf8');
    const start = at + 30 + nameLen + extra;
    files[name] = buf.subarray(start, start + size);
    at = start + size;
  }
  return files;
}

/** A throwaway CA and a certificate it issued, standing in for Apple's WWDR and a Pass Type ID certificate. */
function throwawaySigner() {
  const dir = mkdtempSync(join(tmpdir(), 'sdit-pass-'));
  const run = (...args) => execFileSync('openssl', args, { cwd: dir, stdio: 'pipe' });
  run('req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', 'ca.key', '-out', 'ca.pem', '-days', '2', '-subj', '/CN=Test WWDR');
  run('req', '-newkey', 'rsa:2048', '-nodes', '-keyout', 'leaf.key', '-out', 'leaf.csr', '-subj', '/CN=Pass Type ID: pass.test.card/OU=TESTTEAM');
  run('x509', '-req', '-in', 'leaf.csr', '-CA', 'ca.pem', '-CAkey', 'ca.key', '-CAcreateserial', '-out', 'leaf.pem', '-days', '2');
  return { dir, run, read: (f) => readFileSync(join(dir, f), 'utf8') };
}

test('GET /pass is refused signed out and says so when it is not switched on', async () => {
  assert.equal((await handler(ev('GET', '/pass'))).statusCode, 401);
  const cookies = [cookieOf(await signIn('wallet0@example.com'))];
  assert.equal((await handler(ev('GET', '/pass', { cookies }))).statusCode, 503);
});

test('GET /pass is a signed .pkpass of the learner\'s own Card', async (t) => {
  let pki;
  try { pki = throwawaySigner(); } catch { return t.skip('openssl is not available'); }
  process.env.PASS_TYPE_ID = 'pass.test.card';
  process.env.PASS_PARAMS = '/test/pass';
  stub.params.set('/test/pass/cert', pki.read('leaf.pem'));
  stub.params.set('/test/pass/key', pki.read('leaf.key'));
  stub.params.set('/test/pass/wwdr', pki.read('ca.pem'));

  const cookies = [cookieOf(await signIn('wallet1@example.com'))];
  await put(cookies, { name: 'Wren Okafor', handle: 'wren-okafor', public: true });
  for (let d = 1; d <= 15; d++) {
    const lesson = `/courses/HUM-101/day-${String(d).padStart(2, '0')}`;
    await handler(ev('PUT', '/work', { cookies, body: { lesson, heading: 'q', content: 'a private answer' } }));
  }
  await handler(ev('PUT', '/work', { cookies, body: { lesson: '/courses/CS-110/day-01', heading: 'q', content: 'x' } }));

  const res = await handler(ev('GET', '/pass', { cookies }));
  assert.equal(res.statusCode, 200);
  assert.equal(res.headers['content-type'], 'application/vnd.apple.pkpass');
  assert.equal(res.isBase64Encoded, true);
  const files = unzip(Buffer.from(res.body, 'base64'));

  // Wallet needs these, and the manifest must name every other file by its SHA-1.
  for (const name of ['pass.json', 'manifest.json', 'signature', 'icon.png', 'icon@2x.png', 'logo.png', 'thumbnail.png']) {
    assert.ok(files[name], name);
  }
  const manifest = JSON.parse(files['manifest.json']);
  const others = Object.keys(files).filter((n) => n !== 'manifest.json' && n !== 'signature').sort();
  assert.deepEqual(Object.keys(manifest).sort(), others);
  for (const name of others) assert.equal(manifest[name], createHash('sha1').update(files[name]).digest('hex'), name);

  const pass = JSON.parse(files['pass.json']);
  assert.equal(pass.passTypeIdentifier, 'pass.test.card');
  assert.equal(pass.teamIdentifier, '926H9QR62L');
  assert.equal(pass.generic.primaryFields[0].value, 'Wren Okafor');
  assert.equal(pass.generic.primaryFields[0].label, 'VISITOR');
  assert.equal(pass.generic.secondaryFields[0].value, 'One Course', '16 days is level 2');
  assert.equal(pass.generic.secondaryFields[1].value, '16 of 660');
  assert.equal(pass.backgroundColor, 'rgb(23, 59, 87)');
  assert.equal(pass.barcodes[0].message, 'https://learn.sandiegotech.org/wren-okafor');
  assert.ok(!files['pass.json'].includes('a private answer'));

  // The signature is a detached CMS signature of the manifest that OpenSSL
  // accepts against the throwaway CA, and it carries both certificates.
  writeFileSync(join(pki.dir, 'manifest.json'), files['manifest.json']);
  writeFileSync(join(pki.dir, 'signature'), files['signature']);
  pki.run('smime', '-verify', '-binary', '-inform', 'DER', '-in', 'signature', '-content', 'manifest.json',
    '-CAfile', 'ca.pem', '-purpose', 'any', '-out', 'verified.json');
  assert.equal(pki.read('verified.json'), files['manifest.json'].toString());
  const certs = pki.run('pkcs7', '-inform', 'DER', '-in', 'signature', '-print_certs', '-noout').toString();
  assert.match(certs, /Test WWDR/);
  assert.match(certs, /pass\.test\.card/);

  // A tampered manifest must not verify.
  writeFileSync(join(pki.dir, 'manifest.json'), files['manifest.json'].toString().replace('a', 'b'));
  assert.throws(() => pki.run('smime', '-verify', '-binary', '-inform', 'DER', '-in', 'signature', '-content', 'manifest.json', '-CAfile', 'ca.pem', '-purpose', 'any', '-out', 'x.json'));

  // macOS reads the archive too.
  writeFileSync(join(pki.dir, 'card.pkpass'), Buffer.from(res.body, 'base64'));
  try { execFileSync('unzip', ['-tq', 'card.pkpass'], { cwd: pki.dir, stdio: 'pipe' }); } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }

  delete process.env.PASS_TYPE_ID;
  delete process.env.PASS_PARAMS;
});
