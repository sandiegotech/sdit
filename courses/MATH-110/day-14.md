---
id: math110-day-14
title: "Day 14 — The Glide"
day: 14
course: MATH 110 — Calculus I
question: "Pick one thing you want the most of and ask: the most of what, exactly, and against what constraint?"
ai_mode: mode-0
---

# Day 14 — The Glide

Ten minutes. One cliff, one wing, two different best speeds. Mode 0: hands only.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Torrey_Pines_Glider_Port_074.jpg/1280px-Torrey_Pines_Glider_Port_074.jpg" alt="A view along a coast from the top of high sandstone cliffs. On the left the sea breaks in long white lines on a wide beach dotted with small figures. On the right the pale cliffs rise steeply and run into the distance. In the sky at the upper right two curved yellow and white fabric wings hang in the air, each with a pilot suspended beneath it" loading="lazy" />
  <figcaption><strong>Two wings over the cliffs at Torrey Pines.</strong> Photograph by Dirk DBQ, 24 May 2009, CC BY 2.0. Each wing is a paraglider: a fabric wing with no engine, and a pilot hanging under it on lines.</figcaption>
</figure>

Wind from the sea meets the cliff and is turned upward. The pilots stay in that rising air. Away from it a glider only comes down, and the pilot chooses how.

---

## One idea

A glider trades height for distance. The pilot's main control is airspeed. Fly slowly and the wing has to work hard to hold you up. Fly fast and the air drags on everything. Both cost height.

Set it up from nothing. The variable is the airspeed $v$, in metres a second. The thing it controls is the sink rate $w$, the height lost each second. A simple model of one wing:

$$w = \frac{6}{v} + \frac{v^3}{2048}$$

The first term is large when you are slow. The second is large when you are fast.

Now the pilot wants the most. The most of what?

The most time in the air means the least sink. Set the derivative of $w$ to zero: $-6/v^2 + 3v^2/2048 = 0$. That gives $v = 8$, sinking 1.0 metre a second.

The most distance is a different function. Each metre of height buys $v/w$ metres forward. That is greatest where $w/v = 6/v^2 + v^2/2048$ is least. Its derivative is zero at $v \approx 10.5$. There each metre of height buys 9.2 metres forward. At 8 it buys only 8.

So there are two best speeds, about 2.5 metres a second apart. They are different maxima of different functions. Pilots call them minimum sink and best glide.

One step is left. This wing cannot fly below 6 or above 15. That is the constraint, and the ends of the range are candidates too. At 6 a metre of height buys 5.4 metres forward. At 15 it buys 7.3. Both are worse than 9.2, so the answer stands. Sometimes an end wins.

The catalog for Calculus I calls this applied optimization. It is five moves: the variable, the constraint, the function, the derivative set to zero, the ends checked. Day 10 gave you the fourth. The other four are judgment.

The second unassisted sitting follows this day. Tools closed. One optimization problem and one related-rates problem, each given in words. You set each one up, solve it, and check the ends. Setup is examined unaided because it is the judgment this course is for.

---

## Carry the question

For the rest of today, carry this one:

**Pick one thing you want the most of and ask: the most of what, exactly, and against what constraint?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 14 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [*Calculus Made Easy*](https://www.gutenberg.org/ebooks/33283), chapter 11, "Maxima and Minima," again and slowly. Start at "Further Examples," where one curve has both a maximum and a minimum. Then work the exercises at the end of the chapter with the book closed. That is the sitting, rehearsed.

**Watch the other half.** Go to the [Torrey Pines Gliderport](https://www.flytorrey.com/) on an afternoon when the wind comes from the west. Follow one wing for ten minutes. Watch where it flies slowly and where it speeds up. Slow is for staying in the rising air. Faster is for going somewhere.

**Ask someone.** Ask a pilot: *"What is best glide, and how do you feel it?"* Listen for the wind in the ears and the pull in the hands. Few of them will give you a number.
