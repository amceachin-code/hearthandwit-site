/*
 * Page weight (launch plan, Step 11): Home and the Math Hound page load under 600 KB on first visit, video aside.
 * Clips load only when played (preload="metadata"), so MP4 responses are left out; posters, art, fonts and styles count.
 * The Math Hound page is held to 580 KB, so a new drawing (its next house) does not break the budget the day it lands.
 * Run with `npm run test:browser`.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright-core");
const { CHROMIUM, serve } = require("./helpers");

const BUDGET = 600 * 1024;
const MH_BUDGET = 580 * 1024;

test("Home and the Math Hound page each load under 600 KB without video, at 390 and 1280 px", { timeout: 120000 }, async (t) => {
  const server = await serve();
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  t.after(() => { browser.close(); server.close(); });
  const base = "http://127.0.0.1:" + server.address().port;
  const over = [];
  for (const width of [390, 1280]) {
    for (const url of ["/", "/math-hound/"]) {
      // A fresh context each time, so nothing comes from the cache of an earlier page.
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      const bodies = [];
      page.on("response", (r) => { if (!/\.mp4(\?|$)/.test(r.url())) bodies.push(r.body().then((b) => b.length, () => 0)); });
      await page.goto(base + url, { waitUntil: "networkidle" });
      const total = (await Promise.all(bodies)).reduce((a, b) => a + b, 0);
      t.diagnostic(`${url} at ${width}: ${Math.round(total / 1024)} KB`);
      if (total >= (url === "/math-hound/" ? MH_BUDGET : BUDGET)) over.push(`${url} at ${width}: ${Math.round(total / 1024)} KB`);
      await context.close();
    }
  }
  assert.deepStrictEqual(over, []);
});
