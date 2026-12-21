/*
 * The Math Hound page's geometry, measured in a real page (DESIGN.md, "The Math Hound page's street").
 * tests/math-hound.test.js holds the page's structure; these hold what only a laid-out page can show:
 *   D1  no dead sky: the houses stand one, two or four to a row, never three, each filling its lot, roofs and doors level,
 *       and no band above, between or below the rows is taller than 12% of the screen;
 *   D3  the seven clips are a grid: two to a row on a phone and at most three screens tall, the last row centred;
 *   D4  one content column: the houses' heading, the houses, the clips and the grown-ups' note share their edges;
 *   D5  every link on the page is a 48 px target;
 *   D6  nothing moves, with or without Reduce Motion, and the page is whole: signs whole, Leo there, nothing cut;
 *   D7  at the large text sizes on a phone the signs grow, nothing is cut and no word on a sign is split in two;
 *   D8  the policy pills grow with Larger Text;
 *   D9  what no-break spaces hold together stays on one line, and from 1024 px the hero's three actions share one row;
 *   D10 below the street the page is drawn as a park: the clips on wooden stands with posts in the grass, the
 *       grown-ups' facts on a roofed noticeboard on posts, and no word on the grass;
 *   D11 the noticeboard's notes fill the felt: no row leaves more than one note's width of it bare, or more than 40 px of it under a note;
 *   D12 each clip's stand ends under its own caption, with no blank plank below it, and a row's feet are level;
 *   D15 Safari's engine lays the page out as Chromium does, with nothing cut;
 *   D16 in Safari 15, which has no overflow: clip, an anchor never scrolls the houses out of their section;
 *   D17 a house's slices line up: one straight outline from the roof to the ground, and no drawing cut at a joint.
 * D2, D13 and D14 were about the open houses, which the owner took out on 2026-12-21.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { chromium, webkit } = require("playwright-core");
const { PNG } = require("playwright-core/lib/utilsBundle");
const { ROOT, CHROMIUM, serve } = require("./helpers");

/** Open the Math Hound page at a size; `still` asks for Reduce Motion, `text` sets the root font size (Larger Text). */
async function open(browser, base, width, height, { still = true, text = "100%" } = {}) {
  const page = await browser.newPage({ viewport: { width, height } });
  if (still) await page.emulateMedia({ reducedMotion: "reduce" });
  // The clips' files are not fetched: each video's box comes from its width and height attributes and its poster, and
  // the test server sends a whole MP4 for every metadata request, which takes 15 seconds a page.
  await page.route(/\.mp4(\?|$)/, (route) => route.abort());
  await page.goto(base + "/math-hound/", { waitUntil: "networkidle" });
  await page.evaluate((s) => { document.documentElement.style.scrollBehavior = "auto"; document.documentElement.style.fontSize = s; }, text);
  return page;
}

/** Start the server and the browser for one test, and close both after it. */
async function setup(t) {
  const server = await serve();
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  t.after(() => { browser.close(); server.close(); });
  return { browser, base: "http://127.0.0.1:" + server.address().port };
}

/** In the page: each lot's boxes in page coordinates (the house with its roof, its front wall, the sign, the fact picture). */
const readStreet = () => {
  const box = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY, width: r.width, height: r.height }; };
  return {
    vw: document.documentElement.clientWidth,
    head: box(document.querySelector(".mh-child__head")),
    street: box(document.querySelector(".mh-street")),
    gate: box(document.querySelector(".mh-gate")),
    lots: [...document.querySelectorAll(".mh-lot")].map((lot) => ({
      id: lot.id, lot: box(lot), house: box(lot.querySelector(".mh-house")), front: box(lot.querySelector(".mh-front")),
      sign: box(lot.querySelector(".mh-sign")), fact: box(lot.querySelector(".mh-fact")),
    })),
  };
};

/** The lots grouped into rows by where they start, from the top. */
function rowsOf(lots) {
  const rows = [];
  for (const l of lots) {
    const row = rows.find((r) => Math.abs(r[0].lot.top - l.lot.top) <= 1);
    if (row) row.push(l); else rows.push([l]);
  }
  return rows;
}

