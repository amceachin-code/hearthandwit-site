/*
 * Proves the browser test tooling works before any later step leans on it (launch plan, Step 0): the cached headless
 * Chromium starts, a page loads over file://, and the vendored axe-core runs and returns a result list.
 * It checks the tools, not the pages: the layout, contrast and axe gates arrive with the steps that change the pages.
 * Run with `npm run test:browser` after `npm ci`.
 *
 * Playwright 1.60 wants Chromium build 1223, which is not installed here; the cached build 1208 works when its path is
 * given, so the path is the default below and CHROMIUM_PATH overrides it on another machine.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require("playwright-core");

const ROOT = path.join(__dirname, "..", "..");
const CHROMIUM = process.env.CHROMIUM_PATH ||
  path.join(os.homedir(), "Library/Caches/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-mac-arm64/chrome-headless-shell");

test("headless Chromium loads the home page and the vendored axe-core runs on it", { timeout: 60000 }, async (t) => {
  assert.ok(fs.existsSync(CHROMIUM), "no Chromium at " + CHROMIUM + " (set CHROMIUM_PATH)");
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  t.after(() => browser.close());
  // bypassCSP: the page allows no scripts, and this test adds one of its own (axe).
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, bypassCSP: true });
  await page.goto("file://" + path.join(ROOT, "index.html"));
  assert.match(await page.title(), /Hearth & Wit/);
  await page.addScriptTag({ path: path.join(ROOT, "tests/vendor/axe.min.js") });
  const result = await page.evaluate(() => axe.run(document, { resultTypes: ["violations"] }));
  assert.ok(Array.isArray(result.violations), "axe returned no violations list");
});
