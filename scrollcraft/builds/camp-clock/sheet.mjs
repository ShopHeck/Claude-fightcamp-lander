/**
 * Contact sheet tiler, local to this build.
 *
 * shoot.mjs builds its sheet with ffmpeg, and this container has only the
 * stripped Playwright ffmpeg (no scale/tile filters). Same output, tiled in a
 * headless page instead: node sheet.mjs lab/shots 6
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))("playwright-core");

const dir = path.resolve(process.argv[2] || "lab/shots");
const cols = parseInt(process.argv[3] || "6", 10);
const shots = fs.readdirSync(dir).filter((f) => /^\d+\.png$/.test(f)).sort();
const cell = 320;

const html = `<style>
  body{margin:0;background:#111;display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:6px;padding:6px;font:11px ui-monospace,monospace}
  figure{margin:0;position:relative}
  img{width:${cell}px;display:block;border:1px solid #333}
  figcaption{position:absolute;left:4px;top:4px;color:#fff;background:#000a;padding:1px 5px;border-radius:2px}
</style>` +
  shots.map((f) => `<figure><img src="${path.join(dir, f)}"><figcaption>${f.replace(".png", "")}</figcaption></figure>`).join("");

const file = path.join(dir, "_sheet.html");
fs.writeFileSync(file, html);
const browser = await chromium.launch({
  executablePath: process.env.SCROLLCRAFT_CHROME || "/opt/pw-browsers/chromium-1194/chrome-linux/chrome",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: cols * (cell + 6) + 6, height: 900 } });
await page.goto("file://" + file);
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(dir, "sheet.png"), fullPage: true });
await browser.close();
fs.unlinkSync(file);
console.log(`sheet: ${path.join(dir, "sheet.png")}  (${shots.length} frames, ${cols} wide)`);
