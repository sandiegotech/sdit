---
id: cs110-day-12
title: "Day 12 — Prove It Works"
day: 12
course: CS 110 — Programming Fundamentals
question: "What is the case your program would get wrong that you haven't tried yet?"
ai_mode: mode-2
---

# Day 12 — Prove It Works

Ten minutes on the page. One stack of paper, five tests of yours, five to audit. Mode 2: tools open, every line verified.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Margaret_Hamilton_-_restoration.jpg/1280px-Margaret_Hamilton_-_restoration.jpg" alt="A black-and-white photograph of a smiling woman with long hair and round glasses, in a striped dress, standing beside a stack of thick bound paper listings that reaches from the floor to the top of her head; she steadies the top volume with both hands" loading="lazy" />
  <figcaption><strong>Margaret Hamilton and the Apollo flight software.</strong> Photograph by Draper Laboratory, 1969, restored by Adam Cuerden. Public domain, Wikimedia Commons.</figcaption>
</figure>

The stack is a program, printed. Hamilton led the team at MIT that wrote and tested the software for the Apollo guidance computer. Three minutes before Apollo 11 reached the Moon, that computer raised an alarm: it had been handed more work than it could do. The crew had never seen the alarm in practice. The software had an answer ready. It dropped the lesser tasks, kept the ones needed for landing, and the landing went on.

---

## One idea

A test is a case you chose, with the answer you already know, run against the program.

Hamilton's team had asked the question before the flight: what should the computer do when it is overloaded? They decided the answer and made the software give it. Day 11 left you a brief. Today every sentence in it becomes a case.

Python's word is `assert`. It states one thing that must be true. If it is true, nothing happens. If it is not, the machine stops.

```python
def total_spent(amounts):
    total = 0
    for amount in amounts:
        if amount > 0:
            total = total + amount
    return total

assert total_spent([41.5, 12.0]) == 53.5
assert total_spent([]) == 0
```

Run it. It prints nothing, and silence is a pass. Now the hole from Day 11: a refund. Say the brief was fixed to read that a refund lowers the total. Work the answer by hand first. 41.5 spent and 41.5 returned is 0.

```python
assert total_spent([41.5, -41.5]) == 0
```

The machine stops: `AssertionError`. The function skips every negative amount, so it answered 41.5. The test knew the answer before the program did. The catalog calls this testing.

Now yours. Take your brief. For each sentence choose one small case and work its answer by hand. Write five `assert` lines at the bottom of your made thing. One of them must come from the sentence about what counts as wrong.

Then open the assistant and ask it for five more. Read each one. At least one will look like this:

```python
assert total_spent([41.5]) == total_spent([41.5])
```

It compares the program with itself. It passes whatever the function does. Here is how to catch its kind. Break the program on purpose: change the `+` to a `-`, and run. A real test stops the machine. A test that stays silent tests nothing. Delete it, and keep the ones that could fail. Then put the `+` back.

Write entry twelve in the verification log: the test that tested nothing, and how you caught it. The tests stay in the program. They ship with it on Day 15.

---

## Carry the question

For the rest of today, carry this one:

**What is the case your program would get wrong that you haven't tried yet?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 12 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Software testing](https://en.wikipedia.org/wiki/Software_testing), on Wikipedia. Read only the opening section. Stop at the sentence that says testing can show a program is correct for specific cases but not for all of them. That sentence is why you choose your cases with care: five tests are five facts, not a proof.

**Listen to the other half.** [The First Lunar Landing](https://apollojournals.org/alsj/a11/a11.landing.html), in the *Apollo Lunar Surface Journal*: the transcript of the descent on 20 July 1969, with recordings set into the page. Find the time 102:38:26, where Armstrong says "Program Alarm," and four seconds later, "It's a 1202." Houston's answer comes at 102:38:53. Count the seconds between. Someone on the ground knew what that number meant.

**Ask someone.** Ask anyone who has shipped anything, a program, a recipe, a set of directions to their house: *"What broke the first time a stranger used it?"* Listen for whether they had tried that case themselves. Usually they had not, because it never occurred to them that anyone would do it that way.
