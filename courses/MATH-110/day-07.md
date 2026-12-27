---
id: math110-day-07
title: "Day 07 — Gears Inside Gears"
day: 7
course: MATH 110 — Calculus I
question: "Find a chain of three “depends on” in your day and ask how fast the end moves when the start moves."
ai_mode: mode-0
---

# Day 07 — Gears Inside Gears

Sixteen minutes of video, one bicycle, one question. Mode 0: hands only.

---

## Watch

Before you press play, picture a bicycle. Your feet turn the pedals. The pedals turn the back wheel through a chain and two toothed gears. The wheel rolls along the ground. Three things move, and each one moves only because the one before it did.

<div class="lesson-embed"><iframe src="https://www.youtube-nocookie.com/embed/YG15m2VwSjA" title="3Blue1Brown — Visualizing the chain rule and product rule" allowfullscreen loading="lazy"></iframe></div>

Grant Sanderson builds complicated functions out of simple ones in three ways: adding them, multiplying them, and putting one inside another. Watch the third most closely. He draws three number lines, nudges the top one, and follows the nudge down. That is the bicycle.

---

## One idea

Put numbers on it. The front gear has 44 teeth and the back gear has 22, so one turn of the pedals is two turns of the wheel. The wheel is about 2 metres around, so one turn of the wheel is 2 metres of ground. How much ground is one turn of the pedals? Two times two: 4 metres.

You multiplied. You did not add. Each link in the chain is a rate, so much of this for each one of that, and rates in a chain multiply. Change either gear and the answer changes in proportion.

A bicycle's ratios are fixed. Most chains in the world are not. On Day 5 a square of side $s$ gained area at a rate of $2s$, a ratio that grows as the square does. Day 4 already dealt with that: zoom in on any curve and it behaves like a straight line, with one slope at that point. Zoomed in, every link is a gear with a fixed ratio for that instant. So you multiply the ratios, each one read where you are right now.

Try it. A square's side grows 3 centimetres every second. Area changes $2s$ for each unit of side. Side changes 3 for each second. So area changes $2s \times 3 = 6s$ for each second. When the side is 10 centimetres, the square gains 60 square centimetres a second.

Thompson's $dx$ from Day 5, the little bit, lets you write the bicycle in one line. Call a little pedal turn $dp$, the little wheel turn it causes $dw$, and the little piece of ground $dg$:

$$\frac{dg}{dp} = \frac{dg}{dw} \times \frac{dw}{dp}$$

The catalog for Calculus I calls this the chain rule. It has a sibling in the video, the product rule, which is Day 5's strips drawn on a rectangle. Both do the same job. They let you differentiate something built from parts when you know the parts.

---

## Carry the question

For the rest of today, carry this one:

**Find a chain of three “depends on” in your day and ask how fast the end moves when the start moves.**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 7 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [*Calculus Made Easy*](https://www.gutenberg.org/ebooks/33283), chapter 9, "Introducing a Useful Dodge." When an expression is too tangled to differentiate directly, Thompson gives the tangled part a name of its own, the letter $u$. Then he differentiates twice and multiplies. His $u$ is the wheel.

**Watch your own gears.** Turn a bicycle upside down and stick a piece of tape on the back tyre. Turn the pedals once, slowly, by hand, and count how many times the tape comes round. The cassette is the stack of toothed gears on the back wheel. Shift the chain to a different one and count again.

**Ask someone.** Ask a cyclist or a bicycle mechanic: *"How do you pick a gear for a hill, in numbers?"* Listen for two tooth counts, one divided by the other. That is a rate, and they chose it for the slope.
