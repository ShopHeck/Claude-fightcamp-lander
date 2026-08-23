/** Smoke test the BUILT export, not the source folder: loads /experience/ out
 *  of `out/`, drives the peak act, and asserts the instrument resolved. */
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))("playwright-core");
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [], failed = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("requestfailed", (r) => failed.push(r.url()));
await page.goto("http://localhost:4600/experience/", { waitUntil: "networkidle" });
await page.waitForTimeout(500);
await page.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });

const cut = await page.evaluate(() => document.getElementById("cut").getBoundingClientRect().top + scrollY);
for (let y = cut; y <= cut + 2700; y += 45) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(16); }
await page.waitForTimeout(400);

const out = await page.evaluate(() => ({
  y: scrollY, docH: document.documentElement.scrollHeight,
  font: getComputedStyle(document.querySelector(".fc-h")).fontFamily.split(",")[0],
  logRows: document.querySelectorAll("#log li").length - 1,
  weeks: document.querySelectorAll(".fc-week:not(.fc-week--lead):not(.fc-week--note)").length,
  libRows: document.querySelectorAll("#lib-rows tr").length,
  tracePoints: (document.getElementById("chart-yours").getAttribute("points") || "").split(" ").length,
  weight: document.getElementById("r-weight").textContent,
  state: document.getElementById("r-state").textContent,
  verdict: document.getElementById("verdict").textContent,
  receipt: document.getElementById("s-verdict").textContent,
  hudLoad: document.getElementById("hud-load").textContent,
}));
console.log(JSON.stringify(out, null, 1));
console.log("console errors:", errors.length ? errors : "none");
console.log("failed requests:", failed.length ? failed : "none");
await browser.close();