test("D1: the houses stand one, two or four to a row, level, filling their lots, with no blank band over 12% of the screen", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h, perRow] of [[390, 844, 1], [820, 1180, 2], [1024, 1366, 4], [1366, 1024, 4], [1440, 900, 4]]) {
    const page = await open(browser, base, w, h);
    const s = await page.evaluate(readStreet);
    const at = `${w}x${h}: `, rows = rowsOf(s.lots);
    if (rows.some((r) => r.length !== perRow)) bad.push(at + "the rows are " + rows.map((r) => r.length).join(" ") + ", not " + perRow + " each");
    for (const row of rows) {
      for (const [i, b] of row.entries()) {
        const a = row[0];
        // Level roofs, one pavement, and so level doors: the houses share their top and foot, and each door stands on its foot.
        if (Math.abs(a.house.top - b.house.top) > 1 || Math.abs(a.house.bottom - b.house.bottom) > 1) bad.push(at + a.id + " and " + b.id + " are not the same height");
        if (Math.abs(b.house.bottom - b.front.bottom) > 1) bad.push(at + b.id + "'s door is " + (b.house.bottom - b.front.bottom).toFixed(1) + " px off the ground");
        // Close together: the gap between two houses is small next to a house.
        const gap = i ? b.house.left - row[i - 1].house.right : 0;
        if (gap < 0 || gap > 0.08 * a.house.width) bad.push(at + "the gap before " + b.id + " is " + gap.toFixed(0) + " px");
      }
    }
    for (const l of s.lots) if (l.house.width < 0.9 * l.lot.width) bad.push(at + l.id + " is " + l.house.width.toFixed(0) + " px wide in a " + l.lot.width.toFixed(0) + " px lot");
    // On a laptop the street uses most of the width: 80% or more of a 1440 px window.
    if (w === 1440 && s.street.width < 0.8 * s.vw) bad.push(at + "the street is " + s.street.width.toFixed(0) + " px of " + s.vw);
    const bands = [["above the houses", rows[0][0].house.top - s.head.bottom], ["below the houses", s.gate.top - rows.at(-1)[0].house.bottom]];
    for (let r = 1; r < rows.length; r++) bands.push(["over row " + (r + 1), rows[r][0].house.top - rows[r - 1][0].house.bottom]);
    for (const [name, px] of bands) if (px > 0.12 * h) bad.push(at + "the band " + name + " is " + px.toFixed(0) + " px, over 12% of " + h);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D1: at every width from 320 to 1500 px, and with Larger Text, no house is left over in a row, and every sign clears the fact under it", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [text, step] of [["100%", 1], ["150%", 10], ["200%", 10], ["312%", 10]]) {
    const page = await open(browser, base, 320, 900, { text });
    const seen = new Set();
    for (let w = 320; w <= 1500; w += step) {
      await page.setViewportSize({ width: w, height: 900 });
      const s = await page.evaluate(readStreet);
      const rows = rowsOf(s.lots).map((r) => r.length).join(" ");
      seen.add(rows);
      if (!["1 1 1 1", "2 2", "4"].includes(rows)) bad.push(`${w} px at ${text}: the rows are ${rows}`);
      // The sign's ink foot is a 6 px shadow, so 8 px of wall leaves daylight between it and the picture.
      for (const l of s.lots) {
        if (l.fact.top - l.sign.bottom < 8) bad.push(`${w} px at ${text}: ${l.id}'s sign is ${(l.fact.top - l.sign.bottom).toFixed(1)} px over its fact`);
        if (l.sign.top < l.front.top + 8) bad.push(`${w} px at ${text}: ${l.id}'s sign touches its roof`);
      }
    }
    if (text === "100%") assert.deepStrictEqual([...seen], ["1 1 1 1", "2 2", "4"], "the sweep did not see all three layouts");
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D3: the clips are a grid, two to a row and at most three screens tall on a phone, the last row centred on a wide screen", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const read = () => {
    const card = document.querySelector(".mh-clips").getBoundingClientRect();
    const list = document.querySelector(".mh-clips .clips").getBoundingClientRect();
    const items = [...document.querySelectorAll(".mh-clips .clips > li")].map((li) => {
      const r = li.getBoundingClientRect(), v = li.querySelector("video").getBoundingClientRect();
      return { left: r.left, right: r.right, top: Math.round(r.top + scrollY), width: r.width, video: [v.width, v.height], controls: li.querySelector("video").controls, caption: li.querySelector("figcaption").textContent.length };
    });
    return { height: card.height, list: [list.left, list.right], items, scrolls: getComputedStyle(document.querySelector(".mh-clips .clips")).overflowX };
  };
  const rowsOf = (items) => { const rows = new Map(); for (const i of items) rows.set(i.top, (rows.get(i.top) || []).concat(i)); return [...rows.values()]; };
  // A phone: two to a row, so the section is at most three screens tall; every clip keeps its controls and its caption.
  let page = await open(browser, base, 390, 844);
  let c = await page.evaluate(read);
  assert.equal(c.items.length, 7, "a clip is missing");
  assert.deepStrictEqual(rowsOf(c.items).map((r) => r.length), [2, 2, 2, 1], "the phone's rows");
  assert.ok(c.height <= 3 * 844, "the clips section is " + c.height.toFixed(0) + " px on a 844 px phone");
  for (const i of c.items) {
    assert.ok(i.controls && i.video[0] >= 140, "a clip is " + i.video[0].toFixed(0) + " px wide: too small for its controls");
    assert.ok(i.caption > 60, "a clip lost its caption");
  }
  await page.close();
  // A 320 px phone gets one to a row (two left each caption a 118 px column and the section four screens tall): the
  // screen is small at the left with its caption beside and under it at the row's width, and the section is about
  // three screens (3.3 at most). A big text size gets one too, so a caption's words are not squeezed.
  page = await open(browser, base, 320, 568);
  c = await page.evaluate(read);
  assert.deepStrictEqual(rowsOf(c.items).map((r) => r.length), [1, 1, 1, 1, 1, 1, 1], "the 320 px rows");
  assert.ok(c.height <= 3.3 * 568, "the clips section is " + (c.height / 568).toFixed(2) + " screens on a 320 by 568 phone");
  for (const i of c.items) {
    assert.ok(i.controls && i.video[0] >= 80 && i.video[1] >= 80, "a clip is " + i.video.map((v) => v.toFixed(0)).join(" by ") + " px on the small phone");
    assert.ok(i.video[0] <= 0.55 * i.width, "a clip is not a small screen beside its caption on the small phone");
  }
  await page.close();
  page = await open(browser, base, 390, 844, { text: "312%" });
  assert.deepStrictEqual(rowsOf((await page.evaluate(read)).items).map((r) => r.length), [1, 1, 1, 1, 1, 1, 1], "the rows at 312%");
  await page.close();
  // Tablets and wider: four and three, every clip one width, the last row centred in the card.
  for (const [w, h] of [[820, 1180], [1024, 1366], [1366, 1024], [1440, 900]]) {
    page = await open(browser, base, w, h);
    c = await page.evaluate(read);
    const rows = rowsOf(c.items);
    assert.deepStrictEqual(rows.map((r) => r.length), [4, 3], "the rows at " + w);
    const widths = c.items.map((i) => i.width);
    assert.ok(Math.max(...widths) - Math.min(...widths) < 1, "the clips are not one width at " + w);
    const last = rows[1], left = last[0].left - c.list[0], right = c.list[1] - last[2].right;
    assert.ok(Math.abs(left - right) < 2, "the last row is not centred at " + w + ": " + left.toFixed(0) + " and " + right.toFixed(0));
    assert.equal(c.scrolls, "visible", "the clips scroll sideways at " + w);
    await page.close();
  }
});

