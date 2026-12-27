---
id: cs110-day-05
title: "Day 05 — If It's Raining"
day: 5
course: CS 110 — Programming Fundamentals
question: "What decision do you make every day that you could write down as a rule — and where would the rule be wrong?"
ai_mode: mode-2
---

# Day 05 — If It's Raining

Ten minutes on the page. One fork in a wood, one rule, your first real program. Mode 2: tools open, every line verified.

---

## Read

> Two roads diverged in a yellow wood,<br />
> And sorry I could not travel both<br />
> And be one traveler, long I stood<br />
> And looked down one as far as I could<br />
> To where it bent in the undergrowth;
>
> Then took the other, as just as fair,<br />
> And having perhaps the better claim,<br />
> Because it was grassy and wanted wear;<br />
> Though as for that the passing there<br />
> Had worn them really about the same,
>
> And both that morning equally lay<br />
> In leaves no step had trodden black.<br />
> Oh, I kept the first for another day!<br />
> Yet knowing how way leads on to way,<br />
> I doubted if I should ever come back.
>
> I shall be telling this with a sigh<br />
> Somewhere ages and ages hence:<br />
> Two roads diverged in a wood, and I—<br />
> I took the one less traveled by,<br />
> And that has made all the difference.

Robert Frost, "The Road Not Taken," from *Mountain Interval*, 1916. Stand at the fork with him. He can take one road, not both.

---

## One idea

A branch is a decision the program makes without you.

Frost's traveler decides once. Your program meets the fork every time it runs, and it does not stand there long. You gave it the rule in advance: `if` this is true, take this road; `else`, take the other.

Put the fork inside Day 4's loop and the program decides once for every item:

```python
tasks = ["call home today", "taxes friday", "wax the board today"]

for task in tasks:
    if "today" in task:
        print(task)
```

It prints two lines: `call home today` and `wax the board today`. The `if` asks one question of each task, and the answer is only ever yes or no. Yes takes the indented road. No walks past. The catalog calls this selection, the second half of control flow.

Now look at the rule the way Frost looks back at the road. It checks for a word. A task called "not today, maybe never" would print too. The program did what the rule said. The rule was not quite what you meant.

Today is the Day 5 build, and today Python moves onto your own machine. Install it from [python.org](https://www.python.org/downloads/), save your program as a file whose name ends in `.py`, and run it there. Your programs will soon read your own files, and a browser cannot do that. Open the assistant and direct it: about twenty lines of Python that loop over something of yours, a list of tasks, a text file, a folder, and make a decision about each item. Run it. Read every line aloud and say what it does. Then choose one item the rule should get wrong and run that. Two entries in the verification log, the request and the test, bring it to five.

---

## Carry the question

For the rest of today, carry this one:

**What decision do you make every day that you could write down as a rule — and where would the rule be wrong?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 5 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** Read the poem again in [*Mountain Interval*](/courses/CS-110/resources/mountain-interval.txt), the Institute's copy of the [Project Gutenberg text](https://www.gutenberg.org/ebooks/29345). It is usually read as praise for the bold choice. Read the second stanza slowly: the two roads were worn "really about the same." Then read the last stanza as a program reporting on a branch it can never run again.

**Look at the other half.** [A railroad switch in Toppila, Finland](https://commons.wikimedia.org/wiki/File:Railroad_switch_in_Toppila_May2010_001.jpg), photographed by Mikko J. Putkonen. This is an `if` made of steel. One lever, two tracks, and the train goes where the lever says. Find the lever, then find the place where the rails move.

**Ask someone.** Ask a nurse, a pilot, or a lifeguard: *"What's a decision you make by checklist — and when did the checklist fail?"* Listen for what they did in the moment the rule ran out. That part is still theirs.
