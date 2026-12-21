/*
 * The Math Hound page's geometry, measured in a real page (DESIGN.md, "The Math Hound page's street"). tests/math-hound.test.js holds the page's structure; these hold what only a laid-out page can
 * show:
 *   D1  no dead sky: on a tablet and wider the houses stand two to a row, each filling its lot, rows level, and no band
 *       above, between or below the rows is taller than 12% of the screen;
 *   D2  no open wall leaf touches the screen's edge, a board or the neighbouring house;
 *   D3  the seven clips are a grid: two to a row on a phone and at most three screens tall, the last row centred;
 *   D4  one content column: the houses' heading, the houses, the clips and the grown-ups' note share their edges;
 *   D5  every link on the page is a 48 px target;
 *   D6  the still layout (Reduce Motion) is the whole page: houses open, boards whole, Leo there, nothing cut;
 *   D7  at 312% text on a phone nothing is cut and no word on a house board is split in two.
 *   D9  on a 320 px phone the Fractions tag is one line, and from 1024 px the hero's three actions share one row;
 *   D11 the noticeboard's notes fill the felt: no row leaves more than one note's width of it bare, or more than 40 px of it under a note;
 *   D12 each clip's stand ends under its own caption, with no blank plank below it, and a row's feet are level;
 *   D13 the Division house's wall over its board is drawn, not a lone window in an empty wall;
 *   D14 in forced colors the chalk sketches on the Times tables and Division boards still show;
 *   D15 Safari's engine lays the page out as Chromium does, with every house open and nothing cut.
 *   D16 in Safari 15, which has no overflow: clip, an anchor never scrolls the houses out of their section;
 *   D10 below the street the page is drawn as a park: the clips on wooden stands with posts in the grass, the
 *       grown-ups' facts on a roofed noticeboard on posts, and no word on the grass.
 * The walls are measured in the still layout, which draws them exactly as the scroll leaves them once a house is in view.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { chromium, webkit } = require("playwright-core");
const { PNG } = require("playwright-core/lib/utilsBundle");
const { ROOT, CHROMIUM, CHROMIUM_FULL, serve } = require("./helpers");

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

/**
 * Start the server and the browser for one test, and close both after it. `executablePath` is the headless shell unless
 * a test that compares what is drawn asks for the full build (see D13).
 */
async function setup(t, executablePath = CHROMIUM) {
  const server = await serve();
  const browser = await chromium.launch({ executablePath });
  t.after(() => { browser.close(); server.close(); });
  return { browser, base: "http://127.0.0.1:" + server.address().port };
}

/** In the page: each lot's boxes in page coordinates (the house with its roof, the board, the open leaf's two faces). */
const readStreet = () => {
  const box = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY, width: r.width, height: r.height }; };
  return {
    vw: document.documentElement.clientWidth, vh: innerHeight,
    head: box(document.querySelector(".mh-child__head")),
    street: box(document.querySelector(".mh-street")),
    gate: box(document.querySelector(".mh-gate")),
    lots: [...document.querySelectorAll(".mh-lot")].map((lot) => ({
      id: lot.id, lot: box(lot), house: box(lot.querySelector(".mh-house")), room: box(lot.querySelector(".mh-room")),
      board: box(lot.querySelector(".mh-board")), leaf: box(lot.querySelector(".mh-wall > i")),
      // The chalk sketch's box inside the board (its height and its two margins), and the spare wall above the board
      // with the height its window is drawn at (0 where the wall is plain).
      sketch: ((c) => parseFloat(c.height) + parseFloat(c.marginTop) + parseFloat(c.marginBottom))(getComputedStyle(lot.querySelector(".mh-board"), "::before")),
      spare: lot.querySelector(".mh-spare").getBoundingClientRect().height, spareBox: box(lot.querySelector(".mh-spare")),
      shown: getComputedStyle(lot.querySelector(".mh-wall")).display !== "none",
    })),
  };
};

