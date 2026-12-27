# Coverage audit: the whole degree

27 December 2026. Recommendations only; nothing in the curriculum was changed.

**What was read.** All 44 course pages (`courses/<DIR>/index.md`), all 44 arcs (`courses/<DIR>/arc.md`), `knowledge/` (catalog, degree, outcomes, calendar, fundamentals, rubrics), `institute/the-degree.md`, `AUTHORING.md`, and the `curriculum/` pages. The written Semester 1 days were not re-read; only their `ai_mode` lines were counted.

**How far to trust it.** Paths are relative to the repository root and `:N` is a line number. The line numbers come from nine parallel reading passes; the claims behind the ten recommendations were re-checked by search, but not every line number was. "(inferred)" marks a conclusion that no file states outright. Judgments about what a degree like this *should* contain are marked as judgment.

---

## 1. The findings in one page

The design holds together. Every course has a made thing, a tools-closed examination, and a defense. The Workshop thread, the Canon, and the mathematics sequence each build in a clear line. The problems are where courses meet each other.

1. **The Crossing cannot be taken when the degree says it is taken.** It is scheduled for Semester 8 (`knowledge/degree.yaml:122`), but the catalog places every depth studio in Semesters 5, 6 or 7 and none in Semester 8 (`knowledge/catalog.yaml`, `semester:` field of the eight studios).
2. **The studios assume tools the Foundation never teaches.** CAD, microcontrollers, a video editor, an audio workstation, and deploying a service do not appear in any Year 1–2 arc.
3. **Working with AI is planned in the Computation thread and almost nowhere else.** In the 75 written Semester 1 days, 66 are Mode 0. No arc plans a mode per day.
4. **Data skills arrive after the courses that need them.** Plotting and fitting are needed in Semester 1; statistics is taught in Semester 4; no course teaches a database beyond one day.
5. **Writing instruction starts in Semester 3**, after two semesters of line-edited Canon essays.
6. **Shared objects have no owner.** The Year 1 surfboard, the Year 1 exhibition, the Semester 6 ocean instrument, and the capstone are each claimed by two or three courses whose calendars disagree.
7. **No arc is approved.** All 44 exist; all 44 are marked "draft arc, for review", and each carries about three unanswered questions for the founder.

---

## 2. What a graduate knows and can make

Taken from each arc's "course in one paragraph", "made thing", and day rows.

| Year | Knows | Has made |
|---|---|---|
| **1** | Homer to Leonardo. Derivatives, integrals, series, Fourier coefficients by hand. Mechanics, waves, heat, fluids. Python to the level of functions, lists, dictionaries, tests; a computer built from NAND gates up. Hand tools, measuring, a critique method. How a record is made and released. | A motion study; a force analysis of a filmed maneuver; a small program a stranger can run; a synthesizer patch from hand-computed coefficients; a shaped board with a design sheet; a released track or production breakdown; two workshop builds, shown at a public exhibition. |
| **2** | Hobbes to Nietzsche. Linear algebra through eigenvectors and SVD; probability, Bayes, confidence intervals, regression, calibration. Algorithms and their cost; a neural network written without a library. Line-edited prose; fallacies, base rates, propaganda. Soldering and schematics; engine service. Shooting and cutting video. | An image transformation found inside a model; a public forecast ledger; a measurably faster program; a from-scratch model with a failure report; a writing portfolio; a forensic dossier; a pedal or amplifier for a client; a client's motorcycle serviced; a video released on a public feed. Then the Declaration. |
| **3** | Turing, Wiener, alignment; just-war theory and engineering disasters. How scenes form. The methods of two or three depth studios. What a working organization expects. | A forecast; a field study handed back to its scene; a camera rig for a client; an ocean sensor deployed a week; the studio pieces (a film, a deployed AI service, a mechanism, an installed interactive piece); a Field Term report and mentor evaluation. |
| **4** | The California canon; rise and decline. Delegation, verification, evaluation and taste with AI as a studied practice. How to lead a team of beginners. | A place-based essay or film; a substantial work made with AI and a ledger of every delegation; a first-year team's build, led; a cultural artifact shipped to strangers; a final build; a studio from outside the concentration; **the capstone**, defended in public before outside examiners. |

**For the whole degree:** a graduate can read a hard text and argue against it, do calculus, linear algebra and statistics by hand, write and verify code with and without an assistant, build a physical thing to a brief for a client, publish work to strangers and count what happened, and defend all of it unaided. That matches the five outcomes in `knowledge/outcomes.yaml`.

