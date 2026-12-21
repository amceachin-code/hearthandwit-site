/*
 * The Math Hound page's street (math-hound.css; DESIGN.md, "The Math Hound page's street"). The page stands across the road
 * from the app's street: the name and Leo on the road, the app's four houses with their doors shut and their words on one sign
 * each, the park gate, and the park's lawn with the clips as outdoor screens and a noticeboard for the grown-ups.
 *
 * These checks hold what the design promises and the shared tests do not already cover: only this page loads the stylesheet;
 * it keeps the site's rules (token colors, no outside or missing files, no layout query); nothing moves; each house has its
 * name and one line, as real text; its picture is cut where it was measured; and the text grounds (the planks under the
 * clips' words, the sky under the houses' heading, the signs) meet 7 to 1.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const MH = read("math-hound/index.html");
const CSS = read("math-hound.css");
const BARE = CSS.replace(/\/\*[\s\S]*?\*\//g, "");
const PAGES = ["index.html", "404.html", "math-hound/index.html", "clickers/index.html", "support/index.html"];

/** The custom properties of tokens.css's first :root block, as a map of name to raw value. */
function readTokens(css) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const open = text.indexOf("{", text.search(/:root\s*\{/));
  let depth = 0, end = -1;
  for (let i = open; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}" && --depth === 0) { end = i; break; }
  }
  const tokens = {};
  for (const [, name, value] of text.slice(open + 1, end).matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) tokens[name] = value.trim();
  return tokens;
}
const TOKENS = readTokens(read("tokens.css"));
/** A token's #rrggbb value, following var() references. */
const hex = (name) => { const v = TOKENS[name]; const ref = /^var\((--[a-z0-9-]+)\)$/.exec(v || ""); return ref ? hex(ref[1]) : v; };
/** WCAG contrast of two #rrggbb colors. */
function contrast(a, b) {
  const lum = (h) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("only the Math Hound page loads math-hound.css, after style.css", () => {
  for (const name of PAGES) {
    const html = read(name);
    if (name === "math-hound/index.html") assert.match(html, /href="\/style\.css\?v=\d+">\n<link rel="stylesheet" href="\/math-hound\.css\?v=\d+">/, "the Math Hound page does not load math-hound.css after style.css");
    else assert.doesNotMatch(html, /math-hound\.css/, name + " loads math-hound.css");
  }
});

test("math-hound.css takes every color from tokens.css and has no comment inside a selector list", () => {
  assert.doesNotMatch(BARE, /#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(BARE, /\b(?:rgba?|hsla?)\(/i);
  assert.doesNotMatch(CSS, /,\s*\/\*/, "a comma followed by a comment: a selector list was cut in two");
});

test("every picture math-hound.css draws is on this site and exists", () => {
  const urls = [...BARE.matchAll(/url\(["']?([^)"']+)/g)].map((m) => m[1]);
  assert.ok(urls.length >= 10, "found only " + urls.length + " url()s; the pattern may have stopped matching");
  for (const u of urls) {
    assert.doesNotMatch(u, /^(?:https?:)?\/\//, "loads " + u + " from another host");
    assert.ok(fs.existsSync(path.join(ROOT, u.replace(/[?#].*$/, "").replace(/^\//, ""))), u + " does not exist");
  }
});

test("no layout query: no width @media, no @container, and no bare minmax(<n>rem", () => {
  assert.doesNotMatch(BARE, /@container|container(?:-type|-name)?\s*:/);
  for (const q of BARE.match(/@media[^{]+/g) || []) assert.match(q, /prefers-reduced-motion|forced-colors/, q.trim());
  assert.doesNotMatch(BARE, /minmax\(\s*\d/);
});

test("nothing on the page moves: no animation, no transition, no 3D and no kept layer", () => {
  assert.doesNotMatch(BARE, /@keyframes|animation|transition|view-timeline|scroll-timeline/);
  assert.doesNotMatch(BARE, /perspective|preserve-3d|backface-visibility|rotate[XY3]|will-change/);
});

test("the four houses keep their anchors, and each holds one sign with its name and one line, and no link", () => {
  assert.equal((MH.match(/class="mh-sign"/g) || []).length, 4);
  for (const [id, cls, name] of [["plus", "plus", "Plus and Minus"], ["times", "times", "Times tables"], ["division", "div", "Division"], ["fractions", "frac", "Fractions"]]) {
    const li = (MH.match(new RegExp(`<li id="${id}" class="house--${cls} mh-lot">[\\s\\S]*?<\\/li>`)) || [""])[0];
    assert.ok(li, id + " is not a lot on the street");
    // The whole sign: a heading, one paragraph, nothing else. The fact under it is drawn, and hidden from readers.
    assert.match(li, new RegExp(`<div class="mh-front">\\s*<div class="mh-sign">\\s*<h3>${name}</h3>\\s*<p>[^<]+</p>\\s*</div>\\s*<i class="mh-fact" aria-hidden="true"></i>\\s*</div>`), id + "'s front is not one sign over the fact");
    // Those are the only words a house has (owner, 2026-12-21: one set of words, not one outside and one inside).
    assert.equal((li.match(/<(?:h\d|p)\b/g) || []).length, 2, id + " has words beside its sign's name and line");
    // The free preview, the store badge and the yellow action are the hero's.
    assert.doesNotMatch(li, /<a\b|<button\b|<li\b[\s\S]*<li\b/, id + " holds a link, a button or a nested item");
  }
  assert.equal((MH.match(/href="https:\/\/try\.hearthandwit\.com\/"/g) || []).length, 1, "the free preview is not linked once, in the hero");
  // 2.2 is in the App Store (2026-12-20), so the page no longer calls anything new.
  assert.doesNotMatch(MH, /New in version/);
});

test("Leo and the street are drawings: decorative, never words", () => {
  for (const img of MH.match(/<img class="mh-leo[^>]*>/g) || []) assert.match(img, /alt=""/, img);
  assert.equal((MH.match(/<img class="mh-leo/g) || []).length, 2, "Leo stands on the road in the hero and at the park gate");
  // The page's own pictures carry no text: the street's drawings are backgrounds and pseudo-elements, with content "".
  for (const m of BARE.matchAll(/content:\s*("[^"]*")/g)) assert.equal(m[1], '""', "a drawing holds text: " + m[1]);
});

test("the new text grounds meet 7 to 1", () => {
  const rows = [
    ["--ink", "--plank"],                                      // the clips' heading, lead and captions, lettered on wood
    ["--ink", "--sky-low"], ["--ink", "--sky-mid"],            // the houses' heading and lead on the sky
    ["--ink", "--sky-top"],                                    // the hero's name and lead
    ["--ink", "--card"],                                       // every house's sign, and the walk's board at the park gate
    ["--ink-soft", "--paper"],                                 // the grown-ups' lines on their paper notes
  ];
  for (const [fg, bg] of rows) {
    const c = contrast(hex(fg), hex(bg));
    assert.ok(c >= 7, `${fg} on ${bg} is ${c.toFixed(2)} to 1`);
  }
});

test("every drawing math-hound.css loads carries a ?v= tag, so a changed drawing can be refreshed", () => {
  for (const [, u] of BARE.matchAll(/url\(["']?([^)"']+)/g)) assert.match(u, /\?v=\d+$/, u + " has no ?v= tag");
});

test("the page has one street: a road at the top (the hero) and at the end (the park), front gardens under the houses", () => {
  const rulesWithRoad = [...BARE.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => /var\(--road\)/.test(m[2])).map((m) => m[1].trim());
  assert.deepStrictEqual(rulesWithRoad, [".mh-hero::after, .mh-park::after"], "a road is drawn under " + rulesWithRoad.join(" | "));
  assert.match(BARE, /\.mh-lot::after \{[^}]*var\(--grass\)/, "the houses' lots have no lawn");
});

test("no dead sky: lots go one, two or four to a row by basis and stretch, each house fills its lot, and the first lawn runs down the hill", () => {
  // Two to a row from two 14.5rem lots and four from a 60rem street, never three (tests/browser/math-hound.test.js sweeps it).
  assert.match(BARE, /\.mh-lot \{[^}]*flex: 1 1 max\(14\.5rem, 22%, min\(40%, \(60rem - 100%\) \* 999\)\);/);
  assert.doesNotMatch((BARE.match(/\.mh-street \{([^}]*)\}/) || [])[1], /align-items/);
  // The house takes the lot's width and height, and the front wall the height the roof leaves.
  assert.match(BARE, /\.mh-house \{[^}]*width: 100%; max-width: 36rem;[^}]*flex: 1 0 auto;/);
  assert.match(BARE, /\.mh-front \{[^}]*flex: 1 0 auto;/);
  // One green from the first pavement down: only the first lot's strip casts the hillside, and only it has the far hills.
  // The hillside is a shadow, which adds nothing to scroll to; a strip that reached down as a box let an anchor scroll
  // the houses out of the section in Safari 15 (D16 in tests/browser/math-hound.test.js measures it).
  assert.match(BARE, /\.mh-lot \{[^}]*--far: none;/);
  assert.match(BARE, /\.mh-lot:first-child \{ --far: var\(--hills\); \}/);
  assert.match(BARE, /\.mh-lot::after \{[^}]*bottom: 0; height: var\(--strip\);[^}]*linear-gradient\(var\(--grass\), var\(--grass\)\) 0 100% \/ 100% var\(--lawn\)/);
  assert.match(BARE, /\.mh-lot:first-child::after \{ box-shadow: 0 calc\(4500px \+ var\(--strip\)\) 0 4500px var\(--grass\); forced-color-adjust: none; \}/);
  // The section clips the hillside, and the park below has no sky of its own to paint over it.
  assert.match(BARE, /\.mh-child \{[^}]*overflow: hidden; overflow: clip;/);
  assert.doesNotMatch((BARE.match(/\.mh-park \{([^}]*)\}/) || [])[1], /background/);
});

test("words stand on the sky, and below the street is the park: clips on wooden stands, a noticeboard for the grown-ups", () => {
  // The free look on the sky is ink, which holds 7 to 1 on every sky color, with a selector strong enough to win.
  assert.match(BARE, /\.mh-hero \.hero2__actions a\.hero2__try \{ color: var\(--ink\); \}/);
  for (const sky of ["--sky-top", "--sky-mid", "--sky-low"]) assert.ok(contrast(hex("--ink"), hex(sky)) >= 7, "ink on " + sky);
  // Below the street the page is the park: drawn grass, the path, trees at the edges and along the far hedge, and no
  // plain card on plain paper.
  assert.match(MH, /<div class="mh-lawn">\s*(?:<!--[\s\S]*?-->\s*)*<section class="mh-clips"[\s\S]*<section class="mh-grown"[\s\S]*?<\/section>\s*<\/div>\s*<\/main>/, "the clips and the grown-ups' board are not on the lawn");
  const lawn = (BARE.match(/\.mh-lawn \{([^}]*)\}/) || [])[1] || "";
  for (const art of ["park-far", "park-edge", "park-path", "park-grass"]) assert.match(lawn, new RegExp(`url\\("/art/math-hound/${art}\\.svg\\?v=\\d+"\\)`), "the lawn has no " + art);
  assert.match(lawn, /var\(--grass\);/);
  assert.doesNotMatch(lawn, /position:/, "a positioned lawn is a graphics layer half the page tall");
  // The path starts at the kerb: the foot of the lawn's own tile, at the same size, over the verge above it.
  assert.match(lawn, /park-path\.svg\?v=\d+"\) 50% 0 \/ 520px 1100px repeat-y/);
  assert.match(BARE, /\.mh-lawn::before \{[^}]*--h: calc\(var\(--verge\) - 1px\);[^}]*height: var\(--h\); margin-top: calc\(-1 \* \(var\(--space-6\) \+ var\(--h\)\)\);[^}]*park-path\.svg\?v=\d+"\) 50% 100% \/ 520px 1100px no-repeat;/);
  assert.match(BARE, /\.mh \{[^}]*background: var\(--grass\);/);
  assert.doesNotMatch(BARE, /\.mh-(?:clips|grown) \{[^}]*background: var\(--(?:card|paper)\)/, "a lower section is a plain card again");
  // The clips' title is a plank, and each clip a wooden stand with the ink edge and lip, on two posts, its screen in
  // an ink frame and its description in ink on the wood.
  assert.match(MH, /<div class="mh-clips__sign">\s*<h2 id="play-title">Watch the games played<\/h2>\s*<p class="lead">/);
  assert.match(BARE, /\.mh-clips__sign \{[^}]*background: var\(--grain\), var\(--plank\); border: var\(--mh-edge\);/);
  assert.match(BARE, /\.mh-clips \.clip \{[^}]*background: var\(--grain\), var\(--plank\); border: var\(--mh-edge\); border-radius: 12px; box-shadow: 0 4px 0 var\(--ink\);/);
  assert.match(BARE, /\.mh-clips \.clips > li::after \{[^}]*top: calc\(100% \+ 4px\); height: var\(--post\); background: var\(--posts\);/);
  assert.match(BARE, /\.mh-clips \.clip__stage \{[^}]*border: var\(--mh-edge\);/);
  assert.match(BARE, /\.mh-clips figcaption \{[^}]*color: var\(--ink\);/);
  // The grown-ups' facts are a noticeboard: a wooden frame, a roof, posts, green felt, and a
  // pinned paper note for each fact.
  assert.match(MH, /<div class="mh-grown__head"><h2 id="grown-title">For the grown-ups<\/h2><\/div>/);
  assert.match(BARE, /\.mh-grown \{[^}]*background: var\(--wood\); border: var\(--mh-edge\); border-radius: 6px; box-shadow: 0 4px 0 var\(--ink\);/);
  assert.match(BARE, /\.mh-grown::before \{[^}]*background: var\(--trunk\);/, "the noticeboard has no roof");
  assert.match(BARE, /\.mh-grown::after \{[^}]*background: var\(--posts\);/, "the noticeboard has no posts");
  assert.match(BARE, /\.mh-facts \{[^}]*background: var\(--tree\); border: var\(--mh-edge\);/);
  assert.match(BARE, /\.mh-facts li \{[^}]*background: var\(--paper\);/);
  assert.equal((MH.match(/<ul class="mh-facts">[\s\S]*?<\/ul>/)[0].match(/<li>/g) || []).length, 5, "a fact is missing from the noticeboard");
});

test("every text link on this page reaches the site's 48 px floor: header, hero, gate, policy pills, footer, skip link", () => {
  assert.match(read("tokens.css"), /--target-min:\s*48px/);
  assert.match(BARE, /\.top \.brand, \.foot__links a, \.skip, \.mh-hero \.hero2__try \{ display: inline-flex; align-items: center; min-height: var\(--target-min\); min-width: var\(--target-min\); \}/);
  // Height only on the nav: a min-width here would undo the one that sets its links two by two on a phone.
  assert.match(BARE, /\.top nav a \{ min-height: var\(--target-min\); \}/);
  // The footer's address and links are as on Home: 48 px by padding, and an ember that is 7 to 1 on the band.
  assert.match(BARE, /\.foot p a \{ padding-block: 14px; \}/);
  assert.match(BARE, /\.foot a \{ color: var\(--ember-ink\); \}/);
  // The two policy pages are pills with the ink edge, not small text links.
  const pill = (BARE.match(/\.mh-grown \.tile__links a \{([^}]*)\}/) || [])[1] || "";
  assert.match(pill, /min-height: var\(--target-min\);/);
  // They grow with Larger Text to 9.5vw: 37 px on a 390 px phone, over 200 percent of the 17 px body.
  assert.match(pill, /font-size: min\(1em, 9\.5vw\);/);
  assert.ok(390 * 0.095 >= 2 * 17, "the pills stop growing under 200 percent on a 390 px phone");
  assert.match(pill, /border: var\(--mh-edge\); border-radius: var\(--radius-pill\);/);
  assert.match(pill, /color: var\(--ink\); background: var\(--card\);/);
  assert.ok(contrast(hex("--ink"), hex("--card")) >= 7 && contrast(hex("--ink"), hex("--band")) >= 7, "the pill's words are under 7 to 1");
  // Every link in the markup is covered by one of the 48 px rules (tests/browser/math-hound.test.js measures them).
  const covered = [/class="skip"/, /class="brand"/, /class="play"/, /class="badge"/, /class="hero2__try"/];
  const loose = (MH.match(/<a\b[^>]*>/g) || []).filter((a) => !covered.some((c) => c.test(a)) && /class=/.test(a));
  assert.deepStrictEqual(loose, [], "a link with a class no 48 px rule names");
});

test("the hero's one yellow action goes to the houses, and each screen keeps one yellow .play", () => {
  // The yellow button sits in the hero, with the store badge and the free preview, and it lands on the houses' heading.
  const hero = MH.match(/<section class="scene mh-hero"[\s\S]*?<\/section>/)[0];
  assert.match(hero, /<a class="play" href="#child-title">See the four houses<\/a>/);
  assert.equal((MH.match(/class="play"/g) || []).length, 1, "more than one yellow .play on the page");
  assert.match(MH, /<h2 id="child-title">What a child does<\/h2>/, "the houses' heading moved; the hero's button points at it");
});

test("the seven clips are a grid on every screen: no touch-only strip, two to a row on a phone, four on a tablet, one at a big text size", () => {
  assert.equal((MH.match(/<video\b/g) || []).length, 7);
  assert.equal((MH.match(/<video controls /g) || []).length, 7, "a clip lost the browser's controls");
  assert.doesNotMatch(BARE, /pointer: coarse|scroll-snap|overflow-x/, "the clips scroll sideways somewhere");
  assert.match(BARE, /\.mh-clips \.clips \{[^}]*display: flex; flex-wrap: wrap; justify-content: center;/);
  // A quarter of the list from 38rem, half of it below, never under 7rem (so one to a row at 312% on a phone).
  // On the smallest phones (under 358 px, at the usual text sizes: --n) a clip takes a row, its screen a small float.
  assert.match(BARE, /--b: max\(var\(--q\), min\(100%, max\(7rem, clamp\(0px, calc\(\(38rem - 100%\) \* 999\), calc\(50% - var\(--g\) \* 0\.5\)\)\)\), min\(100%, var\(--n\) \* 9999\)\);/);
  assert.match(BARE, /--n: min\(clamp\(0px, \(358px - 100vw\) \* 999, 1px\), clamp\(0px, \(19\.5px - 1rem\) \* 9999, 1px\)\);/);
  assert.match(BARE, /\.mh-clips \.clip__stage \{ float: left; width: max\(34%, 100% - var\(--n\) \* 9999\);/);
  assert.match(BARE, /\.mh-clips \.clip--wide \.clip__stage \{ width: max\(50%, 100% - var\(--n\) \* 9999\); \}/);
  assert.match(BARE, /flex: 1 1 var\(--b\); min-width: 0;\s*max-width: max\(var\(--b\), min\(100%, calc\(\(7rem - 50% \+ var\(--g\) \* 0\.5\) \* 999\)\)\);/);
});

test("one content column: the hero, the houses' heading, the houses, the clips and the grown-ups' note all take --col, and their words --col-pad", () => {
  assert.match(BARE, /--col: min\(100% - 32px, var\(--page-max\)\);/);
  // The street alone is wider (76rem), so the row of houses uses most of a laptop's width; it is still centred.
  assert.match(BARE, /\.mh-street \{[^}]*margin: 0 auto;[^}]*width: min\(100% - 32px, max\(var\(--page-max\), 76rem\)\);/);
  for (const sel of [".mh-hero__body", ".mh-child__head", ".mh-clips", ".mh-grown"]) {
    const rule = (BARE.match(new RegExp(sel.replace(/\./g, "\\.") + " \\{([^}]*)\\}")) || [])[1] || "";
    assert.match(rule, /width: var\(--col\);/, sel + " is not the page's column");
    assert.match(rule, /margin(?:-inline)?: [^;]*auto/, sel + " is not centred");
  }
  assert.match(BARE, /\.mh-hero__body \{[^}]*padding: [^;]* var\(--col-pad\) /);
  assert.match(BARE, /\.mh-child__head \{[^}]*padding-inline: var\(--col-pad\);/);
  assert.match(BARE, /\.mh-clips \{\s*--pad: var\(--col-pad\);/);
  // The two lower headings are lettered on planks whose edge is the column's: their words start --col-pad in, less the ink edge.
  assert.match(BARE, /\.mh-clips__sign \{[^}]*padding: [^;]* calc\(var\(--pad\) - 2\.5px\);/);
  assert.match(BARE, /\.mh-grown__head \{[^}]*padding: [^;]* calc\(var\(--col-pad\) - 2\.5px\);/);
  // The notes fill the felt row by row with no query: three, two or one to a row, each row's notes
  // growing to its width, so no note stands beside bare felt.
  assert.match(BARE, /\.mh-facts \{[^}]*display: flex; flex-wrap: wrap;[^}]*align-items: center;/);
  // The two long notes are drawn last by order alone (the markup keeps its reading order), so a row's notes are of like height.
  assert.match(BARE, /\.mh-facts li:nth-child\(5\) \{ order: 1; \}\s*\.mh-facts li:nth-child\(3\) \{ order: 2; \}/);
  assert.match(BARE, /\.mh-facts li \{ flex: 1 1 min\(100%, max\(18rem, 30%\)\); box-sizing: border-box; min-width: 0;/);
});

test("at the largest text sizes a sign's words are held to a share of the window, so no word is split", () => {
  assert.match(BARE, /\.mh-sign h3 \{[^}]*font-size: min\(var\(--step-1\), 11vw\);/);
  // The line may be held lower than 10vw, never so low that a 390 px phone gets less than 200 percent of the 17 px body.
  const cap = Number((BARE.match(/\.mh-sign p \{[^}]*font-size: min\(var\(--step-0\), ([\d.]+)vw\);/) || [])[1]);
  assert.ok(cap <= 10 && 390 * cap / 100 >= 2 * 17, "a sign's line is held to " + cap + "vw");
  assert.match(BARE, /\.mh-gate__board p \{[^}]*font-size: min\(var\(--step-0\), 10vw\);/);
  // Words break only when one is wider than its sign, never anywhere in a word that fits.
  assert.match(BARE, /\.mh-sign \{[^}]*overflow-wrap: break-word;/);
  assert.doesNotMatch(BARE, /overflow-wrap: anywhere|word-break|hyphens/);
});

test("the end of the street has a way back to Home, and its link keeps the 48 px floor", () => {
  assert.match(MH, /<p class="mh-gate__home"><a href="\/">Back to Home<\/a><\/p>/);
  assert.match(BARE, /\.mh-gate__home a \{[^}]*min-height: var\(--target-min\)/);
});

/* An age, grade or table range reads as one thing, so it must not break across lines ("ages 5" / "to 7", once). No-break
   spaces hold it; tests/browser/math-hound.test.js (D9) measures that each stays on one line. */
test("the age, grade and table ranges are held on one line with no-break spaces", () => {
  assert.match(MH, /up to&nbsp;20\. Ages&nbsp;5&nbsp;to&nbsp;7\./);
  // The app's whole age range (D4) stays in the opening line: the example this page came from had dropped it.
  assert.match(MH, /for ages&nbsp;5&nbsp;to&nbsp;10\./);
  assert.match(MH, /<p>Learn tables 1&nbsp;to&nbsp;12\. About grades 2&nbsp;to&nbsp;5\./);
  assert.match(MH, /Grades&nbsp;3&nbsp;and&nbsp;4\./);
  assert.doesNotMatch(MH.replace(/<!--[\s\S]*?-->/g, ""), /ages 5|tables 1 to|grades 3 and/i);
});

test("each clip's stand ends under its caption, on long posts", () => {
  // A row's places are one height and each stand hangs from the top of its place; the posts run on behind it.
  assert.match(BARE, /\.mh-clips \.clips > li \{[^}]*position: relative; z-index: 0; display: flex; align-items: flex-start;/);
  assert.match(BARE, /\.mh-clips \.clips > li::before \{[^}]*z-index: -1;[^}]*top: 12px; bottom: -4px; background: var\(--legs\);/);
  assert.match(BARE, /--posts:[^;]*var\(--legs\);/, "the feet and the long posts are not one drawing");
});

test("the houses are the page's own pictures, at the size its slices were measured from", () => {
  // The roof and the front's slices are percentages read off these pictures, so one of another size or crop (such
  // as house-*.png, the same houses at 723 px) would open a seam. A PNG's width and height are at bytes 16 and 20.
  const sizes = { plus: [1023, 1431], times: [1020, 1431], div: [1023, 1431], frac: [924, 1260] };
  for (const [k, size] of Object.entries(sizes)) {
    assert.match(BARE, new RegExp(`\\.house--${k} \\{ --png: url\\("/art/math-hound/street-house-${k}\\.png\\?v=\\d+"\\)`));
    const png = fs.readFileSync(path.join(ROOT, `art/math-hound/street-house-${k}.png`));
    assert.deepStrictEqual([png.readUInt32BE(16), png.readUInt32BE(20)], size, k);
  }
});

test("a front's stretched band and its two slices are cut at the same width and offset, so its outline is one straight line", () => {
  // Fractions' picture is not centered on its wall (--fpx 52%), and a band at a plain 50% stepped its outline sideways.
  assert.match(BARE, /\.mh-front \{[^}]*background: var\(--png\) var\(--fpx\) var\(--mid-y\) \/ var\(--fx\) var\(--mid-h\) no-repeat;/);
  assert.match(BARE, /\.mh-fact \{[^}]*aspect-ratio: var\(--fact-ar\); background-size: var\(--fx\) var\(--fact-h\); background-position: var\(--fpx\) var\(--fact-y\);/);
  assert.match(BARE, /\.mh-front::after \{[^}]*aspect-ratio: var\(--foot-ar\); background-size: var\(--fx\) var\(--foot-h\); background-position: var\(--fpx\) var\(--foot-y, 100%\);/);
});

test("in forced colors a sign keeps an edge", () => {
  assert.match(BARE, /@media \(forced-colors: active\) \{\s*\.mh-sign, \.mh-gate__board \{ border: 2px solid CanvasText;/);
});

test("the page names nothing that is not on sale, in its words or its comments", () => {
  assert.doesNotMatch(MH + CSS, /decimal|2\.3\b/i);
});
