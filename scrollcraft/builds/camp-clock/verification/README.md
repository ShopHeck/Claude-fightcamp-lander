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

Raw frames (about 140 MB across the three passes) are gitignored. Reproduce them with:

```bash
node ../../../.claude/skills/scrollcraft/scripts/serve.mjs --root ../../../public/experience --port 4500 &
npm i playwright-core
SCROLLCRAFT_CHROME=<chrome> node ../../../.claude/skills/scrollcraft/scripts/shoot.mjs --url http://localhost:4500 --out lab/shots
node sheet.mjs lab/shots 6      # local tiler: the skill's sheet step needs a full ffmpeg build
```
