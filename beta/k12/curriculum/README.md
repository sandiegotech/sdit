# K–12 curriculum sources

English Markdown + YAML is the source of truth for the private beta at `/beta/k12/`.
The HTML pages are the browsable preview. Keep a lesson’s `.md` file and its HTML page in agreement when either one changes.

```
curriculum/
  schema.yaml          Required front matter and body sections
  template.md          Blank lesson for authors
  glossary.yaml        Starter canonical terms
  locales/README.md    How Weblate/Crowdin and offline packs plug in
  en/<band>/<id>.md    One ready-to-teach lesson
```

Grade-band folders: `k2`, `35`, `68`, `912`.

Authoring rules:

- Controlled Global English: short sentences, active voice, no idioms.
- SI units first (`cm`, `m`, `s`, `m/s^2`).
- `locale` is `en` on English source files and `ar` on the Arabic pilot source.
- `license` is `CC-BY-NC-4.0`. The SDIT name, logo, and certificates stay reserved.
- `ca_alignment` names the California frameworks a lesson informally touches. That note is for transparency, not a UC/CSU A–G submission.
- `translator_notes` names anything a localizer may swap.
- Diagrams use numbered callouts. Captions live in Markdown.
- `ai_mode` is `0`, `1`, or `2`.

The college site builder (`scripts/build_site.py`) does not compile this tree.
That keeps the public catalog and the K–12 beta on separate paths.

Arabic (`ar`, `dir="rtl"`) is the first translation pilot. Preview pages live at
`/beta/k12/ar/`. A matching Markdown source for the K–2 lesson is under
`curriculum/ar/k2/`. That Markdown file is an abridged pilot translation.
Spanish is the planned next pilot; no Spanish files are committed yet.

## Why this curriculum / sources

The five pillars, grade-band progression, mastery checks, and zero-cost
household materials come from the founding K–12 framework. The evidence base
named there is:

- UNESCO, *AI Competency Framework for Students* (2024, rev. January 2026): human agency and ethics stay coupled to technical skill.
- Pratham / Teaching at the Right Level: place learners by mastery, not age. Evidence summarized at https://teachingattherightlevel.org/impact-and-learning/tarl-evidence/
- MIT Scratch: creative computing in Grades 3–5 before text code in Grades 6–8.
- OpenStax: open lessons with teacher supports that bridge school and college.
- Learning Equality / Kolibri and Kiwix: offline-first packaging for low-bandwidth and no-network settings.

Every lesson ends in a made thing, matching the BA rule that each course finishes with inspectable work. Household materials come first so a learner can start without a kit.
