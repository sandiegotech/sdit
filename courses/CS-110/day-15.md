---
id: cs110-day-15
title: "Day 15 — Ship It"
day: 15
course: CS 110 — Programming Fundamentals
question: "What did the stranger need that you didn't think to say?"
ai_mode: mode-2
---

# Day 15 — Ship It

Ten minutes on the page. One record cover, one stranger, one defense. Mode 2: tools open, every line yours to explain.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg/1280px-The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg" alt="A round gold-coloured metal disc on a black ground, engraved with fine line diagrams and no words: a circle seen from above with a small cartridge at its edge, a row of zigzag signal traces, a rectangle holding a circle, a burst of lines spreading from one point, and two small circles joined by a line" loading="lazy" />
  <figcaption><strong>The cover of the Voyager Golden Record.</strong> NASA/JPL, 1977. Public domain, Wikimedia Commons.</figcaption>
</figure>

Two spacecraft left Earth in 1977, each carrying a record and this cover. The cover is the instructions. At the upper left is the record seen from above, with the needle in place to play it from the start. The marks around it give the time of one turn, 3.6 seconds, counted in a unit taken from the hydrogen atom drawn at the lower right. There are no words. Whoever finds it shares no language with the makers and can never ask them a question.

---

## One idea

Shipping means handing your instructions to someone who cannot ask you anything.

Your write-up is the record cover. It is one page: what the program does, what it needs, how to run it, what a correct run prints, and how you know it works. That last part is your Day 12 tests and your Day 13 hand case.

**Versions and version control.** Never overwrite a draft. Keep every version, dated, so the distance between them can be seen. For code, and for any text that changes, the tool is version control. The common one is Git. In your program's folder:

```
git init
git add program.py tests.py README.md sample.csv
git commit -m "Say where the data file goes"
git log
```

The first time, Git asks for your name and tells you how to give it. A commit is a dated decision with a sentence on it. `git log` prints every commit, newest first: who, when, and the sentence. From today no change to this program goes unrecorded, and the log is the history a stranger can read. Name each file you add. `git add .` takes the whole folder, your own data included. Ship `sample.csv`: ten invented lines.

Now ship: the Day 15 build, in three acts.

**The stranger.** Give a classmate or a friend a clean copy and the page. They run it on their machine. Watch, and do not speak. Each time they stop, write down where. Then fix the page and commit the fix with its reason.

**The defense.** Three to five minutes, live or recorded. They point at any line, and you say what it does and why it is there. Then they change one assumption, say an empty file, and you say what happens. The assistant stays closed. It is the last thing the course examines, and it examines you.

**The Portfolio.** Four things go in together: the program with its tests, the write-up, the commit log, and the verification log with its thirteen entries. Fill in the program's row in your Day 10 table.

That is the made thing, and it is marked as one piece: it runs on a case you did not choose, what the assistant wrote was specified, tested and logged, and you can explain every line. The catalog calls this programming fundamentals.

---

## Carry the question

For the rest of today, carry this one:

**What did the stranger need that you didn't think to say?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 15 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Voyager Golden Record](https://en.wikipedia.org/wiki/Voyager_Golden_Record), on Wikipedia. Read the part on the cover, with the picture beside it, and decode one drawing at a time. The makers had to say how fast to turn the record without using seconds, so they built a clock out of hydrogen. Then ask what your own page assumes that the reader already has.

**Listen to the other half.** [Golden Record Greetings](https://science.nasa.gov/mission/voyager/golden-record-contents/greetings/), at NASA: spoken greetings in 55 languages, each a few seconds long. The [sounds of Earth](https://science.nasa.gov/mission/voyager/golden-record-contents/sounds/) have their own page: surf, wind, thunder, birds. The record's music is listed there too. Those recordings are not free to copy, so borrow or stream them. Notice that every greeting is addressed to someone the speaker will never hear back from.

**Ask someone.** Ask the person who ran your program: *"What would you change?"* Then write it down, in their words, before you answer. It is the first line of the program's next version, and it is the first thing you did not have to think of yourself.