test("D4: the houses' heading, the houses, the clips and the grown-ups' note share one column and one left edge", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h] of [[320, 568], [390, 844], [820, 1180], [1024, 1366], [1366, 1024], [1440, 900]]) {
    const page = await open(browser, base, w, h);
    const e = await page.evaluate(() => {
      const edge = (sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; };
      return {
        boxes: { head: edge(".mh-child__head"), street: edge(".mh-street"), clips: edge(".mh-clips"), grown: edge(".mh-grown"), hero: edge(".mh-hero__body") },
        // Where each section's heading starts: one edge for the words too.
        words: { hero: edge("#mh-title")[0], child: edge("#child-title")[0], clips: edge("#play-title")[0], grown: edge("#grown-title")[0] },
      };
    });
    const boxes = Object.entries(e.boxes), words = Object.entries(e.words);
    // The street alone may be wider than the column (the lots use a laptop's width), centred
    // on it and never narrower; everything else shares the column's two edges.
    const [hl, hr] = boxes[0][1];
    for (const [name, [l, r]] of boxes) {
      if (name === "street") { if (l > hl + 1 || r < hr - 1 || Math.abs((l + r) - (hl + hr)) > 2) bad.push(`${w}: the street spans ${l} to ${r}, the column ${hl} to ${hr}`); continue; }
      if (Math.abs(l - hl) > 1 || Math.abs(r - hr) > 1) bad.push(`${w}: ${name} spans ${l} to ${r}, the heading ${boxes[0][1]}`);
    }
    for (const [name, l] of words) if (Math.abs(l - words[0][1]) > 3) bad.push(`${w}: the ${name} heading starts at ${l}, the hero's at ${words[0][1]}`);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D5: every link on the page is a 48 px target at 320, 390, 820 and 1440 px", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h] of [[320, 568], [390, 844], [820, 1180], [1440, 900]]) {
    const page = await open(browser, base, w, h);
    const small = await page.evaluate(() => [...document.querySelectorAll("a[href]")].filter((a) => !a.classList.contains("skip")).map((a) => {
      const r = a.getBoundingClientRect();
      return { text: (a.textContent.trim() || a.querySelector("img")?.alt || a.getAttribute("href")).slice(0, 40), w: Math.round(r.width), h: Math.round(r.height) };
    }).filter((a) => a.h < 48 || a.w < 48));
    for (const a of small) bad.push(`${w}: "${a.text}" is ${a.w} x ${a.h}`);
    // The skip link is off the screen until it has focus; then it is a 48 px target too.
    await page.focus("a.skip");
    const skip = await page.evaluate(() => { const r = document.querySelector("a.skip").getBoundingClientRect(); return [r.width, r.height]; });
    if (skip[0] < 48 || skip[1] < 48) bad.push(`${w}: the skip link is ${skip}`);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

/** In the page: what is cut. Text boxes wider than their column, signs that spill off their walls, sideways scroll. */
const readCuts = () => {
  const out = [];
  const root = document.documentElement;
  if (root.scrollWidth !== root.clientWidth) out.push("the page scrolls sideways: " + root.scrollWidth + " over " + root.clientWidth);
  for (const el of document.querySelectorAll(".mh h1, .mh h2, .mh h3, .mh p, .mh a, .mh figcaption, .mh li, .foot a, .top a")) {
    const r = el.getBoundingClientRect();
    if (r.width && (r.left < -0.5 || r.right > root.clientWidth + 0.5)) out.push("past the screen's edge: " + el.textContent.trim().slice(0, 30));
    // A block of words wider than its own box is cut or spills (the lots are left out: their ground strips are wide).
    if (/^(H\d|P|FIGCAPTION)$/.test(el.tagName) && el.scrollWidth > el.clientWidth + 1) out.push("wider than its box: " + el.textContent.trim().slice(0, 30));
  }
  for (const lot of document.querySelectorAll(".mh-lot")) {
    const front = lot.querySelector(".mh-front").getBoundingClientRect(), el = lot.querySelector(".mh-sign"), sign = el.getBoundingClientRect();
    if (sign.top < front.top || sign.bottom > front.bottom || sign.left < front.left || sign.right > front.right) out.push(lot.id + "'s sign leaves its wall");
    for (const words of el.children) {
      const r = words.getBoundingClientRect();
      if (r.top < sign.top || r.bottom > sign.bottom || r.left < sign.left || r.right > sign.right) out.push(lot.id + "'s words leave their sign");
    }
  }
  return out;
};

/** In the page: the words of the signs and the gate's board that are broken inside themselves (more than one line box). */
const readSplits = () => {
  const out = [];
  for (const board of document.querySelectorAll(".mh-sign, .mh-gate__board")) {
    const walker = document.createTreeWalker(board, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      // \S leaves out the no-break space, so a held phrase ("Ages 5 to 7.") is several words here; D9 holds the phrases.
      for (const m of n.data.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
        if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) out.push(m[0]);
      }
    }
  }
  return out;
};