---

## 3. Coverage

### 3.1 Missing

Read from the arcs (no day teaches it):

- **Electricity and circuits as a subject.** PHYS 110 is mechanics and PHYS 120 is waves, heat and fluids (`institute/the-degree.md:69-70`). Circuit ideas appear only in WKSP 201, learned at the bench, and its examination asks the learner to say what each stage of an unseen schematic does (`courses/WKSP-201/arc.md:20`).
- **Microcontrollers.** The word first appears in Year 3 (ART 310, ENGR 320, WKSP 301, WKSP 302). ENGR 320 opens by assuming the learner has already blinked one (`courses/ENGR-320/arc.md:12`).
- **CAD.** No Year 1–2 arc contains the word. ENGR 310 opens "you can sketch a mechanism and model it in CAD" (`courses/ENGR-310/arc.md:12`).
- **Databases.** One day, CS 110 Day 10 (`knowledge/fundamentals.yaml:146`). No arc mentions SQL.
- **Putting software on the internet.** No Year 1–2 arc covers a web page, a server, or calling a model from code. CS 310 requires a deployed service with ten outside users (`courses/CS-310/arc.md:16`).
- **Plotting data.** Required in MATH 110, CS 210, CS 220 and WKSP 302; taught on no day.

Judgment (things a comparable degree usually has):

- No social or behavioral science course. The breadth page already says so (`curriculum/breadth.html`, "planned for a future catalog revision").
- No speech course; oral work is spread across defenses (same page).
- No chemistry or biology; natural science is physics only.
- No multivariable calculus or differential equations. ENGR 410 teaches PID control (`courses/ENGR-410/arc.md:47`) on single-variable calculus.
- Nothing on money, contracts, or forming a company, though one capstone form is "a venture that exists — incorporated" (`institute/the-degree.md:133`). WKSP 201 Day 14 (the invoice) is the only day near it.
- Security and privacy get one day (CS 310 Day 7), and only for Engineering students.

### 3.2 Duplicated

Most repeats look deliberate and are fine. These are worth a decision:

- **The Melian Dialogue** is a day with the identical title in HUM 101 and HUM 302 (`courses/HUM-101/arc.md:47`, `courses/HUM-302/arc.md:50`). HUM 302's own note says to swap if HUM 101 uses it (`courses/HUM-302/arc.md:67`).
- **Jefferson's rough draft** is the thing to experience in HUM 201 Day 11 and RHET 110 Day 4, same semester (`courses/HUM-201/arc.md:47`, `courses/RHET-110/arc.md:68`). RHET 110's note says to swap (`courses/RHET-110/arc.md:90`).
- **Nightingale's rose diagram** is the thing to experience three times in Semester 4 (`courses/RHET-210/arc.md:82`, `courses/CS-220/arc.md:49`, `courses/SIG-201/arc.md:47`).
- **Clever Hans** in CS 220 Day 6 and CS 310 Day 4 (`courses/CS-220/arc.md:43`, `courses/CS-310/arc.md:47`).
- **The saltwater instrument** is built twice in Semester 6, in ENGR 320 and WKSP 302. WKSP 302 asks whether to share it (`courses/WKSP-302/arc.md:86`).
- **Four logs in Semester 7**: the CS 320 ledger, the CAP 401 delegation log, the CAP 401 dated record, the WKSP 401 leader's log.

### 3.3 Taught before its prerequisite

| Where | What is used | Where it is taught |
|---|---|---|
| PHYS 110 Days 2–8 | acceleration, vectors, lean angle (`courses/PHYS-110/arc.md:50-56`) | MATH 110 reaches acceleration on Day 6; vectors in MATH 210 |
| MATH 110 made thing | fitting a function to recorded data (`courses/MATH-110/arc.md:16`) | least squares: MATH 220 Day 12 |
| PHYS 120 Day 3 | reading a wave spectrum (`courses/PHYS-120/arc.md:57`) | MATH 120 Days 12–14 |
| PHYS 120 design sheet | fin and volume calculations (Days 11, 13) | the board is shaped and glassed in WKSP 102 Days 7–8, weeks earlier |
| SIG 101 Day 7 | first recording session (`courses/SIG-101/arc.md:24`) | clean recording: Day 14 |
| CS 110 Day 15 | "every change this semester is a commit" (`courses/CS-110/arc.md:56`) | version control: the same day |
| CS 210 Day 7 | merge sort (`courses/CS-210/arc.md:44`) | recursion: Day 9 |
| CS 220 Days 1, 5 | regression, least squares (`courses/CS-220/arc.md:38-42`) | MATH 220 Days 11–12, same semester, not a corequisite |
| RHET 210 exam | a base-rate problem (`courses/RHET-210/arc.md:22`) | MATH 220 Day 4, same semester |
| HUM 101, 102, 201, 202 | film or recorded piece as a made response | shooting and cutting: SIG 201, Semester 4 |
| SIG 301 Day 7 | field notebook opens (`courses/SIG-301/arc.md:40`) | method and consent: Day 13 |
| ART 320 Days 10–11 | sound mix | ART 330, the following semester |
| CAP 401 Weeks 4–7 | "how machine intelligence is used and verified" (`courses/CAP-401/arc.md:62`) | CS 320, same weeks, not a corequisite |
| ENGR 410 | "the harness from CS 310", "the ENGR 320 instrument" (`courses/ENGR-410/arc.md:16,50`) | neither is a prerequisite (`courses/ENGR-410/index.md:10`) |

