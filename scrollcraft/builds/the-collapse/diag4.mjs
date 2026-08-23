import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))("playwright-core");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome", headless: true });
const page = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await page.goto("http://localhost:4510/", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const geo = await page.evaluate(() => {
  const s = document.getElementById("collapse");
  return { top: s.offsetTop, h: s.offsetHeight, vh: innerHeight };
});
// walk act 7 the way the harness does: 6 samples across the act
for (let i = 0; i < 6; i++) {
  const y = geo.top + ((geo.h - geo.vh) * i) / 5;
  await page.evaluate((v) => scrollTo(0, v), y);
  await page.waitForTimeout(260);
  const before = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--fc-split-n").trim());
  await page.screenshot({ type: "jpeg", quality: 80 });     // stand-in for the bare shot
  const after = await page.evaluate(() => {
    const el = document.querySelector(".fc-panel--a .fc-stack");
    const r = el.getBoundingClientRect();
    return {
      split: getComputedStyle(document.documentElement).getPropertyValue("--fc-split-n").trim(),
      op: getComputedStyle(el).opacity,
      l: Math.round(r.left), r: Math.round(r.right),
      panelW: Math.round(document.querySelector(".fc-panel--a").getBoundingClientRect().width),
    };
  });
  console.log(`y=${Math.round(y)} splitBefore=${before} splitAfter=${after.split} op=${after.op} stack=[${after.l},${after.r}] panelW=${after.panelW}`);
}
await b.close();
