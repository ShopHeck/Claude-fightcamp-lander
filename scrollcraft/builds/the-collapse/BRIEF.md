# BRIEF · the-collapse

**Build:** FightCamp, the weight cut page.
**Page lives at:** `public/weight-cut/index.html`, served at `/weight-cut/`.
**Interviewed:** yes, one pass, three questions. Answers below as given.

---

## The interview

**1. Vibe.** Follows from the answers: two sides held in tension, no theatrics, the
argument won on cost rather than on drama.

**2 and 3. The journey and the energy curve.** Given by the grammar and the
claim: both fighters present from the first screen, the argument accumulating
act by act, one quiet screen at the weigh-in hour, then the collapse.

**4. The ONE moment.**
Chosen: "The collapse. The two sides have run neck and neck all page. At the
weigh-in the divider finally moves: one column is squeezed out of existence and
the other takes the whole screen, carrying the fighter who is still standing.
The format itself resolves: the page stops being a comparison and becomes an
answer."

**5. One thing no site does.** The signature move below: the split ratio is a
running scoreboard, so the page tips under the reader before they notice.

**6. Aesthetic range.** Two grounds, one per side, and they hold: a bleached
clinical bone on the left, FightCamp's off-black on the right. Deliberately not
camp-clock's single dark instrument, which the registry records as taken.

**7. One unbroken world, or distinct scenes?** Neither: a persistent split.
Still no generated media in this environment (no full ffmpeg, no `KIE_AI_API_KEY`),
and this grammar needs none.

**8. Assets.** The repository: palette, Archivo and IBM Plex Mono self-hosted
from the previous build, the `/api/waitlist` endpoint, and the product's own
vocabulary.

---

## What this is and who it is for

The weight cut page. The visitor is a fighter or a coach who has cut weight
before and knows the last four days are the worst part of the sport.

**What the visitor must believe by the end:** that a cut planned six weeks out
is a different thing from a cut that starts on Wednesday, and that the
difference shows up in what you can do the next night rather than on the scale.

**What the visitor does next:** joins the early-access list. One label on this
page: **Plan my cut**.

**The claim, chosen:** protocol, not panic.

---

## The safety position, decided before anything was designed

Weight cutting kills people, and it kills them through instructions found on the
internet. So this page **plans and exposes the risk of a cut. It does not
publish a cutting protocol.**

- No doses, no sauna durations, no water-loading schedules, no sodium numbers.
  The last week is shown as categories and risk exposure, never as a method to
  follow.
- Every physiological figure is the page's own model over declared sample data,
  labelled as such on the page, and no research is cited or invented.
- The qualitative claim the page makes (a large water cut costs you training and
  costs you the next night) is uncontroversial. It is stated in terms the page
  actually computes: kilograms, percent of body mass, sessions completed, mean
  session quality. No invented performance percentages.
- A standing line in the divider foot: model and sample data, plan a real cut
  with a coach and a physician.

This is not a hedge bolted on at the end. It is why the peak is what it is:
**both fighters make weight.** The page refuses the melodrama of a missed
weigh-in, because the honest and more frightening finding is that the bad cut
usually does make the number, and charges for it somewhere else.

---

## Grammar: split stage

Two columns held in tension for the whole page, resolved by scroll.

**Why the other seven lost.**
- *Live surface* is taken by camp-clock, and the registry exists to stop exactly
  that repeat.
- *Filmic one-shot* and *continuous world* need generated footage this
  environment cannot produce.
- *Chaptered editorial* was the runner-up and would have carried the subject
  well. It loses because it presents one side of an argument in sequence, and
  this argument only works if both cuts are visible at the same time: the whole
  point is that they run in parallel, from the same date, to the same number.
- *Typographic poster* forbids the comparison figures the claim rests on.
- *Gallery* wants a range of objects. There are two paths, not a collection.
- *Rhythmic cutlist* is a pulse, and this subject is slow dread.

**Grammar bans honoured:** no full-bleed anything before the resolve, no centred
copy, no corner-anchored hero, no symmetric close, no `pan`, no `spotlight`, no
`magnet`, no `scrub`, and no `drift` (two grounds, one per side, and they hold).
Neither column is decorative: both carry real content, in the same schema, the
whole way down.

**Nav:** no bar. **The divider is the chrome.** It carries both side labels, the
running score of the argument, the day readout, and the safety line.

**Hero:** the split established at 50/50 on the first screen with both headlines
readable at once, so the format is understood before the first scroll.

**Close:** the collapse, with the CTA in the winning column. The peak and the
close are the same act, which is what this grammar asks for.

---

## The feeling curve

```
1  Recognition   two fighters, same division, same date, same number to make
2  Divergence    one has six weeks of plan, the other has a Wednesday
3  Arithmetic    the number each of them actually has to move, side by side
4  Cost          what the last fortnight of training looks like on each side
5  Dread         the last 48 hours, and how differently they are spent
6  Stillness     the weigh-in hour. One line each. The only quiet screen
7  Resolve       THE PEAK. Both make weight, the beam goes over, the page collapses to one side
```

No two adjacent acts share a feeling. Act 6 is the authored silence in front of
the peak: nearly empty on purpose, and the verification pass must not read it as
dead scroll.

## The peak

> "Both of them made the weight, and then the page picked one and squeezed the
> other one off the screen."

Act 7, span 3.4 against a next-largest of 2.2, with act 6's silence in front of
it. Peak and close are the same act, as the grammar requires.

## The tell-someone sentence

> It's the site where the page slowly tips as you read it, and at the weigh-in
> it crushes one of the two fighters off the screen entirely.

## The signature move: the split ratio is the scoreboard

