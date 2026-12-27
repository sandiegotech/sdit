---
id: phys110-day-14
title: "Day 14 — Predicted and Observed"
day: 14
course: PHYS 110 — Mechanics
question: "Measure one thing ten times today and ask why the answers differ."
ai_mode: mode-0
---

# Day 14 — Predicted and Observed

Ten minutes on the page. One tide gauge, three readings, one honest number. Mode 0: hands only.

---

## Read

A gauge on Scripps Pier in La Jolla measures the height of the sea every six minutes. NOAA publishes each reading beside the height it predicted in advance. These are three rows from Christmas Day, 2026.

> NOAA station 9410230, La Jolla, 25 December 2026. Heights in meters above the average of the lowest daily tides. Preliminary data.
>
> 02:48, low tide: predicted 0.593, observed 0.885, scatter 0.044
>
> 09:06, high tide: predicted 2.118, observed 2.385, scatter 0.045
>
> 23:06, high tide: predicted 1.189, observed 1.431, scatter 0.094

Read across one row. The prediction is a single clean number. The observation is a different number, and it comes with a third: how much the water moved while the gauge watched. That third number is today's subject.

---

## One idea

Every measured number has an uncertainty, and it comes from somewhere you can name.

Start with the scatter. The gauge samples the surface once a second and averages. Waves pass, so the samples disagree, and the gauge reports how far they spread. At 09:06 the spread was 0.045 meters. The gauge still prints 2.385. The third decimal is finer than the sea was. An honest reading is 2.39, give or take 0.05.

Now the gap. Observed minus predicted is 0.29, 0.27 and 0.24 meters. All three are high, and all three are well beyond the scatter. Scatter falls on both sides of a true value. This does not. It is an offset, and an offset has a cause. The prediction is built from the Moon and the Sun alone. It knows nothing of wind, air pressure or warm water, and for three days every reading stood 0.16 to 0.30 meters above it.

So a difference between predicted and observed can be two things. If it is inside the scatter, the data cannot tell it from zero. If it is outside, something real is pushing, and you go and find it. The catalog lists this as measurement and uncertainty, the laboratory half of the course.

Today is the replication lab. Do one of two things. Open the station's plot for the last two days and repeat the table above with your own rows. Or drop a ball from a measured 2 meters and time it ten times. The fall should take $\sqrt{2h/g}$, about 0.63 seconds. Your ten times will not agree. Write

$$t = \text{mean} \pm \text{spread}$$

with the spread as the typical distance of a reading from the mean. Then say whether 0.63 lies inside it. If not, look for the offset. A thumb on a stopwatch is late.

Then audit your own analysis. Beside every measured number in the notebook, write how far off it could be and why: the tape, the blur of one frame, the time between frames, a guessed mass. Cut each result back to the digits that survive.

The second unassisted sitting follows this day. Tools closed. A momentum problem, a torque and angular-momentum problem, and one measurement to read with its uncertainty.

---

## Carry the question

For the rest of today, carry this one:

**Measure one thing ten times today and ask why the answers differ.**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 14 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** Barry Taylor and Chris Kuyatt, [*Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results*, section 1, Introduction](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-1-introduction) (NIST Technical Note 1297, 1994 edition; public domain). Four short paragraphs. In 1977 the international committee on weights and measures asked for one agreed way to state uncertainty. Laboratories had been stating it in different ways.

**Watch the other half.** [3Blue1Brown, "Why π is in the normal distribution (beyond integral tricks)"](https://www.youtube.com/watch?v=cy8r7WSuT1I). Ten timings pile up around their mean in a shape like a bell. This film asks why a circle's number appears in the formula for that shape. It is a preview of the statistics course, and you can stop when it gets ahead of you.

**Ask someone.** Ask a surveyor, a nurse or a machinist: *"How do you know when a measurement is good enough?"* Listen for a number with a tolerance attached, and for what they do when a reading falls outside it. Then open [the live plot for the La Jolla gauge](https://tidesandcurrents.noaa.gov/waterlevels.html?id=9410230) and ask yourself the same thing.