test("D6: nothing on the page moves, with or without Reduce Motion, and it is whole: Leo in the hero and at the park, nothing cut", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h] of [[390, 844], [1024, 1366], [1440, 900]]) for (const still of [true, false]) {
    const page = await open(browser, base, w, h, { still });
    const at = `${w}${still ? " with Reduce Motion" : ""}: `;
    // Read at the top, with the houses in view and at the foot, so a scroll-driven animation would be caught.
    for (const y of [0, 0.3, 1]) {
      const moving = await page.evaluate((f) => { scrollTo(0, f * document.documentElement.scrollHeight); return document.getAnimations().length; }, y);
      if (moving) bad.push(at + moving + " animations run");
    }
    const m = await page.evaluate(() => {
      scrollTo(0, 0);
      const layers = [];
      for (const el of document.querySelectorAll(".mh, .mh *")) for (const pseudo of [null, "::before", "::after"]) {
        const c = getComputedStyle(el, pseudo);
        if (c.animationName !== "none" || c.willChange !== "auto" || c.transformStyle !== "flat" || c.perspective !== "none" || c.transform.startsWith("matrix3d")) layers.push(el.className + (pseudo || ""));
      }
      return { layers, leos: [...document.querySelectorAll("img.mh-leo")].map((i) => { const r = i.getBoundingClientRect(); return i.complete && i.naturalWidth > 0 && r.width > 100 && r.left >= 0 && r.right <= document.documentElement.clientWidth; }) };
    });
    if (m.layers.length) bad.push(at + "animated, 3D or a kept layer: " + m.layers.join(", "));
    if (m.leos.length !== 2 || m.leos.includes(false)) bad.push(at + `Leo is missing or cut (${m.leos})`);
    for (const c of await page.evaluate(readCuts)) bad.push(at + c);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D7: at 200% and 312% text on a phone the signs grow, nothing is cut, and no word on a sign or the gate's board is split in two", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  const signs = () => [...document.querySelectorAll(".mh-sign")].map((el) => ({ id: el.closest("li").id, height: el.getBoundingClientRect().height, name: parseFloat(getComputedStyle(el.querySelector("h3")).fontSize), line: parseFloat(getComputedStyle(el.querySelector("p")).fontSize) }));
  for (const [w, h] of [[390, 844], [320, 568]]) {
    const usual = await open(browser, base, w, h);
    const before = await usual.evaluate(signs);
    await usual.close();
    for (const text of ["200%", "312%"]) {
      const page = await open(browser, base, w, h, { text });
      const at = `${w} at ${text}: `;
      for (const c of await page.evaluate(readCuts)) bad.push(at + c);
      for (const word of await page.evaluate(readSplits)) bad.push(at + `"${word}" is split across lines`);
      for (const [i, s] of (await page.evaluate(signs)).entries()) {
        if (s.height < 1.5 * before[i].height) bad.push(at + `${s.id}'s sign grew only from ${before[i].height.toFixed(0)} to ${s.height.toFixed(0)} px`);
        // Its line reaches 200 percent on a 390 px phone.
        if (w === 390 && s.line < 2 * before[i].line - 0.5) bad.push(at + `${s.id}'s line is ${s.line} px, under 200% of ${before[i].line}`);
        if (s.name < s.line) bad.push(at + `${s.id}'s name is smaller than its line`);
      }
      await page.close();
    }
  }
  assert.deepStrictEqual(bad, []);
});

test("D8: with Larger Text the policy pills grow to 200% or more on a 390 px phone, one to a row when they do not fit", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const read = () => {
    const card = document.querySelector(".mh-grown").getBoundingClientRect();
    return { vw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, card: [card.left, card.right], pills: [...document.querySelectorAll(".mh-grown .tile__links a")].map((a) => { const r = a.getBoundingClientRect(); return { text: a.textContent, size: parseFloat(getComputedStyle(a).fontSize), left: r.left, right: r.right, top: r.top, bottom: r.bottom }; }) };
  };
  let page = await open(browser, base, 390, 844);
  const base16 = (await page.evaluate(read)).pills[0].size;
  await page.close();
  for (const text of ["200%", "312%"]) {
    page = await open(browser, base, 390, 844, { text });
    const m = await page.evaluate(read);
    assert.equal(m.pills.length, 2);
    for (const p of m.pills) {
      assert.ok(p.size >= 2 * base16 - 0.5, `at ${text} "${p.text}" is ${p.size} px, under 200% of ${base16}`);
      assert.ok(p.left >= m.card[0] && p.right <= m.card[1], `at ${text} "${p.text}" runs out of the card`);
      assert.ok(p.bottom - p.top >= 48, `at ${text} "${p.text}" is under 48 px tall`);
    }
    // Side by side only if both fit; here they do not, so each has a row.
    assert.ok(m.pills[1].top >= m.pills[0].bottom, `at ${text} the two pills overlap or share a row they do not fit`);
    assert.ok(m.sw <= m.vw, `at ${text} the page scrolls sideways`);
    await page.close();
  }
});