/**
 * How tall the window on a room's spare wall is drawn, in px (0 where the wall is plain), for each lot of a readStreet()
 * result. Measured in pixels, since the window's size is a clamp() the browser does not resolve in computed style: the
 * spare box is shot with and without its picture, and the rows that differ are the window.
 * The same two shots as D13, so taken the same way (see there): by the full build (the caller's browser), of the
 * window as it stands with the wall scrolled into view, not of the whole page, which the headless shell now and then
 * paints differently the second time. A wall taller than the window (none today) is shot from the whole page.
 */
async function windowsDrawn(page, lots) {
  const vh = page.viewportSize().height;
  const out = [];
  for (const l of lots) {
    const b = l.spareBox;
    if (b.height < 4 || b.width < 4) { out.push(0); continue; }
    const fits = b.height <= vh - 40;
    // Scrolled to 20 px under the window's top (a whole number of pixels), the clip is inside the window.
    const scrolled = fits ? await page.evaluate((top) => { scrollTo(0, Math.max(0, Math.floor(top) - 20)); return scrollY; }, b.top) : 0;
    const clip = { x: Math.ceil(b.left), y: Math.ceil(b.top) - scrolled, width: Math.floor(b.width) - 1, height: Math.floor(b.height) - 1 };
    const shot = async () => PNG.sync.read(await page.screenshot({ fullPage: !fits, clip }));
    const withIt = await shot();
    const tag = await page.addStyleTag({ content: ".mh-spare { background-image: none !important; }" });
    const bare = await shot();
    await tag.evaluate((el) => el.remove());
    let first = -1, last = -1;
    for (let y = 0; y < withIt.height; y++) {
      let differs = false;
      for (let x = 0; x < withIt.width && !differs; x++) { const i = (y * withIt.width + x) * 4; differs = Math.abs(withIt.data[i] - bare.data[i]) + Math.abs(withIt.data[i + 1] - bare.data[i + 1]) + Math.abs(withIt.data[i + 2] - bare.data[i + 2]) > 30; }
      if (differs) { if (first < 0) first = y; last = y; }
    }
    out.push(first < 0 ? 0 : last - first + 1);
  }
  return out;
}

