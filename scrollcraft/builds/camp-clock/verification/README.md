# Verification

Three passes of `scripts/shoot.mjs`, the skill's own harness: it walks every act at six
scroll positions, waits for the page to settle, and measures what is actually on screen.

| Pass | Viewport | Frames | Dead scroll | Contrast on the composited page |
|---|---|---|---|---|
| desktop | 1440 x 900 | 47 | none detected | every cue clears 4.5:1 at its worst frame |
| mobile | 390 x 844 | 47 | none detected | every cue clears 4.5:1 at its worst frame |
| reduced motion | 1440 x 900 | 47 | none detected | every cue clears 4.5:1 at its worst frame |

Contact sheets in this folder are the frames tiled in order, which is the only way a dead
middle shows up. The harness cannot say whether a page means anything, so each sheet was
read by eye as well; what that found is in BRIEF.md under the feel check.

## Calibration

The harness scrolls in jumps, so it always runs the cut clock at maximum pace.
`../calibrate.mjs` drives the peak act at real wall-clock speeds instead, which is
the only way to know whether an ordinary hand can land in the corridor. It found
the one defect three green harness passes could not: the original linear pace map
made ~450 px/s the only winning speed, so reading the readouts meant missing
weight. Current curve:

```
 180 px/s  (13.0s through the act)  ->  70.72 kg  3.8% water  OVER BY 423 g
 300 px/s  ( 7.8s)                  ->  70.42 kg  4.2% water  MADE, on the line
 450 px/s  ( 5.2s)                  ->  70.17 kg  4.6% water  MADE, on the plan
 700 px/s  ( 3.3s)                  ->  69.91 kg  5.0% water  MADE, on the plan
1200 px/s  ( 1.9s)                  ->  69.59 kg  5.5% water  AGGRESSIVE
2400 px/s  ( 1.0s)                  ->  69.18 kg  6.1% water  AGGRESSIVE
```

## The built export

`../smoke.mjs` runs against `out/` after `npm run build`, so the artifact that
deploys is checked rather than the source folder.

## Reproducing

Raw frames (about 140 MB across the three passes) are gitignored. Reproduce them with:

```bash
node ../../../.claude/skills/scrollcraft/scripts/serve.mjs --root ../../../public/experience --port 4500 &
npm i playwright-core
SCROLLCRAFT_CHROME=<chrome> node ../../../.claude/skills/scrollcraft/scripts/shoot.mjs --url http://localhost:4500 --out lab/shots
node sheet.mjs lab/shots 6      # local tiler: the skill's sheet step needs a full ffmpeg build
```
