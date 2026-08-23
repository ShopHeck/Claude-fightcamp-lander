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
