---
id: math110-day-12
title: "Day 12 — The Shadow of the Pier"
day: 12
course: MATH 110 — Calculus I
question: "Find two things that change together and ask which is pulling which."
ai_mode: mode-0
---

# Day 12 — The Shadow of the Pier

Ten minutes. One pier, one tide, one equation differentiated once. Mode 0: hands only.

---

## Look

<figure class="day-figure">
  <img referrerpolicy="no-referrer" src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Scripps_Pier_La_Jolla_CA.jpg/1280px-Scripps_Pier_La_Jolla_CA.jpg" alt="A wide, wet beach under a clear sky. About twenty long-billed brown shorebirds stand on sand so flat and wet that it mirrors them. Behind them two low lines of white surf run toward the shore. Across the whole background a concrete pier stands on rows of thin pilings, with a small building and a crane at its seaward end on the left" loading="lazy" />
  <figcaption><strong>Scripps Pier from La Jolla Shores.</strong> Photograph by Mkeipper, morning of 17 January 2009, CC BY-SA 3.0. The birds are marbled godwits. The sand under them is nearly level, so it holds a film of water.</figcaption>
</figure>

Two edges on this beach never stop moving. The water's edge travels up and down the sand with the tide. The edge of every shadow, the pier's and your own, travels with the sun. Neither moves by itself. Each is pulled by something else, and you can say how hard.

---

## One idea

Start with the water. The tide is the level of the sea, which rises and falls about twice a day. Call that level $h$. Call the distance of the water's edge up the beach $x$. This sand is nearly flat. Say it rises 1 metre for every 50 metres you walk inland. Then one equation ties the two together:

$$h = \frac{x}{50}$$

Both sides change as time passes. Differentiate both sides with respect to time, once:

$$\frac{dh}{dt} = \frac{1}{50}\,\frac{dx}{dt}$$

That is all of it. Say the tide is rising 30 centimetres an hour. Then the water's edge climbs the sand 50 times as fast: 15 metres an hour, 25 centimetres a minute. On a steep beach the same tide hardly moves the edge. The slope of the sand is a gear ratio, and Day 7 already gave you the rule. Rates in a chain multiply.

The catalog for Calculus I calls these related rates. The method is always the same. Name the two things that change. Write the one equation that ties them. Differentiate it once with respect to time. Put the numbers in last, because a number put in early is a constant, and a constant has no rate.

Now the shadow. Stand on the sand, 1.7 metres tall, with the sun at an angle $\theta$ above the horizon. Your shadow has length $s = 1.7 / \tan\theta$. With the sun at 30 degrees, one degree lower adds 12 centimetres of shadow. With the sun at 10 degrees, one degree lower adds more than a metre. Suppose the sun sinks steadily. The shadow does not lengthen steadily. Differentiate once and you can see why:

$$\frac{ds}{dt} = -\frac{1.7}{\sin^2\theta}\,\frac{d\theta}{dt}$$

The gear ratio is no longer fixed. It grows as the sun gets low. That is why shadows race at the end of the day.

The equation ties two rates together. It does not say which one is the cause. You do. One related-rates problem, set up from words, is on the second unassisted sitting, which follows Day 14.

---

## Carry the question

For the rest of today, carry this one:

**Find two things that change together and ask which is pulling which.**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 12 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [*Calculus Made Easy*](https://www.gutenberg.org/ebooks/33283), chapter 10, "Geometrical Meaning of Differentiation." Thompson shows that the ratio of the two small steps is the slope of the curve at a point. Then turn back to chapter 3, "On Relative Growings," for a ladder against a wall. Pull its foot out by one inch and he works out how far the top comes down.

**Watch the other half.** Open the [NOAA tide predictions for La Jolla](https://tidesandcurrents.noaa.gov/noaatidepredictions.html?id=9410230), station 9410230, and find an hour when the tide is rising. Go to La Jolla Shores for that hour. Push a stick into the sand at the water's edge every ten minutes. The table gives you the rise. The sticks give you the climb. Divide one by the other and you have measured the slope of the beach.

**Ask someone.** Ask a lifeguard: *"How fast does the water come up the sand on a big tide?"* Listen for a distance and a time, and for where on the beach it is fastest. It will be the flattest part.
