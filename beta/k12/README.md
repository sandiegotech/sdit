# K–12 preview

Unlisted static preview at `/beta/k12/`. It is not linked from the college homepage, header, or catalog.

## Browse

- `/beta/k12/` — big-picture ladder from Kindergarten through Grade 12, then the BA bridge
- `/beta/k12/grades/k/` through `/beta/k12/grades/grade-12/` — one page per US school year
- `/beta/k12/bridge/` — informal bridge into BA Year 1, with no credit or admission promise
- `/beta/k12/ar/` and `/beta/k12/ar/grades/…` — Arabic RTL preview of the same ladder
- `/beta/k12/lessons/` — four ready-to-teach pilot lessons

`catalog.json` is the year data. After editing it, rebuild the grade pages:

```bash
python3 beta/k12/build_grades.py
```

The build writes the grade pages, the bridge pages, and the year cards on the English and Arabic overviews.

## Guardrails

- Every HTML page under this folder carries `noindex, nofollow`.
- Lesson text is CC BY-NC 4.0. The SDIT name, logo, and certificates are reserved.
- This is free open courseware, not a K–12 school, and it offers no credit, transcripts, or diplomas.
- California framework notes are informal. They are not a UC/CSU A–G submission.
- Arabic is the live translation pilot. Spanish is planned and has no committed pages yet.
- Internal links stay under `/beta/`, `/assets/`, or `/courses/` so the preview works on the Workers host and on `k12.sandiegotech.org`.

`scripts/site_polish.py` skips `beta/` so these pages stay out of the public sitemap. PR #34 also adds `content` to that skip list. Keep both when the branches merge.
