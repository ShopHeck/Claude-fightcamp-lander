/** Geometry probe for the-collapse: act heights, the document budget, and the
 *  split ratio the scoreboard is actually producing. The harness cannot see
 *  any of these. */
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))("playwright-core");
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:4510/", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
const out = await page.evaluate(() => {
  const vh = innerHeight;
  const secs = [...document.querySelectorAll("main > section")].map((s) => ({
    id: s.id, act: s.dataset.scAct, span: s.dataset.scSpan || null,
    h: +(s.getBoundingClientRect().height / vh).toFixed(2),
    score: s.dataset.scScore,
  }));
  const a = document.querySelector("#pair .fc-side--a").getBoundingClientRect();
  const b = document.querySelector("#pair .fc-side--b").getBoundingClientRect();
  return {
    docVh: +(document.documentElement.scrollHeight / vh).toFixed(2),
    secs,
    split: getComputedStyle(document.documentElement).getPropertyValue("--fc-split-n").trim(),
    colA: Math.round(a.width), colB: Math.round(b.width),
    groundW: Math.round(document.querySelector(".fc-ground").getBoundingClientRect().width),
    dividerX: Math.round(document.querySelector(".fc-div").getBoundingClientRect().left),
  };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
