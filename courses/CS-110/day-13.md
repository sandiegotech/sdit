---
id: cs110-day-13
title: "Day 13 — Plausible Is Not True"
day: 13
course: CS 110 — Programming Fundamentals
question: "This week, where did you believe something because it was fluent?"
ai_mode: mode-1
---

# Day 13 — Plausible Is Not True

Ten minutes on the page. One fairy, one calm program, one sum by hand. Mode 1: you check, the assistant gets audited.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Cottingley_Fairies_3.jpg/1280px-Cottingley_Fairies_3.jpg" alt="A sepia photograph of a girl with long curled hair and a large white bow, seen in profile among leaves and branches; in front of her face a small pale winged figure in a dress hangs in the air as if leaping" loading="lazy" />
  <figcaption><strong>Frances and the Leaping Fairy.</strong> Elsie Wright and Frances Griffiths, Cottingley, England, August 1920. The third of five photographs. Public domain, Wikimedia Commons.</figcaption>
</figure>

Two cousins made five of these. A photography expert studied the first negatives and found no trace of faking. Arthur Conan Doyle, the author of Sherlock Holmes, published the pictures in a magazine as evidence of fairies. In 1983 the cousins said how it was done: figures copied from a children's book, cut out of cardboard, and held up with hatpins. The expert was not wrong. The negatives were untouched. He had checked the negatives, and nobody had checked the fairy.

---

## One idea

Looking right is not being right, and the gap is widest where you know least.

An assistant writes the way that photograph looks: complete and calm. Here is a brief somebody else wrote, and the program an assistant wrote for it.

> My list has the swell height in metres for seven mornings. On two mornings the buoy sent nothing, and I wrote 0. Print the average height of the mornings that have a reading.

```python
swell = [1.2, 0, 0.9, 1.5, 0, 0.6, 1.8]

total = 0
for height in swell:
    if height > 0:
        total = total + height

average = total / len(swell)
print("average swell:", round(average, 2), "m")
```

It runs with no error and prints `average swell: 0.86 m`. `round` only trims the number to two decimal places. 0.86 m is a believable swell, and that is the trouble.

Close the assistant. The method is Day 7's: make it smaller, until you can check it by hand. Change the list to `[2, 0, 4]`. Two mornings have a reading, 2 and 4, so the average is 3. Write 3 on paper. Then run it.

It prints `2.0`. Now you know the program is wrong, and you have a case small enough to read. Read it line by line. One line does something the brief never asked for. Fix it. Run both lists again. The small one must print 3.0. Work out by hand what the seven mornings must print before you look.

Then open the assistant. Give it the brief, the first program and the answer 0.86, and ask one question: is this correct? Check what it says against your paper. Write entry thirteen in the verification log: what it answered, what your hand case showed, and which came first.

Last, do it to your own program. Choose one number your made thing prints. Cut its data down to three lines, work the answer by hand, and compare. If they agree, add the case as a Day 12 `assert`. If they do not, you have found today what a stranger would have found on Day 15.

The catalog files this under debugging, though nothing crashed. Verification is not distrust. It is the job.

---

## Carry the question

For the rest of today, carry this one:

**This week, where did you believe something because it was fluent?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 13 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Cottingley Fairies](https://en.wikipedia.org/wiki/Cottingley_Fairies), on Wikipedia. Read for Doyle, not for the girls. He wanted the fairies to be real, and he had invented the most careful detective in fiction. Each expert gave him a narrow answer, and he heard a yes. His own account is [*The Coming of the Fairies*](https://www.gutenberg.org/ebooks/47506), 1922, free at Project Gutenberg. Read the first chapter and mark each place where he checks something himself.

**Watch the other half.** [*FairyTale: A True Story*](https://en.wikipedia.org/wiki/FairyTale:_A_True_Story), 1997, directed by Charles Sturridge. The film is in copyright, so borrow or stream it. It is loosely based on the case. Watch how the adults decide what to believe, and notice who asks to see how the picture was made.

**Ask someone.** Ask a journalist or an editor: *"How do you check a thing that sounds right?"* Listen for the second source. They will not tell you they trust nobody. They will tell you what they do before they print it.
