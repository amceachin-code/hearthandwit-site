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
  for (const [name, html] of [["index.html", HOME], ["404.html", LOST], ["math-hound/index.html", MH]]) {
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
  assert.doesNotMatch(text(HOME) + text(LOST) + text(MH), /\b(?:ski|skis|skiing|cornice)\b/i);
});

test("every page loads the same stylesheet versions, so a raised ?v= is raised on both", () => {
  const versions = (html) => [...html.matchAll(/href="\/?((?:tokens|components|style)\.css\?v=\d+)"/g)].map((m) => m[1]);
  assert.strictEqual(versions(HOME).length, 3);
  assert.deepStrictEqual(versions(LOST), versions(HOME));
  assert.deepStrictEqual(versions(MH), versions(HOME));
});

test("the page stylesheet has no raw colors: every color comes from tokens.css", () => {
  assert.doesNotMatch(PAGE_CSS, /#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(PAGE_CSS, /\b(?:rgba?|hsla?)\(/i);
});

test("neither page uses inline style attributes", () => {
  assert.doesNotMatch(HOME + LOST + MH, /\sstyle="/);
});

test("the Math Hound page's H1 is the name alone (the tagline is a paragraph beside it)", () => {
  assert.match(MH, /<h1 id="mh-title">[^<]*<img[^>]*>Math Hound<\/h1>/);
});

test("each page has one H1 and a skip link first", () => {
  for (const html of [HOME, LOST, MH]) {
    assert.strictEqual((html.match(/<h1\b/g) || []).length, 1);
    assert.match(html, /<body>\s*<a class="skip" href="#main">/);
  }
});

test("the Math Hound page: the home tile links to it, and it links back to the clickers (step 4.2)", () => {
  assert.match(HOME, /<article id="math-hound"[\s\S]*?href="\/math-hound\/"[\s\S]*?<\/article>/);
  assert.match(MH, /href="\/#make"/);
  assert.match(MH, /href="https:\/\/timestables\.hearthandwit\.com\/"/);
  // Until 2.0 is in the App Store the page says so and links no listing; after (step 7.3) the line goes. Never both.
  const soon = /on its way to the App Store/.test(MH);
  const store = /apps\.apple\.com/.test(MH);
  assert.ok(soon !== store, "the page needs exactly one of the 'on its way' line and a store link");
});
