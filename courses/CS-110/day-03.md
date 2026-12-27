---
id: cs110-day-03
title: "Day 03 — A Name for a Thing"
day: 3
course: CS 110 — Programming Fundamentals
question: "What do you keep track of in your head that deserves a label and a box?"
ai_mode: mode-1
---

# Day 03 — A Name for a Thing

Ten minutes on the page. One clay tablet, five names, two changes. Mode 1: you write, the assistant only checks.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Early_writing_tablet_recording_the_allocation_of_beer.jpg/1280px-Early_writing_tablet_recording_the_allocation_of_beer.jpg" alt="A small tan clay tablet divided by scratched lines into boxes; each box holds a few drawn signs, among them a jar with a pointed base, beside round and crescent-shaped dents" loading="lazy" />
  <figcaption><strong>A record of beer.</strong> Clay tablet, probably southern Iraq, 3100–3000 BC, 9.4 cm on its long side. British Museum. Photograph by BabelStone, 2012, Wikimedia Commons, CC BY-SA 3.0.</figcaption>
</figure>

This fits in your palm. It is among the oldest writing there is, and it is not a poem or a prayer. It is a record of beer handed out as rations. Look at the boxes scratched into the clay. The jar with the pointed base is the sign for beer. The round dents beside it are the amount. One box, one sign, one quantity.

---

## One idea

Writing began as a label on a quantity. Nobody on this tablet is telling a story. Someone needed to remember how much, of what, and could not afford to hold it in their head. So they drew a box, put a sign in it, and pressed in a number.

A variable is that box. It has a label, and it holds one thing. The thing can change while the label stays. Tomorrow's tablet has the same jar sign and a different count.

Here is a day, written the way the clay would write it:

```python
coffees = 2
tide = "low at 14:10"
tasks_left = 5
hours_slept = 6.5
surfed = False

coffees = coffees + 1
tasks_left = tasks_left - 1

print(coffees, tasks_left)
```

It prints `3 4`. Read the first five lines as five boxes. The label is on the left, and the `=` means "put this in the box." It does not mean "equals." That is why `coffees = coffees + 1` is not nonsense. It says: look in the box, add one, put the result back. The label never moved.

Notice the boxes do not all hold the same kind of thing. Two hold whole numbers, one holds text, one holds a number with a fraction, one holds a yes or a no. The scribe had this too: a jar is not a head, and you do not add them. The catalog calls today's subject variables and types. The clay calls it bookkeeping.

Now write yours, by hand, with the assistant closed. Five things about your day, each with a name you would say out loud. Then change two of them and print them. Run it the way you ran Day 2's three lines. Before you run it, say what it will print.

Then open the assistant and ask one question: what kind of thing does each of my boxes hold? Check its answer against your own. Write entry two in the verification log: what you asked, what came back, and whether it was true.

---

## Carry the question

For the rest of today, carry this one:

**What do you keep track of in your head that deserves a label and a box?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 3 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Cuneiform, the History section](https://en.wikipedia.org/wiki/Cuneiform#History), on Wikipedia. Before tablets there were clay tokens: small clay shapes that stood for sheep or jars, sealed inside a clay ball. Read how the tokens became marks. It is the same move you made today, from the thing to its label.

**Watch the other half.** [How to write cuneiform, with Irving Finkel](https://www.youtube.com/watch?v=XVmsfL5LG90), from the British Museum. A curator presses signs into clay with a plain stick and shows how little the tool needs to be. Watch his hands, not the script.

**Ask someone.** Ask someone who runs a small business: *"What's the one number you check every morning?"* Listen for the name they give it. A number somebody checks every day always has a name, and the name is older than any software they keep it in.
