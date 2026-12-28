#!/usr/bin/env python3
"""Fail the deploy if a page points at a graphic the site will not serve.

Every image, stylesheet, script and font a page or stylesheet asks the browser
to fetch from this site must be a file that the deploy is about to upload. A
reference to a file that is missing, or that the deploy leaves out, does not
show up as a broken page: the picture just silently is not there. That took
the Lectio covers off sandiegotech.org on 2026-12-26, and the same check now
runs before each of the three sites is published.

Only references to this site are checked. Other hosts (https://...) are left
alone, as are plain links (<a href>), which only navigate.

    check_assets.py --root DIR [--skip NAME ...] [--elsewhere PREFIX ...]
                    [--held-back FILE]

  --root       the folder the deploy uploads
  --skip       top-level names the deploy does not upload (source, tooling);
               pages in them are not read, and a reference into them is an error
  --elsewhere  path prefixes that are published by another step and so are not
               in the folder (e.g. audio/); references into them are trusted
  --held-back  file listing paths, one per line, that this deploy excludes
               (unreleased pages); they are not read, and a reference to one
               from a page that does go out is an error

Exits 1 and lists every bad reference.
"""
import argparse
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ALWAYS_SKIP = {".git", ".github", ".claude", ".vscode", "node_modules"}

# Tags whose attributes make the browser fetch a file.
TAG = re.compile(r"<(img|source|script|link|video|audio|image|use|iframe|embed|object)\b[^>]*>", re.I | re.S)
ATTR = re.compile(r"""\b(src|srcset|href|xlink:href|poster|data)\s*=\s*("([^"]*)"|'([^']*)')""", re.I)
CSS_URL = re.compile(r"""url\(\s*(['"]?)([^'")]+)\1\s*\)""", re.I)
# <link> only loads a file for these rel values; canonical/alternate are just URLs.
LINK_RELS = {"stylesheet", "icon", "apple-touch-icon", "preload", "modulepreload", "manifest", "mask-icon"}
# Text the page's own script fills in at run time, not a path.
TEMPLATED = re.compile(r"[{}$<>]|\+")


def references(path):
    """Yield every subresource URL a file asks the browser to fetch."""
    text = path.read_text(encoding="utf-8", errors="replace")
    if path.suffix == ".css":
        text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
        for m in CSS_URL.finditer(text):
            yield m.group(2)
        return
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    # Markup inside <script> is a string the script may or may not use.
    markup = re.sub(r"(<script\b[^>]*>).*?</script>", r"\1</script>", text, flags=re.I | re.S)
    for tag in TAG.finditer(markup):
        name = tag.group(1).lower()
        if name == "link":
            rel = re.search(r"""\brel\s*=\s*["']([^"']*)["']""", tag.group(0), re.I)
            if not rel or not (set(rel.group(1).lower().split()) & LINK_RELS):
                continue
        for a in ATTR.finditer(tag.group(0)):
            key = a.group(1).lower()
            value = a.group(3) if a.group(3) is not None else a.group(4)
            if key == "srcset":
                for part in value.split(","):
                    if part.strip():
                        yield part.split()[0]
            else:
                yield value
    for m in re.finditer(r"""\bstyle\s*=\s*"([^"]*)\"""", markup, re.I):
        for u in CSS_URL.finditer(m.group(1)):
            yield u.group(2)
    for block in re.finditer(r"<style\b[^>]*>(.*?)</style>", markup, re.I | re.S):
        for u in CSS_URL.finditer(re.sub(r"/\*.*?\*/", "", block.group(1), flags=re.S)):
            yield u.group(2)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--root", required=True, type=Path)
    ap.add_argument("--skip", nargs="*", default=[])
    ap.add_argument("--elsewhere", nargs="*", default=[])
    ap.add_argument("--held-back", type=Path)
    args = ap.parse_args()

    root = args.root.resolve()
    skip = ALWAYS_SKIP | set(args.skip)
    elsewhere = tuple(p.strip("/") + "/" for p in args.elsewhere)
    held = set()
    if args.held_back:
        held = {line.strip().strip("/") for line in args.held_back.read_text().splitlines() if line.strip()}

    def is_held(rel):  # rel: posix path relative to root
        return any(rel == h or rel.startswith(h + "/") for h in held)

    problems = []
    checked = 0
    for path in sorted(root.rglob("*")):
        if path.suffix not in (".html", ".css") or not path.is_file():
            continue
        rel = path.relative_to(root)
        if rel.parts[0] in skip or is_held(rel.as_posix()):
            continue
        for ref in references(path):
            ref = ref.strip()
            parts = urlsplit(ref)
            if (parts.scheme or parts.netloc or not parts.path
                    or ref.startswith(("#", "data:", "mailto:")) or TEMPLATED.search(ref)):
                continue
            checked += 1
            url_path = unquote(parts.path)
            target = (root / url_path.lstrip("/")) if url_path.startswith("/") else (path.parent / url_path)
            target = target.resolve()
            try:
                site_path = target.relative_to(root).as_posix()
            except ValueError:
                problems.append((rel, ref, "points outside the site"))
                continue
            if site_path.startswith(elsewhere) if elsewhere else False:
                continue
            if site_path.split("/")[0] in skip:
                problems.append((rel, ref, "is in a folder the deploy does not upload"))
            elif is_held(site_path):
                problems.append((rel, ref, "is held back from this deploy"))
            elif not (target / "index.html" if target.is_dir() else target).is_file():
                problems.append((rel, ref, "no such file"))

    if problems:
        print(f"check_assets: {len(problems)} broken reference(s):", file=sys.stderr)
        for rel, ref, why in problems:
            print(f"  {rel}: {ref}  ({why})", file=sys.stderr)
        return 1
    print(f"check_assets: all {checked} image, stylesheet and script references resolve")
    return 0


if __name__ == "__main__":
    sys.exit(main())
