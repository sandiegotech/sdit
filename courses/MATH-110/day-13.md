---
id: math110-day-13
title: "Day 13 — Somewhere You Went Exactly Average"
day: 13
course: MATH 110 — Calculus I
question: "Predict something one hour ahead using only how fast it is changing now, and check."
ai_mode: mode-0
---

# Day 13 — Somewhere You Went Exactly Average

Ten minutes. Two cameras, one promise, and your own data. Mode 0: hands only.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Mittelwertsatz3.svg/1280px-Mittelwertsatz3.svg.png" alt="A smooth black curve rises from a dot at the lower left, bends over near the top, and comes down a little to a dot at the right. A dotted straight line joins the two dots. A second dotted line, parallel to the first, just touches the curve at a blue dot on its way up. The two end dots carry the labels f(a) and f(b), and a short formula in blue points at the blue dot" loading="lazy" />
  <figcaption><strong>Two parallel lines.</strong> Diagram by Wikimedia Commons user Who2010, 2016, CC BY-SA 4.0. The lower dotted line joins the start of the curve to its finish. The upper one touches the curve at a single point and has the same slope. The blue formula says the same thing in symbols.</figcaption>
</figure>

Read the curve as a drive: time runs to the right, distance runs upward. The lower line is the whole trip, start to finish. The upper line is one instant of it.

---

## One idea

Two cameras stand 2 kilometres apart on a road. Neither one measures speed. Each records only the time you pass. You pass the second 60 seconds after the first, so your average was 120 kilometres an hour. No camera saw you doing 120. You were still doing it, at some instant.

Here is why. If the needle had stayed below 120 the whole way, you would have covered less than 2 kilometres. If it had stayed above, you would have arrived early. So it was below at one moment and above at another, or on 120 throughout. A needle does not jump. To get from below to above it passes through 120.

In the picture, the slope of the lower line is the average. The upper line is a tangent, the line Day 4 found by zooming in, and it is parallel. The catalog for Calculus I calls this the Mean Value Theorem: over any smooth stretch, at some instant the rate equals the average rate.

Its small cousin runs the other way. The theorem takes a stretch and finds an instant. Linear approximation takes an instant and predicts a stretch. The tide stands at 1.0 metre and is rising 0.3 metres an hour, so in twenty minutes it will be near 1.1. Trust the line a little way only. The curve bends and the line does not.

Today the modeling of your motion study starts. Take the motion you chose on Day 10 and plot its position against time, frame by frame.

Find the velocity twice. First from the numbers: the gap between two neighbouring frames, divided by the time between them. That is an average, and the theorem promises it was the true velocity at some instant between those frames. Do the same to the velocities and you have acceleration.

Then fit a function you know to the points: a parabola for a throw, a sine for a swing, a dying exponential for a fade. Adjust its numbers by hand until the curve runs close to your points. It will not touch them all. Note the point it misses by most. Differentiate it with the rules.

Last, mark what your motion has, on the data and on the graph: the greatest speed, the turning point, and the inflection Day 11 promised. Check both ends of your recording; the greatest speed is often there. A throw has no inflection, and a fade never turns. Where one is missing, say why.

---

## Carry the question

For the rest of today, carry this one:

**Predict something one hour ahead using only how fast it is changing now, and check.**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 13 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [*Calculus Made Easy*](https://www.gutenberg.org/ebooks/33283), chapter 8, "When Time Varies." A train leaves London at 7 o'clock and reaches Liverpool, 200 miles away, at 11. Thompson takes its average and then asks what it was doing in between. He goes on to write velocity and acceleration as the first and second derivatives of distance, which is today's work on your study.

**Watch the other half.** [Implicit differentiation, what's going on here?](https://www.youtube.com/watch?v=qb40J4N1fa4), chapter 6 of 3Blue1Brown's *Essence of Calculus*. A tangent to a circle, then a ladder sliding down a wall. It is Day 12's related rates again, drawn as two small nudges that have to agree.

**Ask someone.** Ask a weather forecaster or a nurse: *"How far ahead do you trust a trend line?"* Listen for a length of time, and for what they check before they trust it further.
