# Week 01 asset slots — PHYS 110

Placeholder markers for figures and labs. Exact drawings wait on the design pass. Do not bake English into any SVG.

## Text-free SVG slots

- `slot:svg:w01-wave-circular-motion` — water particles moving in circles; energy moving forward. Numbered callouts only. Caption lives in Markdown.
- `slot:svg:w01-look-two-instants` — one moving object drawn at two instants, no force arrows yet.
- `slot:svg:w01-period-count` — eight crests along a time axis marked in seconds. Numerals and SI symbols only.

## Offline interactive lab slots

Each lab must stay under 15 KB, run offline after first load, and require no student account.

- `slot:lab:w01-period-timer` — tap once per crest; the page reports a period in seconds. Size budget: 15 KB.
- `slot:lab:w01-two-instants` — drag a marker between two frames of a simple motion sketch. Size budget: 15 KB.

## Rules

- Captions and instructions stay in `en.md`, `es.md`, and `ar.md`.
- SI symbols and numerals stay LTR inside Arabic pages, isolated with `<bdi dir="ltr">`.
- No remote API. No analytics. No login.
