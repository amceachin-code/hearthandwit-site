/*
 * Checks the home page and the 404 page (PROJECTPLAN.md, step 4.1) without a browser: what the page links to exists,
 * old addresses still land, the owner's promises are word for word, and the page stylesheet keeps to the tokens.
 * The layout itself (overflow, what is in view on a phone) is checked in headless Chromium, as the plan says.
 * Run with `node --test tests/*.test.js` from the repository root.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const HOME = read("index.html");
const LOST = read("404.html");
const MH = read("math-hound/index.html");
const CK = read("clickers/index.html");
const PAGE_CSS = read("style.css").replace(/\/\*[\s\S]*?\*\//g, "");

/**
 * Every local file a page loads (src and stylesheet or icon href), without its ?v= tag or leading slash.
 * Outside addresses, mailto links, and in-page anchors are left out.
 */
function localFiles(html) {
  const refs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  return refs
    .filter((r) => !/^(https?:|mailto:|#)/.test(r) && r !== "/" && !r.startsWith("/#"))
    .map((r) => r.replace(/[?#].*$/, "").replace(/^\//, ""));
}

/** The text of the page with tags removed and whitespace folded, as a reader would see it. */
const text = (html) => html.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");

test("every local file the home page and the 404 page load exists", () => {
  for (const [name, html] of [["index.html", HOME], ["404.html", LOST], ["math-hound/index.html", MH], ["clickers/index.html", CK]]) {
    const files = localFiles(html);
    assert.ok(files.length >= 3, name + " lists " + files.length + " files");
    for (const f of files) assert.ok(fs.existsSync(path.join(ROOT, f)), name + " loads a missing file: " + f);
  }
});

test("addresses shared before the redesign still land on the page", () => {
  for (const id of ["math-hound", "worksheets", "times-tables-games", "support"]) {
    assert.match(HOME, new RegExp('id="' + id + '"'), "#" + id + " is gone");
  }
});

test("every in-page link has a target", () => {
  for (const [, id] of HOME.matchAll(/href="#([^"]+)"/g)) assert.match(HOME, new RegExp('id="' + id + '"'), "#" + id);
});

test("Flip Wits has left both pages (decision D4)", () => {
  assert.doesNotMatch(HOME + LOST, /flip ?wits/i);
});

test("the promises are the owner's words, exactly as PROJECTPLAN.md last records them", () => {
  // The latest "#### The promises" section is the one on the page; its quoted paragraphs run to the next heading.
  const plan = read("PROJECTPLAN.md");
  const start = plan.lastIndexOf("#### The promises");
  const end = plan.indexOf("\n#", start + 1);
  const quoted = [...plan.slice(start, end).matchAll(/^> (.+)$/gm)].map((m) => m[1].trim());
  assert.ok(quoted.length >= 1, "no quoted promises in the plan");
  const section = HOME.slice(HOME.indexOf('class="promises"'), HOME.indexOf("</section>", HOME.indexOf('class="promises"')));
  assert.strictEqual((section.match(/<p>/g) || []).length, quoted.length, "the page has a paragraph the plan does not");
  const page = text(section);
  for (const para of quoted) assert.ok(page.includes(para), "missing or changed: " + para);
});

test("skiing has left the company site (decision D8)", () => {
  assert.doesNotMatch(text(HOME) + text(LOST) + text(MH) + text(CK), /\b(?:ski|skis|skiing|cornice)\b/i);
});

test("every page loads the same stylesheet versions, so a raised ?v= is raised on both", () => {
  const versions = (html) => [...html.matchAll(/href="\/?((?:tokens|components|style)\.css\?v=\d+)"/g)].map((m) => m[1]);
  assert.strictEqual(versions(HOME).length, 3);
  assert.deepStrictEqual(versions(LOST), versions(HOME));
  assert.deepStrictEqual(versions(MH), versions(HOME));
  assert.deepStrictEqual(versions(CK), versions(HOME));
});

test("the page stylesheet has no raw colors: every color comes from tokens.css", () => {
  assert.doesNotMatch(PAGE_CSS, /#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(PAGE_CSS, /\b(?:rgba?|hsla?)\(/i);
});

test("neither page uses inline style attributes", () => {
  assert.doesNotMatch(HOME + LOST + MH + CK, /\sstyle="/);
});

test("the Math Hound page's H1 is the name alone (the tagline is a paragraph beside it)", () => {
  assert.match(MH, /<h1 id="mh-title">[^<]*<img[^>]*>Math Hound<\/h1>/);
});

test("each page has one H1 and a skip link first", () => {
  for (const html of [HOME, LOST, MH, CK]) {
    assert.strictEqual((html.match(/<h1\b/g) || []).length, 1);
    assert.match(html, /<body>\s*<a class="skip" href="#main">/);
  }
});

test("the Math Hound page: the home tile links to it, and it leads on to the clickers (step 4.2)", () => {
  assert.match(HOME, /<article id="math-hound"[\s\S]*?href="\/math-hound\/"[\s\S]*?<\/article>/);
  assert.match(MH, /class="door door--ck door--solo" href="\/clickers\/"/);
  assert.match(MH, /href="https:\/\/timestables\.hearthandwit\.com\/"/);
  // Until 2.0 is in the App Store the page says so and links no listing; after (step 7.3) the line goes. Never both.
  const soon = /on its way to the App Store/.test(MH);
  const store = /apps\.apple\.com/.test(MH);
  assert.ok(soon !== store, "the page needs exactly one of the 'on its way' line and a store link");
});

test("the clickers page: one tile per design, and Home leads to it (step 4.4)", () => {
  const tiles = [...CK.matchAll(/<article id="([a-z-]+)" class="tile tile--ck">/g)].map((m) => m[1]);
  assert.deepStrictEqual(tiles, ["leos-house", "leos-walk", "collar-tag", "up-and-away"]);
  assert.match(HOME, /href="\/clickers\/"/);
  // Each clicker named on Home links to its own tile on the clickers page.
  const homeLinks = [...HOME.matchAll(/href="\/clickers\/#([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepStrictEqual(homeLinks, tiles);
  assert.match(CK, /href="\/math-hound\/"/);
});

test("until the Etsy listings are up, every design's button is Coming soon and opens an email (steps 4.4, 5.3)", () => {
  const buttons = [...CK.matchAll(/<a class="press press--ck" href="([^"]+)">(.+?)<\/a>/g)];
  assert.strictEqual(buttons.length, 4);
  for (const [, href, label] of buttons) {
    assert.match(href, /^mailto:support@hearthandwit\.com\?subject=/);
    assert.match(label, /^Coming soon/);
    assert.match(label, /class="visually-hidden">: email us about /, "a screen reader hears where the link goes");
  }
});

test("no page loads anything from Etsy: a Buy link is a plain link, pressed or not", () => {
  // src, srcset, and stylesheet or preload links make a request on load; a plain <a href> does not.
  for (const html of [HOME, LOST, MH, CK]) {
    assert.doesNotMatch(html, /\b(?:src|srcset)="[^"]*etsy/i);
    assert.doesNotMatch(html, /<link[^>]*etsy/i);
  }
});

test("the clickers page names no price and no age until decisions D5 and D6", () => {
  const words = text(CK);
  assert.doesNotMatch(words, /\$\s?\d/);
  assert.doesNotMatch(words, /\bages?\s+\d|\d+\s*\+|for (?:kids|children)\b/i);
});

test("style.css has no comment inside a selector list (one once swallowed a rule whole)", () => {
  const raw = read("style.css");
  assert.doesNotMatch(raw, /,\s*\/\*/, "a comma followed by a comment: a selector list was cut in two");
});

test("each clicker named on Home is a link whose target covers its whole tile", () => {
  const css = PAGE_CSS;
  assert.match(css, /\.clickers \.tile \{ position: relative; \}/);
  assert.match(css, /\.clickers \.tile__body h3 a::after \{[^}]*position: absolute; inset: 0;/);
});
