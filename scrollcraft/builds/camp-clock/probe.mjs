import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))("playwright-core");
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:4500", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
const out = await page.evaluate(() => {
  const vh = innerHeight;
  const secs = [...document.querySelectorAll("main > section")].map((s) => {
    const r = s.getBoundingClientRect();
    const inner = s.querySelector(".fc-wrap, .fc-rail-track");
    const ir = inner ? inner.getBoundingClientRect() : null;
    return { id: s.id, act: s.dataset.scAct, top: Math.round(r.top + scrollY), h: +(r.height / vh).toFixed(2),
             contentH: ir ? +(ir.height / vh).toFixed(2) : null };
  });
  const rail = document.getElementById("weeks-rail");
  return { vh, docVh: +(document.documentElement.scrollHeight / vh).toFixed(2), secs,
           railOverflow: rail.scrollWidth - innerWidth,
           bootOpacity: getComputedStyle(document.querySelector(".fc-boot > *")).opacity };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
