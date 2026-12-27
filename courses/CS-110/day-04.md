---
id: cs110-day-04
title: "Day 04 — Again, Again, Until"
day: 4
course: CS 110 — Programming Fundamentals
question: "Where in your day do you do the same thing with a small change each time — and could you say the rule?"
ai_mode: mode-1
---

# Day 04 — Again, Again, Until

Ten minutes on the page. Eight notes that repeat, one loop of your own, one edge to check. Mode 1: you write, the assistant gets audited.

---

## Listen

<figure class="day-figure">
  <audio controls preload="none">
    <source src="https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Kevin_MacLeod_-_Canon_in_D_Major.ogg/Kevin_MacLeod_-_Canon_in_D_Major.ogg.mp3" type="audio/mpeg" />
    <source src="https://upload.wikimedia.org/wikipedia/commons/5/59/Kevin_MacLeod_-_Canon_in_D_Major.ogg" type="audio/ogg" />
  </audio>
  <figcaption><strong>Canon in D.</strong> Johann Pachelbel, written between 1680 and 1706. Recording by Kevin MacLeod, 2006, six minutes, CC BY 3.0. If the player does not load, <a href="https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Canon_in_D_Major.ogg">play it on Wikimedia Commons</a>.</figcaption>
</figure>

Listen to the first two minutes, and listen low. The lowest voice plays eight slow notes. Then it plays them again, and again. Count the passes on your fingers. Everything you would call the tune happens above those eight notes, and it is different on every pass.

---

## One idea

A loop is one instruction said again, with something different each time.

Pachelbel wrote the bass line once. In his score it sounds twenty-eight times. Musicians call it a ground bass: the part that repeats while the rest changes. He did not write eight notes twenty-eight times over. He wrote them once and said: again.

You have something to say again. On Day 3 you made five boxes. Put their names in one list, in square brackets, and do one thing to each:

```python
day = ["coffee", "tide", "tasks", "sleep", "surf"]

for thing in day:
    print("checked:", thing)
```

It prints five lines, `checked: coffee` down to `checked: surf`. Read the `for` line as the bass. The indented line under it is the instruction that repeats. `thing` is a box that holds a different item on every pass. The instruction is the same; what is in the box is not. The catalog calls this iteration, the first half of control flow.

Write yours by hand, with the assistant closed. Your list, your one instruction. Say how many lines it will print before you run it.

Now open the assistant and ask for a loop that counts down from ten. Do not run it yet. Write down the first and last numbers you expect. Here is the kind of answer that comes back:

```python
for n in range(10, 0, -1):
    print(n)
```

It prints 10 down to 1 and never says 0. `range` stops one short of its second number. Is that wrong? It depends on what you meant, and you did not say. A loop that runs one pass too many or one too few has a name: off-by-one. It is one of the most common mistakes in programming, and it lives at the edges. Check the first pass and the last pass of whatever you were given. Write entry three in the verification log: what you asked, where it stopped, and where you meant it to stop.

---

## Carry the question

For the rest of today, carry this one:

**Where in your day do you do the same thing with a small change each time — and could you say the rule?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 4 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Ostinato, the section on ground bass](https://en.wikipedia.org/wiki/Ostinato#Ground_bass:_Late_Renaissance_and_Baroque), on Wikipedia. Ostinato is Italian for stubborn. Read how Baroque composers built whole pieces on a bass line that refuses to change. Pachelbel's Canon is one of the examples.

**Hear the other half.** [Steve Reich and Wolfram Winkel, *Clapping Music*](https://www.youtube.com/watch?v=hH1j06bMHDQ). Two people clap one pattern. One of them keeps shifting it ahead by a single note until the two line up once more. Reich wrote it in 1972. It is a loop with a moving start.

**Ask someone.** Ask a musician: *"What's the longest you've ever played the same thing over and over, and what changed?"* Listen for what they say changed. It is almost never the notes.
