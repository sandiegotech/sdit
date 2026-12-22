# Locales, translation platforms, and offline packs

This folder is the plug-in point for languages other than English.
The beta ships the English source (`locale: en`) and an Arabic preview
(`locale: ar`) for the overview and the K–2 lesson. Arabic is the first
translation pilot.

## Directory plan

```
curriculum/en/<band>/<lesson-id>.md     source of truth
curriculum/<locale>/<band>/<lesson-id>.md
curriculum/glossary.yaml               canonical lemmas
```

A translated lesson keeps the same `id`, the same section headings in the
target language or as stable keys, the same SI units, and a new `locale`.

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

The chosen first pilot is Arabic (`ar`, RTL). Spanish (`es`, LTR) remains a
useful later pair for a two-script pipeline test.

## Layout contract for a translated HTML page

- Set `lang` to the locale and `dir` to `rtl` or `ltr`.
- Keep the shared stylesheet. It already uses logical properties.
- Keep the font stack. Devices that have Noto will use it; others use system fonts.
- Do not add a webfont download unless a later phase self-hosts a subset.

## Offline export

The beta pages are static HTML with one CSS file and no required JavaScript.
That is enough for a later packager:

- **Kiwix:** crawl `/beta/k12/` for one locale and write a `.zim` archive.
  Readers open the archive on a phone, laptop, or local hotspot with no network.
- **Kolibri:** import the same static lesson set as a channel in Kolibri Studio,
  then sync to a classroom server or Android tablet.
- **Print:** each lesson page has a print stylesheet. A later CI job can emit
  A4 and US Letter PDFs from the same HTML.

Do not add these beta URLs to the public sitemap when a locale is published
for review. Keep `noindex, nofollow` until the Institute decides to list the
program.

## What this beta does not do yet

- No Weblate or Crowdin project is connected.
- No `.zim` or Kolibri channel is built.
- No translated lesson files are committed.