test("D9: what no-break spaces hold together stays on one line at every size, and from 1024 px the hero's three actions share one row", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  let page;
  for (const [w, h, text] of [[320, 568], [390, 844], [820, 1180], [1024, 1366], [1366, 1024], [1440, 900], [320, 568, "200%"], [390, 844, "200%"], [820, 1180, "200%"], [320, 568, "312%"], [390, 844, "312%"]]) {
    page = await open(browser, base, w, h, text ? { text } : {});
    // Each run of characters joined by no-break spaces, up to the next plain space, and the number of lines it is on.
    const held = await page.evaluate(() => {
      const out = [];
      for (const p of document.querySelectorAll(".mh-sign p")) for (const m of p.firstChild.data.matchAll(/[^ \n]*\u00a0[^ \n]*/g)) {
        const range = document.createRange();
        range.setStart(p.firstChild, m.index); range.setEnd(p.firstChild, m.index + m[0].length);
        out.push({ text: m[0].replace(/\u00a0/g, " "), lines: new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size, size: parseFloat(getComputedStyle(p).fontSize) });
      }
      return out;
    });
    assert.deepStrictEqual(held.map((p) => p.text), ["to 20.", "Ages 5 to 7.", "1 to 12.", "2 to 5.", "2 to 5.", "Grades 3 and 4."], "the held phrases");
    for (const p of held) {
      if (p.lines !== 1) bad.push(`${w} px${text ? " at " + text : ""}: "${p.text}" is on ${p.lines} lines`);
      if (p.size < 16) bad.push(`${w} px: "${p.text}" is ${p.size} px`);
    }
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
  // The hero: the yellow action, the store badge and the free look on one row, in that order, none wrapped under.
  for (const [w, h] of [[1024, 1366], [1024, 768], [1366, 1024], [1440, 900]]) {
    page = await open(browser, base, w, h);
    const row = await page.evaluate(() => [".mh-hero .play", ".mh-hero .badge", ".mh-hero .hero2__try"].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { left: r.left, right: r.right, mid: (r.top + r.bottom) / 2 }; }));
    assert.ok(Math.abs(row[1].mid - row[0].mid) < 6 && Math.abs(row[2].mid - row[0].mid) < 6, `at ${w} the hero's actions are on more than one row (${row.map((r) => Math.round(r.mid)).join(", ")})`);
    assert.ok(row[0].right <= row[1].left && row[1].right <= row[2].left, `at ${w} the hero's actions overlap or are out of order`);
    await page.close();
  }
});

