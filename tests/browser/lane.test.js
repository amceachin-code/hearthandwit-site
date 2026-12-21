/*
 * "Down the lane", the phone-first street (design/open-house/phone/c, chosen by the owner 2026-12-21). It is a prototype
 * that no page links to; these tests hold what the choice rests on, so the page can move to its place without losing it:
 * it stays short and never scrolls sideways, there is one whole Leo at a time, each house says its name once, and with
 * Reduce Motion it is a complete still page. Phone sizes run side by side, each on its own page.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");
const { ROOT, CHROMIUM, serve } = require("./helpers");

const LANE = "/design/open-house/phone/c/";
const DIR = path.join(ROOT, LANE);
let server, browser, base;
test.before(async () => {
  server = await serve();
  browser = await chromium.launch({ executablePath: CHROMIUM });
  base = "http://127.0.0.1:" + server.address().port;
});
test.after(async () => { await browser.close(); server.close(); });

/** Open the lane at one window size. Resolves to the page. */
async function open(width, height, options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...options });
  await page.goto(base + LANE, { waitUntil: "networkidle" });
  return page;
}

test("the files keep the site's rules: no script, inline style, width query, 3D, filter or long dash", () => {
  const html = fs.readFileSync(DIR + "index.html", "utf8"), css = fs.readFileSync(DIR + "street.css", "utf8");
  assert.doesNotMatch(html, /<script|\sstyle=/i);
  assert.doesNotMatch(css, /@container|@media[^{]*width|perspective|preserve-3d|filter\s*:|rotate[XY]\(/);
  assert.doesNotMatch(html + css, /[\u2013\u2014]/);
});

test("the page is 8 screens or fewer on a phone, and 9 on the smallest", async () => {
  const over = [];
  await Promise.all([[390, 844, 8], [430, 932, 8], [375, 667, 8], [320, 568, 9]].map(async ([w, h, most]) => {
    const page = await open(w, h);
    const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
    if (screens > most) over.push(`${w}x${h}: ${screens.toFixed(2)} screens`);
    await page.close();
  }));
  assert.deepStrictEqual(over, []);
});

test("nothing spills sideways at 100, 200 and 312 percent text, and every word and link is inside the window", async () => {
  const bad = [];
  await Promise.all([[320, 568], [390, 844], [820, 1180], [1440, 900]].map(async ([w, h]) => {
    const page = await open(w, h);
    for (const size of ["100%", "200%", "312%"]) {
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      const found = await page.evaluate(() => {
        const d = document.documentElement, out = [];
        if (d.scrollWidth !== d.clientWidth) out.push(`page ${d.scrollWidth} of ${d.clientWidth}`);
        // The words' own ink, not their boxes: the lane clips what passes the edge, so scrollWidth alone would miss it.
        for (const el of document.querySelectorAll("main h1, main h2, main p, main a")) {
          const r = document.createRange(); r.selectNodeContents(el);
          for (const b of r.getClientRects()) if (b.width && (b.left < -0.5 || b.right > d.clientWidth + 0.5)) { out.push(el.textContent.trim().slice(0, 30)); break; }
        }
        // No word on a board, the stall or in the first words is split over two lines.
        const walk = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) for (const m of walk.currentNode.data.matchAll(/[^\s-]+/g)) {
          const r = document.createRange(); r.setStart(walk.currentNode, m.index); r.setEnd(walk.currentNode, m.index + m[0].length);
          if (new Set([...r.getClientRects()].map((b) => Math.round(b.top))).size > 1) out.push("split: " + m[0]);
        }
        return out;
      });
      if (found.length) bad.push(`${w} at ${size}: ${found.join("; ")}`);
    }
    await page.close();
  }));
  assert.deepStrictEqual(bad, []);
});

test("there is never more than one Leo on the screen, and a walking Leo is always whole", { timeout: 120000 }, async () => {
  const bad = [];
  await Promise.all([[320, 568], [375, 667], [390, 844], [430, 932]].map(async ([w, h]) => {
    const page = await open(w, h);
    const found = await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      const out = [], end = document.documentElement.scrollHeight - innerHeight;
      for (let y = 0; y <= end; y += 12) {
        scrollTo(0, y); await new Promise(requestAnimationFrame);
        const seen = [...document.querySelectorAll(".walk__dog, .rest")].map((el) => ({ el, r: el.getBoundingClientRect() }))
          .filter(({ r }) => r.width > 2 && r.bottom > 0 && r.top < innerHeight);
        if (seen.length > 1) out.push(`${seen.length} at ${y}`);
        for (const { el, r } of seen) if (el.closest(".hill") && el.matches(".walk__dog") && (r.top < -1 || r.bottom > innerHeight + 1 || r.left < -1 || r.right > innerWidth + 1)) out.push(`cut at ${y}`);
      }
      return out;
    });
    if (found.length) bad.push(`${w}x${h}: ${found.slice(0, 6).join(", ")} (${found.length})`);
    await page.close();
  }));
  assert.deepStrictEqual(bad, []);
});

