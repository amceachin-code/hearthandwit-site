/*
 * Checks components.css (PROJECTPLAN.md, step 4.0; DESIGN.md "Components"): the promises the design system makes
 * about the company frame after decision D7. Run with `node --test tests/` from the repository root.
 *
 * - The frame takes every color from tokens.css: no raw hex or rgba in the components.
 * - Math Hound's look (its ink edge, lip, and rounded faces) appears only on its sign board, so the frame stays quiet.
 * - Buttons are flat: no lip shadow under them.
 * - Every pressable part is at least 44 px tall.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const CSS = fs.readFileSync(path.join(__dirname, "..", "components.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/**
 * Every plain rule in the file as { selector, body }, at any depth: a rule inside @media or @container is listed
 * with its own selector, since the pattern only matches a selector directly followed by a body with no braces in it.
 * Comments are already removed.
 */
function rules(css) {
  const out = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  for (const [, selector, body] of css.matchAll(re)) {
    const sel = selector.trim();
    if (!sel.startsWith("@")) out.push({ selector: sel, body });
  }
  return out;
}

const RULES = rules(CSS);

test("the file parses into rules", () => {
  assert.ok(RULES.length > 20, "found " + RULES.length);
});

test("no raw colors: every color comes from tokens.css", () => {
  assert.doesNotMatch(CSS, /#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(CSS, /rgba?\(/i);
});

test("Math Hound's edge, lip, corners, and faces appear only on its sign board", () => {
  for (const { selector, body } of RULES) {
    if (/--mh-(edge|lip-size|radius|font-)/.test(body)) {
      assert.match(selector, /^a?\.sign\b/, `${selector} uses a Math Hound token`);
    }
  }
});

test("buttons are flat: no shadow under a .press", () => {
  for (const { selector, body } of RULES) {
    if (/\.press/.test(selector)) assert.doesNotMatch(body, /box-shadow:\s*0 [^;]*var\(--/, selector);
  }
});

test("buttons and doors are at least 44 px tall", () => {
  const min = (sel) => {
    const r = RULES.find((x) => x.selector === sel);
    assert.ok(r, "no rule " + sel);
    const m = /min-height:\s*(\d+)px/.exec(r.body);
    assert.ok(m, sel + " has no min-height");
    return Number(m[1]);
  };
  assert.ok(min(".press") >= 44);
  assert.ok(min(".door") >= 44);
  assert.ok(min(".tile__links a") >= 44);
});

test("on iPhone and iPad the root size follows the device's Larger Text setting, and never on a Mac (step 6.1)", () => {
  // -apple-system-body is 13 px on a Mac, so the rule must be limited to iOS, which alone has touch callouts.
  assert.match(CSS, /@supports \(font: -apple-system-body\) and \(-webkit-touch-callout: none\) \{ html \{ font: -apple-system-body; \} \}/);
  assert.doesNotMatch(CSS.replace(/@supports[^{]*\{ html \{ font: -apple-system-body; \} \}/, ""), /-apple-system-body/);
});

test("the body is the rem container the page layout measures, and long words may break (step 6.1)", () => {
  assert.match(CSS, /body \{[^}]*container: page \/ inline-size;/);
  assert.match(CSS, /body \{[^}]*overflow-wrap: break-word;/);
  // Headings and buttons are flex boxes; their text can only shrink to fit if a word may break anywhere.
  assert.match(CSS, /h1, h2, h3 \{ overflow-wrap: anywhere;/);
  assert.match(CSS, /\.press \{[^}]*overflow-wrap: anywhere;/);
  assert.doesNotMatch(CSS, /hyphens: auto/);
});