test("D10: below the street the page is drawn: clips on wooden stands with posts in the grass, the facts on a noticeboard on posts, no word on the grass", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h, text] of [[320, 568], [390, 844], [820, 1180], [1024, 1366], [1366, 1024], [1440, 900], [390, 844, "312%"]]) {
    const page = await open(browser, base, w, h, text ? { text } : {});
    const at = `${w}x${h}${text ? " at " + text : ""}`;
    const m = await page.evaluate(() => {
      const probe = document.createElement("i");
      const color = (v) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
      document.body.append(probe);
      const tokens = { plank: color("--plank"), wood: color("--wood"), paper: color("--paper"), grass: color("--grass"), tree: color("--tree") };
      probe.remove();
      const cs = (el, pseudo) => getComputedStyle(el, pseudo);
      const lawn = document.querySelector(".mh-lawn"), grown = document.querySelector(".mh-grown"), sign = document.querySelector(".mh-clips__sign");
      const box = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY }; };
      // The nearest painted ground behind each run of words in the lower half: an element's own background color.
      const ground = (el) => { for (let e = el; e; e = e.parentElement) { const c = cs(e).backgroundColor; if (c !== "rgba(0, 0, 0, 0)") return c; } return "none"; };
      return {
        tokens, sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth,
        lawn: { image: cs(lawn).backgroundImage, color: cs(lawn).backgroundColor, box: box(lawn) },
        park: box(document.querySelector(".mh-park")), foot: box(document.querySelector(".foot")),
        sign: { color: cs(sign).backgroundColor, posts: parseFloat(cs(sign, "::after").height) },
        stands: [...document.querySelectorAll(".mh-clips .clips > li")].map((li) => {
          const fig = li.querySelector(".clip");
          return { li: box(li), fig: box(fig), color: cs(fig).backgroundColor, edge: parseFloat(cs(fig).borderTopWidth), posts: parseFloat(cs(li, "::after").height), postsTop: parseFloat(cs(li, "::after").top), liH: li.offsetHeight, frame: parseFloat(cs(li.querySelector(".clip__stage")).borderTopWidth) };
        }),
        grown: { color: cs(grown).backgroundColor, roof: parseFloat(cs(grown, "::before").height), posts: parseFloat(cs(grown, "::after").height), felt: cs(document.querySelector(".mh-facts")).backgroundColor, box: box(grown),
          notes: [...document.querySelectorAll(".mh-facts li")].map((li) => ({ color: cs(li).backgroundColor, pin: parseFloat(cs(li, "::before").width), box: box(li) })) },
        words: [...document.querySelectorAll(".mh-lawn :is(h2, h3, p, figcaption, a)")].map((el) => [el.textContent.trim().slice(0, 24), ground(el)]),
      };
    });
    if (m.sw > m.vw) bad.push(`${at}: the page scrolls sideways`);
    // The lawn: the park drawings on grass, from the road's verge to the footer's hedge with nothing between.
    for (const art of ["park-grass", "park-path", "park-far"]) if (!m.lawn.image.includes(art + ".svg")) bad.push(`${at}: the lawn has no ${art}`);
    if (m.lawn.color !== m.tokens.grass) bad.push(`${at}: the lawn's ground is ${m.lawn.color}`);
    if (Math.abs(m.lawn.box.top - m.park.bottom) > 1 || Math.abs(m.lawn.box.bottom - m.foot.top) > 1) bad.push(`${at}: the lawn does not run from the road to the footer`);
    if (m.lawn.box.left > 0 || m.lawn.box.right < m.vw) bad.push(`${at}: the lawn is not the screen's width`);
    // The title plank and the stands.
    if (m.sign.color !== m.tokens.plank || !(m.sign.posts >= 16)) bad.push(`${at}: the clips' title is not a plank on posts`);
    if (m.stands.length !== 7) bad.push(`${at}: ${m.stands.length} stands`);
    for (const [i, s] of m.stands.entries()) {
      if (s.color !== m.tokens.plank || s.edge < 2 || s.frame < 2) bad.push(`${at}: clip ${i + 1} is not a wooden stand with an ink-framed screen`);
      if (!(s.posts >= 12) || s.postsTop < s.liH) bad.push(`${at}: clip ${i + 1} has no posts under it`);
      // The stand hangs from the top of its place in the row and ends inside it; the places of a row are one height,
      // so a row's feet are level (D12 holds that a stand ends under its own caption).
      if (s.fig.bottom - s.li.bottom > 1 || Math.abs(s.fig.top - s.li.top) > 1) bad.push(`${at}: clip ${i + 1}'s stand is not at the top of its place in the row`);
    }
    // Posts have room: the next row starts below the feet of the row above.
    const tops = [...new Set(m.stands.map((s) => Math.round(s.li.top)))].sort((a, b) => a - b);
    for (let r = 1; r < tops.length; r++) {
      const above = m.stands.filter((s) => Math.round(s.li.top) === tops[r - 1]);
      const feet = Math.max(...above.map((s) => s.li.bottom + 4 + s.posts));
      if (tops[r] < feet) bad.push(`${at}: row ${r + 1} of the clips starts ${Math.round(feet - tops[r])} px over the posts above it`);
    }
    // The noticeboard.
    if (m.grown.color !== m.tokens.wood || !(m.grown.roof >= 12) || !(m.grown.posts >= 30) || m.grown.felt !== m.tokens.tree) bad.push(`${at}: the grown-ups' facts are not on a roofed noticeboard on posts`);
    if (m.grown.notes.length !== 5) bad.push(`${at}: ${m.grown.notes.length} notes on the noticeboard`);
    for (const [i, n] of m.grown.notes.entries()) {
      if (n.color !== m.tokens.paper || !(n.pin >= 10)) bad.push(`${at}: note ${i + 1} is not pinned paper`);
      if (n.box.left < m.grown.box.left || n.box.right > m.grown.box.right) bad.push(`${at}: note ${i + 1} runs out of the board`);
    }
    if (m.foot.top - (m.grown.box.bottom + 4 + m.grown.posts) < 0) bad.push(`${at}: the noticeboard's posts run into the footer`);
    // Every word in the lower half is on a plank, paper, a white pill or the video's own ground: never on grass or felt.
    for (const [text, g] of m.words) if (g === m.tokens.grass || g === m.tokens.tree || g === m.tokens.wood || g === "none") bad.push(`${at}: "${text}" is on ${g}`);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D11: on the noticeboard no row of notes leaves more than one note's width of felt bare, or 40 px of it under a note, at 820, 1024, 1366 and 1440 px", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h, text] of [[820, 1180], [1024, 1366], [1366, 1024], [1440, 900], [390, 844], [320, 568], [390, 844, "312%"]]) {
    const page = await open(browser, base, w, h, text ? { text } : {});
    const at = `${w}x${h}${text ? " at " + text : ""}`;
    const m = await page.evaluate(() => {
      const felt = document.querySelector(".mh-facts"), cs = getComputedStyle(felt), r = felt.getBoundingClientRect();
      // The felt's inner box (inside its edge and padding), and each note's laid-out box (offset*: a note is turned a
      // little, and a turned box's bounding rectangle is wider than the note).
      const inner = r.width - parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      return { inner, gap: parseFloat(cs.columnGap), sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth,
        notes: [...felt.children].map((li) => ({ top: li.offsetTop, left: li.offsetLeft, width: li.offsetWidth, height: li.offsetHeight })) };
    });
    if (m.sw > m.vw) bad.push(`${at}: the page scrolls sideways`);
    if (m.notes.length !== 5) bad.push(`${at}: ${m.notes.length} notes`);
    // A row is the notes whose boxes overlap in height (a shorter note hangs at the middle of its row, so tops differ).
    // The notes are read in the order they are drawn: from the top, then from the left.
    const drawn = [...m.notes.entries()].map(([i, n]) => ({ ...n, child: i + 1 })).sort((a, b) => a.top - b.top || a.left - b.left);
    const rowList = [];
    for (const n of drawn) {
      const row = rowList.find((r) => r.some((o) => n.top < o.top + o.height && o.top < n.top + n.height));
      if (row) row.push(n); else rowList.push([n]);
    }
    for (const row of rowList) row.sort((a, b) => a.left - b.left);
    const rows = new Map(rowList.map((row, i) => [i, row]));
    const narrowest = Math.min(...m.notes.map((n) => n.width));
    for (const [i, row] of [...rows.values()].entries()) {
      // Felt under a note as well as beside it: no note ends more than 40 px above its
      // row's lowest foot, so no short note stands over a bare band beside a long one.
      const foot = Math.max(...row.map((n) => n.top + n.height));
      for (const n of row) {
        const under = foot - (n.top + n.height);
        if (under > 40) bad.push(`${at}: note ${n.child} in row ${i + 1} has ${under.toFixed(0)} px of felt under it`);
      }
      const used = row.reduce((sum, n) => sum + n.width, 0) + m.gap * (row.length - 1);
      const bare = m.inner - used;
      if (bare > narrowest) bad.push(`${at}: row ${i + 1} leaves ${bare.toFixed(0)} px of felt bare, and a note is ${narrowest.toFixed(0)} px`);
      if (bare < -1) bad.push(`${at}: row ${i + 1} is ${(-bare).toFixed(0)} px wider than the felt`);
    }
    // Three and two on a laptop, two, two and one on an upright tablet, one to a row on a phone.
    const counts = [...rows.values()].map((r) => r.length).join(" ");
    const want = w >= 1024 ? "3 2" : w >= 820 ? "2 2 1" : "1 1 1 1 1";
    if (counts !== want) bad.push(`${at}: the rows are ${counts}, not ${want}`);
    // The two long notes are drawn last, by order alone: the three short ones share a laptop's first row.
    const order = [...rows.values()].flat().map((n) => n.child).join(" ");
    if (order !== "1 2 4 5 3") bad.push(`${at}: the notes are drawn in the order ${order}, not 1 2 4 5 3`);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D12: each clip's stand ends under its own caption with no blank plank below, tops and feet level in a row", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h] of [[320, 568], [390, 844], [820, 1180], [1024, 1366], [1366, 1024], [1440, 900]]) {
    const page = await open(browser, base, w, h);
    const stands = await page.evaluate(() => [...document.querySelectorAll(".mh-clips .clips > li")].map((li) => {
      const box = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY }; };
      const fig = li.querySelector(".clip"), legs = getComputedStyle(li, "::before"), feet = getComputedStyle(li, "::after");
      // The lowest thing on the plank: the caption's foot, or the screen's where the screen is beside a short caption.
      const content = Math.max(box(li.querySelector("figcaption")).bottom, box(li.querySelector(".clip__stage")).bottom);
      return { li: box(li), fig: box(fig), content, liH: li.getBoundingClientRect().height,
        legsTop: parseFloat(legs.top), legsBottom: parseFloat(legs.bottom), legsImage: legs.backgroundImage, legsZ: legs.zIndex, feetTop: parseFloat(feet.top) };
    }));
    const rows = new Map();
    for (const s of stands) { const k = Math.round(s.li.top); rows.set(k, (rows.get(k) || []).concat(s)); }
    for (const [i, s] of stands.entries()) {
      const at = `${w} px, clip ${i + 1}: `;
      // No blank wood: the plank ends within 24 px of its caption's foot (its padding, 12 px at most, its edge and a line's slack).
      const blank = s.fig.bottom - s.content;
      if (blank > 24) bad.push(at + "the plank runs " + blank.toFixed(0) + " px below its caption");
      if (blank < 0) bad.push(at + "the caption runs out of the plank");
      // A stand shorter than its row stands on posts that reach the row's ground: drawn behind the plank, from inside
      // it down to where the feet begin.
      if (s.legsImage === "none" || s.legsZ !== "-1") bad.push(at + "no posts behind the plank");
      if (s.li.top + s.legsTop > s.fig.bottom - 4 && s.fig.bottom < s.li.bottom - 1) bad.push(at + "the posts start below the plank");
      if (s.liH - s.legsBottom < s.feetTop - 1) bad.push(at + "the posts stop " + (s.feetTop - (s.liH - s.legsBottom)).toFixed(0) + " px short of the feet");
    }
    for (const row of rows.values()) {
      // Tops level (the planks hang from one line) and feet level (the places share their foot).
      if (Math.max(...row.map((s) => s.fig.top)) - Math.min(...row.map((s) => s.fig.top)) > 1) bad.push(`${w} px: a row's stands do not share their top`);
      if (Math.max(...row.map((s) => s.li.bottom)) - Math.min(...row.map((s) => s.li.bottom)) > 1) bad.push(`${w} px: a row's feet are not level`);
    }
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D15: in WebKit, Safari's engine, the page lays out as in Chromium: the same heights and house widths, nothing cut", { timeout: 240000 }, async (t) => {
  // It needs Playwright's WebKit (npx playwright install webkit), and fails rather than passing where that is missing.
  const { browser, base } = await setup(t);
  const safari = await webkit.launch();
  t.after(() => safari.close());
  const bad = [];
  for (const [w, h, text] of [[320, 568], [390, 844], [820, 1180], [1440, 900], [390, 844, "312%"]]) {
    const at = `${w} px${text ? " at " + text : ""}: `, seen = [];
    for (const engine of [browser, safari]) {
      const page = await open(engine, base, w, h, text ? { text } : {});
      await page.evaluate(() => document.fonts.ready);
      seen.push({ s: await page.evaluate(readStreet), cuts: await page.evaluate(readCuts), height: await page.evaluate(() => document.documentElement.scrollHeight) });
      await page.close();
    }
    const [a, b] = seen;
    for (const c of b.cuts) bad.push(at + c);
    // Within 2 percent: the engines round line heights a little differently, and a line may break elsewhere at 312%.
    const rows = seen.map(({ s }) => rowsOf(s.lots).map((r) => r.length).join(" "));
    if (rows[0] !== rows[1]) bad.push(at + `the rows are ${rows[1]} in WebKit and ${rows[0]} in Chromium`);
    if (Math.abs(a.height - b.height) > (text ? 0.05 : 0.02) * a.height) bad.push(at + `the page is ${b.height} px tall in WebKit and ${a.height} in Chromium`);
    for (const [i, l] of b.s.lots.entries()) {
      if (Math.abs(l.house.width - a.s.lots[i].house.width) > 1) bad.push(at + l.id + " is another width in WebKit");
      if (l.fact.top - l.sign.bottom < 8) bad.push(at + l.id + "'s sign runs into its fact in WebKit");
    }
  }
  assert.deepStrictEqual(bad, []);
});

