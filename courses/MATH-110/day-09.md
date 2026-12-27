---
id: math110-day-09
title: "Day 09 — Half of What's Left"
day: 9
course: MATH 110 — Calculus I
question: "Find one thing today that loses a fixed fraction, not a fixed amount, each hour."
ai_mode: mode-0
---

# Day 09 — Half of What's Left

Fourteen minutes of video, one fading cymbal, one number. Mode 0: hands only.

---

## Watch

Before you press play, strike something that rings: a cymbal, a glass, a pot lid. Listen to it fade. It drops quickly at first, then slowly, and you cannot say when it stopped.

<div class="lesson-embed"><iframe src="https://www.youtube-nocookie.com/embed/m2MIpDrF7Es" title="3Blue1Brown — What's so special about Euler's number e?" allowfullscreen loading="lazy"></iframe></div>

Grant Sanderson starts with a quantity that doubles every day and asks how fast it is growing. Watch for the moment the answer turns out to be the quantity itself, times a fixed number. Then watch him look for the one case where that fixed number is 1.

---

## One idea

Put a meter on the cymbal. Say it reads 80 when you strike it. One second later it reads 40. Then 20. Then 10.

It did not lose the same amount each second. It lost 40, then 20, then 10. It lost the same fraction: half of what was left.

So how fast it fades depends on how much is there. Loud, it fades fast. Quiet, it fades slowly. The rate of change is proportional to the amount. Day 3 met this in a dying swell, lower each hour by a share of what it was. A wetsuit on a railing dries the same way: the wetter it is, the faster it loses water.

Growth runs the same rule the other way. The video's doubling quantity is $2^t$. The more there is, the faster it grows, and its derivative is $2^t$ times a fixed number, about 0.69. Change the base and that number changes. For one base it is exactly 1. That base is 2.71828…, and it is called $e$.

So $e^t$ is the function that is its own derivative. At every moment its slope equals its height. The catalog for Calculus I calls it the exponential function.

Every other case is $e^t$ with the clock run faster, slower, or backward. Write the clock speed as $k$. Day 7's chain rule gives the derivative:

$$\frac{d}{dt}\,e^{kt} = k\,e^{kt}$$

The rate of change is $k$ times the amount. That is the cymbal. For growth $k$ is positive. For decay it is negative. The cymbal that halves each second is $80\,e^{-0.69t}$. At 3 seconds that gives 10, as the meter did.

You now have every rule this course teaches: the power and sum rules from Day 5, the product and chain rules from Day 7, sine and cosine from Day 8, and $e^t$ today.

The first unassisted sitting follows this day. Tools closed. You find one limit by zooming. You take one derivative from the definition, two frames squeezed together. Then you apply the rules by hand to functions you have not seen. The rules have to live in your hand before your hand can check what a machine gives back.

---

## Carry the question

For the rest of today, carry this one:

**Find one thing today that loses a fixed fraction, not a fixed amount, each hour.**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 9 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [*Calculus Made Easy*](https://www.gutenberg.org/ebooks/33283), chapter 14, "On true Compound Interest and the Law of Organic Growth." Thompson reaches 2.71828 by paying interest more and more often, and calls the number epsilon. Late in the chapter, under "The Die-away Curve," he writes the cooling of a hot body and the leaking away of an electric charge as the same curve.

**Hear the other half.** Strike a cymbal once, hold your phone near it, and record until you hear nothing. Open the recording in any app that draws the sound as a shape. The outline falls steeply, then levels out, and never quite touches the line. Measure how long it takes to fall to half its height. Then measure the next halving.

**Ask someone.** Ask a sound engineer: *"How long is a reverb tail, and how do you decide where it ends?"* A reverb tail is the sound that lingers in a room after the source stops. Listen for a fixed drop, not silence. They pick a level and call that the end.