test("D1: on a tablet and wider the houses stand two to a row, fill their lots, and leave no blank band over 12% of the screen", { timeout: 120000 }, async (t) => {
  // The full build: the windows are measured by comparing two shots (windowsDrawn).
  const { browser, base } = await setup(t, CHROMIUM_FULL);
  const bad = [];
  for (const [w, h] of [[820, 1180], [1024, 1366], [1366, 1024], [1440, 900]]) {
    const page = await open(browser, base, w, h);
    const s = await page.evaluate(readStreet);
    (await windowsDrawn(page, s.lots)).forEach((px, i) => { s.lots[i].window = px; });
    const at = `${w}x${h}: `;
    const rows = [s.lots.slice(0, 2), s.lots.slice(2)];
    for (const [a, b] of rows) {
      if (Math.abs(a.lot.top - b.lot.top) > 1) bad.push(at + a.id + " and " + b.id + " are not in one row");
      // Level roofs and one pavement: the two houses share their top and their foot.
      if (Math.abs(a.house.top - b.house.top) > 1 || Math.abs(a.house.bottom - b.house.bottom) > 1) bad.push(at + a.id + " and " + b.id + " are not the same height");
      // Close together: the gap between the two walls is small next to a house.
      const gap = b.house.left - a.house.right;
      if (gap < 0 || gap > 0.06 * a.house.width) bad.push(at + "the gap between " + a.id + " and " + b.id + " is " + gap.toFixed(0) + " px");
    }
    for (const l of s.lots) {
      // Each house fills its lot: all its height, and its width but for the leaf's pad; two houses fill the column.
      if (l.house.width < 0.82 * l.lot.width) bad.push(at + l.id + " is " + l.house.width.toFixed(0) + " px wide in a " + l.lot.width.toFixed(0) + " px lot");
      if (l.house.width < 0.4 * s.street.width) bad.push(at + l.id + " is under 40% of the column");
      // A board is never a tall field of empty chalk: with its sketch it is at most 1.55 times its words' height (its
      // height less the sketch's box), and it stands inside its room.
      const words = l.board.height - l.sketch;
      if (l.board.height > 1.55 * words) bad.push(at + l.id + "'s board is " + l.board.height.toFixed(0) + " px, its words " + words.toFixed(0) + " px");
      if (l.board.top < l.room.top || l.board.bottom > l.room.bottom) bad.push(at + l.id + "'s board is outside its room");
      // The wall a short board leaves above it is not bare: 104 px or more of it has the window, 104 px or taller.
      if (l.spare >= 105 && l.window < 79) bad.push(at + l.id + " has " + l.spare.toFixed(0) + " px of bare wall over its board");
      if (l.spare < 103 && l.window > 0) bad.push(at + l.id + " squeezes a window into " + l.spare.toFixed(0) + " px");
      if (l.window > l.spare + 1) bad.push(at + l.id + "'s window is taller than its wall space");
    }
    // The two boards of a row are evened out: neither is over twice the other's height.
    for (const [a, b] of rows) {
      const r = Math.max(a.board.height, b.board.height) / Math.min(a.board.height, b.board.height);
      if (r > 2) bad.push(at + a.id + "'s and " + b.id + "'s boards are " + a.board.height.toFixed(0) + " and " + b.board.height.toFixed(0) + " px");
    }
    // On a laptop the street uses most of the width: the two lots span 80% or more of a 1440 px window.
    if (w === 1440 && s.street.width < 0.8 * s.vw) bad.push(at + "the street is " + s.street.width.toFixed(0) + " px of " + s.vw);
    // Blank bands: under the heading, between the rows (lawn to the next roof's eave line is roof, not blank: the band is
    // measured to the roof's top), and from the last row's foot to the park gate.
    const bands = [
      ["above the houses", rows[0][0].house.top - s.head.bottom],
      ["between the rows", rows[1][0].house.top - rows[0][0].house.bottom],
      ["below the houses", s.gate.top - rows[1][0].house.bottom],
    ];
    for (const [name, px] of bands) if (px > 0.12 * h) bad.push(at + "the band " + name + " is " + px.toFixed(0) + " px, over 12% of " + h);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D2: every open wall leaf stays 8 px clear of the screen's edge, and off the boards and the neighbouring house", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h] of [[320, 568], [390, 844], [820, 1180], [1024, 1366], [1366, 1024], [1440, 900]]) {
    const page = await open(browser, base, w, h);
    const s = await page.evaluate(readStreet);
    for (const l of s.lots) {
      const at = `${w} px, ${l.id}: `;
      if (!l.shown) { bad.push(at + "the wall is not drawn"); continue; }
      if (l.leaf.width < 12) bad.push(at + "the leaf is only " + l.leaf.width.toFixed(1) + " px wide");
      if (l.leaf.left < 8 || l.leaf.right > s.vw - 8) bad.push(at + "the leaf spans " + l.leaf.left.toFixed(1) + " to " + l.leaf.right.toFixed(1) + " of " + s.vw);
      for (const o of s.lots) {
        const crosses = (b) => Math.min(l.leaf.right, b.right) - Math.max(l.leaf.left, b.left) > 0.5 && Math.min(l.leaf.bottom, b.bottom) - Math.max(l.leaf.top, b.top) > 0.5;
        if (crosses(o.board)) bad.push(at + "the leaf crosses " + o.id + "'s board");
        if (o !== l && crosses(o.house)) bad.push(at + "the leaf crosses " + o.id + "'s house");
      }
    }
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

/** In the page: what is cut. Text boxes wider than their column, boards that spill out of their rooms, sideways scroll. */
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
    const room = lot.querySelector(".mh-room").getBoundingClientRect(), board = lot.querySelector(".mh-board").getBoundingClientRect();
    if (board.top < room.top || board.bottom > room.bottom || board.left < room.left || board.right > room.right) out.push(lot.id + "'s board leaves its room");
    const last = lot.querySelector(".mh-board__try a").getBoundingClientRect();
    if (last.bottom > board.bottom + 0.5 || last.right > board.right + 0.5) out.push(lot.id + "'s link leaves its board");
  }
  return out;
};

test("D6: the still layout is the whole page: every house open with its board whole, Leo in the hero and at the park, nothing cut", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h] of [[390, 844], [1024, 1366], [1440, 900]]) {
    const page = await open(browser, base, w, h, { still: true });
    const s = await page.evaluate(readStreet);
    for (const l of s.lots) {
      if (!l.shown) bad.push(`${w}: ${l.id}'s wall is not drawn`);
      // Open: the wall is a leaf beside the room, a small part of the room's width, not a slab across it.
      if (l.leaf.width > 0.25 * l.room.width) bad.push(`${w}: ${l.id}'s wall covers ${l.leaf.width.toFixed(0)} px of a ${l.room.width.toFixed(0)} px room`);
    }
    const still = await page.evaluate(() => ({
      moving: document.getAnimations().length,
      leos: [...document.querySelectorAll("img.mh-leo")].map((i) => { const r = i.getBoundingClientRect(); return i.complete && i.naturalWidth > 0 && r.width > 100 && r.left >= 0 && r.right <= document.documentElement.clientWidth; }),
    }));
    if (still.moving) bad.push(`${w}: ${still.moving} animations run under Reduce Motion`);
    if (still.leos.length !== 2 || still.leos.includes(false)) bad.push(`${w}: Leo is missing or cut (${still.leos})`);
    for (const c of await page.evaluate(readCuts)) bad.push(`${w}: ${c}`);
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D7: at 312% text on a phone nothing is cut, and no word on a house board or the gate's board is split in two", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  const bad = [];
  for (const [w, h] of [[390, 844], [320, 568]]) {
    const page = await open(browser, base, w, h, { text: "312%" });
    for (const c of await page.evaluate(readCuts)) bad.push(`${w}: ${c}`);
    // A word that wraps inside itself has more than one line box. On the 390 px phone none may; the 320 px phone is held
    // only to "nothing cut" (its board is 200 px wide, narrower than a long word at any size a reader with 312% can use).
    if (w === 390) {
      const split = await page.evaluate(() => {
        const out = [];
        for (const board of document.querySelectorAll(".mh-board, .mh-gate__board")) {
          const walker = document.createTreeWalker(board, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            for (const m of n.data.matchAll(/\S+/g)) {
              const range = document.createRange();
              range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
              const tops = new Set([...range.getClientRects()].map((r) => Math.round(r.top)));
              if (tops.size > 1) out.push(m[0]);
            }
          }
        }
        return out;
      });
      for (const word of split) bad.push(`${w}: "${word}" is split across lines`);
    }
    await page.close();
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

test("D9: on a 320 px phone the Fractions tag is one line, and from 1024 px the hero's three actions share one row", { timeout: 120000 }, async (t) => {
  const { browser, base } = await setup(t);
  let page = await open(browser, base, 320, 568);
  const tags = await page.evaluate(() => [...document.querySelectorAll(".mh-board__tags p")].map((p) => {
    const range = document.createRange(); range.selectNodeContents(p);
    const board = p.closest(".mh-board").getBoundingClientRect(), r = p.getBoundingClientRect();
    return { text: p.textContent, lines: new Set([...range.getClientRects()].map((q) => Math.round(q.top))).size, size: parseFloat(getComputedStyle(p).fontSize), inside: r.left >= board.left && r.right <= board.right };
  }));
  assert.equal(tags.length, 1);
  for (const tag of tags) {
    assert.equal(tag.lines, 1, `"${tag.text}" is on ${tag.lines} lines at 320 px`);
    assert.ok(tag.size >= 14, `"${tag.text}" is ${tag.size} px`);
    assert.ok(tag.inside, `"${tag.text}" runs out of its board`);
  }
  await page.close();
  // At the usual sizes the tags are the body size, and with Larger Text they grow with it (held only by the board's 10vw).
  page = await open(browser, base, 390, 844);
  const normal = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector(".mh-board__tags p")).fontSize));
  assert.ok(Math.abs(normal - 17) < 0.5, "the tags are " + normal + " px on a 390 px phone");
  await page.close();
  page = await open(browser, base, 390, 844, { text: "200%" });
  const large = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector(".mh-board__tags p")).fontSize));
  assert.ok(large >= 2 * 17 - 0.5, "the tags are " + large + " px at 200%");
  await page.close();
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