Inside single arcs, these are examined or promised but not taught: arc length, work, and named convergence tests in MATH 120 (`courses/MATH-120/index.md:100`, `courses/MATH-120/arc.md:22`); least squares in MATH 210 (`courses/MATH-210/arc.md:22,42`); the profiler and the heap in CS 210 (`courses/CS-210/arc.md:16,28,51`); the log score in MATH 220 (`courses/MATH-220/arc.md:16`); measurement uncertainty in WKSP 302 (`courses/WKSP-302/arc.md:63`).

### 3.4 Calendars that disagree

- **HUM 402 and CAP 402.** HUM 402 assumes its colloquium comes before the capstone defense (`courses/HUM-402/arc.md:77`); the colloquium is Week 15 and the defense is Week 13 (`courses/CAP-402/arc.md:49`). HUM 402 asks for eight lineage texts, CAP 402 drafts three (`courses/HUM-402/arc.md:16`, `courses/CAP-402/arc.md:68`).
- **Field Term hours.** The page says 12 hours a week (`courses/FLD-301/index.md:68-69`); the arc says "full-time for the term" (`courses/FLD-301/arc.md:32`); WKSP 302 says "half the team is at a placement for part of the week" (`courses/WKSP-302/arc.md:26`).
- **SIG 101 and SIG 201** defend on release day with numbers that arrive 14 or 30 days later (`courses/SIG-101/arc.md:22-32`, `courses/SIG-201/arc.md:18-20`).
- **ENGR 410**: the page says the safety case is signed before any autonomous run (`courses/ENGR-410/index.md:122`); the arc runs autonomously on Day 10 and signs on Day 12 (`courses/ENGR-410/arc.md:51-53`).
- **Canon defenses**: HUM 101, 102, 201 and 202 each say both "Day 15" and "the week after Day 15" (for example `courses/HUM-201/arc.md:16,22`).
- **RHET 110 Essay 1** is about a WKSP 201 build by Week 4 (`courses/RHET-110/arc.md:101`); in Week 4 WKSP 201 is soldering scrap (`courses/WKSP-201/arc.md:54`).
- **Semester 7 Day 15** publishes on 25 December 2028 (`courses/CS-320/index.md:195`).

---

## 4. Does the Foundation hold up the later courses?

| Base | Verdict | Evidence |
|---|---|---|
| Mathematics | **Sound, with three holes.** The sequence is right and the hand skills are examined. Holes: MATH 110 assumes algebra, trigonometry and exponentials with no check (`courses/MATH-110/arc.md:52-53`); statistics comes one semester late for CS 220; a few promised topics are untaught (3.3). | arcs of MATH 110–220 |
| Physics | **Good for Media, thin for Engineering.** Mechanics, waves, heat and fluids are well taught. Nothing on electricity. No depth studio lists a physics course as a prerequisite though three lean on one (`courses/ENGR-410/arc.md:47`). | PHYS arcs; studio prerequisites |
| Computing | **Strong on thinking, thin on plumbing.** Verification, algorithms and a from-scratch model are real strengths. Missing: data files beyond CSV, a database, the web, calling a model from code. | CS 110–220 arcs |
| Writing and rhetoric | **Strong but late.** RHET 110 and 210 are the most finished designs in Year 2. They start in Semester 3. | `knowledge/degree.yaml:113-114` |
| Humanities | **Sound.** Eight semesters in order, each with a made response and an unaided defense. Two duplications to settle (3.2). | HUM arcs |
| Workshop | **Sound for hand skills and clients; thin for the studios' tools.** Four builds, two for outside clients, by the Declaration. No CAD, machine tools, or microcontrollers before Year 3. | WKSP 101–202 arcs |
| Studio Fundamentals | **Present, with ordering problems.** All twelve are taught on a named day. Three are used before they are taught: recording (SIG 101 Day 7 before Day 14), image size and format (WKSP 102 Day 10 before MATH 210 Day 1), video (Canon film options before SIG 201). | `knowledge/fundamentals.yaml` |

