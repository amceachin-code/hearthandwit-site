/*
 * The 404 page (launch plan, Step 8): an unknown path answers 404 with the page, its home link works, and axe passes.
 * The server answers an unknown path the way GitHub Pages does (status 404, body 404.html). Run with `npm run test:browser`.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");
const { ROOT, CHROMIUM, serve } = require("./helpers");

test("an unknown path returns the 404 page, its home link works, and axe passes at 320, 390 and 1280 px", { timeout: 120000 }, async (t) => {
  const server = await serve({ pagesStyle404: true });
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  t.after(() => { browser.close(); server.close(); });
  const base = "http://127.0.0.1:" + server.address().port;
  const axeSource = fs.readFileSync(path.join(ROOT, "tests/vendor/axe.min.js"), "utf8");
  const failures = [];
  for (const width of [320, 390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    const response = await page.goto(base + "/no/such/page/", { waitUntil: "networkidle" });
    if (response.status() !== 404) failures.push(`status ${response.status()} at ${width}`);
    if (!(await page.textContent("h1")).includes("That page is not here")) failures.push("the 404 heading is missing at " + width);
    await page.evaluate(axeSource);
    const result = await page.evaluate(() => axe.run(document, { resultTypes: ["violations"] }));
    for (const v of result.violations) failures.push(`${v.id} (${v.impact}) at ${width}`);
    // The home link, reached by its words, leads to the home page.
    await Promise.all([page.waitForURL(base + "/"), page.getByRole("link", { name: "Go to the home page" }).click()]);
    if (!(await page.textContent("h1")).includes("A small app studio")) failures.push("the home link did not reach Home at " + width);
    await page.close();
  }
  assert.deepStrictEqual(failures, []);
});