test("D13: the Division house's wall over its board is filled with its drawing at 820, 1024, 1366 and 1440 px", { timeout: 120000 }, async (t) => {
  // The full build, and a shot of the window as it stands (the wall scrolled into view), not a fullPage one. The headless
  // shell, asked for a clip of the whole page a second time, now and then paints the house's swung front wall (a 3D
  // leaf with its back face hidden) flat across the room: the layout is the same to a hundredth of a pixel, but every
  // pixel of the second shot differs from the first, so the "drawing" seemed to reach the clip's corner and this test
  // failed on and off (15 of 24 measurements in the shell with fullPage; 0 of 32 in each of the shell with a window
  // shot, the full build with fullPage, and the full build with a window shot).
  const { browser, base } = await setup(t, CHROMIUM_FULL);
  const bad = [];
  for (const [w, h] of [[820, 1180], [1024, 1366], [1366, 1024], [1440, 900]]) {
    const page = await open(browser, base, w, h);
    // Nothing is measured until the fonts are in (a board's height sets the wall's) and the wall's pictures are decoded.
    await page.evaluate(async () => {
      await document.fonts.ready;
      const urls = [...getComputedStyle(document.querySelector("#division .mh-spare")).backgroundImage.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
      await Promise.all(urls.map((u) => { const img = new Image(); img.src = u; return img.decode(); }));
    });
    const s = await page.evaluate(readStreet);
    const div = s.lots.find((l) => l.id === "division"), b = div.spareBox;
    const at = `${w}x${h}: `;
    if (b.height < 104) { bad.push(at + "the Division wall is only " + b.height.toFixed(0) + " px; this test expects a tall one"); await page.close(); continue; }
    // What is drawn on the spare wall: the pixels that change when its pictures are taken away.
    if (b.height > h - 40) { bad.push(at + "the Division wall is " + b.height.toFixed(0) + " px, taller than the window; this test shoots it in one window"); await page.close(); continue; }
    // The wall is scrolled to 20 px under the window's top (a whole number of pixels), and the clip is in the window.
    const scrolled = await page.evaluate((top) => { scrollTo(0, Math.floor(top) - 20); return scrollY; }, b.top);
    const clip = { x: Math.ceil(b.left), y: Math.ceil(b.top) - scrolled, width: Math.floor(b.width) - 1, height: Math.floor(b.height) - 1 };
    const withIt = PNG.sync.read(await page.screenshot({ clip }));
    await page.addStyleTag({ content: ".mh-spare { background-image: none !important; }" });
    const bare = PNG.sync.read(await page.screenshot({ clip }));
    // The same shot twice must be the same wall: with the pictures gone the clip's four corners are still plain wall, as
    // they were with them. A shot of some other thing (the fault above) fails here by its own name.
    const corner = (p, x, y) => { const i = (y * p.width + x) * 4; return p.data[i] + "," + p.data[i + 1] + "," + p.data[i + 2]; };
    const corners = (p) => [[0, 0], [p.width - 1, 0], [0, p.height - 1], [p.width - 1, p.height - 1]].map(([x, y]) => corner(p, x, y)).join(" ");
    if (corners(withIt) !== corners(bare)) { bad.push(at + "the two shots are not of the same wall (corners " + corners(withIt) + " and " + corners(bare) + ")"); await page.close(); continue; }
    let x0 = Infinity, x1 = -1, y0 = Infinity, y1 = -1;
    for (let y = 0; y < withIt.height; y++) for (let x = 0; x < withIt.width; x++) {
      const i = (y * withIt.width + x) * 4;
      if (Math.abs(withIt.data[i] - bare.data[i]) + Math.abs(withIt.data[i + 1] - bare.data[i + 1]) + Math.abs(withIt.data[i + 2] - bare.data[i + 2]) > 30) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    }
    if (x1 < 0) { bad.push(at + "nothing is drawn on the Division wall"); await page.close(); continue; }
    const drawnW = x1 - x0 + 1, drawnH = y1 - y0 + 1;
    // The drawing takes 85% or more of the wall's height and 55% or more of its width (56% at 1024 px, where the wall is
    // widest for its height and still too narrow for the two framed pictures), and is cut by no edge: 4 px or
    // more of plain wall on every side (it measures 18, 12, 18 and 9 px at 1366 px; 8 px at the foot at 1024 px).
    if (drawnH < 0.85 * b.height) bad.push(at + "the drawing is " + drawnH + " px tall on a " + b.height.toFixed(0) + " px wall");
    if (drawnW < 0.55 * b.width) bad.push(at + "the drawing is " + drawnW + " px wide on a " + b.width.toFixed(0) + " px wall");
    if (process.env.D13_LOG) console.log(`D13 ${at}wall ${b.left.toFixed(2)},${b.top.toFixed(2)} ${b.width.toFixed(2)}x${b.height.toFixed(2)} clip ${withIt.width}x${withIt.height} drawn x ${x0}..${x1} y ${y0}..${y1} clear left ${x0} top ${y0} right ${withIt.width - 1 - x1} foot ${withIt.height - 1 - y1}`);
    if (x0 < 4 || y0 < 4 || x1 > withIt.width - 5 || y1 > withIt.height - 5) bad.push(at + "the drawing touches the wall space's edge (cut off?): " + x0 + ", " + y0 + ", " + (withIt.width - 1 - x1) + " and " + (withIt.height - 1 - y1) + " px clear at the left, top, right and foot");
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D14: in forced colors the chalk sketches on the Times tables and Division boards show against the board", { timeout: 120000 }, async (t) => {
  // Pixels are read, so the full build and a shot of the window with the sketch scrolled into view, as D13.
  const { browser, base } = await setup(t, CHROMIUM_FULL);
  const bad = [];
  for (const scheme of ["light", "dark"]) for (const [w, h] of [[390, 844], [1024, 1366]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: scheme });
    await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active", colorScheme: scheme });
    await page.route(/\.mp4(\?|$)/, (route) => route.abort());
    await page.goto(base + "/math-hound/", { waitUntil: "networkidle" });
    for (const id of ["times", "division"]) {
      const at = `${scheme} ${w} px, ${id}: `;
      // The sketch's box: the board's ::before, which sits between the last paragraph and the link.
      const box = await page.evaluate((id) => {
        const board = document.querySelector("#" + id + " .mh-board"), link = board.querySelector(".mh-board__try");
        const para = link.previousElementSibling, b = board.getBoundingClientRect(), cs = getComputedStyle(board);
        const top = para.getBoundingClientRect().bottom + scrollY, bottom = link.getBoundingClientRect().top + scrollY;
        // Scrolled to 20 px under the window's top (a whole number of pixels): y is then inside the window.
        document.documentElement.style.scrollBehavior = "auto";
        scrollTo(0, Math.max(0, Math.floor(top) - 20));
        return { x: b.left + parseFloat(cs.borderLeftWidth) + 2, y: top - scrollY, width: b.width - 2 * parseFloat(cs.borderLeftWidth) - 4, height: bottom - top, sketch: parseFloat(getComputedStyle(board, "::before").height), vh: innerHeight };
      }, id);
      if (!(box.sketch >= 40) || box.height < box.sketch) { bad.push(at + "the sketch has no box (" + box.sketch + " px in " + box.height.toFixed(0) + ")"); continue; }
      if (Math.ceil(box.y) + Math.floor(box.height) > box.vh) { bad.push(at + "the sketch's box does not fit the window (" + box.y.toFixed(0) + " + " + box.height.toFixed(0) + " px)"); continue; }
      const png = PNG.sync.read(await page.screenshot({ clip: { x: Math.ceil(box.x), y: Math.ceil(box.y), width: Math.floor(box.width), height: Math.floor(box.height) } }));
      // The board's ground is the clip's corner pixel; the sketch is every pixel far from it (over 380 of 765: black on
      // white or white on black, not an antialiased edge). Twelve dots and more: well over 150 such pixels.
      const g = [png.data[0], png.data[1], png.data[2]];
      let marks = 0;
      for (let i = 0; i < png.data.length; i += 4) if (Math.abs(png.data[i] - g[0]) + Math.abs(png.data[i + 1] - g[1]) + Math.abs(png.data[i + 2] - g[2]) > 380) marks++;
      if (marks < 150) bad.push(at + "only " + marks + " pixels of the sketch stand out from the board");
    }
    await page.close();
  }
  assert.deepStrictEqual(bad, []);
});

test("D15: in WebKit, Safari's engine, the page lays out as in Chromium: the same heights, houses open, nothing cut", { timeout: 240000 }, async (t) => {
  // Measured, never compared as pictures: Playwright's WebKit draws no perspective in a screenshot. It needs its own
  // build (npx playwright install webkit), and the test says so rather than passing where that is missing.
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
    if (Math.abs(a.height - b.height) > (text ? 0.05 : 0.02) * a.height) bad.push(at + `the page is ${b.height} px tall in WebKit and ${a.height} in Chromium`);
    for (const [i, l] of b.s.lots.entries()) {
      if (Math.abs(l.house.width - a.s.lots[i].house.width) > 1) bad.push(at + l.id + " is another width in WebKit");
      if (!l.shown || l.leaf.width > 0.25 * l.room.width) bad.push(at + l.id + "'s wall is not an open leaf in WebKit");
    }
  }
  assert.deepStrictEqual(bad, []);
});

