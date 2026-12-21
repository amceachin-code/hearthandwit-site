/*
 * The Math Hound page's street (math-hound.css; DESIGN.md, "The Math Hound page's street"). The page stands across the road
 * from the app's street: the name and Leo on the road, the four houses open like dollhouses with their words on chalkboards,
 * the park gate, and the park's lawn with the clips as outdoor screens and a noticeboard for the grown-ups.
 *
 * These checks hold what the design promises and the shared tests do not already cover: only this page loads the stylesheet;
 * it keeps the site's rules (token colors, no outside or missing files, no layout query); the front walls move only where
 * motion is allowed and stand open everywhere else; every word stays real text inside the houses; and the new text grounds
 * (the planks under the clips' words, the sky under the houses' heading, the chalkboards) meet 7 to 1.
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

/** The text of a rule block that starts at `start` (the index of its opening brace), braces counted. */
function blockAt(css, start) {
  let depth = 0;
  for (let i = start; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return css.slice(start + 1, i);
  }
  throw new Error("unclosed block");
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

test("every house stands open, its wall a leaf on its hinge; the wall swings only where scroll timelines exist and motion is allowed", () => {
  const guard = BARE.search(/@supports \(animation-timeline: view\(\)\) \{\s*@media \(prefers-reduced-motion: no-preference\) \{/);
  assert.ok(guard > 0, "no @supports (animation-timeline) block with a no-preference media query inside");
  const inside = blockAt(BARE, BARE.indexOf("{", guard));
  const outside = BARE.replace(inside, "");
  // The still layout (Reduce Motion, Safari 15) draws the wall open: turned on its hinge by --swing, never flat over the
  // board, with the -webkit- spelling Safari 15 needs to hide the face that looks away.
  const wall = (outside.match(/\.mh-wall \{([^}]*)\}/) || [])[1] || "";
  assert.match(wall, /display: block;/, "the wall is not drawn in the still layout");
  assert.match(wall, /transform-origin: var\(--hinge\) 50%;[^}]*transform: rotateY\(var\(--swing\)\);/, "the still wall is not open on its hinge");
  // Two layers a wall for the graphics chip: the face, whose slices are painted flat into one, and the back.
  for (const side of ["b", "i"]) assert.match(outside, new RegExp(`\\.mh-wall > ${side} \\{[^}]*-webkit-backface-visibility: hidden; backface-visibility: hidden;`));
  assert.equal((BARE.match(/[^-]backface-visibility: hidden/g) || []).length, 2, "another part of the page is a 3D layer of its own");
  assert.doesNotMatch(BARE, /will-change/, "a layer is kept for the whole visit");
  assert.match(wall, /pointer-events: none;/, "an open leaf could take a press meant for a board's link");
  // It starts shut and swings only inside the guard.
  assert.match(inside, /\.mh-wall \{[^}]*animation: mh-open linear both; animation-timeline: --mh-room;/, "the wall is not driven inside the guard");
  // No other animation anywhere: the keyframes are only named from inside the guard.
  assert.doesNotMatch(outside.replace(/@keyframes mh-open \{[^]*?\}\s*\}/, ""), /animation(?:-name)?\s*:/, "an animation runs outside the guard");
  // Forced colors drop the wall, so no picture stands beside the words there.
  assert.match(BARE, /@media \(forced-colors: active\) \{[^]*\.mh-wall \{ display: none; \}/);
});

test("the four houses keep their anchors, and each holds its name and words on a chalkboard, with its wall hidden from readers", () => {
  for (const [id, cls, name] of [["plus", "plus", "Plus and Minus"], ["times", "times", "Times tables"], ["division", "div", "Division"], ["fractions", "frac", "Fractions"]]) {
    const li = (MH.match(new RegExp(`<li id="${id}" class="house--${cls} mh-lot">[\\s\\S]*?<\\/li>`)) || [""])[0];
    assert.ok(li, id + " is not a lot on the street");
    assert.match(li, new RegExp(`<div class="mh-board">\\s*<h3>${name}</h3>`), id + "'s chalkboard has no heading");
    assert.match(li, /<i class="mh-wall" aria-hidden="true"><b><\/b><i><\/i><\/i>/, id + "'s front wall is missing or read aloud");
    // The board holds its words and one text link: the free preview, the board's only way to play. The page's one yellow
    // action is the hero's, and the store badge stays in the hero.
    assert.deepStrictEqual(li.match(/<a\b[^>]*>/g) || [], ['<a href="https://try.hearthandwit.com/">'], id + " does not hold exactly its preview link");
  }
  // The Fractions entry is one list item with no nested item, so the shared tests read all of it.
  const frac = MH.match(/<li id="fractions"[\s\S]*?<\/li>/)[0];
  assert.equal((frac.match(/<li\b/g) || []).length, 1);
  assert.match(frac, /<div class="mh-board__tags"><p>For grades 3 and 4\.<\/p><\/div>/);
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
    ["--on-chalkboard", "--chalkboard"],                       // every house's words
    ["--ink", "--card"],                                       // the walk's board at the park gate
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

test("each front wall is open before its board reaches the middle of the screen, and a house the address names stands open", () => {
  const guard = BARE.search(/@supports \(animation-timeline: view\(\)\) \{/);
  const inside = blockAt(BARE, BARE.indexOf("{", guard));
  // The swing ends while the room's top is at most 25vh up from the screen's foot, so its board is still below the
  // reading band (the review found boards half covered over a 45vh stretch with the old cover 10vh to 55vh).
  const range = inside.match(/animation-range:\s*cover\s+([\d.]+)(%|vh)\s+cover\s+([\d.]+)vh/);
  assert.ok(range, "the wall's animation-range is not cover <start> cover <end>vh");
  assert.ok(Number(range[3]) <= 25, "the wall is still swinging when its room's top is " + range[3] + "vh up the screen");
  assert.match(inside, /\.mh-lot:target \.mh-wall \{ animation: none; transform: rotateY\(var\(--swing\)\); \}/, "a house reached by its anchor is not open at once");
  // Just past square, so the open wall is a narrow leaf beside the house, not a slab over the road and the neighbour.
  const open = Number((BARE.match(/--open:\s*([\d.]+)deg/) || [])[1]);
  assert.ok(open > 90 && open <= 100, "--open is " + open + "deg");
});

test("each open wall's inside is drawn (wallpaper, the back of the door, the windows), not a blank slab", () => {
  for (const k of ["plus", "times", "div", "frac"]) {
    assert.match(BARE, new RegExp(`\\.house--${k} \\{[^}]*--wall-in: url\\("/art/math-hound/wall-${k}\\.svg\\?v=\\d+"\\)`), k + " has no wall inside");
  }
  assert.match(BARE, /\.mh-wall > i \{[^}]*transform: rotateY\(180deg\);[^}]*background: var\(--wall-in\)/, "the wall's back face does not draw --wall-in");
  assert.match(BARE, /\.mh-wall > i::after \{[^}]*aspect-ratio: 579 \/ 621;[^}]*var\(--wall-in\)/, "the door and windows are not drawn at their own shape");
});

test("the page has one street: a road at the top (the hero) and at the end (the park), front gardens under the houses", () => {
  const rulesWithRoad = [...BARE.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => /var\(--road\)/.test(m[2])).map((m) => m[1].trim());
  assert.deepStrictEqual(rulesWithRoad, [".mh-hero::after, .mh-park::after"], "a road is drawn under " + rulesWithRoad.join(" | "));
  assert.match(BARE, /\.mh-lot::after \{[^}]*var\(--grass\)/, "the houses' lots have no lawn");
});

test("no dead sky: lots pair by basis and stretch, each house fills its lot, and the first lawn runs down the hill behind the later rows", () => {
  // Two to a row from two 21rem lots, never three (34% each); the row's lots stretch (no align-items override).
  assert.match(BARE, /\.mh-lot \{[^}]*flex: 1 1 max\(21rem, 34%\);/);
  assert.doesNotMatch((BARE.match(/\.mh-street \{([^}]*)\}/) || [])[1], /align-items/);
  // The house takes the lot's width and height, the room what the roof leaves, the board the wall between the props.
  assert.match(BARE, /\.mh-house \{[^}]*width: 100%; max-width: 36rem;[^}]*flex: 1 0 auto;/);
  assert.match(BARE, /\.mh-room \{[^}]*flex: 1 0 auto;/);
  // The board is as tall as its words and does not stretch to fill a tall room, and the wall
  // above it is a spare box where a window hangs when there is room for one.
  assert.match(BARE, /\.mh-board \{[^}]*flex: 0 0 auto;/);
  assert.match(BARE, /\.mh-spare \{[^}]*flex: 1 1 0; min-height: 0;[^}]*room-window\.svg\?v=\d+"\) 50% 50% \/ auto clamp\(0px, \(100% - 104px\) \* 1000, min\(100% - 24px, 150px\)\) no-repeat;/);
  assert.equal((MH.match(/<i class="mh-spare" aria-hidden="true"><\/i>\s*<div class="mh-board">/g) || []).length, 4, "a room has no spare wall above its board");
  assert.doesNotMatch(read("art/math-hound/room-window.svg"), /<text|<tspan|<title|<desc/, "the window holds words");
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

test("the chalk sketches on the Times tables and Division boards are drawings with no words, shown only in a board's spare room", () => {
  for (const k of ["times", "div"]) {
    assert.match(BARE, new RegExp(`\\.house--${k} \\{[^}]*--chalk: url\\("/art/math-hound/mh-chalk-${k}\\.svg\\?v=\\d+"\\)`));
    const svg = read(`art/math-hound/mh-chalk-${k}.svg`);
    assert.doesNotMatch(svg, /<text|<tspan|<title|<desc/, k + "'s sketch holds words");
    assert.equal((svg.match(/<circle\b/g) || []).length >= 12, true, k + "'s sketch does not show twelve");
  }
  // The sketch is a pseudo-element of a set height (5rem where a house has one, none elsewhere), before the link, so a
  // board with a sketch is about one and a half times its words' height and no more.
  assert.match(BARE, /\.mh-board::before \{[^}]*order: 2; flex: 0 0 auto; height: var\(--chalk-h, 0px\);[^}]*background: var\(--chalk, none\)/);
  assert.match(BARE, /\.house--times, \.house--div \{ --chalk-h: 4.5rem; \}/);
  assert.match(BARE, /\.mh-board \.mh-board__try \{ order: 3; margin: auto 0 0;/);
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

test("every text link on this page reaches the site's 48 px floor: header, hero, boards, gate, policy pills, footer, skip link", () => {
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
  assert.match(hero, /<a class="play" href="#child-title">Pick a house to start<\/a>/);
  assert.equal((MH.match(/class="play"/g) || []).length, 1, "more than one yellow .play on the page");
  assert.match(MH, /<h2 id="child-title">What a child does<\/h2>/, "the houses' heading moved; the hero's button points at it");
});

test("the walls' leaves fit beside their houses: the camera stands at the hinge, the wall opens just past square, and the lot pads the hinge side", () => {
  // With the vanishing point on the hinge, a leaf sticks out cos(open) of the room's width times the perspective's gain
  // (about 0.13 of the room at 97 degrees), whatever the house's width; the lot pads its hinge side by --leaf, in px (a
  // rem pad would triple at 312% and squeeze the boards). tests/browser/math-hound.test.js measures every leaf.
  assert.match(BARE, /\.mh-room \{[^}]*perspective: 3200px; perspective-origin: var\(--hinge\) 50%;/);
  const leaf = BARE.match(/\.mh-lot \{[^}]*--leaf: clamp\((\d+)px, 5vw, (\d+)px\);/);
  assert.ok(leaf && Number(leaf[1]) >= 36, "the lot's leaf pad is below 36px, or is not in px");
  assert.match(BARE, /\.mh-lot \{[^}]*padding: var\(--space-4\) var\(--gap\) calc\(var\(--yard\) - 5px\) var\(--leaf\);/);
  assert.match(BARE, /\.house--times, \.house--frac \{ padding-left: var\(--gap\); padding-right: var\(--leaf\); \}/);
  // The two hinged on the right are the two that stand on the right of a row, so each leaf opens away from its neighbour.
  for (const [k, hinge] of [["plus", "0%"], ["times", "100%"], ["div", "0%"], ["frac", "100%"]]) assert.match(BARE, new RegExp(`\\.house--${k} \\{[^}]*--hinge: ${hinge};`));
  const open = Number((BARE.match(/--open:\s*([\d.]+)deg/) || [])[1]);
  assert.ok(open > 90 && open <= 97, "the open angle is " + open + "deg; a wider leaf needs more room than the lot pads");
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
  // The street alone is wider (76rem), so two lots use most of a laptop's width; it is still centred.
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

test("at the largest text sizes a board's words are held to a share of the window, so no word is split", () => {
  assert.match(BARE, /\.mh-board h3 \{ font-size: min\(var\(--step-1\), 11vw\); \}/);
  assert.match(BARE, /\.mh-board p \{[^}]*font-size: min\(var\(--step-0\), 10vw\);/);
  assert.match(BARE, /\.mh-gate__board p \{[^}]*font-size: min\(var\(--step-0\), 10vw\);/);
  // Words break only when one is wider than its board, never anywhere in a word that fits.
  assert.match(BARE, /\.mh-board \{[^}]*overflow-wrap: break-word;/);
  assert.doesNotMatch(BARE, /overflow-wrap: anywhere|word-break|hyphens/);
});

test("the end of the street has a way back to Home, and the board links keep the 48 px floor", () => {
  assert.match(MH, /<p class="mh-gate__home"><a href="\/">Back to Home<\/a><\/p>/);
  assert.match(BARE, /\.mh-gate__home a \{[^}]*min-height: var\(--target-min\)/);
  assert.match(BARE, /\.mh-board__try a \{[^}]*min-height: var\(--target-min\)/);
});

/* An age or table range on a chalkboard reads as one thing, so it must not break across lines ("for ages 5" / "to 7" at
   1024 px and wider, once). No-break spaces hold it; the words are unchanged. */
test("the age and table ranges on the chalkboards are held on one line with no-break spaces", () => {
  assert.match(MH, /for ages&nbsp;5&nbsp;to&nbsp;7\./);
  // The app's whole age range (D4) stays in the opening line: the example this page came from had dropped it.
  assert.match(MH, /for ages&nbsp;5&nbsp;to&nbsp;10\./);
  assert.match(MH, /<p>Tables&nbsp;1&nbsp;to&nbsp;12:/);
  assert.doesNotMatch(MH, /ages 5 to 7|<p>Tables 1 to 12/);
});

test("stands end under their captions on long posts, the Division wall has its own drawing, and the chalk sketches have a forced-colors version", () => {
  // A row's places are one height and each stand hangs from the top of its place; the posts run on behind it.
  assert.match(BARE, /\.mh-clips \.clips > li \{[^}]*position: relative; z-index: 0; display: flex; align-items: flex-start;/);
  assert.match(BARE, /\.mh-clips \.clips > li::before \{[^}]*z-index: -1;[^}]*top: 12px; bottom: -4px; background: var\(--legs\);/);
  assert.match(BARE, /--posts:[^;]*var\(--legs\);/, "the feet and the long posts are not one drawing");
  // The Division house's spare wall hangs a taller picture and, on a wide wall, two framed ones; none holds words,
  // and the jars show the house's fact (three jars, twelve treats).
  assert.match(BARE, /\.house--div \.mh-spare \{[^}]*url\("\/art\/math-hound\/room-div-wall\.svg\?v=\d+"\) 50% 50% \/ auto clamp\(0px, \(100% - 104px\) \* 1000, min\(100% - 20px, 250px\)\) no-repeat,/);
  assert.match(BARE, /--frame-w: clamp\(0px, \(100% - 350px\) \* 1000, 64px\); --frame-h: clamp\(0px, \(100% - 104px\) \* 1000, 80px\);/);
  for (const name of ["room-div-wall", "room-div-bone", "room-div-paw"]) {
    const svg = read(`art/math-hound/${name}.svg`);
    assert.doesNotMatch(svg, /<text|<tspan|<title|<desc/, name + " holds words");
    assert.ok(svg.length < 3000, name + " is " + svg.length + " bytes");
    assert.match(BARE, new RegExp(`url\\("/art/math-hound/${name}\\.svg\\?v=\\d+"\\)`), name + " is not used");
  }
  assert.equal((read("art/math-hound/room-div-wall.svg").match(/<circle cx="\d+" cy="(?:186|206)" r="8"\/>/g) || []).length, 12, "the jars do not hold twelve treats");
  // In forced colors the sketch is a mask filled with the palette's text color.
  assert.match(BARE, /@media \(forced-colors: active\) \{[^]*\.mh-board::before \{\s*background: CanvasText; forced-color-adjust: none;\s*-webkit-mask: var\(--chalk, none\) 50% 50% \/ contain no-repeat; mask: var\(--chalk, none\) 50% 50% \/ contain no-repeat;/);
});

test("the houses are the page's own pictures, at the size its slices were measured from", () => {
  // The roof, the room and the wall's slices are percentages read off these pictures, so one of another size or crop (such
  // as house-*.png, the same houses at 723 px) would open a seam. A PNG's width and height are at bytes 16 and 20.
  const sizes = { plus: [1023, 1431], times: [1020, 1431], div: [1023, 1431], frac: [924, 1260] };
  for (const [k, size] of Object.entries(sizes)) {
    assert.match(BARE, new RegExp(`\\.house--${k} \\{ --png: url\\("/art/math-hound/street-house-${k}\\.png\\?v=\\d+"\\)`));
    const png = fs.readFileSync(path.join(ROOT, `art/math-hound/street-house-${k}.png`));
    assert.deepStrictEqual([png.readUInt32BE(16), png.readUInt32BE(20)], size, k);
  }
});

test("a front wall's stretched band and its two slices are cut at the same width and offset, so its outline is one straight line", () => {
  // Fractions' picture is not centered on its wall (--fpx 52%), and a band at a plain 50% stepped its outline sideways.
  assert.match(BARE, /\.mh-wall > b \{[^}]*background: var\(--png\) var\(--fpx\) var\(--mid-y\) \/ var\(--fx\) var\(--mid-h\) no-repeat;/);
  for (const [side, slice] of [["before", "top"], ["after", "foot"]]) {
    assert.match(BARE, new RegExp(`\\.mh-wall > b::${side} \\{[^}]*background-size: var\\(--fx\\) var\\(--${slice}-h\\); background-position: var\\(--fpx\\) `));
  }
});

test("the page names nothing that is not on sale, in its words or its comments", () => {
  assert.doesNotMatch(MH + CSS, /decimal|2\.3\b/i);
});