The divider does not sit at 50% and wait for the ending. **Every act settles a
measured comparison, and the settled result moves the divider**, one percent at
a time, always toward the side the evidence favours:

| Act | What is compared | Computed from the sample data | Score |
|---|---|---|---|
| 2 | plan lead time | 42 days against 12 | descent +1 |
| 3 | mass to move | 6.1 kg against 9.9 kg | descent +1 |
| 4 | sessions completed, last 14 days | 13 against 6 | descent +2 |
| 5 | days spent in restriction | computed from the daily log | descent +1 |
| 7 | water debt at the weigh-in | 2.9% against 9.5% of body mass | descent +2 |

So the ground has travelled from 50/50 to 44/56 by the time the reader reaches
the weigh-in, and most readers will feel the page leaning before they work out
why. The divider's beam readout shows the running score, so the tilt is legible
rather than a trick.

Then the collapse drives the same variable from 44% to 0% across the peak act:
the bone ground and the scramble column are clipped out of existence, and the
descent column takes the whole screen with the CTA in it.

**Both columns stay fully readable for the whole page**, which the grammar
requires: the accumulated tilt before the collapse is six percent, not sixty.

**Mechanically:** the grounds and the divider are fixed layers driven by
`clip-path` and `transform` only, so the tilt never triggers layout. The content
grid steps at act boundaries rather than tracking every frame. Under reduced
motion the split holds at 50/50 and the peak resolves by crossfade instead of
by travel, so the ending still means what it means.

## Fingerprint gate, against the one existing row

| # | Dimension | camp-clock | the-collapse | Differs |
|---|---|---|---|---|
| 1 | Grammar | Live surface | Split stage | yes |
| 2 | Nav | Fixed status bar plus a phase rail | The divider, carrying labels, score, day readout, safety line | yes |
| 3 | Hero | A session log with no plan attached | The split established 50/50, both headlines readable at once | yes |
| 4 | Act shape | flow, pin, reveal, pan, flow, pin, flow, pin. 8 acts, 13.5vh | flow, pin, flow, reveal, pin, flow, pin. 7 acts, ~11.8vh | yes |
| 5 | Close | A real input beside a run record | The collapse, CTA inside the winning column | yes |
| 6 | Signature | Scroll velocity as the cut rate | The split ratio as a running scoreboard | yes |

**6 of 6 against the only row.** Passes.

Also avoided, from that row's "what is taken": the status-bar chrome, the
velocity-as-rate mechanic, the 8-act 13.5vh band, and the single dark ground.

## Score

| # | Beat | Act | Device | Span | Why this one |
|---|---|---|---|---|---|
| 1 | Recognition | `#pair` | `flow` + `in` | ~1.0 | The format has to be understood before anything moves |
| 2 | Divergence | `#plan` | `pin` | 2.2 | Both sides state their case while the frame holds. This beat is an argument |
| 3 | Arithmetic | `#numbers` | `flow` + `count` | ~1.1 | Real comparison figures, counted from the same arrays |
| 4 | Cost | `#training` | `reveal` per side | ~1.2 | A wipe per column is a change of state, and this is where the two logs stop looking alike |
| 5 | Dread | `#final` | `pin` | 2.0 | The last 48 hours held still, stated as exposure rather than as method |
| 6 | Stillness | `#hour` | `flow` | ~0.9 | Silence needs no device. One line per side and air |
| 7 | Resolve | `#collapse` | `pin` + bespoke | 3.4 | The peak and the close. The beam goes over and the format resolves |

Device families: flow+in, pin, count, reveal, plus the bespoke divider. Five
families, none twice in a row, zero scrub acts, ~11.8 viewport-heights across 7
acts, `drift` unused because the grammar bans it.

---

## Verification, and the feel check

Full evidence in `verification/`. Three harness passes, 41 frames each, no dead
scroll anywhere. Seven defects found and fixed, six of them invisible to a
static read of the code: a ground the verifier could not see because it was
fixed, a clipped panel laying its values out where nothing rendered them, a
transition that could lag the copy driven from the same value, a promoted layer
captured a frame apart, the engine's smooth scroll still gliding while the
harness measured, rAF throttling between headless screenshots, and a mobile
cross-fade that put light copy over a half-lit ground. One intermittent flag
remains and is documented rather than silenced.

### The feel check

Scrolled cold, one word per act, then diffed against the curve.

| Act | Intended | Felt | Verdict |
|---|---|---|---|
| 1 pair | recognition | recognition | holds |
| 2 plan | divergence | **thin** | disagreed |
| 3 numbers | arithmetic | arithmetic | holds |
| 4 training | cost | cost | holds |
| 5 final | dread | dread | holds |
| 6 hour | stillness | stillness | holds |
| 7 collapse | resolve | resolve | holds, and it is clearly the peak |

Act 2 was the disagreement. Shortening the crossing states to stop two long
paragraphs smearing through each other left the held frame with one sentence per
side for 2.2 viewport-heights, which reads as an empty act rather than a held
one. Both sides now carry the same standing three-row state under the argument:
where each fighter is on the scale that day, how many days of plan they have,
and how much is still to move. The frame has a ground, the crossing line has
something to cross over, and the act stops feeling like a pause.

### What is not verified

- **The live waitlist POST.** `/api/waitlist` is a Cloudflare Pages function and
  does not run under the static preview server, and the deployed preview is
  unreachable from the build environment (the agent proxy denies `pages.dev`).
  The form was verified through validation, disabled, error and preview-fallback
  states only.
- **Real input devices.** The collapse is driven by scroll position rather than
  velocity, so it is far less sensitive to input device than camp-clock's
  instrument was, but it has still only been driven programmatically here.
