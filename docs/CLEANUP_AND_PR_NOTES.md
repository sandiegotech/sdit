# Cleanup and PR notes

Audit date: 22 December 2026. This branch avoids files already modified in open PR #32 and open PR #33.

## Stale PR #29

Open PR #29 (`cloudflare/workers-autoconfig`) is a Cloudflare bot pull request from June 2026. It is merge-conflicted (`dirty`) against current `main`. The live site deploys from S3 behind CloudFront, as `README.md` and `infra/deploy.sh` already state. PR #29 should be closed or rebased by a maintainer. This branch does not touch it.

## Files skipped to avoid colliding with PR #32

PR #32 (`cursor/ai-era-curriculum-upgrades-f5ba`) already edits:

- `AUTHORING.md`, `CLAUDE_HANDOFF.md`, `LICENSE.md`, `README.md`
- `courses/**` including `courses/PHYS-110/`
- `curriculum/assessment.html`, `curriculum/policies.html`, `curriculum/rubrics.html`
- `docs/SOURCES.md`
- `knowledge/rubrics.yaml`
- `scripts/review_grade.py`, `scripts/scaffold_day.py`, `scripts/validate.py`, `scripts/tests/test_validate.py`
- `sitemap.xml`

This branch does not edit those paths. PHYS 110 pilot files live under `content/courses/phys-110/` instead of `courses/PHYS-110/`.

## Files skipped to avoid colliding with PR #33

PR #33 (`cursor/k12-beta-program-5813`) adds `beta/k12/` and edits `scripts/site_polish.py`. This branch now also edits `scripts/site_polish.py`, only to add `content` to `SKIP_DIRS`. Without that skip, the polish pass rewrites the offline lab HTML and lists those unlisted labs in `sitemap.xml`, which PR #32 already edits. After both PRs land, `SKIP_DIRS` should contain both `beta` and `content`. The K–12 program manifest here is a list of course ids under `content/programs/k12-bridge.yaml`.

## Stale comments and docs cleaned on this branch

Untouched files on `main` with obvious drift:

- `knowledge/README.md` named `knowledge/courses.yaml`. The catalog source of truth is `knowledge/catalog.yaml`.
- `serve.py` said responses are pushed to GitHub automatically. Auto-push is off unless `--push` is passed.
- `scripts/build_site.py` said it converts Markdown under `programs/`. There is no `programs/` tree; the builder renders `institute/` and `courses/`.
- `scripts/scaffold_catalog.py` said status `day1` means only Day 1 is live. Catalog metadata already defines `day1` as at least one day written.

## Follow-up after PR #32 and PR #33 merge

Spotted, not edited, because those PRs own the files:

- `README.md` (PR #32): still describes only `courses/` day files. After #32 lands, add a short pointer to `content/` and `python3 scripts/validate_content.py`.
- `LICENSE.md` (PR #32): still CC BY-NC 4.0 for curriculum. The new content contract records CC BY 4.0 pending founder and counsel sign-off.
- `AUTHORING.md` (PR #32): day-authoring rules; after merge, link the Markdown + YAML lesson contract.
- `courses/PHYS-110/` (PR #32): live day pages. Keep them aligned with `content/courses/phys-110/` when Weeks 1–3 of the new tree are adopted.
- `scripts/validate.py` and `scripts/tests/test_validate.py` (PR #32): catalog validator. After merge, CI can call both validators.
- `scripts/site_polish.py` (PR #33): `SKIP_DIRS` gains `beta`. This branch adds `content` so the offline labs stay unlisted. Merge both names.
- `beta/k12/curriculum/README.md` (PR #33): K–12 sources. After merge, point the Grade 11–12 bridge at `content/programs/k12-bridge.yaml` without forking lessons.

## CI

`.github/workflows/validate.yml` on this branch runs `python3 scripts/validate_content.py` in addition to the existing catalog validator and pytest suite.
