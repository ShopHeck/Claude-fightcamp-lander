# BRIEF · camp-clock

**Build:** FightCamp, the experience page.
**Page lives at:** `public/experience/index.html`, served at `/experience/`.
**Interviewed:** yes, one pass, four questions (Step 0 compressed to the four
answers that changed the build). Answers recorded below as given.

---

## The interview

**1. Vibe, three to five words, plus references.**
Dense instrument. Equipment, not a brochure. References named by the choice
rather than by title: a corner readout during fight week, a training log that
argues back.

**2. The scroll journey, in their words.**
"FightCamp itself, as a second standalone experience page at /experience. It has
a real product, a real palette, and a real waitlist endpoint to close on, so the
demo is usable rather than a throwaway."

**3. The energy curve.**
Low and level for the first half. The page is a working surface, not a pitch, so
loudness is spent once. Everything quiets to a single line at ten days out, then
the peak, then two settling acts.

**4. How should someone feel, stage by stage, and the ONE moment.**
Chosen: "The cut clock. The page holds on a live weight-cut curve that redraws
under the scroll: kilos, days out, and the water-load line resolving to the exact
hour of the weigh-in. The one moment the page stops selling and shows you the
number that scares fighters."

**5. One thing this site should do that no site they have seen does.**
The cut clock, as above. Turned into the signature move below: scroll velocity
is the cut rate, so the visitor cuts the weight themselves and can fail.

**6. How far from premium-minimal.**
"Dense instrument. Information-forward: small type, high count, real readouts,
monospace where it is actually data. Keeps FightCamp's off-black and #FF6A1A but
makes the page feel like equipment rather than a brochure."

**7. One unbroken world, or distinct scenes?**
Neither, and deliberately: this is a surface, not a world. No generated media is
available in this environment (no full ffmpeg build, no `KIE_AI_API_KEY`), and
the grammar chosen needs none.

**8. What assets do they already have?**
The repository: palette (`#0A0A0B`, `#FF6A1A`), Archivo as the display face, a
live waitlist endpoint at `/api/waitlist` (Cloudflare Pages function, MailerLite
behind it), and the product's own domain vocabulary. No photography, no footage.

---

## What this is and who it is for

FightCamp is a training app for fighters running a real camp: boxing, MMA, Muay
Thai, kickboxing, BJJ. The visitor is a fighter or a coach eight weeks out from a
date, currently running camp on a notes app, a whiteboard and a group chat.

**What the visitor must believe by the end:** that the camp they are already
running has a shape, and that this is the instrument that shows it to them.

**What the visitor does next:** joins the early-access list. One label, used in
the status bar, the phase rail and the close: **Build my camp**.

---

## Grammar: live surface

The page is the product, running, with scroll driving its state. Panels compute
from session and weight arrays declared in the page; nothing is painted.

**Why the other seven lost.**
- *Filmic one-shot* and *continuous world* both need generated footage this
  environment cannot produce, and both would put a film in front of a product
  whose whole argument is "watch what it does".
- *Chaptered editorial* is for substance you read. This product is not an essay.
- *Typographic poster* was on the table and would have survived the asset
  constraint, but it forbids exactly the thing that makes the peak land: an
  instrument the visitor operates.
- *Gallery* wants a range of objects. There is one product.
- *Split stage* was the runner-up (whiteboard camp against app camp) and loses
  because the comparison is a claim about the old way, while the live surface is
  a demonstration of the new one. Also bans the pan rail the eight-week block
  needs.
- *Rhythmic cutlist* fits the sport and forbids the pin, and the peak is three
  and a half viewport-heights of held instrument. Moving that into the chrome
  would make the cut clock chrome, not the page.

**Grammar bans honoured:** no scrub anywhere, no kinetic headlines, no
spotlight, drift held to exactly two stops, no marketing chrome, no display type
over 3.4rem, no scrims, no magnetic CTA. Copy is written as labels, status
lines, empty states and a help panel.

**The honesty rule.** Every panel computes: session load is duration times
session-RPE in arbitrary units, the acute-to-chronic ratio is a real seven-day
against twenty-eight-day rolling calculation, phase totals are summed from the
same array, and the cut model integrates the visitor's own scroll. The page says
on its face, in the status bar and in the first act, that the camp is synthetic
sample data and not a real athlete.

---

## The feeling curve

Written before the acts. One line per act: the emotion, then what causes it.

```
1  Recognition   their own camp as it currently exists: 47 logged sessions, no plan attached
2  Doubt         the load accumulates under the scroll and the ratio is fine, and nothing in it says whether Saturday is too much
3  Clarity       one wipe, and the eight weeks resolve into a shape
4  Breadth       the camp travels sideways, week by week, and answers the pointer
5  Quiet         everything drops away to one status line. Ten days out
6  Dread → command   THE PEAK. The cut clock. Their scroll is the cut rate, the corridor is real, and they can miss weight
7  Competence    the library, labelled like equipment, counted from the same array
8  Readiness     a live input with a cursor in it, and the camp summary above it
```

