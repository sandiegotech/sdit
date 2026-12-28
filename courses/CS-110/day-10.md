---
id: cs110-day-10
title: "Day 10 — Pairs of Things"
day: 10
course: CS 110 — Programming Fundamentals
question: "What pair do you look up more than once a day — and where is the key kept?"
ai_mode: mode-2
---

# Day 10 — Pairs of Things

Ten minutes on the page. One stone, one lookup, the first version of your made thing. Mode 2: tools open, every line verified.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Rosetta_Stone.JPG/1280px-Rosetta_Stone.JPG" alt="A dark grey slab of stone with a broken top and broken corners, its face covered edge to edge in fine carved writing in three bands: picture signs at the top, a flowing script in the middle, Greek letters at the bottom" loading="lazy" />
  <figcaption><strong>The Rosetta Stone.</strong> A decree of Egyptian priests for King Ptolemy V, carved in 196 BC, 112.3 cm high. British Museum. Photograph by Hans Hillewaert, 2007, Wikimedia Commons, CC BY-SA 4.0.</figcaption>
</figure>

One decree, carved three times: in hieroglyphs at the top, in Demotic, the everyday Egyptian script, in the middle, and in Greek at the bottom. When the Stone was found in 1799, scholars could read the Greek and nobody could read the hieroglyphs. The Greek names the king. In the top band a few signs sit inside an oval ring. Thomas Young matched the ring to the name.

---

## One idea

Some data is not a list but a lookup: you ask by name, not by place.

That is how the Stone was opened. Nobody asked for the fortieth sign. They asked which signs go with *Ptolemy*. A name on one side, the thing that goes with it on the other: a pair.

A Python dictionary holds pairs, in curly brackets. The name is called the key, and what goes with it is the value:

```python
ships = {"Odysseus": 12, "Agamemnon": 100, "Achilles": 50}

print(ships["Achilles"])
```

It prints `50`. The machine does not count along to a place. It is handed a key and gives back the value. Hand it a key that is not there, `ships["Hector"]`, and it stops: `KeyError: 'Hector'`. The catalog calls the dictionary a data structure, the second after Day 9's list.

**A table of the work.** A record of a made thing is a dictionary too:

```python
made = {
    "what": "task filter",
    "when": "2027-01-25",
    "where": "CS-110/day05.py",
    "showed": "a loop and a branch",
}
```

Four fields: what, when, where it is, what it showed. The same four every time. Put one record on each row of a spreadsheet, or save a list of them as a CSV file, and you have the smallest database there is. Your Portfolio reads one like it. Start yours today: one row for each thing you have made this semester, in any course.

Today is also the Day 10 build: the first version of your made thing. Open the assistant and direct it. The program reads real data of yours, Day 9's file or a larger one, into lists and dictionaries. The assistant sees the shape of that data, never the data: show it three invented lines. It is divided into named functions. It prints one true thing you did not know before you ran it: an amount by category, a count by sender. Read every line and mark the ones the assistant wrote. Find two places where it was wrong. Those are entries nine and ten in the verification log. Then give the program its own row in the table.

---

## Carry the question

For the rest of today, carry this one:

**What pair do you look up more than once a day — and where is the key kept?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 10 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Rosetta Stone, the section "Reading the Rosetta Stone"](https://en.wikipedia.org/wiki/Rosetta_Stone#Reading_the_Rosetta_Stone), on Wikipedia. The Greek was translated in full by 1803. The hieroglyphs took until 1822, when Jean-François Champollion announced an alphabet built from royal names: Ptolemy on the Stone, Cleopatra on an obelisk. Count the years between the two dates. That is the price of a missing key.

**Watch the other half.** [The Rosetta Stone and what it actually says, with Ilona Regulski](https://www.youtube.com/watch?v=klJBwnBHET8), from the British Museum's *Curator's Corner*. Everyone knows what the Stone made possible. Few people know what the decree on it says. A curator reads it.

**Ask someone.** Ask a translator, or anyone who lives in two languages: *"What's a word that doesn't map?"* Listen for what they do instead of translating it. A dictionary gives one value for each key. A language does not, and they will tell you so at length.
