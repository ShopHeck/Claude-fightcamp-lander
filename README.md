# Fight Camp — Launch Landing Page

Marketing site for the Fight Camp Training App.

> Train. Track. Win. — the all-in-one fight camp app for boxing, MMA, Muay Thai, and combat sports.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS 3** with custom Fight Camp design tokens
- **Framer Motion** for scroll reveals and parallax
- **lucide-react** for icons

## Local dev

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Structure

```
app/
  layout.tsx          # fonts, metadata, OG
  page.tsx            # composes all sections
  globals.css         # Tailwind + design tokens
  api/waitlist/       # POST stub for email signups
components/
  Nav.tsx, Footer.tsx
  sections/           # one component per landing section
  mockups/            # CSS recreations of in-app screens
  ui/                 # PhoneFrame, WatchFrame, WaitlistForm, Reveal, etc.
public/
  favicon.svg
  experience/         # the scroll-driven camp surface, served at /experience/
  weight-cut/         # the weight cut page, served at /weight-cut/
```

## Customizing

- **Brand colors**: `tailwind.config.ts` — `brand.orange`, `bg.base`, etc.
- **Hero copy**: `components/sections/Hero.tsx`
- **Phone mockups**: `components/mockups/*.tsx`
- **Waitlist provider**: `app/api/waitlist/route.ts` currently logs only — wire to Resend/ConvertKit/Mailchimp when ready.
- **Testimonials**: `components/sections/Testimonials.tsx` (placeholder copy, marked TODO).

## The camp surface at `/experience/`

A second, standalone page that is not a brochure: the FightCamp surface running on
a demonstration camp, with scroll driving its state. It is one static HTML file in
`public/experience/`, so it ships with the export and shares the site's origin and
its `/api/waitlist` endpoint. Nothing in the Next app imports it and nothing in it
imports the Next app.

- **The camp is one array.** Eight weeks of sessions declared at the top of the
  page; every figure on the page (load, acute to chronic ratio, phase totals,
  discipline shares, the cut) is computed from it in the browser. The page says on
  its face that the camp is synthetic sample data.
- **The cut clock** is the one thing to actually try. Scrolling the last act runs
  the final ten days of a weight cut, and your **scroll speed is the cut rate**:
  pace it and you make 70.3 kg at about 4% water debt, rush it and you cook
  yourself, creep and you arrive over. Scroll back up to run it again.
- **Fonts are self-hosted** (`public/experience/fonts/`, Archivo and IBM Plex Mono,
  both OFL 1.1). No third party requests.

Built with the **scrollcraft** skill, vendored at `.claude/skills/scrollcraft/`
(MIT, from [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)),
which any Claude Code session in this repo can now invoke. The brief, the page
grammar, the score, the fingerprint registry and the verification evidence live in
`scrollcraft/`.

```bash
# work on it without the Next dev server
node .claude/skills/scrollcraft/scripts/serve.mjs --root public/experience --port 4500
```

## The weight cut page at `/weight-cut/`

The second scrollcraft build, and deliberately nothing like the first. Two
lightweights, the same limit and the same date: one plans the cut from the day
the fight is signed, the other starts on Wednesday. Both columns are live for the
whole page and the argument is settled by the format itself.

- **The divider is the chrome.** No nav bar. The rule down the middle carries
  both side labels, a balance beam, the running score, the stage readout and the
  standing safety line.
- **The split ratio is a scoreboard.** Every act settles one comparison computed
  from the sample data, and the settled result moves the divider a percent toward
  the side the evidence favours. By the weigh-in the page has leaned from 50/50
  to 44/56, and most readers feel it before they work out why.
- **The peak is the collapse.** Both fighters make weight. The divider then goes
  over, the losing column is pushed off the edge, and the winning column takes
  the screen with the CTA inside it.

**It plans and exposes the risk of a cut. It does not publish a cutting
protocol** — no doses, no durations, no schedules. Every physiological figure is
the page's own model over declared sample fighters, labelled as such on the page,
and the divider carries a standing line saying a real cut is planned with a coach
and a physician.

```bash
node .claude/skills/scrollcraft/scripts/serve.mjs --root public/weight-cut --port 4510
```

Brief, score, fingerprint row and verification evidence: `scrollcraft/builds/the-collapse/`.