test("D16: where overflow: clip is unknown (Safari 15), a house's anchor scrolls the page and never the section, so no house is lost", { timeout: 240000 }, async (t) => {
  // Safari 15 falls back to overflow: hidden, a box an anchor can still scroll and a hand cannot scroll back. No build of
  // it is at hand, so the stylesheet is served without the clip, to both engines.
  const { browser, base } = await setup(t);
  const safari = await webkit.launch();
  t.after(() => safari.close());
  const old = read15(require("node:fs").readFileSync(require("node:path").join(ROOT, "math-hound.css"), "utf8"));
  const bad = [];
  for (const [name, engine] of [["Chromium", browser], ["WebKit", safari]]) {
    for (const [w, h] of [[320, 568], [390, 844], [820, 1180], [1440, 900]]) {
      // The four side by side. Reduce Motion turns the site's gliding scroll off: in Playwright's WebKit a glide to an
      // anchor sometimes never starts as a page loads (the page before this one did it too), and that is not this test's matter.
      await Promise.all(["plus", "times", "division", "fractions"].map(async (id) => {
        const page = await engine.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
        await page.route(/\.mp4(\?|$)/, (route) => route.abort());
        await page.route(/\/math-hound\.css/, (route) => route.fulfill({ contentType: "text/css", body: old }));
        await page.goto(base + "/math-hound/#" + id, { waitUntil: "load" });
        // On a busy machine the jump can come late: wait for the house to be near the top and the page still. If it never gets
        // there, the checks below say where it is.
        await page.waitForFunction((house) => {
          const top = document.getElementById(house).getBoundingClientRect().top;
          const same = window.lastY === scrollY; window.lastY = scrollY;
          return same && Math.abs(top) <= 60;
        }, id, { timeout: 15000, polling: 200 }).catch(() => {});
        const m = await page.evaluate((house) => {
          const c = document.querySelector(".mh-child");
          return { overflow: getComputedStyle(c).overflowY, inner: c.scrollTop, spare: c.scrollHeight - c.clientHeight, top: document.getElementById(house).getBoundingClientRect().top };
        }, id);
        const at = `${name}, ${w} px, #${id}: `;
        if (m.overflow !== "hidden") bad.push(at + "the section is " + m.overflow + ", so this is not Safari 15's case");
        if (m.inner !== 0) bad.push(at + "the section scrolled inside itself by " + m.inner + " px");
        if (m.spare > 1) bad.push(at + "the section has " + m.spare + " px to scroll out of sight");
        // It lands 16 px down (scroll-margin-top). On a first visit the web fonts can arrive after the jump and move the line
        // breaks above it by a line or two, so up to 60 px either way is the same landing; a lost house is hundreds off.
        if (Math.abs(m.top) > 60) bad.push(at + "the house is " + m.top.toFixed(0) + " px from the screen's top");
        await page.close();
      }));
    }
  }
  assert.deepStrictEqual(bad, []);
});

