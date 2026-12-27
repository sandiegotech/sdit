---
id: cs-110
title: "CS 110 — Programming Fundamentals"
course_code: CS 110
units: 4
thread: Computation & Intelligent Systems
semester: 1
status: day1
syllabus:
  level: lower
  prerequisites: []
  corequisites: []
  method: [lecture, laboratory]
  hours:
    instruction: 2
    studio_or_lab: 3
    independent: 7
  materials:
    - {title: "Python 3", author: "Python Software Foundation", edition: "current release", access: open, cost: 0, url: "https://www.python.org/downloads/", license: "PSF License", source: "python.org", note: "Official tutorial: [docs.python.org/3/tutorial](https://docs.python.org/3/tutorial/). Installer stays on python.org; this site does not host it."}
    - {title: "An AI assistant of the learner's choice", access: open, cost: 0, url: "https://chatgpt.com/", license: "Free tier; account terms belong to the provider", source: "learner’s choice", note: "Any one free assistant is enough. Other working options: [Claude](https://claude.ai/), [Gemini](https://gemini.google.com/), [Ollama](https://ollama.com/)."}
    - {title: "This Too Shall Pass (Rube Goldberg Machine)", author: "OK Go", edition: "official video", access: open, cost: 0, url: "https://www.youtube.com/watch?v=qybUFnY7Y8w", license: "Copyrighted video; linked, not hosted", source: "OK Go official YouTube"}
    - {title: "Mountain Interval", author: "Robert Frost", edition: "1916", access: open, cost: 0, url: "https://www.gutenberg.org/ebooks/29345", local_url: "/courses/CS-110/resources/mountain-interval.txt", license: "Unrestricted by U.S. copyright", source: "Project Gutenberg #29345; local copy is the book text only"}
    - {title: "The Boston Cooking-School Cook Book", author: "Fannie Merritt Farmer", edition: "1896", access: open, cost: 0, url: "https://www.gutenberg.org/ebooks/65061", local_url: "/courses/CS-110/resources/boston-cooking-school-cook-book.txt", license: "Unrestricted by U.S. copyright", source: "Project Gutenberg #65061; local copy is the book text only"}
    - {title: "The Iliad, Book 2", author: "Homer", edition: "Lectio edition", access: open, cost: 0, url: "https://sandiegotech.org/lectio/iliad/book-2/", local_url: "/courses/CS-110/resources/iliad-book-2-butler.txt", license: "Lectio edition CC BY-NC 4.0; Butler 1898 local copy unrestricted by U.S. copyright", source: "sandiegotech.org/lectio; Butler text from Project Gutenberg #2199"}
    - {title: "The Mythical Man-Month", author: "Frederick P. Brooks Jr.", access: library, cost: 0, url: "https://openlibrary.org/books/OL1110870M/The_Mythical_Man-Month", license: "In copyright; do not copy", source: "Open Library catalog record", note: "Find a library copy on [WorldCat](https://search.worldcat.org/search?q=The+Mythical+Man-Month+Brooks). No free full text is hosted here."}
  assessment:
    - {component: "Weekly builds, graded on whether they work and whether you can explain them", weight: 25}
    - {component: "Verification log, kept from Day 2", weight: 10}
    - {component: "Unassisted examinations in code, Day 8 and Day 14", weight: 20}
    - {component: "The shipped program, write-up, and line-by-line defense", weight: 45}
  exam: "Day 8 and Day 14, tools closed: read a fifteen-line program on paper and write exactly what it prints, write a small function by hand, then find and fix the bug in a program you are given and write a function from a one-sentence specification."
  rubric: working-system
  core_competencies:
    critical-thinking: I
    oral-communication: I
    written-communication: I
  outcome_levels:
    intelligence: I
    craft: I
---

# CS 110 — Programming Fundamentals

**Computation & Intelligent Systems** · 4 units · Semester 1 · Required core — everyone takes it

## Overview

Code is the most literal language ever invented — the machine does exactly what you say, which is how you find out what you actually said. This course is your first sustained conversation with that very fast, very literal apprentice: variables, control flow, functions, data, debugging — the moves every program is made of.

Taught **AI-native from the first hour**. The tools stay open on the table — instrumented, critiqued, never hidden — because pretending they don't exist would be training you for a world that's gone. The skill this course actually grades is **direction and verification**: telling the machine precisely what you want, and proving to yourself that what came back is right. That second skill is the one that survives every model release.

