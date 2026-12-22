/*
 * Down the lane, the top of the Math Hound page (lane.css; DESIGN.md, "The Math Hound page's lane"; owner, 2026-12-21). These
 * hold what can be read from the files; tests/browser/lane.test.js measures the page itself.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const MH = read("math-hound/index.html");
const CSS = read("lane.css");
const BARE = CSS.replace(/\/\*[\s\S]*?\*\//g, "");
const LANE = MH.slice(MH.indexOf('<div class="lane">'), MH.indexOf('<div class="mh-lawn">'));
const HOUSES = { plus: "Plus and Minus", times: "Times tables", division: "Division", fractions: "Fractions" };
const ART = { plus: "plus", times: "times", division: "div", fractions: "frac" };

test("lane.css keeps the site's rules: token colors, no layout query, no 3D, filter or kept layer, no long dash", () => {
  assert.doesNotMatch(BARE, /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(/i);
  assert.doesNotMatch(CSS, /,\s*\/\*/, "a comma followed by a comment: a selector list was cut in two");
  assert.doesNotMatch(BARE, /@container|perspective|preserve-3d|rotate[XY3]|will-change|filter\s*:/);
  for (const q of BARE.match(/@media[^{]+/g) || []) assert.match(q, /prefers-reduced-motion|forced-colors/, q.trim());
  assert.doesNotMatch(CSS + LANE, /[\u2013\u2014]/);
});

test("every drawing on the lane exists and carries a ?v= tag", () => {
  const urls = [...BARE.matchAll(/url\("([^"]+)"\)/g), ...LANE.matchAll(/<img[^>]* src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(urls.length > 40, "found only " + urls.length);
  for (const u of urls) {
    assert.match(u, /^\/(?:art|apps)\/[^?]+\?v=\d+$/, u);
    assert.ok(fs.existsSync(path.join(ROOT, u.replace(/\?.*/, ""))), u + " does not exist");
  }
});

test("Leo moves only where motion is welcome and the browser can tie it to the scroll", () => {
  const guard = BARE.indexOf("@media (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  assert.ok(guard > 0);
  assert.match(BARE.slice(guard), /^@media[^{]+\{\s*@supports \(animation-timeline: view\(\)\)/);
  assert.doesNotMatch(BARE.slice(0, guard), /animation|transition|view-timeline/, "something moves outside the guard");
  // Only movement, so a frame costs the phone almost nothing.
  for (const [, body] of BARE.matchAll(/@keyframes [a-z]+ \{((?:[^{}]*\{[^}]*\})*)/g)) for (const [, props] of body.matchAll(/\{([^}]*)\}/g)) assert.match(props.trim(), /^transform: [^;]+;$/);
});

test("Safari 15 gets whole lengths and a clipped lane: vh before svh, hidden before clip", () => {
  assert.match(BARE, /--sh: 1vh;/);
  assert.match(BARE, /@supports \(height: 1svh\) \{ \.mh \{ --sh: 1svh; \} \}/);
  assert.equal((BARE.match(/svh/g) || []).length, 2, "svh is used outside --sh");
  assert.match(BARE, /\.lane \{[^}]*overflow: hidden; overflow: clip;/);
});

test("the four houses keep their anchors, and each has one board with its name and one line, and no link", () => {
  for (const [id, name] of Object.entries(HOUSES)) {
    const plot = (LANE.match(new RegExp(`<div class="plot" id="${id}">[\\s\\S]*?</div>\\s*</div>`)) || [""])[0];
    assert.match(plot, new RegExp(`src="/art/lane/house-${ART[id]}\\.png\\?v=\\d+" alt=""`), id + " has no house");
    assert.match(plot, new RegExp(`<div class="board">\\s*<h3>${name}</h3>\\s*<p>[^<]+</p>\\s*</div>`), id);
    // Those are the only words a house has (owner, 2026-12-21: one set of words).
    assert.equal((plot.match(/<(?:h\d|p)\b/g) || []).length, 2, id);
    assert.doesNotMatch(plot, /<a\b|<button\b/, id + " holds a link");
  }
  assert.equal((MH.match(/href="https:\/\/try\.hearthandwit\.com\/"/g) || []).length, 1, "the free preview is not linked once, in the hero");
  assert.doesNotMatch(MH, /New in version/);
});

test("each house is laid out at its own drawing's height, so it stands on its shadow", () => {
  // The heights in lane.css are read off the pictures; a new crop needs its own. A PNG's size is at bytes 16 and 20.
  const size = (k) => { const b = fs.readFileSync(path.join(ROOT, `art/lane/house-${k}.png`)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
  const say = ([w, h]) => `calc(290 * ${h} / ${w} * var(--u))`;
  const rule = (k) => (BARE.match(new RegExp(`\\.hill--${k} \\{([^}]*)\\}`)) || [])[1] || "";
  assert.ok(BARE.includes("--tall: " + say(size("plus"))), "Plus and Minus");
  for (const k of ["times", "div", "frac"]) assert.ok(rule(k).includes("--tall: " + say(size(k))), k);
  // And each hill leaves the room the next house needs.
  for (const [k, next] of [["plus", "times"], ["times", "div"], ["div", "frac"]]) assert.ok(rule(k).includes("--next: " + say(size(next))), k + " to " + next);
});

test("every drawing is decorative, and Leo is on every hill and sits in the park", () => {
  for (const img of LANE.match(/<img[^>]*>/g)) if (!/badge|app-store/.test(img)) assert.match(img, /alt=""/, img);
  assert.equal((LANE.match(/leo-trot\.svg/g) || []).length, 5);
  assert.equal((LANE.match(/leo-sit\.svg/g) || []).length, 1);
  for (const m of BARE.matchAll(/content:\s*("[^"]*")/g)) assert.equal(m[1], '""');
});

test("the end of the lane has the walk's words and a way back to Home, a 48 px target", () => {
  assert.match(LANE, /<h3>Walk with Leo<\/h3>/);
  assert.match(LANE, /<p class="mh-gate__home"><a href="\/">Back to Home<\/a><\/p>/);
  assert.match(BARE, /\.mh-gate__home a \{[^}]*min-height: var\(--target-min\)/);
});

test("at the largest text sizes the words are held to a share of the window, never under 200 percent on a 390 px phone", () => {
  for (const sel of [".board p", ".post p"]) {
    const cap = Number((BARE.match(new RegExp(sel.replace(".", "\\.") + " \\{[^}]*font-size: min\\(var\\(--step-0\\), ([\\d.]+)vw\\);")) || [])[1]);
    assert.ok(cap <= 10 && 390 * cap / 100 >= 2 * 17, sel + " is held to " + cap + "vw");
  }
});
