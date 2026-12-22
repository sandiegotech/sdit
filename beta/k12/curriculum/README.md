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
- `locale` is `en` on every source file.
- `translator_notes` names anything a localizer may swap.
- Diagrams use numbered callouts. Captions live in Markdown.
- `ai_mode` is `0`, `1`, or `2`.

The college site builder (`scripts/build_site.py`) does not compile this tree.
That keeps the public catalog and the K–12 beta on separate paths.