/** The page's stylesheet as Safari 15 reads it: no overflow: clip. Throws if the line it takes out is not found. */
function read15(css) {
  const out = css.replace("overflow: hidden; overflow: clip;", "overflow: hidden;");
  assert.ok(out !== css && !/overflow: clip;/.test(out), "math-hound.css no longer has the line this test replaces");
  return out;
}

test("D17: a house's slices line up: one straight outline from the roof to the ground, and plain wall at every joint", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h, text] of [[320, 568], [390, 844], [820, 1180], [1024, 1366], [1440, 900], [390, 844, "312%"]]) {
    const page = await open(browser, base, w, h, text ? { text } : {});
    // The house alone: the trees, the garden and the sign are taken away, and a color no house has stands behind it.
    await page.addStyleTag({ content: ".mh-child { background: #f0f !important; } .mh-lot::before, .mh-lot::after, .mh-house::after { display: none !important; } .mh-sign { visibility: hidden; }" });
    for (const l of (await page.evaluate(readStreet)).lots) {
      const at = `${w} px${text ? " at " + text : ""}, ${l.id}: `;
      const x0 = Math.floor(l.house.left), y0 = Math.floor(l.house.top);
      const png = PNG.sync.read(await page.screenshot({ fullPage: true, clip: { x: x0, y: y0, width: Math.ceil(l.house.width) + 1, height: Math.ceil(l.house.height) } }));
      const px = (x, y) => { const i = (y * png.width + x) * 4; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
      const dark = (x, y) => Math.max(...px(x, y)) < 110;
      // The outline's outer edge on each side, row by row, from under the eaves to just over the ground line.
      const edge = (y, from, step) => { for (let k = 0; k < png.width * 0.2; k++) if (dark(from + k * step, y)) return from + k * step; return -1; };
      const lefts = [], rights = [];
      for (let y = Math.ceil(l.front.top - y0) + 5; y < png.height - 10; y++) { lefts.push(edge(y, 0, 1)); rights.push(edge(y, png.width - 1, -1)); }
      for (const [side, xs] of [["left", lefts], ["right", rights]]) {
        if (xs.includes(-1)) bad.push(at + "the " + side + " outline has a gap");
        else if (Math.max(...xs) - Math.min(...xs) > 1) bad.push(at + "the " + side + " outline steps from " + Math.min(...xs) + " to " + Math.max(...xs));
      }
      // At each joint (over the sign's place, the fact's top and its foot) the wall between the outlines is one plain color.
      const wall = px(Math.round(png.width / 2), Math.round(l.sign.top + l.sign.height / 2 - y0));
      for (const [joint, y] of [["the sign", l.sign.top], ["the fact's top", l.fact.top], ["the fact's foot", l.fact.bottom]]) for (const dy of [-2, 0, 2]) {
        const row = Math.round(y - y0) + dy;
        for (let x = Math.max(...lefts) + 6; x < Math.min(...rights) - 6; x++) {
          if (px(x, row).some((v, i) => Math.abs(v - wall[i]) > 12)) { bad.push(at + "a drawing is cut at " + joint + " (x " + x + ", y " + row + ")"); break; }
        }
      }
    }
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});
