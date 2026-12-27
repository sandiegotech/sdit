---
id: cs110-day-14
title: "Day 14 — Tools Closed, Again"
day: 14
course: CS 110 — Programming Fundamentals
question: "What could you not do today without the tools — and is that acceptable to you?"
ai_mode: mode-0
---

# Day 14 — Tools Closed, Again

Ten minutes on the page, longer on paper. One bug, one sentence, no assistant. Mode 0: hands only.

---

## Read

```python
def label(height):
    if height > 1.5:
        return "big"
    if height > 0.8:
        return "fun"
    return "flat"

swell = [0.6, 1.5, 2.1, 0.8, 1.0, 0.4]
counts = {"big": 0, "fun": 0, "flat": 0}

for place in range(1, len(swell)):
    word = label(swell[place])
    counts[word] = counts[word] + 1

most = "big"
for word in ["fun", "flat"]:
    if counts[word] > counts[most]:
        most = word

print("mornings counted:", counts["big"] + counts["fun"] + counts["flat"])
print("big:", counts["big"])
print("fun:", counts["fun"])
print("flat:", counts["flat"])
print("most often:", most)
```

> Write a function that takes a list of words and returns a dictionary: each word, and how many times it appears.

Twenty lines and one sentence. It is meant to count how many of six mornings were big, fun and flat, and to say which came most often. It runs without an error, and one line is wrong. Do not run it. Close the assistant, and take out paper and a pen.

---

## One idea

What is yours is what you can still do with the tools closed.

This is the second and last of the course's unassisted examinations. The catalog lists it as the Day 14 examination in code. Day 8 asked whether you can read what the machine was told. Today asks whether you can find where it was told wrong, and tell it yourself.

**Part one.** Find the bug and fix it. Run the program in your head, as on Day 8, with a column for `place`, for `word` and for each count. Write what the five `print` lines print. Six mornings went in. Then write the number of the faulty line, what it does, and the line as it should read.

**Part two.** Write the function from the sentence, by hand: a loop, a branch, a `return` and a dictionary. You need two things this course has not shown you. `counts["fun"] = 1` puts a new pair into a dictionary, and `"fun" in counts` asks whether a key is already there. Start from `counts = {}`, an empty dictionary. The sentence does not say what comes back for an empty list. Decide, and write your decision down.

Commit to both parts in ink. Only then run the program as printed, and again with your fix. Type your function in and hand it a list with a repeated word, then an empty list. Where the page and the screen differ, find the first line where your reading parted from the machine's.

The examination is marked pass or revise, as on Day 8, and both return at the end-of-year gate. If the moves are yours, this takes about fifteen minutes. If they belong to the assistant, this is where you find out.

The verification log gets no entry today and stays at thirteen. One day is left: the made thing ships.

---

## Carry the question

For the rest of today, carry this one:

**What could you not do today without the tools — and is that acceptable to you?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 14 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** The course's moves, one line each. A variable is a label on a box, and what is in the box can change (Day 3). A loop says one instruction again; check the first pass and the last (Day 4). A branch asks a question whose answer is yes or no (Day 5). A function has a name, takes things in and hands one thing back (Day 6). To find a fault, make it happen again, make it smaller, read it (Day 7). A list is asked by place, counting from 0 (Day 9). A dictionary is asked by key (Day 10). A brief says what goes in, what comes out and what counts as wrong (Day 11). A test is a case whose answer you already know (Day 12). A number that looks right gets checked by hand (Day 13). Put a mark beside each line you could do today on paper. The five outcomes these serve are on the [course page](/courses/CS-110/index.html).

**Watch nothing.** There is no second half today. Sit with the program instead. On paper, change the third height from `2.1` to `1.2` in your fixed version and write what the last line prints now. Two words tie. Say which one the program names, and which line decides it. Then run it and see.

**Ask someone.** Ask a teacher: *"How do you know when a student actually knows it?"* Listen for what they take away before they ask: the notes, the worked example, the friend in the next seat. Then listen for what they ask the student to do next.