This is also the Year-1 AI verification module. You do not wait until CS 320. From Day 2 you keep a verification log. Day 11 is specification. Day 13 is a debugging lab on a subtly broken AI-generated program. Days 8 and 14 are Mode 0.

One page a week opens the day, about ten minutes to read, hands on the keys from Day 1, building toward a small program that does something you genuinely wanted done.

## The Two Registers

- **Catalog register:** Introduction to programming — variables, control flow, functions, data structures, debugging. Transfer-legible CS1.
- **Teaching frame:** Speaking to Machines — AI tools open, instrumented, and critiqued from day one. The graded skill is direction and verification.

## Course Information

<!-- sdit:info:begin -->
| | |
|---|---|
| Catalog number | CS 110 — Programming Fundamentals |
| Units | 4 semester units · 180 hours of work over 15 weeks |
| Each week | 2 h instruction · 3 h studio or laboratory · 7 h independent work |
| Level | Lower division |
| Offered | Semester 1 · Year 1 · Fall |
| Prerequisites | None |
| Corequisites | None |
| Instructional method | Lecture, Laboratory |
| Instructor | A practitioner-scholar with a body of work in the field: a terminal degree, or equivalent professional standing documented under the Institute's rubric (The Degree, section 9). |
| Rubric | [The working system (Computation and Engineering)](/curriculum/rubrics.html#working-system) |
| Core competencies | Written communication (introduced) · Oral communication (introduced) · Critical thinking (introduced) |
| Unassisted examination | Day 8 and Day 14, tools closed: read a fifteen-line program on paper and write exactly what it prints, write a small function by hand, then find and fix the bug in a program you are given and write a function from a one-sentence specification. |

**Required materials**

- [*Python 3*](https://www.python.org/downloads/), Python Software Foundation — current release · open, free; PSF License; python.org; official tutorial: [docs.python.org/3/tutorial](https://docs.python.org/3/tutorial/). Installer stays on python.org; this site does not host it
- [*An AI assistant of the learner's choice*](https://chatgpt.com/) · open, free; Free tier; account terms belong to the provider; learner’s choice; any one free assistant is enough. Other working options: [Claude](https://claude.ai/), [Gemini](https://gemini.google.com/), [Ollama](https://ollama.com/)
- [*This Too Shall Pass (Rube Goldberg Machine)*](https://www.youtube.com/watch?v=qybUFnY7Y8w), OK Go — official video · open, free; Copyrighted video; linked, not hosted; OK Go official YouTube
- [*Mountain Interval*](https://www.gutenberg.org/ebooks/29345), Robert Frost — 1916 · open, free; [local copy](/courses/CS-110/resources/mountain-interval.txt); Unrestricted by U.S. copyright; Project Gutenberg #29345; local copy is the book text only
- [*The Boston Cooking-School Cook Book*](https://www.gutenberg.org/ebooks/65061), Fannie Merritt Farmer — 1896 · open, free; [local copy](/courses/CS-110/resources/boston-cooking-school-cook-book.txt); Unrestricted by U.S. copyright; Project Gutenberg #65061; local copy is the book text only
- [*The Iliad, Book 2*](https://sandiegotech.org/lectio/iliad/book-2/), Homer — Lectio edition · open, free; [local copy](/courses/CS-110/resources/iliad-book-2-butler.txt); Lectio edition CC BY-NC 4.0; Butler 1898 local copy unrestricted by U.S. copyright; sandiegotech.org/lectio; Butler text from Project Gutenberg #2199
- [*The Mythical Man-Month*](https://openlibrary.org/books/OL1110870M/The_Mythical_Man-Month), Frederick P. Brooks Jr. · public library, free; In copyright; do not copy; Open Library catalog record; find a library copy on [WorldCat](https://search.worldcat.org/search?q=The+Mythical+Man-Month+Brooks). No free full text is hosted here

Required materials cost: nothing. Every item is open, borrowable from a public library, or provided in the room.
<!-- sdit:info:end -->

## Learning Outcomes

By the end of this course you can:

1. Write, run, and debug programs using variables, control flow, functions, and basic data structures. → *Workmanship*
2. Decompose a real problem into steps a machine can execute, and explain the decomposition. → *Judgment*
3. Direct AI tools to produce code — and verify, test, and correct what comes back. → *Command of Intelligence* · *Critical thinking*
4. Explain any line of your program, unassisted, out loud or in writing. → *Articulation · Command of Intelligence* · *Oral communication*
5. Ship a small working program and document what it does and why. → *Workmanship* · *Written communication*

*Each outcome maps to the five institutional outcomes (Judgment, Command of Intelligence, Workmanship, Articulation, Breadth of Mind) — the assessment spine of the degree and its accreditation evidence file.*

## The Made Thing

A small working program that does something you actually wanted done — written with AI in the loop and verified without it, shipped with a short write-up of what it does and how you know it works.

## How You're Assessed

- **Weekly builds** — small programs, graded on whether they work and whether you can explain them. Default mode is Mode 2: tools open, every line verified.
- **The verification log**, kept from Day 2: what you asked, what came back, what was wrong, how you found out.
- **The shipped program**, demonstrated and defended line by line.
- **Unassisted examinations in code** — Days 8 and 14, Mode 0, tools closed. The institution certifies the human.
- **The four pillars**, on every course: a short oral defense of the made thing, a dated log (the verification log from Day 2, and Git from Day 15), at least two Mode 0 checkpoints, and the AI-use log.
- Everything lands in your **portfolio**, reviewed against the five outcomes at the end-of-year gate.

<!-- sdit:weights:begin -->

| Component | Weight |
|---|---|
| Weekly builds, graded on whether they work and whether you can explain them | 25% |
| Verification log, kept from Day 2 | 10% |
| Unassisted examinations in code, Day 8 and Day 14 | 20% |
| The shipped program, write-up, and line-by-line defense | 45% |
| **Total** | **100%** |

Grades follow the scale in the [academic policies](/curriculum/policies.html#grading).
<!-- sdit:weights:end -->

## The Daily Path

One session per course day — each one built to look easy and pull you in: one thing to experience, one idea, one question to carry. The schedule below is generated from the course's own day files.

<!-- sdit:days:begin -->
The fifteen days below are the course's spine: one page a week, about ten minutes to read, each opening that week's work. The hours in Course Information are the course.

### Day 01 — The Very Fast, Very Literal Apprentice

Ten minutes. One machine made of junk, one idea, one question. You will not install anything today. Mode 0: hands only.

[Begin Day 01 →](day-01.html)

### Day 02 — The First Program Was Written by Hand

Ten minutes on the page. One table from 1843, your first three lines, and the first entry in a log you will keep all semester. Mode 2: tools open, every line verified.

[Begin Day 02 →](day-02.html)

### Day 03 — A Name for a Thing

Ten minutes on the page. One clay tablet, five names, two changes. Mode 1: you write, the assistant only checks.

[Begin Day 03 →](day-03.html)

### Day 04 — Again, Again, Until

Ten minutes on the page. Eight notes that repeat, one loop of your own, one edge to check. Mode 1: you write, the assistant gets audited.

[Begin Day 04 →](day-04.html)

### Day 05 — If It's Raining

Ten minutes on the page. One fork in a wood, one rule, your first real program. Mode 2: tools open, every line verified.

[Begin Day 05 →](day-05.html)

### Day 06 — Give the Move a Name

Ten minutes on the page. Two recipes, one name, one function of your own. Mode 1: you write, the assistant only suggests.

[Begin Day 06 →](day-06.html)

### Day 07 — Where the Bug Was

Ten minutes on the page. One moth, one planted fault, one explanation to check. Mode 1: you hunt, the assistant gets audited.

[Begin Day 07 →](day-07.html)

### Day 08 — Tools Closed

Ten minutes on the page, longer on paper. One program, one sentence, no assistant. Mode 0: hands only.

[Begin Day 08 →](day-08.html)

### Day 09 — Lists of Things

Ten minutes on the page. One fleet, one list of yours, three questions. Mode 1: you write, the assistant gets checked.

[Begin Day 09 →](day-09.html)

### Day 10 — Pairs of Things

Ten minutes on the page. One stone, one lookup, the first version of your made thing. Mode 2: tools open, every line verified.

[Begin Day 10 →](day-10.html)

### Day 11 — What Did You Actually Want?

Ten minutes on the page. One patent drawing, one paragraph of yours, every gap counted. Mode 2: tools open, every line verified.

[Begin Day 11 →](day-11.html)

### Day 12 — Prove It Works

Ten minutes on the page. One stack of paper, five tests of yours, five to audit. Mode 2: tools open, every line verified.

[Begin Day 12 →](day-12.html)

### Day 13 — Plausible Is Not True

Ten minutes on the page. One fairy, one calm program, one sum by hand. Mode 1: you check, the assistant gets audited.

[Begin Day 13 →](day-13.html)

### Day 14 — Tools Closed, Again

Ten minutes on the page, longer on paper. One bug, one sentence, no assistant. Mode 0: hands only.

[Begin Day 14 →](day-14.html)

### Day 15 — Ship It

Ten minutes on the page. One record cover, one stranger, one defense. Mode 2: tools open, every line yours to explain.

[Begin Day 15 →](day-15.html)
<!-- sdit:days:end -->


## Policies

<!-- sdit:policies:begin -->
- **Attendance and participation.** See [attendance](/curriculum/policies.html#attendance).
- **AI use.** Every assignment names Mode 0, Mode 1, or Mode 2. Tools stay open where the mode allows, and the human is examined unaided. See [the AI policy](/curriculum/policies.html#ai).
- **Academic integrity.** See [academic integrity](/curriculum/policies.html#integrity).
- **Accommodations.** See [accommodations](/curriculum/policies.html#accommodations).
- **Late work.** See [late work](/curriculum/policies.html#late-work).
<!-- sdit:policies:end -->

## Resources & Sources

Every book, document, video, tool, and image used on this page and on Days 01–02. A local copy is kept only when the copyright status allows it.

| Item | Used on | Where it came from | License / status | Hosted here? |
|---|---|---|---|---|
| Python 3 | Course requirement; Day 02 | [python.org downloads](https://www.python.org/downloads/) and the [official tutorial](https://docs.python.org/3/tutorial/) | PSF License; linked, not redistributed | Linked only |
| AI assistant | Course requirement; Day 02 | [ChatGPT](https://chatgpt.com/), [Claude](https://claude.ai/), [Gemini](https://gemini.google.com/), [Ollama](https://ollama.com/) | Free-tier services; learner’s choice | Linked only |
| *This Too Shall Pass* | Day 01; course requirement | [OK Go on YouTube](https://www.youtube.com/watch?v=qybUFnY7Y8w), embedded from youtube-nocookie.com | Copyrighted video | Linked / embedded only |
| Rube Goldberg machines | Day 01 door | [Wikipedia](https://en.wikipedia.org/wiki/Rube_Goldberg_machine) | Wikipedia text, CC BY-SA | Linked only |
| Max Richter, *On the Nature of Daylight* | Day 01 door | [YouTube](https://www.youtube.com/watch?v=rVN1B-tUpgs) | In copyright | Linked only |
| *Mountain Interval* | Course requirement; Day 05 reading | [Project Gutenberg #29345](https://www.gutenberg.org/ebooks/29345) | Unrestricted by U.S. copyright | [Local copy](/courses/CS-110/resources/mountain-interval.txt), 71 KB |
| *The Boston Cooking-School Cook Book* | Course requirement; Day 06 reading | [Project Gutenberg #65061](https://www.gutenberg.org/ebooks/65061) | Unrestricted by U.S. copyright | [Local copy](/courses/CS-110/resources/boston-cooking-school-cook-book.txt), 1.3 MB |
| *The Iliad*, Book 2 | Course requirement; Day 09 reading | [Lectio edition, Book 2](https://sandiegotech.org/lectio/iliad/book-2/) | Lectio edition, CC BY-NC 4.0, beta | Linked; Lectio text is not copied here |
| *The Iliad*, Book 2, Butler translation | Public-domain fallback for Book 2 | [Project Gutenberg #2199](https://www.gutenberg.org/ebooks/2199) | Butler 1898, unrestricted by U.S. copyright | [Local copy](/courses/CS-110/resources/iliad-book-2-butler.txt), 48 KB |
| *The Mythical Man-Month* | Course requirement; Day 11 door | [Open Library](https://openlibrary.org/books/OL1110870M/The_Mythical_Man-Month) and [WorldCat](https://search.worldcat.org/search?q=The+Mythical+Man-Month+Brooks) | In copyright | Linked only; not hosted |
| Note G, Ada Lovelace, 1843 | Day 02 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diagram_for_the_computation_of_Bernoulli_numbers.jpg) | Public domain | [Local copy](/courses/CS-110/resources/note-g-lovelace-1843.jpg), 324 KB |
| Lovelace’s Notes, including Note G | Day 02 door | [Fourmilab transcription](https://www.fourmilab.ch/babbage/sketch.html) | 1843 text; linked | Linked only |
| Ben Eater, logic gates from transistors | Day 02 door | [YouTube](https://www.youtube.com/watch?v=sTu3LwpF6XI) | Linked video | Linked only |

Project Gutenberg headers, trademarks, and licenses were removed from the local text copies. The source links above are the acknowledgements.

---

*Every course here is built to one standard: it ends in a made thing you can show, and it ships day by day.*
