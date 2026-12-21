/*
 * The words a child reads on the Math Hound page stay at a low reading grade (launch plan, Step 5; the owner's priority for
 * this audience is plain language for ages 5 to 10). They were on Home until 2026-12-21, when Home became the studio's page
 * for grown-ups. tests/kid-lines.json lists them. Sentences get a Flesch-Kincaid grade, a standard
 * formula from words per sentence and syllables per word; labels (house names, a button) are checked for length only,
 * because one long word makes the formula swing and a label is not a sentence.
 *
 * The ceiling below is the owner's to confirm in the PR. It is grade 3, the reading level of the oldest of the children
 * this page speaks to who read alone; a parent's lines are not held to it.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const GRADE_CEILING = 3;
const LINES = JSON.parse(fs.readFileSync(path.join(__dirname, "kid-lines.json"), "utf8"));
const MH = fs.readFileSync(path.join(__dirname, "..", "math-hound/index.html"), "utf8");

/** Count syllables in an English word by vowel groups, a silent final e, and digits read aloud ("20" is two). */
function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!w) return 0;
  if (/^\d+$/.test(w)) return w.length > 1 ? 2 : 1;
  // A silent final e ("house") or es after a plain consonant ("games", "lines") is not a syllable; "tables", "houses" and
  // "faces" keep theirs (le, and s, x, z, c, g before es are sounded).
  const base = /[^aeiouylsxzcg]es$/.test(w) ? w.slice(0, -2) : w.replace(/e$/, "");
  const groups = base.match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

/** Flesch-Kincaid grade of one sentence: 0.39 words per sentence + 11.8 syllables per word - 15.59. */
function grade(sentence) {
  const words = sentence.split(/\s+/).filter(Boolean);
  const total = words.reduce((n, w) => n + syllables(w), 0);
  return 0.39 * words.length + 11.8 * (total / words.length) - 15.59;
}

/** The page's visible text with tags and comments removed and entities decoded, so a listed line can be found in it. */
function pageText(html) {
  return html.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
}

test("the syllable and grade counter behaves on known cases", () => {
  assert.equal(syllables("house"), 1);
  assert.equal(syllables("division"), 3);
  assert.equal(syllables("taking"), 2);
  assert.equal(syllables("20"), 2);
  assert.equal(syllables("games"), 1);
  assert.equal(syllables("tables"), 2);
  assert.equal(syllables("houses"), 2);
  assert.equal(syllables("lines"), 1);
  assert.ok(grade("The cat sat on the mat.") < 0);
  assert.ok(grade("Mathematical operations necessitate considerable comprehension.") > 15);
});

test("every kid-facing line is on the Math Hound page, so the list cannot drift from the page", () => {
  const text = pageText(MH);
  for (const line of [...LINES.names, ...LINES.sentences]) assert.ok(text.includes(line), "not on the page: " + line);
});

test("each kid-facing sentence is at or under the grade ceiling, and each label is short", () => {
  for (const line of LINES.sentences) assert.ok(grade(line) <= GRADE_CEILING, `${line}: grade ${grade(line).toFixed(1)}`);
  for (const line of LINES.names) assert.ok(line.split(/\s+/).length <= 4, "label too long: " + line);
});