test("each house has one name, its own picture without a sign, and a link at least 48 px tall to its place", async () => {
  const page = await open(390, 844);
  const houses = await page.evaluate(() => [...document.querySelectorAll(".plot__house")].map((img) => {
    const plot = img.closest(".plot"), a = plot.querySelector("h2 a"), box = getComputedStyle(a, "::before");
    return { name: a.textContent, href: a.getAttribute("href"), art: img.getAttribute("src"), tall: parseFloat(box.height), shape: Math.abs(img.width / img.height - img.naturalWidth / img.naturalHeight) < 0.01,
      attr: Math.abs(img.getAttribute("width") / img.getAttribute("height") - img.naturalWidth / img.naturalHeight) < 0.01,
      // The CSS states each drawing's height; if a picture changes, the house would float above or sink below its shadow.
      gap: Math.round(plot.querySelector(".board").getBoundingClientRect().top - img.getBoundingClientRect().bottom) };
  }));
  assert.deepStrictEqual(houses.map((x) => [x.name, x.href, x.art]), [
    ["Plus and Minus", "/math-hound/#plus", "house-plus.png"], ["Times tables", "/math-hound/#times", "house-times.png"],
    ["Division", "/math-hound/#division", "house-div.png"], ["Fractions", "/math-hound/#fractions", "house-frac.png"]]);
  for (const x of houses) assert.ok(x.tall >= 48 && x.shape && x.attr && x.gap >= 0 && x.gap < 30, JSON.stringify(x));
  const small = await page.evaluate(() => [...document.querySelectorAll("main a")].filter((a) => !a.closest("h2") && a.getBoundingClientRect().height < 48).map((a) => a.textContent.trim()));
  assert.deepStrictEqual(small, []);
  await page.close();
});

test("each house stands on its shadow", async () => {
  const bad = [];
  await Promise.all([[320, 568], [390, 844], [1440, 900]].map(async ([w, h]) => {
    const page = await open(w, h);
    const off = await page.evaluate(() => [...document.querySelectorAll(".plot__house")].map((img) => {
      const s = getComputedStyle(img.parentElement, "::before");
      return Math.abs(parseFloat(s.top) + parseFloat(s.height) / 2 - img.offsetHeight);
    }));
    if (off.some((d) => d > 2)) bad.push(`${w}: ${off}`);
    await page.close();
  }));
  assert.deepStrictEqual(bad, []);
});

test("with Reduce Motion nothing is animated and the still page has Leo on the first hill and in the park", async () => {
  const page = await open(390, 844, { reducedMotion: "reduce" });
  const still = await page.evaluate(() => ({ moving: document.getAnimations().length,
    leos: [...document.querySelectorAll(".walk__dog, .rest")].filter((el) => el.getBoundingClientRect().width > 2).length,
    names: document.querySelectorAll(".plot h2 a").length }));
  assert.deepStrictEqual(still, { moving: 0, leos: 2, names: 4 });
  await page.close();
});

test("axe finds no violation at 320, 390 and 1280 px", async () => {
  const source = fs.readFileSync(path.join(ROOT, "tests/vendor/axe.min.js"), "utf8"), bad = [];
  await Promise.all([320, 390, 1280].map(async (w) => {
    const page = await open(w, 900);
    await page.evaluate(source);
    const result = await page.evaluate(() => axe.run(document, { resultTypes: ["violations"] }));
    for (const v of result.violations) bad.push(`${w}: ${v.id} on ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`);
    await page.close();
  }));
  assert.deepStrictEqual(bad, []);
});
