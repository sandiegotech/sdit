---
id: cs110-day-08
title: "Day 08 — Tools Closed"
day: 8
course: CS 110 — Programming Fundamentals
question: "Did your prediction match? Where exactly did your reading of the program differ from the machine's?"
ai_mode: mode-0
---

# Day 08 — Tools Closed

Ten minutes on the page, longer on paper. One program, one sentence, no assistant. Mode 0: hands only.

---

## Read

```python
def label(height):
    if height > 1.5:
        return "big"
    if height > 0.8:
        return "fun"
    return "flat"

swell = [0.6, 1.5, 2.1, 0.8]
good = 0

for height in swell:
    word = label(height)
    print(height, word)
    if height > 0.8:
        good = good + 1

print("good days:", good)
print("last word:", word)
```

> Write a function that returns the longest word in a list.

Fifteen lines and one sentence. The numbers are swell heights in metres on four mornings; swell is the line of waves that arrives at a beach from a storm far out at sea. Do not run the program. Close the assistant, and take out paper and a pen.

---

## One idea

To read a program is to run it in your head, one line at a time, and get what the machine gets.

This is the first of the course's two unassisted examinations. The catalog lists it as the Day 8 examination in code. It has two parts, and both happen on paper.

**Part one.** Write down exactly what the program prints: every line, in order, spelled as the machine would spell it. Do what Lovelace did in Note G on Day 2. Draw a column for each box, `height`, `word` and `good`, and fill in what each one holds after every pass of the loop. Go slowly at the edges. Day 4 showed you that is where a reading goes wrong.

**Part two.** Write the function from the sentence above, by hand. It needs a loop, a branch, and a `return`: Days 4, 5 and 6. You need one thing this course has not shown you. `len(word)` gives the number of letters in a word, so `len("tide")` is `4`. Before you write a line, decide what your function does when two words tie for longest. The sentence does not say. Write your decision down.

Commit to both answers in ink. Only then run the program the way you ran Day 2's three lines. Type your function in too, and hand it a list that contains a tie.

Then compare. If your page and the screen agree, you can read what the machine was told. If they differ, do not fix the page. Find the first line where your reading and the machine's parted, and say what you believed about that line. That belief is the bug, and today it was in you, which is the cheapest place to find one.

The examination is marked pass or revise. Revise means you do it again with a new program. Speed is not marked, and the examination returns at the end-of-year gate. The verification log gets no entry today and stays at seven, because you asked the assistant for nothing. Keep the paper beside it.

---

## Carry the question

For the rest of today, carry this one:

**Did your prediction match? Where exactly did your reading of the program differ from the machine's?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 8 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** René Descartes, [*Discourse on the Method*](https://www.gutenberg.org/ebooks/59), 1637, in John Veitch's translation at Project Gutenberg. Part II gives four rules for thinking, in four short paragraphs. The second is "to divide each of the difficulties under examination into as many parts as possible." You did that with a pen today, one line at a time. Read the fourth rule too. It is about checking that nothing was left out.

**Watch nothing.** There is no second half today. Sit with the program instead. On paper, change the last height from `0.8` to `0.9` and write what prints now. Three of the six lines change. Then run it and see.

**Ask someone.** Ask someone who reads contracts or musical scores for a living: *"How do you read something you can't afford to misread?"* Listen for what they do with their hands: a pencil, a ruler under the line, a finger on the bar. Slow reading nearly always has a tool.