test("D16: where overflow: clip is unknown (Safari 15), a house's anchor scrolls the page and never the section, so no house is lost", { timeout: 240000 }, async (t) => {
  // Safari 15 falls back to overflow: hidden, a box an anchor can still scroll and a hand cannot scroll back. No build of
  // it is at hand, so the stylesheet is served without the clip and with its scroll timelines switched off, to both engines.
  const { browser, base } = await setup(t);
  const safari = await webkit.launch();
  t.after(() => safari.close());
  const old = read15(require("node:fs").readFileSync(require("node:path").join(ROOT, "math-hound.css"), "utf8"));
  const bad = [];
  for (const [name, engine] of [["Chromium", browser], ["WebKit", safari]]) {
    for (const [w, h] of [[320, 568], [390, 844], [820, 1180], [1440, 900]]) {
      for (const id of ["plus", "times", "division", "fractions"]) {
        const page = await engine.newPage({ viewport: { width: w, height: h } });
        await page.route(/\.mp4(\?|$)/, (route) => route.abort());
        await page.route(/\/math-hound\.css/, (route) => route.fulfill({ contentType: "text/css", body: old }));
        await page.goto(base + "/math-hound/#" + id, { waitUntil: "load" });
        // The page glides to an anchor (scroll-behavior), and on a busy machine the glide can start late: wait for the house
        // to be near the top and the page still. If it never gets there, the checks below say where it is.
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
      }
    }
  }
  assert.deepStrictEqual(bad, []);
});

/** The page's stylesheet as Safari 15 reads it: no overflow: clip, and no scroll timelines. Throws if either is not found. */
function read15(css) {
  const out = css.replace("overflow: hidden; overflow: clip;", "overflow: hidden;").replace("@supports (animation-timeline: view())", "@supports (animation-timeline: not-a-value)");
  assert.ok(!/overflow: clip;/.test(out) && out.includes("not-a-value"), "math-hound.css no longer has the lines this test replaces");
  return out;
}
