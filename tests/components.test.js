/*
 * Checks components.css (PROJECTPLAN.md, step 4.0; DESIGN.md "Components"): the promises the design system makes
 * about the company frame after decision D7. Run with `node --test tests/` from the repository root.
 *
 * - The frame takes every color from tokens.css: no raw hex or rgba in the components.
 * - Math Hound's look (its ink edge, lip, and rounded faces) appears only on its sign board and the one play action
 *   (launch decision D2), so the frame stays quiet.
 * - Buttons are flat: no lip shadow under them.
 * - Every pressable part is at least 44 px tall, and the play action at least 48.
 * - Layout never depends on a query: no @container rule, and no px in any @media or @container rule in any stylesheet.
 * - Each new part of the launch revision has a forced-colors rule.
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

test("Math Hound's edge, lip, corners, and faces appear only on its sign board and the play action (D2)", () => {
  // --lead-edge and --play-edge are the play action's ink edge, so they are held to the same two selectors.
  let seen = 0;
  for (const { selector, body } of RULES) {
    if (/--(?:mh|lead|play)-(?:edge|lip-size|radius|font-)/.test(body)) {
      seen++;
      assert.match(selector, /^a?\.(?:sign|play)\b/, `${selector} uses a Math Hound token`);
    }
  }
  assert.ok(seen >= 3, "the edge test found only " + seen + " rules; its pattern may have stopped matching");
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

test("the play action is at least 48 px tall, by the --target-min token", () => {
  const rule = RULES.find((x) => x.selector === ".play");
  assert.ok(rule, "no .play rule");
  const tokens = fs.readFileSync(path.join(__dirname, "..", "tokens.css"), "utf8");
  const m = /min-height:\s*var\((--[a-z-]+)\)/.exec(rule.body);
  assert.ok(m, ".play takes its min-height from a token");
  const value = new RegExp(m[1] + ":\\s*(\\d+)px").exec(tokens);
  assert.ok(value && Number(value[1]) >= 48, m[1] + " is at least 48px");
});

test("on iPhone and iPad the root size follows the device's Larger Text setting, and never on a Mac (step 6.1)", () => {
  // -apple-system-body is 13 px on a Mac, so the rule must be limited to iOS, which alone has touch callouts.
  assert.match(CSS, /@supports \(font: -apple-system-body\) and \(-webkit-touch-callout: none\) \{ html \{ font: -apple-system-body; \} \}/);
  assert.doesNotMatch(CSS.replace(/@supports[^{]*\{ html \{ font: -apple-system-body; \} \}/, ""), /-apple-system-body/);
});

test("long words may break, and the body is no query container (step 6.1; launch plan Step 2)", () => {
  assert.doesNotMatch(CSS, /body \{[^}]*container:/);
  assert.match(CSS, /body \{[^}]*overflow-wrap: break-word;/);
  // Headings and buttons are flex boxes; their text can only shrink to fit if a word may break anywhere.
  assert.match(CSS, /h1, h2, h3 \{ overflow-wrap: anywhere;/);
  assert.match(CSS, /\.press \{[^}]*overflow-wrap: anywhere;/);
  assert.doesNotMatch(CSS, /hyphens: auto/);
});


// ---------- Launch plan, Step 2: no query decides the layout; the new parts handle forced colors ----------

test("no stylesheet has a container query, or a px width in any @media or @container rule", () => {
  // A px query ignores Larger Text, and container queries are missing from Safari 15 (an old pilot iPad). Layout is
  // intrinsic instead (auto-fit grids with a rem minimum). prefers-reduced-motion and forced-colors have no width.
  const dir = path.join(__dirname, "..");
  const sheets = fs.readdirSync(dir).filter((f) => f.endsWith(".css"));
  assert.ok(sheets.includes("style.css") && sheets.includes("components.css"), "stylesheets not found");
  for (const f of sheets) {
    const css = fs.readFileSync(path.join(dir, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    assert.doesNotMatch(css, /@container/, f + " has a container query");
    assert.doesNotMatch(css, /container(?:-type|-name)?\s*:/, f + " declares a query container");
    for (const q of css.match(/@(?:media|container|supports)[^{]+/g) || []) {
      if (/@supports/.test(q)) continue;
      assert.doesNotMatch(q, /\d\s*px/, f + ": " + q.trim());
    }
  }
});

test("each part added for the launch has a forced-colors rule", () => {
  const forced = (CSS.match(/@media \(forced-colors: active\) \{[\s\S]*$/) || [""])[0];
  assert.ok(forced, "no forced-colors block");
  for (const part of [".play", ".scene", ".clip__stage", ".shot", ".feature__media", ".trust", ".faq__item"]) {
    assert.ok(forced.includes(part), part + " has no forced-colors rule");
  }
});

test("each part added for the launch exists with the class names the pages will use", () => {
  for (const sel of [".scene", ".play", ".shot", ".clip", ".features", ".feature", ".trust", ".faq", ".faq__item"]) {
    assert.ok(RULES.some((r) => r.selector.split(",").some((x) => x.trim().startsWith(sel))), "no rule for " + sel);
  }
});

test("the sign board's press sink is a token, so Less motion can take it to nothing", () => {
  assert.match(CSS, /a\.sign:active \{[^}]*translateY\(var\(--press-sink\)\)/);
});

test("the FAQ's column cannot outgrow a narrow screen at the largest text size (Step 7)", () => {
  // Found by tests/browser/layout.test.js on the support page: at 312 percent text on a 320 px phone a default grid column
  // grew to its longest word and the items spilled 19 px past the window.
  assert.match(CSS, /\.faq \{[^}]*grid-template-columns: minmax\(0, 1fr\);/);
});