No two adjacent acts carry the same feeling. Act 5 is the authored silence in
front of the peak: it is nearly empty on purpose and the verification pass must
not read it as dead scroll.

## The peak

> "The page went quiet, and then I cut eight kilos with my own scroll wheel and
> it told me I would have missed weight by six hundred grams."

Act 6. Largest span on the page by a clear margin (3.6 against a next-largest of
2.4), the silence of act 5 in front of it, and every bespoke line of JavaScript
in the build spent on it.

## The tell-someone sentence

> It's the site where you cut the weight yourself with the scroll wheel, and the
> clock tells you whether you would have made it.

## The signature move: the cut clock

A corridor chart of the last ten days before the weigh-in. Scroll advances the
calendar; **smoothed scroll velocity sets the cut rate**. Loss is integrated over
the visitor's actual scroll path, not read off progress, so the line drawn is the
one they drove:

- Scroll at a normal pace and the line stays inside the corridor and lands on
  70.3 kg with roughly four percent of body mass in water debt.
- Rush it and the line leaves the corridor low. Weight is made, water debt runs
  past five percent, and the verdict says so.
- Creep and the line stays high, and the weigh-in arrives with kilos left.

Scrolling back up rewinds the accumulated cut proportionally, so the instrument
is re-runnable without a reload. Coded entirely in the page against `--sc-p` and
the page's own scroll sampling. The engine is untouched.

Under `prefers-reduced-motion` the velocity term is dropped and the cut runs at
planned pace, so the instrument still resolves and still means something.

## Authored silence

Act 5 (`#quiet`) is one status line on an otherwise empty surface, roughly 0.8
viewport-heights. It is the silence before the peak, not dead scroll.

## Fingerprint gate

Registry `scrollcraft/FINGERPRINTS.md` was empty at build time: this is the first
build in this workspace, so there is no row to clear. Row appended after
shipping.

## Score

| # | Beat | Act | Device | Span | Why this one |
|---|---|---|---|---|---|
| 1 | Recognition | boot | `flow` + `in` | ~1.0 | The surface is already in a state. A reveal-on-entry is the only motion a booting panel should have |
| 2 | Doubt | load | `pin` + `count` | 2.1 | The frame holds while the load accumulates. This beat is an argument, not an image |
| 3 | Clarity | plan | `reveal` (`left`) | ~1.15 | A wipe is a change of state, and this is the beat where scattered becomes planned |
| 4 | Control | weeks | `pan` | 2.4 | Lateral travel reads as breadth. Eight weeks are a range, not a hierarchy |
| 5 | Quiet | quiet | `flow` | ~0.8 | Silence needs no device. One status line and air |
| 6 | Dread → command | cut | `pin` + bespoke | 3.6 | The peak. Pin holds the instrument while the visitor's own scroll drives it |
| 7 | Competence | library | `flow` + `in` + `count` | ~1.2 | Facts in a table, counted from the same array that drew the chart |
| 8 | Readiness | close | `pin` + real input | 1.25 | The page has been a tool for thirteen viewport-heights. It ends by handing over a field |

Device families: flow+in, pin, reveal, pan, count, plus the bespoke instrument.
Six families, none twice in a row, zero scrub acts, total ≈ 13.2 viewport-heights
across 8 acts.

---

## Verification, and what it changed

Three harness passes (desktop 1440x900, mobile 390x844, reduced motion), 47 frames
each: **no dead scroll**, and **every cue clears 4.5:1** measured on the composited
page at its worst frame. Evidence and reproduction steps in `verification/`.

The harness cannot say whether a page means anything, so the sheets were read by
eye. That is where the real defects were, and all six are fixed:

1. **The landing screen rendered at `opacity: 0`.** `data-sc-stagger` on its own is
   never observed; the engine watches `[data-sc-in]`. Every automated check passed
   on an empty first screen.
2. **Flow screens were shorter than a viewport**, so three acts handed over to a
   half empty frame. Every flow screen now holds a full viewport with its content
   centred in it.
3. **The pan rail's columns slid under a translucent phase rail** and read as a
   rendering fault. The nav ground is opaque now, and the columns are a wall
   rather than a row of small cards.
4. **The load chart had no ground at p = 0**: an empty left half for a whole
   viewport of entry. The bars sit in gauge tracks now, so the instrument exists
   before it fills. (devices.md calls this one: "ground or greet".)
