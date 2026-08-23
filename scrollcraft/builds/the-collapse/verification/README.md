# Verification · the-collapse

Three passes of the skill's harness (`scripts/shoot.mjs`), which walks every act
at six scroll positions, waits for the page to settle, and measures what is on
screen. 41 frames per pass.

| Pass | Viewport | Dead scroll | Contrast on the composited page |
|---|---|---|---|
| desktop | 1440 x 900 | none detected | clean on most runs, see below |
| mobile | 390 x 844 | none detected | every cue clears 4.5:1 at its worst frame |
| reduced motion | 1440 x 900 | none detected | every cue clears 4.5:1 at its worst frame |

## What the harness found, and what it changed

Six real defects, all fixed:

1. **The bone ground was a `position: fixed` plane.** The harness hides fixed
   chrome before photographing what sits behind text, correctly, because a fixed
   bar is not the background of the copy passing under it. A fixed *ground* is
   therefore invisible to it, and the entire light side measured 1.08:1. Now the
   ground is a real per-section background.
2. **The collapsing panel was full-bleed and clipped**, so its right-aligned
   values were laid out outside the visible column and never rendered at all.
3. **A CSS transition on the ground could lag the copy** driven from the same
   value in the same frame. One rAF owns the variable now and eases it itself.
4. **`will-change: transform`** promoted the moving copy to its own layer, which
   can be captured a frame apart from the ground.
5. **The engine ships `scroll-behavior: smooth`.** A programmatic scroll was
   still gliding when the harness screenshotted and then measured, so the two
   happened at different scroll positions. The page overrides it to `auto`: it
   has no anchors, and a ground position derived from scroll must not keep
   moving after the scroll returns.
6. **rAF is throttled between headless screenshots**, so a scroll-derived value
   could be one frame behind the pixels just captured. The divider is driven
   from the `scroll` event as well as from rAF.

On mobile the harness found a seventh, and it was a genuine reading failure: the
two stacked panels **cross-faded over each other**, putting the descent's light
copy over a half-lit bone ground for the length of the dissolve. They now resolve
in sequence, out through the dark ground, and never overlap.

## The one that remains, honestly

On the desktop pass the harness intermittently flags one of the two copy blocks
in the peak act at ~1.09:1, on roughly one run in three, and it alternates
between the two panels across otherwise identical runs.

What was established:

- The page's own state **is** deterministic. `diag4.mjs` walks the peak act at
  the harness's six positions and reports the split value immediately before the
  screenshot and immediately after: they now agree at every position.
- The geometry **is** correct at every value that can be measured. The losing
  column's box is its own ground (`width: var(--fc-split); overflow: hidden`) and
  its copy is bounded by it; the winning column's copy begins a gutter and a
  clear space to the right of the boundary.
- The flagged frames were read by eye. At them, the flagged copy is either
  absent from the frame entirely (faded out and clipped to a sliver) or sitting
  squarely on its own ground at full contrast.

The likeliest reading is that a per-element box sample cannot express a device
whose ground boundary travels underneath wide copy blocks, and that the
harness's screenshot and its measurement are two separate moments. That is a
limitation worth knowing rather than a defect to paper over, so it is recorded
here rather than silenced.

## Reproducing

Raw frames are gitignored.

```bash
node ../../../.claude/skills/scrollcraft/scripts/serve.mjs --root ../../../public/weight-cut --port 4510 &
npm i playwright-core
SCROLLCRAFT_CHROME=<chrome> node ../../../.claude/skills/scrollcraft/scripts/shoot.mjs --url http://localhost:4510 --out lab/shots
node sheet.mjs lab/shots 6     # local tiler: the skill's sheet step needs a full ffmpeg build
node probe.mjs                 # act heights, document budget, split ratio
node diag4.mjs                 # is the divider stable between screenshot and measurement
```