---

## 5. Future-readiness

### Working with AI

| Where | What the learner does |
|---|---|
| CS 110 (S1) | Directs, verifies, logs. 6 days Mode 2, 6 Mode 1, 3 Mode 0 (day files). |
| CS 120 (S2) | Assistant drafts chips; learner breaks them. Modes named by rule (`courses/CS-120/arc.md:34`). |
| CS 210 (S3) | Measures and rejects assistant claims; benchmark log is 15% (`courses/CS-210/index.md:27`). |
| RHET 110 (S3) | From Day 12 a model marks, never writes (`courses/RHET-110/arc.md:57`). |
| CS 220, RHET 210 (S4) | Verifies an assistant's gradients; tears down a model-written argument. |
| HUM 301, the studios (Y3) | AI open in the making, with disclosure. CS 310 builds the system itself. |
| CS 320, CAP 401 (S7) | Delegation, verification, evaluation, taste, as the subject. |

**Where it is thin:**

- **Outside the Computation thread in Years 1–2.** HUM 101, MATH 110, PHYS 110 and WKSP 101 are Mode 0 on all 60 of their written days, though the HUM 101 and MATH 110 pages say tools are open (`courses/HUM-101/index.md:126`, `courses/MATH-110/index.md:106`). In Semester 2, PHYS 120 and WKSP 102 schedule no AI at all.
- **The Workshop, all eight semesters.** AI is mentioned only to close it for the bench test.
- **Year 3 core and Semester 8.** HUM 302, SIG 301, both workshops, HUM 402 and WKSP 402 schedule none.
- **Planning.** `AUTHORING.md:219` requires each course page to name its default mode and its Mode 0 checkpoints. Outside CS 110 and CS 120 the pages carry only the general policy line, and no arc has a mode per day. The mode is being decided when a day is written.

Mode 0 is the consistent strength: every course has at least one tools-closed examination.

### Data

Real data appears in PHYS 110 (measurement), PHYS 120 (buoy spectra), CS 210 (buoy archive, transit feed), MATH 220 (the fullest), CS 220 (self-gathered), SIG 101/201 (audience numbers), WKSP 302 and ENGR 320 (a deployed sensor), CS 310 (logs). Thin spots: no plotting day, no database, statistics after it is first needed, and no statistical method in ART 310's user testing or the capstone's "evaluation" (`courses/CAP-402/arc.md:19`).

### Making and shipping real work

This is the strongest part of the degree. Outside clients from WKSP 201; public release in SIG 101, MATH 220, SIG 201, SIG 301, ART 320/330, SIG 401; outside users in CS 310; a placement in FLD 301; a public defense. Two weak points: Semester 1 ships to nobody beyond one stranger running the CS 110 program, and the Year 1 exhibition that four courses depend on is still an open question (`courses/WKSP-102/arc.md:88`).

### Learning independently

Present as habit: every day has an "ask someone" door; made things are self-chosen from Semester 1. Present as structure only late: the Field Term, the capstone, and HUM 402's last question. Absent as a taught skill: no day in the Foundation has the learner pick up an unfamiliar tool from its documentation and show they did, which is exactly what the studios then require (p5.js in ART 410, `courses/ART-410/arc.md:44`). The teaching requirement lives only in WKSP 401, whose arc asks whether everyone must lead there (`courses/WKSP-401/arc.md:89`).

---

## 6. The arcs

All 44 courses have an arc. All 44 are `status: draft arc, for review`. `AUTHORING.md:11` calls an arc "the approved plan", so by the guide's own rule no course is ready for day-writing, including the five whose days are written.

**Closest to approval** (few fixes, mostly decisions): CS 120, RHET 210, CS 110, HUM 101, RHET 110.

**Need a structural decision first:** PHYS 120, MATH 120 and WKSP 102 (the shared board); FLD 301 (hours); HUM 402 and CAP 402 (order and lineage); ENGR 410 (prerequisites); WKSP 401 (team ratio); SIG 101 and SIG 201 (release timing).

