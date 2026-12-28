/*
 * Down the lane, the top of the Math Hound page (lane.css; chosen by the owner 2026-12-21), measured in a real page. These hold
 * what the choice rests on: the lane stays short and never spills sideways, there is one whole Leo at a time, each house says
 * its name once and stands on its shadow, the lane meets the park's path, and with Reduce Motion it is a complete still page.
 * Sizes run side by side, each on its own page. tests/lane.test.js reads the files; axe.test.js covers the whole page.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { chromium } = require("playwright-core");
const { PNG } = require("playwright-core/lib/utilsBundle");
const { CHROMIUM, serve } = require("./helpers");

let server, browser, base;
test.before(async () => {
  server = await serve();
  browser = await chromium.launch({ executablePath: CHROMIUM });
  base = "http://127.0.0.1:" + server.address().port;
});
test.after(async () => { await browser.close(); server.close(); });

/** Open the Math Hound page at one window size, without its clips' files. Resolves to the page. */
async function open(width, height, options = {}) {
  // bypassCSP: the page allows only its own stylesheets, and one test here adds a style to hide the clips.
  const page = await browser.newPage({ viewport: { width, height }, bypassCSP: true, ...options });
  await page.route(/\.mp4(\?|$)/, (route) => route.abort());
  await page.goto(base + "/math-hound/", { waitUntil: "networkidle" });
  return page;
}

test("the lane, with the page's header, is 8 screens or fewer on a phone, and 9.5 on the smallest", async () => {
  const over = [];
  await Promise.all([[390, 844, 8], [430, 932, 8], [375, 667, 8], [320, 568, 9.5]].map(async ([w, h, most]) => {
    const page = await open(w, h);
    const screens = await page.evaluate(() => (document.querySelector(".lane").getBoundingClientRect().bottom + scrollY) / innerHeight);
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
        for (const el of document.querySelectorAll(".lane :is(h1, h2, h3, p, a)")) {
          const r = document.createRange(); r.selectNodeContents(el);
          for (const b of r.getClientRects()) if (b.width && (b.left < -0.5 || b.right > d.clientWidth + 0.5)) { out.push(el.textContent.trim().slice(0, 30)); break; }
        }
        // No word on a board or in the first words is split over two lines.
        const walk = document.createTreeWalker(document.querySelector(".lane"), NodeFilter.SHOW_TEXT);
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
      const out = [], end = document.querySelector(".lane").getBoundingClientRect().bottom + scrollY;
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

test("each house has its own picture at its true shape, close over its own board", async () => {
  const page = await open(390, 844);
  const houses = await page.evaluate(() => [...document.querySelectorAll(".plot[id]")].map((plot) => {
    const img = plot.querySelector(".plot__house"), shape = img.naturalWidth / img.naturalHeight;
    return { id: plot.id, name: plot.querySelector("h3").textContent, shape: Math.abs(img.width / img.height - shape) < 0.01,
      attr: Math.abs(img.getAttribute("width") / img.getAttribute("height") - shape) < 0.01,
      gap: Math.round(plot.querySelector(".board").getBoundingClientRect().top - img.getBoundingClientRect().bottom) };
  }));
  assert.deepStrictEqual(houses.map((x) => [x.id, x.name]), [["plus", "Plus and Minus"], ["times", "Times tables"], ["division", "Division"], ["fractions", "Fractions"]]);
  for (const x of houses) assert.ok(x.shape && x.attr && x.gap >= 0 && x.gap < 30, JSON.stringify(x));
  await page.close();
});

test("no house or tree covers the signpost before the first house, at any text size", async () => {
  const bad = [];
  await Promise.all([[320, 568], [390, 844], [820, 1180], [1440, 900]].map(async ([w, h]) => {
    const page = await open(w, h, { reducedMotion: "reduce" });
    for (const size of ["100%", "200%", "312%"]) {
      const gap = await page.evaluate((s) => { document.documentElement.style.fontSize = s; return document.querySelector("#plus .plot__house").getBoundingClientRect().top - document.querySelector(".post").getBoundingClientRect().bottom; }, size);
      if (gap < 4) bad.push(`${w} at ${size}: the roof is ${gap.toFixed(0)} px under the sign`);
    }
    await page.close();
  }));
  assert.deepStrictEqual(bad, []);
});

test("the lane runs into the park's path in one line: its two edges are in the same place on each side of the joint", async () => {
  const bad = [];
  await Promise.all([[320, 568], [390, 844], [820, 1180], [1440, 900]].map(async ([w, h]) => {
    const page = await open(w, h, { reducedMotion: "reduce" });
    // The clips' sign stands on the joint's left on a phone, so it is taken away; the ground stays.
    await page.addStyleTag({ content: ".mh-clips { visibility: hidden; }" });
    const { y, u } = await page.evaluate(() => ({ y: document.querySelector(".mh-lawn").getBoundingClientRect().top + scrollY, u: Math.min(innerWidth, 560, 0.74 * innerHeight) / 390 }));
    const x0 = Math.max(0, Math.floor(w / 2 - 195 * u)), png = PNG.sync.read(await page.screenshot({ fullPage: true, clip: { x: x0, y: Math.round(y) - 4, width: Math.round(110 * u), height: 9 } }));
    // The first and last ink pixel of a row: the lane's two edges.
    const edges = (row) => { const xs = []; for (let x = 0; x < png.width; x++) { const i = (row * png.width + x) * 4; if (png.data[i] < 90 && png.data[i + 1] < 90 && png.data[i + 2] < 90) xs.push(x); } return [xs[0], xs.at(-1)]; };
    const over = edges(1), under = edges(7);
    if (![...over, ...under].every(Number.isFinite) || Math.abs(over[0] - under[0]) > 2 || Math.abs(over[1] - under[1]) > 2) bad.push(`${w}: the lane's edges are at ${over} and the path's at ${under}`);
    await page.close();
  }));
  assert.deepStrictEqual(bad, []);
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

test("only Leo moves, and nothing on the page is 3D or kept as its own layer", async () => {
  const page = await open(390, 844);
  const odd = await page.evaluate(() => [...document.querySelectorAll(".mh, .mh *")].filter((el) => {
    const c = getComputedStyle(el);
    return (c.animationName !== "none" && !el.closest(".walk")) || c.willChange !== "auto" || c.transformStyle !== "flat" || c.perspective !== "none" || c.transform.startsWith("matrix3d");
  }).map((el) => el.className));
  assert.deepStrictEqual(odd, []);
  assert.ok(await page.evaluate(() => document.getAnimations().length) > 0, "Leo does not walk");
  await page.close();
});

test("with Reduce Motion nothing is animated and the still page has Leo on the first hill and in the park", async () => {
  const page = await open(390, 844, { reducedMotion: "reduce" });
  const still = await page.evaluate(() => ({ moving: document.getAnimations().length,
    leos: [...document.querySelectorAll(".walk__dog, .rest")].filter((el) => el.getBoundingClientRect().width > 2).length,
    names: document.querySelectorAll(".plot[id] h3").length }));
  assert.deepStrictEqual(still, { moving: 0, leos: 2, names: 4 });
  await page.close();
});
