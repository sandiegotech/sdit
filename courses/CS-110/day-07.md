---
id: cs110-day-07
title: "Day 07 — Where the Bug Was"
day: 7
course: CS 110 — Programming Fundamentals
question: "When something broke this week, how did you find where?"
ai_mode: mode-1
---

# Day 07 — Where the Bug Was

Ten minutes on the page. One moth, one planted fault, one explanation to check. Mode 1: you hunt, the assistant gets audited.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/First_Computer_Bug%2C_1947.jpg/1280px-First_Computer_Bug%2C_1947.jpg" alt="A page of ruled graph paper with handwritten times and notes down the left side; halfway down, a small brown moth is fixed to the page under a strip of yellowed tape, with a handwritten note beside and beneath it" loading="lazy" />
  <figcaption><strong>The moth.</strong> Log book of the Harvard Mark II calculator, 9 September 1947. U.S. Naval Historical Center photograph NH 96566-KN, public domain, Wikimedia Commons.</figcaption>
</figure>

The Mark II computed with relays: switches that an electric current clicks open and shut. That afternoon it made an error. At 15:45 the operators found a moth caught in one relay, taped it to the day's page, and wrote under it: "First actual case of bug being found." Now read the line beside the tape. Relay #70, Panel F. They did not write that the machine was broken. They wrote where.

---

## One idea

Debugging is finding the exact place where what you said and what you meant came apart.

Engineers called small faults bugs long before this moth, and the method is older than the word. It has three steps. Reproduce it: make the fault happen again, on demand. Make it smaller: take things away until almost nothing is left and it is still wrong. Read it: go through what remains, one line at a time.

Here is Day 6's program with one fault in it:

```python
def due_today(task):
    return "today" in task

tasks = ["call home today", "taxes friday", "wax the board today"]

for task in tasks:
    if due_today(tasks):
        print(task)
```

It prints nothing, with no error. Run it again: nothing, every time. That is reproduced. Now cut the list down to `["call home today"]`. Still nothing, and less to read. Then make the function report what it was handed, with `print("handed:", task)` as its first line. It prints `handed: ['call home today']`. The square brackets give it away: the function was handed the whole list, not one task. Look at the `if` line: `tasks`, where you meant `task`. The fault is one letter in one place. The catalog calls this debugging.

Now yours. Give the assistant your Day 6 program and ask it to plant one bug: the program must still run, and must do the wrong thing. Tell it not to say where. Then hunt with the three steps, and do not ask it for the place. You are done when you can point to it the way the operators did: this line, this word.

Then ask the assistant to explain the bug it planted, and check the explanation like any other claim. Does it name the line you found? Does its reason match what you saw? Apply its fix and run the program again. An assistant will explain a bug wrongly in the same calm voice it uses when it is right. Write entry seven in the verification log: where the bug was, how you found it, and whether the explanation was true.

---

## Carry the question

For the rest of today, carry this one:

**When something broke this week, how did you find where?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 7 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Software bug, the History section](https://en.wikipedia.org/wiki/Software_bug#History), on Wikipedia. It quotes a letter Thomas Edison wrote in 1878 about the "Bugs" in his inventions. Then it tells the moth story and says the operators were probably making a joke. Read the joke again with that in mind: "actual."

**Watch the other half.** Grace Hopper worked on the Mark II and made the moth story famous. In 1986 she was a guest on *Late Night with David Letterman* and showed the host her "nanosecond," a piece of wire about 30 cm long: the distance light travels in a billionth of a second. The broadcast is in copyright, so find it where it is lawfully shown, and read about [her nanoseconds](https://en.wikipedia.org/wiki/Grace_Hopper#Anecdotes) on Wikipedia first.

**Ask someone.** Ask a mechanic: *"How do you find a fault you can't see?"* Listen for the order they do things in. It will be some version of the three steps: make it happen again, rule things out, look closely at what is left.