**Smaller defects found in passing:** the Workshop "tradition" numbering disagrees inside WKSP 202, 301 and 302 (`courses/WKSP-202/arc.md:51`, `courses/WKSP-301/arc.md:51`, `courses/WKSP-302/arc.md:51`); WKSP 102 has no safety day for the planer and resin; WKSP 201 leaves tube-amplifier voltages as an open question (`courses/WKSP-201/arc.md:89`); the CS 320 ledger has five columns on Day 2 and gains "the fifth" on Day 11 (`courses/CS-320/arc.md:39,48`); the FLD 301 agreement and evaluation forms are cited but not in the folder.

---

## 7. Recommended changes, ranked

1. **Decide how the Crossing is scheduled.** Either name which studios run again in Semester 8 or move the Crossing to a semester where its studio runs. Decide whether ENGR 410 is open to a Crossing student, since it requires ENGR 310 and assumes CS 310 and ENGR 320. *Evidence:* `knowledge/degree.yaml:122`; `knowledge/catalog.yaml` studio semesters; `courses/ENGR-410/index.md:10`; `courses/ENGR-410/arc.md:12,16,50`.
2. **Give each studio's entry tool a home.** For CAD, a microcontroller, a video editor, an audio workstation, and a deployed service, choose one: a named Foundation day, or the studio's first three days. The Workshop is the natural home for CAD and the microcontroller (WKSP 201 or 202). *Evidence:* section 3.1.
3. **Add a mode column to every arc and plan AI across the degree, not only in CS.** Start with Semester 1: decide whether HUM 101, MATH 110 and PHYS 110 mean what their pages say, and change the page or the days. Give the Workshop at least one Mode 1 or Mode 2 day a semester. *Evidence:* section 5; `AUTHORING.md:219`.
4. **Move the first data skills to Year 1.** One day on plotting and fitting a line (CS 110 or PHYS 110) and one on spread and uncertainty (PHYS 110 Day 14 already reaches for it). Make MATH 220 a corequisite of CS 220, or reorder CS 220's first five days. Add a real table-and-query day to CS 210. *Evidence:* section 3.3; `courses/PHYS-110/arc.md:62`.
5. **Start writing instruction in Semester 1.** Either bring three or four RHET 110 days into HUM 101 or state that HUM 101 teaches the line-edit marks. *Evidence:* `courses/HUM-101/index.md:113`; `knowledge/degree.yaml:113`.
6. **Name an owner and one calendar for each shared object.** The board (PHYS 120 owns the numbers, WKSP 102 the build; fix the order or call the sheet an analysis of a finished board; settle the deck and handplane option); the Year 1 exhibition; the Semester 6 instrument; the capstone's relation to CS 320, SIG 401, WKSP 402 and HUM 402. *Evidence:* `courses/PHYS-120/arc.md:16,92`; `courses/WKSP-102/arc.md:24,88-89`; sections 3.2 and 3.4.
7. **Fix the Field Term's hours and Semester 8's load.** State whether the Field Term is 12 hours a week or full-time, and size WKSP 302 and HUM 302 to match. In Semester 8 a student has the Crossing, the Open Studio, the capstone defense, a shipped artifact, a final build and a colloquium, with examinations stacked in Weeks 11–15. *Evidence:* `courses/FLD-301/index.md:68-69`; `courses/FLD-301/arc.md:32`; Semester 8 arcs.
8. **Close the gaps inside single arcs** listed at the end of 3.3 and in 3.4, beginning with the Semester 1 and 2 arcs because their days come first. For CS 110, start version control by Day 5.
9. **Settle the four duplications** in 3.2 that the arcs themselves flag.
10. **Approve arcs in semester order.** The open questions (about three per arc) are the real queue. Answering the Semester 1 and Semester 2 questions unblocks the most work; several are the same question asked by two courses (`courses/MATH-110/arc.md:82` and `courses/PHYS-110/arc.md:91`).

Judgment calls for later, not ranked: an electricity unit in PHYS 120 or a seventh science course; one course on money, contracts and company formation before the venture capstone; the social-science course the breadth page already promises.

---

## 8. Per-course table

AI column: **CS** = planned direct-and-verify work; **open** = page says tools open, no day plans a use; **none** = no AI in the arc; **M0 n** = tools-closed checkpoints. "Ships to" is the widest audience the arc requires.

