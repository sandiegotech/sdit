---
id: cs110-day-11
title: "Day 11 — What Did You Actually Want?"
day: 11
course: CS 110 — Programming Fundamentals
question: "Write down one thing you want done this week in a way that could not be misunderstood. How long did it take?"
ai_mode: mode-2
---

# Day 11 — What Did You Actually Want?

Ten minutes on the page. One patent drawing, one paragraph of yours, every gap counted. Mode 2: tools open, every line verified.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/821393_-_Flying_Machine_-_Wright_Brothers_-_NARA_-_2524937_%28page_1%29.jpg/1280px-821393_-_Flying_Machine_-_Wright_Brothers_-_NARA_-_2524937_%28page_1%29.jpg" alt="A yellowed patent sheet with a line drawing, turned sideways on the page, of a flying machine with two wings joined by upright struts and crossed wires; small numbers on thin lines point to every part, and handwritten signatures run along the bottom" loading="lazy" />
  <figcaption><strong>Flying-Machine.</strong> Orville and Wilbur Wright, U.S. Patent 821,393, sheet 1 of 3. Applied for 23 March 1903, granted 22 May 1906. U.S. National Archives, public domain, Wikimedia Commons.</figcaption>
</figure>

Turn your head: the machine is drawn sideways. It is the brothers' 1902 glider, two wings and no engine. Every strut, wire and surface carries a number, and every number is explained in the written pages filed with the drawing. A patent has to describe its machine well enough that a stranger who knows the trade can build it. The Wrights would not be in the room to answer questions.

---

## One idea

Direction is saying what you want so exactly that a stranger can build it without asking you.

The assistant is that stranger. It cannot see your files or your reasons. Where your words stop, it does not stop. It guesses, and builds the guess.

On Day 10 you made a first version. Today you say in writing what the finished thing is. Write one paragraph, by hand, and call it the brief. It answers three questions. What goes in: which file, with one line in its shape, the details invented. What comes out: exactly what is printed, with an example. What counts as wrong: the cases where the program must not guess. Here is one:

> Read `bank.csv`. Each line is a date, a shop and an amount, like `2027-03-02,Corner Market,41.17`. Print one line for each month: the month, then the total spent at the shops in my food list. If a line has no amount, skip it, and print how many lines were skipped.

Now give the assistant your brief and nothing else. Run what it builds on your real data. Then read the program against the paragraph, one sentence at a time. Look for anything the program does that no sentence asked for.

The brief above has such a hole. A refund is a line with a negative amount. Does it lower the month's total, or is it skipped? The paragraph does not say, so the assistant decides, and it will not mention that it decided. Every gap is a sentence you left out.

When you find one, fix the brief, not the code. Add the missing sentence and ask again. The catalog calls this specification. Write entry eleven in the verification log: the sentence that was missing, and how you found out. Keep the brief. It is the scope of your made thing, and Day 12 tests against it.

---

## Carry the question

For the rest of today, carry this one:

**Write down one thing you want done this week in a way that could not be misunderstood. How long did it take?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 11 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** Frederick P. Brooks Jr., [*The Mythical Man-Month*](https://openlibrary.org/books/OL1110870M/The_Mythical_Man-Month), 1975. It is in copyright, so borrow it from a library. Read what Brooks says about the manual: the written description of everything the user will see, finished before the building starts. If you cannot get the book today, read [Software requirements specification](https://en.wikipedia.org/wiki/Software_requirements_specification) on Wikipedia and compare its list of parts with your three questions.

**Watch the other half.** [Wright Brothers' Flight, 1909](https://archive.org/details/WrightBrothersFlight1909), six and a half minutes of silent film at the Internet Archive, from the U.S. National Archives. The Army had put its wants in writing: a machine that carries two people at 64 km/h (40 mph). This is the official test at Fort Myer, Virginia, on 27 July 1909. Watch a made thing being checked against a brief.

**Ask someone.** Ask an architect or a building contractor: *"What's the sentence a client leaves out that costs the most?"* Listen for how they found out it was missing. It is almost never before the work started.
