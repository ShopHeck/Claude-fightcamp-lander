/** Calibration of the cut clock against wall-clock scroll speeds.
 *
 *  The verification harness scrolls in jumps, so it always runs the instrument
 *  at maximum pace. This drives the peak act at real px/s rates instead, which
 *  is the only way to know whether an ordinary hand can land in the corridor.
 *
 *    node calibrate.mjs [url]
 */
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))("playwright-core");
const URL = process.argv[2] || "http://localhost:4600/experience/";
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome", headless: true });

for (const pxPerSec of [180, 300, 450, 700, 1200, 2400]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });
  const { top, travel } = await page.evaluate(() => {
    const s = document.getElementById("cut");
    return { top: s.getBoundingClientRect().top + scrollY, travel: s.getBoundingClientRect().height - innerHeight };
  });
  await page.evaluate((y) => scrollTo(0, y), top);
  await page.waitForTimeout(250);

  const end = top + travel + 40;
  const t0 = Date.now();
  for (;;) {
    const y = top + ((Date.now() - t0) / 1000) * pxPerSec;
    if (y >= end) break;
    await page.evaluate((v) => scrollTo(0, v), y);
    await page.waitForTimeout(16);
  }
  await page.evaluate((v) => scrollTo(0, v), end);
  await page.waitForTimeout(400);

  const r = await page.evaluate(() => ({
    w: document.getElementById("r-weight").textContent,
    debt: document.getElementById("r-water").textContent,
    state: document.getElementById("r-state").textContent,
    verdict: document.getElementById("verdict").textContent,
  }));
  const secs = (travel / pxPerSec).toFixed(1);
  console.log(`${String(pxPerSec).padStart(4)} px/s  (${secs}s through the act)  ->  ${r.w} kg  ${r.debt}% water  ${r.state.padEnd(10)}  ${r.verdict}`);
  await page.close();
}
await browser.close();
