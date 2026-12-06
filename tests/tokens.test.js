/*
 * Checks tokens.css (PROJECTPLAN.md, step 1.1): every pair of colors the site sets text in meets its contrast floor,
 * and the file keeps the promises DESIGN.md makes about it. Run with `node --test tests/` from the repository root.
 *
 * The floors: 7 to 1 for body and secondary text (WCAG AAA, close to the 6.9 the old page reached), 4.5 to 1 for
 * button labels and small links (AA), 3 to 1 for large display text and for a control's edge (AA large text and
 * non-text contrast).
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const CSS = fs.readFileSync(path.join(__dirname, "..", "tokens.css"), "utf8");

/**
 * The custom properties in the first :root block, as a map of name to raw value, with comments removed. The block's
 * end is found by counting braces, so its layout does not matter. Only that block is read, so the reduced-motion
 * override further down does not replace the main values.
 */
function readTokens(css) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const open = text.search(/:root\s*\{/);
  if (open < 0) throw new Error("tokens.css has no :root block");
  let i = text.indexOf("{", open), depth = 0, end = -1;
  for (; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}" && --depth === 0) { end = i; break; }
  }
  if (end < 0) throw new Error("the :root block in tokens.css is not closed");
  const body = text.slice(text.indexOf("{", open) + 1, end);
  const tokens = {};
  for (const [, name, value] of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) tokens[name] = value.trim();
  return tokens;
}

/** The :root body inside the reduced-motion media query, where every duration is set to nothing. */
function reducedMotionRoot(css) {
  const m = css.match(/prefers-reduced-motion:\s*reduce\)\s*\{\s*:root\s*\{([^}]*)\}/);
  if (!m) throw new Error("tokens.css has no reduced-motion :root block");
  return m[1];
}

/** A token's value with any var() reference followed, so `--on-mh: var(--ink)` gives the ink's hex. */
function resolve(tokens, name, seen = new Set()) {
  if (seen.has(name)) throw new Error("circular token " + name);
  seen.add(name);
  const value = tokens[name];
  if (value === undefined) throw new Error("no token " + name);
  const ref = /^var\((--[a-z0-9-]+)\)$/.exec(value);
  return ref ? resolve(tokens, ref[1], seen) : value;
}

/** WCAG relative luminance of a #rrggbb color. */
function luminance(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error("not a #rrggbb color: " + hex);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The WCAG contrast ratio of two #rrggbb colors. */
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const tokens = readTokens(CSS);

/** Every text-on-ground pair the components in DESIGN.md use, with its floor. Add a row when a component adds one. */
const PAIRS = [
  // Body and secondary text, on every ground: 7 to 1.
  ...["--paper", "--band", "--card"].flatMap((g) => [["--ink", g, 7], ["--ink-soft", g, 7]]),
  // Links and small ember text: 4.5 to 1 on every ground (it reaches about 6.6 to 7).
  ...["--paper", "--band", "--card"].map((g) => ["--ember-deep", g, 4.5]),
  // Button labels on each product's color: 4.5 to 1.
  ["--on-mh", "--mh", 4.5], ["--on-ws", "--ws", 4.5], ["--on-cn", "--cn", 4.5], ["--on-ck", "--ck", 4.5], ["--on-brand", "--brand", 4.5],
  // Large display text (the ampersand, a hero line in ember): 3 to 1.
  ["--ember", "--paper", 3], ["--ember", "--card", 3],
  // A control's edge with no ink edge: 3 to 1.
  ["--control-edge", "--paper", 3], ["--control-edge", "--card", 3],
  // Ink on the sky, for words on a sign board's posts or the scene: 7 to 1.
  ["--ink", "--sky-top", 7], ["--ink", "--grass", 7],
];

for (const [fg, bg, floor] of PAIRS) {
  test(`${fg} on ${bg} is at least ${floor} to 1`, () => {
    const ratio = contrast(resolve(tokens, fg), resolve(tokens, bg));
    assert.ok(ratio >= floor, `${fg} on ${bg} is ${ratio.toFixed(2)} to 1`);
  });
}

test("every color token is a #rrggbb color or a reference to one", () => {
  for (const name of Object.keys(tokens)) {
    const value = resolve(tokens, name);
    if (value.startsWith("#")) assert.match(value, /^#[0-9a-f]{6}$/i, name);
  }
});

test("every product has a color, a lip, and a fixed text color", () => {
  for (const p of ["mh", "ws", "cn", "ck", "brand"]) {
    for (const suffix of ["", "-lip"]) assert.ok(tokens[`--${p}${suffix}`], `--${p}${suffix}`);
    assert.ok(tokens[`--on-${p}`], `--on-${p}`);
  }
});

test("a product's lip is darker than its color, so the press reads as raised", () => {
  for (const p of ["mh", "ws", "cn", "ck", "brand"]) {
    assert.ok(luminance(resolve(tokens, `--${p}-lip`)) < luminance(resolve(tokens, `--${p}`)), p);
  }
});

test("fonts come only from the site's own fonts folder", () => {
  const urls = [...CSS.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(urls.length > 0);
  for (const url of urls) {
    assert.match(url, /^fonts\/[a-z0-9-]+\.woff2$/, url);
    assert.ok(fs.existsSync(path.join(__dirname, "..", url)), "missing " + url);
  }
});

test("Less motion takes every duration to nothing", () => {
  const durations = Object.keys(tokens).filter((n) => n.startsWith("--dur-"));
  const reduced = reducedMotionRoot(CSS);
  for (const name of durations) assert.match(reduced, new RegExp(name + ":\\s*0ms"), name);
});

