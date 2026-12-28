"""A profile is served at /<handle>, so no handle may shadow the site's own root.

Two lists guard that: RESERVED in the account API (a handle that cannot be
claimed) and ROOT in the edge function (an address that is never a profile).
Both must cover every page and folder at the site's root that has the shape
of a handle.
"""
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
HANDLE = re.compile(r"^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$")


def root_names() -> set[str]:
    names = set()
    for p in REPO.iterdir():
        if p.name.startswith("."):
            continue
        name = p.name if p.is_dir() else p.stem
        if HANDLE.match(name):
            names.add(name)
    # Mounted by the distribution, not in the repo. media/ holds lesson video,
    # uploaded straight to the bucket and gitignored, so it is absent in CI.
    return names | {"api", "work", "profile", "media"}


def quoted(text: str, start: str, end: str) -> set[str]:
    block = text[text.index(start):]
    block = block[:block.index(end)]
    return set(re.findall(r"'([a-z0-9-]+)'", block))


def test_reserved_handles_cover_the_site_root():
    src = (REPO / "account" / "src" / "index.mjs").read_text()
    reserved = quoted(src, "export const RESERVED", "]);")
    assert not (root_names() - reserved), sorted(root_names() - reserved)


def test_edge_function_never_serves_a_root_page_as_a_profile():
    src = (REPO / "infra" / "template.yaml").read_text()
    root = quoted(src, "var ROOT = [", "];")
    assert not (root_names() - root), sorted(root_names() - root)

