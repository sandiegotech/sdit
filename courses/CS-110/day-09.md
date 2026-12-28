---
id: cs110-day-09
title: "Day 09 — Lists of Things"
day: 9
course: CS 110 — Programming Fundamentals
question: "What list do you carry around that nobody has ever written down?"
ai_mode: mode-1
---

# Day 09 — Lists of Things

Ten minutes on the page. One fleet, one list of yours, three questions. Mode 1: you write, the assistant gets checked.

---

## Read

> So I will tell the captains of the ships, and the ships in all their number.
>
> Odysseus led the great-hearted Cephallenians, who held Ithaca and Neritum with its trembling leaves, who lived in Crocyleia and rugged Aegilips; who held Zacynthus and Samos, and the mainland too, and the shore that faces the islands. These were led by Odysseus, the equal of Zeus in counsel, and with him came twelve ships, their prows painted red.
>
> The Magnetes were led by Prothous, son of Tenthredon, who lived around the Peneus and Pelion of the trembling leaves. Swift Prothous led them, and with him came forty black ships.

Homer, *The Iliad*, Book 2, in the [Lectio edition](https://books.sandiegotech.org/iliad/book-2/). The poet stops the war to count the Greek fleet, one people at a time. These are two of his twenty-nine entries. Read them again and find the pattern: the towns, the captain, the number of ships.

---

## One idea

The oldest way to keep many things is a list: things in order, each with a place.

Homer's list is called the Catalogue of Ships. It holds 1,186 ships, and a poet recited it from memory. Order is how he kept it. The Boeotians come first and the Magnetes come last, every time, so anyone who knew the list could check a recital against it.

A Python list is the same thing with a number on each place. Here are the first five peoples:

```python
fleet = ["Boeotians", "Minyans", "Phocians", "Locrians", "Abantes"]

print(len(fleet))
print(fleet[0])
print(fleet[4])
```

It prints `5`, then `Boeotians`, then `Abantes`. `len` counts the items. The number in square brackets is the place, called the index, and it counts from 0. So the last of five is `fleet[4]`. Ask for `fleet[5]` and the machine stops: `IndexError: list index out of range`. The catalog calls a list a data structure.

Now yours, by hand, with the assistant closed. Make a plain text file of something real: your tasks, your songs, the books on your shelf. No account numbers, no one else's details. Put one item on each line, twenty lines or more, and save it as `mine.txt` beside your program. One line loads it:

```python
items = open("mine.txt").read().splitlines()
```

It opens the file, reads it, and cuts it at the end of every line. Ask the list three questions: how many, which first, which longest. The third is your Day 8 function. Write down the three answers you expect, then run it the way you ran Day 2's three lines.

Then open the assistant. Paste in the same lines, leaving out anything private, and ask the same three questions. Compare its answers with the machine's. A count made by reading is a recital, and a recital can slip. Write entry eight in the verification log: what it answered, what `len` said, and which you would trust with 1,186 ships.

---

## Carry the question

For the rest of today, carry this one:

**What list do you carry around that nobody has ever written down?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 9 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [*The Iliad*, Book 2](https://books.sandiegotech.org/iliad/book-2/), in the Lectio edition. The catalogue is the second half; it starts where the poet asks the Muses for help, because no one could hold it all. Find the entry for Protesilaus, whose men were led by him "while he lived." A list can be out of date on the day it is recited. Samuel Butler's 1898 translation of the same book is [kept with the course](/courses/CS-110/resources/iliad-book-2-butler.txt).

**Hear the other half.** [Bob Dylan, "Desolation Row"](https://en.wikipedia.org/wiki/Desolation_Row), the last song on *Highway 61 Revisited*, 1965. Eleven minutes, and nearly all of it is a list: one figure after another, each given a line or two, then the next. The recording is in copyright, so borrow or stream the album. Listen for what Homer's entries have and these do not: a count.

**Ask someone.** Ask someone who works in a warehouse or in shipping: *"What's in your head that should be in a list?"* Listen for the order they tell it in. A list held in the head still has a first item and a last one.
