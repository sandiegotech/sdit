# Content tree — Markdown + YAML

This folder is the reusable lesson contract for scaling beyond the live day pages in `courses/`. Author in Markdown and YAML only. Do not use MDX: translators must not be able to break components.

The live site still publishes from `courses/<DIR>/day-NN.md`. This tree is the pilot scaffold. `scripts/build_site.py` does not compile it.

## Layout

```
content/
  schema/           JSON Schema for lesson, course, and program files
  templates/        course.yaml, lesson.yaml, en.md, rubric.md, interactive-lab.md
  courses/phys-110/ PHYS 110 pilot: 15-week skeleton, Weeks 1–3 complete
  courses/phys-110/diagrams/  text-free SVG figures with numbered callouts
  courses/phys-110/labs/      offline HTML labs under 15 KB, en/es/ar UI
  programs/         lists of course ids (not forked trees)
  i18n/             minimal UI labels for en, es, ar
  glossary/         15 core physics terms plus extras; SI symbols marked LTR
```

## Locked build order

1. Prove one solid pilot course first: PHYS 110.
2. Later ship the five-course Semester 1: HUM 101, MATH 110, PHYS 110, CS 110, WKSP 101.
3. Finalize the templates and fill remaining courses one by one.

K–12 stays unlisted and uses zero student accounts. The four-band framework is preserved. Grade 11–12 is the first bridge.

## Commands

```bash
python3 scripts/validate_content.py
pytest -q scripts/tests/test_validate_content.py
```

The validator checks every `course.yaml`, `lesson.yaml`, and program file against the schemas. It also checks that `source_sha256` on each `es.md` and `ar.md` matches the sibling `en.md`. A stale translation fails immediately.

## Translation workflow

1. Write or edit `en.md`. English is the source.
2. Hash the English file:

```bash
python3 -c "import hashlib, pathlib; print(hashlib.sha256(pathlib.Path('content/courses/phys-110/w01/en.md').read_bytes()).hexdigest())"
```

3. Put that hash in `lesson.yaml` under `translation.source_sha256` and in the front matter of `es.md` and `ar.md`.
4. Spanish (`es`) is left-to-right. Arabic (`ar`) is Modern Standard Arabic, `dir: rtl`. Keep math, code, URLs, and SI symbols in LTR isolates such as `<bdi dir="ltr">80 s</bdi>`.
5. Background-test translations use `status: background-test` and `reviewer: unreviewed` until a named reviewer signs them.
6. Run `python3 scripts/validate_content.py`.

## License on this tree

Lesson and course YAML on this tree record CC BY 4.0 for content and MIT for code. SDIT trademarks are excluded. `LICENSE.md` on `main` still states CC BY-NC 4.0 for curriculum until that file is updated. See `docs/BPPE_OPEN_COURSEWARE_NOTICE.md`.
