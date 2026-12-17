/*
 * Runs axe-core on every page at 320, 390 and 1280 px, and checks the Tab order's first stops (launch plan, Step 3).
 * The pages are served from a small local server rather than file://, because they link to /logo.svg and /tokens.css
 * from the site root. axe comes from tests/vendor/axe.min.js (vendored in Step 0). The cached Chromium build 1208 is
 * used by path, as in tooling.test.js; set CHROMIUM_PATH on another machine. Run with `npm run test:browser`.
 *
 * axe checks what a script can: names, roles, contrast, landmarks. It cannot judge reading order or whether a screen
 * reader reads the page well, so each launch page PR also gets a VoiceOver pass on an iPad (Step 11).
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require("playwright-core");

const ROOT = path.join(__dirname, "..", "..");
const CHROMIUM = process.env.CHROMIUM_PATH ||
  path.join(os.homedir(), "Library/Caches/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-mac-arm64/chrome-headless-shell");
const PAGES = ["/", "/math-hound/", "/support/", "/clickers/", "/404.html"];
const WIDTHS = [320, 390, 1280];
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".mp4": "video/mp4" };

/** A static server for the repository root: a folder's index.html, and no path outside the root. */
function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let file = path.normalize(path.join(ROOT, decodeURIComponent(req.url.split("?")[0])));
      if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      if (!fs.existsSync(file)) { res.writeHead(404).end(); return; }
      res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }).end(fs.readFileSync(file));
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

test("axe finds no violation on any page at 320, 390 and 1280 px, and the Tab order starts at the skip link", { timeout: 240000 }, async (t) => {
  assert.ok(fs.existsSync(CHROMIUM), "no Chromium at " + CHROMIUM + " (set CHROMIUM_PATH)");
  const server = await serve();
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  t.after(() => { browser.close(); server.close(); });
  const base = "http://127.0.0.1:" + server.address().port;
  const axeSource = fs.readFileSync(path.join(ROOT, "tests/vendor/axe.min.js"), "utf8");
  const failures = [];
  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    for (const url of PAGES) {
      await page.goto(base + url, { waitUntil: "networkidle" });
      await page.evaluate(axeSource);
      const result = await page.evaluate(() => axe.run(document, { resultTypes: ["violations"] }));
      for (const v of result.violations) failures.push(`${url} at ${width}: ${v.id} (${v.impact}) on ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`);
      // Tab order: the skip link first, then the name, then the three nav links.
      await page.evaluate(() => document.activeElement && document.activeElement.blur());
      const stops = [];
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press("Tab");
        stops.push(await page.evaluate(() => { const a = document.activeElement; return a ? (a.textContent || "").trim().replace(/\s+/g, " ") : ""; }));
      }
      if (stops[0] !== "Skip to the content" || !/^Hearth\s*&\s*Wit$/i.test(stops[1]) || stops.slice(2).join("|") !== "Home|Math Hound|Support") {
        failures.push(`${url} at ${width}: Tab order starts ${JSON.stringify(stops)}`);
      }
      const skipShown = await page.evaluate(() => { document.querySelector(".skip").focus(); const r = document.querySelector(".skip").getBoundingClientRect(); return r.top >= 0 && r.left >= 0; });
      if (!skipShown) failures.push(`${url} at ${width}: the skip link is off screen when focused`);
    }
    await page.close();
  }
  assert.deepStrictEqual(failures, []);
});