| Course | Sem | Made thing | Ships to | AI | First fix |
|---|---|---|---|---|---|
| HUM 101 | 1 | Made response | seminar | open; days all M0 | defense date; page vs days on AI |
| MATH 110 | 1 | Motion study | seminar | open; days all M0 | where fitting is taught |
| PHYS 110 | 1 | Force analysis of a maneuver | seminar | days all M0 | math corequisite; made-thing wording |
| CS 110 | 1 | Small program | one stranger | CS; M0 3 | version control before Day 15 |
| WKSP 101 | 1 | Small build | bench | none; M0 1 | exhibition claim; drawing tool |
| HUM 102 | 2 | Made response | seminar; exhibition optional | open | defense date |
| MATH 120 | 2 | Synth patch from coefficients | exhibition | open | untaught promised topics |
| PHYS 120 | 2 | Board and design sheet | exhibition | none | order against WKSP 102 |
| CS 120 | 2 | Computer from NAND | a classmate | CS; M0 2 | per-day modes |
| SIG 101 | 2 | Released track or breakdown | public web | open | recording before Day 7; release timing |
| WKSP 102 | 2 | Board, ridden and hung | public exhibition | none; M0 1 | exhibition confirmed; safety day |
| HUM 201 | 3 | Made response | seminar | open | defense date |
| MATH 210 | 3 | Transformation found in a model | seminar | open | least squares; reference model |
| CS 210 | 3 | Faster program, proved | seminar | CS; M0 2 | recursion order; profiler |
| RHET 110 | 3 | Four-essay portfolio | one real reader | model as reader from Day 12 | Essay 1 timing; Day 4 specimen |
| WKSP 201 | 3 | Pedal or amp | outside client | none; M0 1 | circuit on-ramp; tube safety |
| HUM 202 | 4 | Response that "acts without you" | seminar | open | defense date; load |
| MATH 220 | 4 | Public forecast ledger | public | open | ledger venue; log score |
| CS 220 | 4 | From-scratch model | seminar | CS; M0 2 | MATH 220 dependency |
| RHET 210 | 4 | Forensic dossier | seminar | verify and adversarial | three open questions |
| SIG 201 | 4 | Released video | public feed | open | release timing |
| WKSP 202 | 4 | Client's motorcycle | outside client | none; M0 1 | liability; numbering |
| HUM 301 | 5 | Forecast | seminar | open in making | materials list |
| SIG 301 | 5 | Field study | the scene; site | open | method and consent earlier |
| WKSP 301 | 5 | Camera rig | outside client | none; M0 1 | firmware prerequisite |
| ART 310 | 5 | Interactive piece | public venue | open; Day 13 planned | hardware prerequisite |
| ART 320 | 5 | Short film | public screening | open | editor and sound assumed |
| CS 310 | 5 | Deployed AI service | ten outside users | builds it | deployment prerequisite |
| ENGR 310 | 5 | Mechanism, 100 cycles | the room | open | CAD and machining assumed |
| HUM 302 | 6 | Case brief, tribunal | outside examiner | none | Melian duplication |
| FLD 301 | 6 | Field work, report | partner organization | modes in partner brief | hours |
| WKSP 302 | 6 | Ocean sensor | public deployment | none; M0 1 | overlap with ENGR 320 |
| ART 330 | 6 | Released track or cue | public release | open | cue timing; workstation assumed |
| ENGR 320 | 6 | Deployed instrument | exhibition | open | microcontroller on-ramp; permissions |
| HUM 401 | 7 | The Square Mile | witnesses at the site | none | mode for the made thing |
| CS 320 | 7 | AI-made work and ledger | exhibition | the subject; M0 2 | relation to CAP 401 |
| CAP 401 | 7 | Proposal and first piece | adviser; first user | open; M0 2 | CS 320 dependency |
| WKSP 401 | 7 | First-years' build, led | exhibition via WKSP 102 | none; M0 1 | team ratio |
| ART 410 | 7 | Generative system | public show | material every day | language and model tools assumed |
| ENGR 410 | 7 | Autonomous robot | the room | open | prerequisites; safety-case order |
| HUM 402 | 8 | Colloquium presentation | outside examiner | none | order against CAP 402 |
| SIG 401 | 8 | Shipped cultural artifact | strangers | open; Day 10 | capstone-overlap rule |
| CAP 402 | 8 | The defended work | public | accounted for; M0 3 | HUM 402 corequisite |
| WKSP 402 | 8 | Final build, eight-semester wall | public exhibition | none; M0 1 | drone path |
