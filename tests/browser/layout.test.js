/*
 * Home has no sideways scroll at 320 and 390 px, even at the largest Larger Text sizes (launch plan, Step 5).
 * On an iPhone or iPad the root font size follows the device's text setting (DESIGN.md, "Larger Text"), so the test sets it
 * on the page's document at run time (the pages carry no style attribute): 200 percent, then 312 percent (the 53 px
 * accessibility size over the 17 px default). scrollWidth equal to clientWidth means nothing spills past the window.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright-core");
const { CHROMIUM, serve } = require("./helpers");

const PAGES = ["/", "/math-hound/", "/support/"];
const SIZES = ["100%", "200%", "312%"];

test("no page scrolls sideways at 320 and 390 px, at 100, 200 and 312 percent text", { timeout: 240000 }, async (t) => {
  const server = await serve();
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  t.after(() => { browser.close(); server.close(); });
  const base = "http://127.0.0.1:" + server.address().port;
  const over = [];
  for (const width of [320, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    for (const url of PAGES) {
      await page.goto(base + url, { waitUntil: "networkidle" });
      for (const size of SIZES) {
        await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
        const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
        if (sw !== cw) over.push(`${url} at ${width} px, text ${size}: scrollWidth ${sw}, clientWidth ${cw}`);
      }
    }
    await page.close();
  }
  assert.deepStrictEqual(over, []);
});
