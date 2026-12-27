---
id: math110-day-05
title: "Day 05 — A Square Grows by a Strip"
day: 5
course: MATH 110 — Calculus I
question: "Find a shape in the world and ask: if it grew a little, which part would be new?"
ai_mode: mode-0
---

# Day 05 — A Square Grows by a Strip

Ten minutes. One square, two strips, one rule. Mode 0: hands only.

---

## Read

Lay a square floor of small tiles, 100 tiles on a side. That is 10,000 tiles. Now make it one tile bigger each way, 101 on a side, and count what you had to add. One strip of 100 along the top. One strip of 100 down the side. One tile in the corner. Silvanus Thompson ran the same count in 1910, in chapter 4 of *Calculus Made Easy*:

> "Suppose $x=100$ and $\therefore y=10{,}000$. Then let $x$ grow till it becomes $101$ (that is, let $dx=1$). Then the enlarged $y$ will be $101 \times 101 = 10{,}201$."

His $x$ is the side. His $y$ is the area. His $dx$ is the little bit the side grew: one tile. The floor gained 201 tiles, two strips and a corner. Then he hears your objection before you make it:

> "But, you will say, we neglected a whole unit.
>
> Well, try again, making $dx$ a still smaller bit."

---

## One idea

The corner is the part to watch. Grow the side by one tile and the corner is 1 tile against 200 in the strips. Grow it by a tenth of a tile and the strips hold 20 tiles of area while the corner holds a hundredth of one. Shrink the growth again and the corner shrinks faster than the strips do. In the limit the corner is gone and only the strips are left.

So the new area is two strips, each as long as the side and as thin as the growth. Divide the new area by the growth and you have a rate: two times the side. In symbols, the derivative of $x^2$ is $2x$. A square of side 100 gains area 200 times as fast as its side grows. A square of side 3 gains it 6 times as fast. Bigger squares grow faster because their strips are longer.

The catalog for Calculus I calls this the power rule, and you did not memorize it. You drew it. Do the same with a cube and three thin slabs appear, one on each of three faces: the derivative of $x^3$ is $3x^2$. Set two shapes side by side, grow both, and the new parts add. That is the sum rule.

The rules for derivatives are not new ideas. Each one is a shortcut for a zoom you have already done once by hand, written down so you never have to draw the strip again. In this course you draw the strip first.

---

## Carry the question

For the rest of today, carry this one:

**Find a shape in the world and ask: if it grew a little, which part would be new?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 5 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [*Calculus Made Easy*](https://www.gutenberg.org/ebooks/33283), chapters 5 and 6: "Next Stage. What to do with Constants" and "Sums, Differences, Products and Quotients." The same sliver, applied to every way two quantities can be combined. Thompson's own drawing of the growing square is in chapter 2, figures 1 to 3.

**Watch the other half.** [Derivative formulas through geometry](https://www.youtube.com/watch?v=S0_qX4VJhMQ), chapter 3 of 3Blue1Brown's *Essence of Calculus*, eighteen minutes. The square and the cube, drawn and animated, with the strips in colour.

**Ask someone.** A shaper carves a surfboard out of a foam block called a blank. Ask a shaper or a carpenter: *"When you take a pass off a blank, how much volume did you remove, and how do you know?"* Listen for length times width times a thin depth. That is a strip.