5. **The close was under filled**, heading and form top left with a void beside
   them. It now carries the **run record**: the camp's own figures plus the result
   of the cut the visitor just drove, which is also what makes the ending resolve
   rather than stop.
6. **Under reduced motion the pan act stayed pinned for 2.4 viewport-heights with
   nothing moving.** The engine's floor hands a rail back as a native scroll
   region, which keeps the weeks reachable; devices.md permits a build to relay
   the rail instead, so it now unpins into a grid and shows all eight weeks at
   once.

### The feel check

Scrolled cold, one word per act, then diffed against the curve above.

| Act | Intended | Felt | Verdict |
|---|---|---|---|
| 1 import | recognition | recognition | holds |
| 2 load | doubt | doubt | holds |
| 3 plan | clarity | clarity | holds |
| 4 weeks | control | **breadth** | disagreed |
| 5 quiet | quiet | quiet | holds |
| 6 cut | dread to command | dread to command | holds, and it is clearly the peak |
| 7 library | competence | competence | holds |
| 8 join | readiness | readiness | holds |

Act 4 was the one disagreement, and the page was wrong rather than the brief: a
rail that travels on its own is something you watch. Two changes rather than a
rewrite of the line: every column now carries its share of camp load, which is a
fact the grid in act 3 cannot give you, and the columns answer the pointer. The
curve line now reads *breadth*, which is what a lateral act is actually for.

### Calibration, and the defect it found

The harness scrolls in jumps, so it always runs the instrument at maximum pace.
That leaves the question the harness cannot answer: does an ordinary hand land in
the corridor? `calibrate.mjs` drives the peak act at real wall-clock speeds to
find out. The first run, against the linear pace map:

```
 180 px/s  (13.0s through the act)  ->  71.39 kg  2.8% water  OVER BY 1086 g
 300 px/s  ( 7.8s)                  ->  70.80 kg  3.7% water  OVER BY 495 g
 450 px/s  ( 5.2s)                  ->  70.06 kg  4.8% water  ON PLAN
 700 px/s  ( 3.3s)                  ->  68.86 kg  6.6% water  AGGRESSIVE
```

**Only one speed worked, and it was faster than reading pace.** The act puts six
readouts, a corridor and a legend on screen and then failed anybody who slowed
down to look at them. The instrument was punishing attention, which is the exact
opposite of what the peak is for, and nothing in three green harness passes could
have said so.

The cause was the shape of the map, not the physiology: the corridor is narrow in
pace terms (about 0.94 to 1.06 of the plan), so a linear velocity-to-pace map
turns a small speed difference into a missed weigh-in. Pace is logarithmic in
velocity now, `1 + 0.09 * ln(v / 380)`, clamped to 0.82 and 1.22. The model, the
corridor and the drawn chart are untouched.

```
 180 px/s  (13.0s through the act)  ->  70.72 kg  3.8% water  OVER BY 423 g
 300 px/s  ( 7.8s)                  ->  70.42 kg  4.2% water  MADE, on the line
 450 px/s  ( 5.2s)                  ->  70.17 kg  4.6% water  MADE, on the plan
 700 px/s  ( 3.3s)                  ->  69.91 kg  5.0% water  MADE, on the plan
1200 px/s  ( 1.9s)                  ->  69.59 kg  5.5% water  AGGRESSIVE
2400 px/s  ( 1.0s)                  ->  69.18 kg  6.1% water  AGGRESSIVE
```

The corridor now covers roughly 250 to 900 px/s, which is ordinary scrolling, and
the two failures are what they should be: stall and you arrive over, flick and
you arrive dehydrated. Under reduced motion the velocity term is dropped
entirely and the run lands on 70.30 kg at 3.7% water, the on-plan result, which
confirms the model independently of the mapping.

### What is still not verified
- **The live waitlist POST.** `/api/waitlist` is a Cloudflare Pages function and
  does not run under the static preview server, so the form was verified through
  its validation, disabled, error and preview-fallback states only. The deployed
  Cloudflare preview could not be reached from the build environment either: the
  agent proxy denies `pages.dev` by policy.
- **Real input devices.** Calibration drives `scrollTo` at measured rates, which
  is a faithful model of velocity but not of a trackpad's inertia or a phone's
  fling. Both sit at the fast end, where the instrument flags rather than breaks.

### The built export

Verified separately from the source folder, with `smoke.mjs` against `out/` after
`npm run build`: the static export ships `/experience/` with its engine, fonts and
stylesheet, the page renders with Archivo loaded, the camp computes (12 log rows,
8 week columns, 9 discipline rows, 17,735 AU), the cut clock integrates a 54 point
trace and resolves a verdict, the run record carries that verdict into the close,
and there are no console errors or failed requests.
