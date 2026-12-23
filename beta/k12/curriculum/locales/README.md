# Locales, translation platforms, and offline packs

This folder is the plug-in point for languages other than English.

## What is committed now

- English source lessons (`locale: en`) under `curriculum/en/`.
- Arabic (`ar`, RTL) is the first translation pilot.
  - HTML preview: `/beta/k12/ar/`, the Arabic grade pages under `/beta/k12/ar/grades/`, and `/beta/k12/ar/lessons/k2-exact-instructions.html`
  - Markdown source: `curriculum/ar/k2/k2-p3-u01-l01.md`
- The Arabic K–2 Markdown file is an abridged pilot translation. It keeps the
  lesson id, grade band, and mastery goal, and it shortens some facilitation
  detail that the Arabic HTML page still carries in full.
- Spanish (`es`, LTR) is the planned next pilot, after the Arabic RTL check.
  No Spanish lesson files or grade pages are committed yet.
- Arabic grade pages are outlines generated from `catalog.json`. Only the K–2
  pilot lesson has a full Arabic lesson page. Later Arabic grade pages link to
  the English pilot lesson and say the Arabic lesson translation is not published yet.

## Directory plan

```
curriculum/en/<band>/<lesson-id>.md     source of truth
curriculum/<locale>/<band>/<lesson-id>.md
curriculum/glossary.yaml               canonical lemmas
```

A translated lesson keeps the same `id`, the same SI units, and a new `locale`.
Section headings may be translated. The Arabic K–2 source uses Arabic headings.

## Translation workflow

1. **AI first pass.** Translate prose only. Preserve YAML keys, lesson ids,
   numbers, units, and numbered diagram callouts. Constrain word choice with
   `glossary.yaml`.
2. **Native-speaker review.** Host the strings on [Weblate](https://weblate.org/)
   (Git-native) or [Crowdin](https://crowdin.com/). Reviewers localize examples
   named in `translator_notes` and approve each lesson.
3. **QA before publish.** Check that YAML still parses, math and callout numbers
   are intact, `dir="rtl"` is set for Arabic, Hebrew, Urdu, and Persian, and no
   source English sentence remains in a file marked complete.

## Layout contract for a translated HTML page

- Set `lang` to the locale and `dir` to `rtl` or `ltr`.
- Keep the shared stylesheet. It already uses logical properties.
- Arabic pages use Noto Naskh Arabic, then Noto Sans Arabic and system Arabic fonts.
- Do not add a webfont download unless a later phase self-hosts a subset.

## Offline export

The beta pages are static HTML with one CSS file and no required JavaScript.
That is enough for a later packager:

- **Kiwix:** crawl `/beta/k12/` for one locale and write a `.zim` archive.
- **Kolibri:** import the same static lesson set as a channel in Kolibri Studio.
- **Print:** each lesson page has a print stylesheet.

Do not add these beta URLs to the public sitemap. Keep `noindex, nofollow`
until the Institute decides to list the program.

## What this beta does not do yet

- No Weblate or Crowdin project is connected.
- No `.zim` or Kolibri channel is built.
- No Spanish lesson files are committed.
- The Arabic Markdown source is abridged; the Arabic HTML lesson is the full preview.
