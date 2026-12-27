---
id: cs110-day-06
title: "Day 06 — Give the Move a Name"
day: 6
course: CS 110 — Programming Fundamentals
question: "What do you do that you've never named — and what would you call it?"
ai_mode: mode-1
---

# Day 06 — Give the Move a Name

Ten minutes on the page. Two recipes, one name, one function of your own. Mode 1: you write, the assistant only suggests.

---

## Read

> **Boiled Macaroni**<br />
> ¾ cup macaroni broken in inch pieces<br />
> 2 quarts boiling water<br />
> 1 tablespoon salt<br />
> ½ cup cream
>
> Cook macaroni in boiling salted water twenty minutes or until soft, drain in strainer, pour over it cold water to prevent pieces from adhering; add cream, reheat, and season with salt.
>
> **Macaroni with White Sauce**<br />
> ¾ cup macaroni broken in inch pieces<br />
> 2 quarts boiling water<br />
> 1 tablespoon salt<br />
> 1½ cups White Sauce
>
> Cook as for Boiled Macaroni, and reheat in White Sauce.

Fannie Merritt Farmer, [*The Boston Cooking-School Cook Book*](/courses/CS-110/resources/boston-cooking-school-cook-book.txt), first published in 1896. Read the second recipe again. Its whole method is one sentence, and the sentence holds no cooking. It holds two names.

---

## One idea

A function is a set of steps with a name. Once it has the name, you never write the steps again. You say the name.

Farmer wrote out how to boil macaroni once. One recipe later she needs it again, and she does not repeat it. "Cook as for Boiled Macaroni" stands in for the whole paragraph. White Sauce is a second name, with steps of its own.

A recipe has four parts: a name, the things you hand it, the steps, and the thing that comes back. Here is Day 5's decision with the same four:

```python
def due_today(task):
    return "today" in task

tasks = ["call home today", "taxes friday", "wax the board today"]

for task in tasks:
    if due_today(task):
        print(task)
```

It prints Day 5's two lines: `call home today` and `wax the board today`. `def` gives the steps a name. The `task` in brackets is what you hand in, called a parameter. `return` is what comes back: yes or no. Further down, `due_today(task)` is the program saying the name. Read the `if` line aloud: it is nearly a sentence. The catalog calls this defining and calling a function.

Write yours by hand, with the assistant closed. Open your Day 5 program and find the decision: the question its `if` asks. Pull that question out into a function. Give it a name you would say out loud. Run it the way you ran Day 2's three lines. It should print exactly what it printed before.

Then open the assistant, show it your function, and ask for five other names. Reject the vague ones. `check`, `process` and `handle` fit every function ever written. A good name tells you what comes back. Write entry six in the verification log: the names it offered, the one you kept, and why the others failed.

---

## Carry the question

For the rest of today, carry this one:

**What do you do that you've never named — and what would you call it?**

Answer in a line or a page, or not at all. What you write is kept in your Notebook.

<!-- sdit:answer -->

That's it. **Day 6 is done.**

---

## If you're still curious

Three doors. Open one, or none — they'll be here tomorrow too.

**Read the real thing.** [Defining Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions), section 4.8 of the official Python tutorial, free at docs.python.org. Read the first example, `fib`, and find the name, the parameter, and the steps. It prints and hands nothing back. A little further down, `fib2` returns a list. That difference is the one to notice.

**Watch the other half.** [Julia Child, "The French Omlette"](https://www.pbs.org/video/the-french-omlette-llslnf), an episode of *The French Chef*, twenty-nine minutes, on the PBS site under that spelling. Do not watch for the recipe. Watch for every move she gives a name to as her hands make it, and count them.

**Ask someone.** Ask a cook: *"What's a move you do in the kitchen that has a name only in your head?"* Listen for how fast the name comes. They have been saying it to themselves for years.
