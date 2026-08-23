# Fingerprints

Every site you build with **scrollcraft** gets one row here, appended after it
ships. The registry exists so your next build can prove it is a different page
rather than a re-skin of one you already made.

This file is **yours**. It starts empty on purpose: the gate is about not
repeating *yourself*, so it has nothing to say until you have built something.

The rules and the gate live in the skill's
`references/uniqueness.md`. Short version:

**A new build must differ from EVERY row below on at least 4 of the 6
dimensions.** Four against each row individually, not four on average across the
table. If a planned build fails, change the plan. Never edit a row to make room
for it.

The six dimensions are: **grammar**, **nav treatment**, **hero device**,
**act-sequence shape**, **close pattern**, **signature move**.

Dimension 6 is free, because a signature move is unique by definition. So the
gate really asks for three more out of the remaining five, and a build that
changes only grammar and world will fail it.

---

## The registry

| Build | Grammar | Nav treatment | Hero device | Act-sequence shape | Close pattern | Signature move | World | Port |
|---|---|---|---|---|---|---|---|---|
| camp-clock (FightCamp) | Live surface | App chrome: a fixed status bar of live readouts, plus a phase rail that is the section index and jumps | The surface already in a state: a session log with no plan attached to it | flow, pin, reveal, pan, flow, pin (peak), flow, pin. 8 acts, 13.5vh, zero scrub | A real input beside a run record of the cut the visitor just drove, footer inside the pinned stage | The cut clock: scroll velocity is the cut rate, integrated over the path actually driven, and you can miss weight | Dense instrument. Off-black, one orange, no photography | `/experience/`, a static page inside a Next.js app |

*(first row. It shares nothing with anything, because there was nothing to share
with; from here on this table is the constraint.)*

---

## What is taken

Add a bullet here whenever a build claims something a later build should avoid
reusing: a grammar, a nav treatment, a close pattern, a signature move, an
act-count-and-length band. The shared columns are what the next build inherits
as a constraint, so writing them down is the whole point.

- **Live surface** as a grammar, with app chrome standing in for nav.
- **A status bar of live readouts** as the persistent chrome.
- **A first screen that is a log with an empty state** rather than a title.
- **A close that pairs a real input with a record of what the visitor just did.**
- **Scroll velocity as a physical rate** (the cut clock). Any later build that
  maps velocity to a quantity is repeating this, whatever the quantity is.
- **The 8 acts at 13.5vh band**, and the flow/pin/reveal/pan/flow/pin/flow/pin
  order.
- **Dense instrument with a single orange on off-black.**

---

## Appending a row

After shipping, add one line to the table and one bullet to **What is taken** if
the build claimed something new. Fill every column. Say what the build shares
with existing rows.

Rows are append-only. A build that has been superseded stays in the table,
because the space it occupies is still occupied.

---

## Worked example

The skill's author kept a registry of twelve builds across eight page grammars.
If you want to see what a filled-in table looks like, and which shapes tend to
collide, read `EXAMPLES.md` in the scrollcraft repository. Treat it as
illustration only: those rows are somebody else's builds and they do **not**
constrain yours.
