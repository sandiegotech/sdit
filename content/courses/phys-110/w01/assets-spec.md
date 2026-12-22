# Week 01 asset slots — PHYS 110

Week 01 still uses numbered, text-free figures. Captions stay in Markdown. The shared PHYS 110 diagrams and labs now live beside this week.

## Diagrams

Text-free, `viewBox="0 0 400 240"`, numbered callouts only. Axes, vectors, and waves stay LTR on Arabic pages.

- `content/courses/phys-110/diagrams/motion.svg` — linear motion and kinematics
- `content/courses/phys-110/diagrams/forces.svg` — Newtonian force balance
- `content/courses/phys-110/diagrams/energy.svg` — inclined plane and height
- `content/courses/phys-110/diagrams/waves.svg` — transverse wave, wavelength, amplitude

Week 01 looking can use `waves.svg` for the circular-to-transverse sketch of a traveling wave. Force arrows wait until Week 03, which uses `forces.svg`.

## Offline interactive labs

Each lab is under 15 KB, runs offline, needs no student account, and carries `noindex, nofollow`.

- `content/courses/phys-110/labs/measurement-bridge.html` — Grade 11–12 bridge into Week 01: distance, time, average speed, uncertainty
- `content/courses/phys-110/labs/motion.html` — Weeks 2–3 kinematics
- `content/courses/phys-110/labs/waves.html` — Weeks 12–14 wave relation

## Rules

- Captions and instructions stay in `en.md`, `es.md`, and `ar.md`.
- SI symbols and numerals stay LTR inside Arabic pages, isolated with `<bdi dir="ltr">`.
- Lab SVG stays `direction="ltr"` even when the Arabic UI sets `dir="rtl"`.
- No remote API. No analytics. No login.
