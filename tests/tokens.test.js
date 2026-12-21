/*
 * Checks tokens.css (PROJECTPLAN.md, steps 1.1 and 4.0): every pair of colors the site sets text in meets its contrast floor,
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
  // Button labels on each product's color, and on its deep shade (hover and pressed): 4.5 to 1.
  ...["mh", "ws", "cn", "ck", "brand"].flatMap((p) => [[`--on-${p}`, `--${p}`, 4.5], [`--on-${p}`, `--${p}-deep`, 4.5]]),
  // Large display text and the doors' arrows (the ampersand, a hero line in ember, the arrow on a white door): 3 to 1.
  ["--ember", "--paper", 3], ["--ember", "--card", 3],
  // A control's edge with no ink edge: 3 to 1.
  ["--control-edge", "--paper", 3], ["--control-edge", "--card", 3],
  // Ink on Math Hound's sky and grass, for words in its scenes: 7 to 1.
  ["--ink", "--sky-top", 7], ["--ink", "--grass", 7],
  // The scene band and the play action (launch plan, Step 2).
  ["--ink", "--sky-low", 7], ["--ink-soft", "--sky-low", 7], ["--ember-deep", "--sky-low", 4.5],
  ["--ink", "--hill-back", 7],
  ["--control-edge", "--sky-top", 3],
  ["--play-on", "--play-ground", 7],
  // The Math Hound page's street: ink lettering on a light plank, white words on a house's chalkboard: 7 to 1.
  ["--ink", "--plank", 7], ["--on-chalkboard", "--chalkboard", 7],
  // Home's kitchen table: ink on the floor's two tiles, the linen and the three placemats: 7 to 1.
  ...["--floor-tile", "--floor-tile-2", "--linen", "--mat-blue", "--mat-green", "--mat-peach"].map((g) => ["--ink", g, 7]),
  // The footer's links on Home and the Math Hound page: 7 to 1 on the band, where --ember-deep is 6.4.
  ["--ember-ink", "--band", 7],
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

test("every product has a color, a deep shade, and a fixed text color", () => {
  for (const p of ["mh", "ws", "cn", "ck", "brand"]) {
    for (const suffix of ["", "-deep"]) assert.ok(tokens[`--${p}${suffix}`], `--${p}${suffix}`);
    assert.ok(tokens[`--on-${p}`], `--on-${p}`);
  }
});

test("a product's deep shade is darker than its color, so hover and press read as a change", () => {
  for (const p of ["mh", "ws", "cn", "ck", "brand"]) {
    assert.ok(luminance(resolve(tokens, `--${p}-deep`)) < luminance(resolve(tokens, `--${p}`)), p);
  }
});

// Decision D7: the company frame speaks in Cornice's faces; Math Hound's rounded faces belong to its own tokens.
test("the frame's type roles use Bricolage Grotesque and Figtree, never Math Hound's faces", () => {
  assert.match(tokens["--font-brand"], /^"Bricolage Grotesque"/);
  assert.match(tokens["--font-head"], /^"Bricolage Grotesque"/);
  assert.match(tokens["--font-body"], /^"Figtree"/);
  for (const role of ["--font-brand", "--font-head", "--font-body"]) {
    assert.doesNotMatch(tokens[role], /Fredoka|Andika|Atkinson/, role);
  }
});

test("Math Hound keeps its own faces, edge, and lip in the --mh-* tokens", () => {
  assert.match(tokens["--mh-font-brand"], /^"Fredoka"/);
  assert.match(tokens["--mh-font-head"], /^"Andika"/);
  assert.match(tokens["--mh-font-body"], /^"Atkinson Hyperlegible"/);
  assert.match(tokens["--mh-edge"], /solid var\(--ink\)/);
  assert.ok(tokens["--mh-lip-size"]);
  // The frame has no ink edge or lip of its own any more.
  assert.equal(tokens["--edge"], undefined);
  assert.equal(tokens["--lip-size"], undefined);
});

test("every font file has its license beside it", () => {
  const dir = path.join(__dirname, "..", "fonts");
  const files = fs.readdirSync(dir);
  const licenses = { "bricolage-grotesque": "OFL-BricolageGrotesque.txt", figtree: "OFL-Figtree.txt", fredoka: "OFL.txt", andika: "OFL-Andika.txt", "atkinson-hyperlegible": "OFL-AtkinsonHyperlegible.txt" };
  for (const f of files.filter((n) => n.endsWith(".woff2"))) {
    const family = Object.keys(licenses).find((k) => f.startsWith(k));
    assert.ok(family, "no license listed for " + f);
    assert.ok(files.includes(licenses[family]), "missing " + licenses[family]);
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

test("Less motion takes every duration to nothing, and the hover lift too", () => {
  const durations = Object.keys(tokens).filter((n) => n.startsWith("--dur-"));
  const reduced = reducedMotionRoot(CSS);
  for (const name of durations) assert.match(reduced, new RegExp(name + ":\\s*0ms"), name);
  assert.match(reduced, /--lift:\s*0px/);
});

test("a wrapped button is a rounded box, not an oval, and drawn words stay picture-sized (step 6.1)", () => {
  // In em, the corners stay round-ended on one line and stop short of an oval when Larger Text wraps the words.
  assert.match(CSS, /--radius-pill: 1\.5em;/);
  assert.match(CSS, /--art-label: \d+px;/);
  assert.match(CSS, /--header-room: [\d.]+rem;/);
});


test("Less motion takes the sign board's press sink to nothing", () => {
  assert.ok(tokens["--press-sink"], "no --press-sink token");
  assert.match(reducedMotionRoot(CSS), /--press-sink:\s*0px/);
});

test("the scene colors the launch adds are the app's (look-art.js), and the sky's low end matches look.css", () => {
  assert.equal(tokens["--sky-low"].toLowerCase(), "#e9f6fd");
  assert.equal(tokens["--hill-back"].toLowerCase(), "#b8dfae");
  assert.equal(tokens["--roof-frac"].toLowerCase(), "#b4471d");
  assert.equal(tokens["--target-min"], "48px");
});

test("DESIGN.md forbids ink-soft on the sky's top, the grass, and the far hill, where it is under 7 to 1", () => {
  const design = fs.readFileSync(path.join(__dirname, "..", "DESIGN.md"), "utf8");
  assert.match(design, /ink-soft[^.\n]*(?:never|not|forbid)[^.\n]*sky-top[^.\n]*grass[^.\n]*hill-back/i);
  // And the numbers behind it: those three grounds really are under the 7 to 1 floor for ink-soft.
  for (const g of ["--sky-top", "--grass", "--hill-back"]) {
    assert.ok(contrast(resolve(tokens, "--ink-soft"), resolve(tokens, g)) < 7, "ink-soft on " + g + " is not under 7, so the ban may be stale");
  }
});
