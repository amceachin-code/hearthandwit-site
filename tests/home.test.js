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
const SUP = read("support/index.html");
const PAGES = { "index.html": HOME, "404.html": LOST, "math-hound/index.html": MH, "clickers/index.html": CK, "support/index.html": SUP };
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
  for (const [name, html] of [["index.html", HOME], ["404.html", LOST], ["math-hound/index.html", MH], ["clickers/index.html", CK], ["support/index.html", SUP]]) {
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
  assert.doesNotMatch(text(HOME) + text(LOST) + text(MH) + text(CK) + text(SUP), /\b(?:ski|skis|skiing|cornice)\b/i);
});

test("every page loads the same stylesheet versions, so a raised ?v= is raised on both", () => {
  const versions = (html) => [...html.matchAll(/href="\/?((?:tokens|components|style)\.css\?v=\d+)"/g)].map((m) => m[1]);
  assert.strictEqual(versions(HOME).length, 3);
  assert.deepStrictEqual(versions(LOST), versions(HOME));
  assert.deepStrictEqual(versions(MH), versions(HOME));
  assert.deepStrictEqual(versions(CK), versions(HOME));
  assert.deepStrictEqual(versions(SUP), versions(HOME));
});

test("the page stylesheet has no raw colors: every color comes from tokens.css", () => {
  assert.doesNotMatch(PAGE_CSS, /#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(PAGE_CSS, /\b(?:rgba?|hsla?)\(/i);
});

test("neither page uses inline style attributes", () => {
  assert.doesNotMatch(HOME + LOST + MH + CK + SUP, /\sstyle="/);
});

test("the Math Hound page's H1 is the name alone (the tagline is a paragraph beside it)", () => {
  assert.match(MH, /<h1 id="mh-title"[^>]*>[^<]*<img[^>]*>Math Hound<\/h1>/);
});

test("each page has one H1 and a skip link first", () => {
  for (const html of [HOME, LOST, MH, CK, SUP]) {
    assert.strictEqual((html.match(/<h1\b/g) || []).length, 1);
    assert.match(html, /<body>\s*<a class="skip" href="#main">/);
  }
});

test("the Math Hound page: the home tile links to it (step 4.2)", () => {
  // Launch plan Step 5: the lead action and the three house cards each link into the Math Hound page.
  assert.match(HOME, /<a class="play" href="\/math-hound\/">/);
  assert.equal((HOME.match(/<a class="pick" href="\/math-hound\/#(?:plus|times|division)">/g) || []).length, 3);
  // Until 2.0 is in the App Store the page says so and links no listing; after (step 7.3) the line goes. Never both.
  for (const [name, html] of [["math-hound/index.html", MH], ["support/index.html", SUP]]) {
    const soon = /on its way to the App Store/.test(html);
    const store = /apps\.apple\.com/.test(html);
    assert.ok(soon !== store, name + " needs exactly one of the 'on its way' line and a store link");
  }
});

test("Home and the Math Hound page link no clickers; Home, the Math Hound page and Support name Fractions and no other page does (launch plan Step 0, round 6)", () => {
  // PR #17 took the clickers off both pages; this holds it. /clickers/ itself stays, linked from the support page.
  for (const [name, html] of [["index.html", HOME], ["math-hound/index.html", MH]]) {
    assert.doesNotMatch(html, /href="[^"]*\/clickers\/|href="#make"|href="\/#make"/, name + " links the clickers or #make");
  }
  // Round 6 (owner, F2): Fractions goes on the site as soon as it is ready, before 2.2 is on sale, with "New in version 2.2."
  // on the card. Home, the Math Hound page and Support (the start-over answer names all four houses) say it; no other page
  // has a reason to, so a stray mention elsewhere fails.
  const NAMES_IT = ["index.html", "math-hound/index.html", "support/index.html"];
  const visible = (html) => html.replace(/<!--[\s\S]*?-->/g, "");
  for (const [name, html] of Object.entries(PAGES)) {
    if (NAMES_IT.includes(name)) assert.match(visible(html), /fraction/i, name + " does not name Fractions");
    else assert.doesNotMatch(visible(html), /fraction/i, name + " names Fractions, which it has no reason to");
  }
});

test("Math Hound's App Store link is Apple's badge, on the home tile and the Math Hound page, once each", () => {
  const url = "https://apps.apple.com/us/app/math-hound/id6832071385";
  for (const [name, html] of [["index.html", HOME], ["math-hound/index.html", MH]]) {
    assert.strictEqual((html.match(new RegExp('class="badge" href="' + url + '"', "g")) || []).length, 1, name + " has the badge link once");
    assert.match(html, /alt="Download Math Hound on the App Store"/, name + ": the badge names the app");
  }
  // The unaltered file from Apple's Marketing Tools: its own title says so, and it holds no script or link.
  const svg = fs.readFileSync(path.join(__dirname, "..", "art/badges/download-on-the-app-store.svg"), "utf8");
  assert.match(svg, /Download_on_the_App_Store_Badge/);
  assert.doesNotMatch(svg, /<script|href=|onload/i);
});

test("the clickers page: one tile per design, and it leads on to Math Hound (step 4.4)", () => {
  const tiles = [...CK.matchAll(/<article id="([a-z-]+)" class="tile tile--ck">/g)].map((m) => m[1]);
  assert.deepStrictEqual(tiles, ["leos-house", "leos-walk", "collar-tag", "up-and-away"]);
  assert.match(CK, /href="\/math-hound\/"/);
});

test("Home and the Math Hound page say nothing of the clickers, and no nav has a Make link (owner, 2026-12-17)", () => {
  // The clickers left both pages before the app's public launch. /clickers/ stays up, reached from the support page.
  for (const [name, html] of [["index.html", HOME], ["math-hound/index.html", MH]]) {
    assert.doesNotMatch(html, /clicker|\/clickers\/|door--ck|tile--ck/i, name + " still mentions the clickers");
  }
  assert.doesNotMatch(HOME, /id="make"/, "Home's Make and hold section is gone");
  for (const [name, html] of Object.entries(PAGES)) {
    assert.doesNotMatch(html, /#make"/, name + " still links to Home's Make section");
  }
  // Step 7 of the launch plan removed the support page's clickers block, so no page links to /clickers/ now (Step 9 keeps it unlinked).
  assert.doesNotMatch(SUP, /href="\/clickers\/"/, "the support page still leads to the clickers page");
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
  for (const html of [HOME, LOST, MH, CK, SUP]) {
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

test("every page has the same footer, with id support, and its nav leads to the support page (step 4.5)", () => {
  // aria-current marks the link to the page you are on (the support page's own link there), so it is left out.
  const footer = (html) => (html.match(/<footer id="support" class="foot">[\s\S]*?<\/footer>/) || [""])[0].replace(/ aria-current="page"/g, "");
  for (const [name, html] of Object.entries(PAGES)) {
    assert.ok(footer(html), name + " has no footer with id support");
    assert.strictEqual(footer(html), footer(HOME), name + "'s footer differs from Home's");
    assert.match(html, /<nav aria-label="Sections">[\s\S]*?href="\/support\/"[^>]*>Support<\/a>/, name);
  }
});

test("the support page: one block per product, each linking its privacy page", () => {
  const blocks = [...SUP.matchAll(/<article id="([a-z-]+)" class="paper help__block/g)].map((m) => m[1]);
  // The clickers block went in Step 7 of the launch plan: the shop has no listings, and /clickers/ is no longer promoted.
  assert.deepStrictEqual(blocks, ["math-hound", "worksheets"]);
  assert.match(SUP, /href="https:\/\/timestables\.hearthandwit\.com\/privacy\/"/);
  assert.match(SUP, /href="https:\/\/worksheets\.hearthandwit\.com\/privacy\/"/);
  // The Etsy privacy link went in Step 3 of the launch plan: /clickers/ is no longer promoted, and the support page
  // makes no claim it cannot link to. The shop's own words return with the shop.
  assert.doesNotMatch(SUP, /etsy\.com/);
  assert.doesNotMatch(SUP.replace(/<!--[\s\S]*?-->/g, ""), /clicker|etsy/i);
});

test("the support page has the needs list, a native-details FAQ, and one exact support address (Step 7)", () => {
  assert.match(SUP, /<h2 id="need-title">What Math Hound needs<\/h2>/);
  assert.match(SUP, /href="https:\/\/apps\.apple\.com\/us\/app\/math-hound\/id6832071385"/);
  const items = [...SUP.matchAll(/<details class="faq__item"><summary>([^<]+)<\/summary>/g)].map((m) => m[1]);
  assert.ok(items.length >= 4, "the FAQ has " + items.length + " questions");
  assert.doesNotMatch(SUP, /<details[^>]*\sopen\b/, "no answer starts open");
  const mails = [...SUP.matchAll(/href="mailto:([^"]+)"/g)].map((m) => m[1]);
  assert.ok(mails.length >= 2 && mails.every((a) => a === "support@hearthandwit.com"), "mailto links: " + mails.join(", "));
});

test("on the support page, the footer's link to it is marked as the current page", () => {
  assert.match(SUP, /<footer[\s\S]*<a href="\/support\/" aria-current="page">Help and questions<\/a>/);
});

test("tools/check-links.sh reads every page", () => {
  const script = read("tools/check-links.sh");
  for (const name of Object.keys(PAGES)) assert.ok(script.includes(name), "check-links.sh misses " + name);
});

test("an email address may break anywhere, so 200% text on a phone never scrolls sideways (step 6.2)", () => {
  assert.match(PAGE_CSS, /a\[href\^="mailto:"\] \{ overflow-wrap: anywhere; \}/);
});

test("no grid column has a fixed rem minimum, which grows past a phone's width at 200% text (step 6.2)", () => {
  // A rem minimum must be capped by the container, as minmax(min(100%, 14rem), 1fr) is.
  assert.doesNotMatch(PAGE_CSS, /minmax\(\d+(?:\.\d+)?rem/);
});

// ---------- Larger Text (step 6.1) ----------
// The base-style and token parts are in components.test.js and tokens.test.js.

test("no layout query remains: no container query and no px media query (launch plan, Step 2; step 6.1's goal kept)", () => {
  // Step 6.1 used rem container queries so a big text size got the narrow layout. Safari 15 on an old pilot iPad has no
  // container queries, so the layout is intrinsic now: auto-fit grids with a rem minimum capped at 100%.
  assert.doesNotMatch(PAGE_CSS, /@container/);
  assert.doesNotMatch(PAGE_CSS, /@media \((?:min|max)-width/);
  assert.doesNotMatch(PAGE_CSS, /hyphens: auto/); // hyphens split words at the default size too ("togeth-er")
});

test("no page or stylesheet sets an inline style, and nothing loads from another host", () => {
  for (const [name, html] of Object.entries(PAGES)) {
    assert.doesNotMatch(html, /\sstyle=/, name + " has an inline style");
    // src, srcset, a stylesheet or preload link, and url() each make a request on load; an outbound a href does not.
    for (const m of html.matchAll(/\b(?:src|srcset)="([^"]+)"|<link[^>]+href="([^"]+)"/g)) {
      const ref = m[1] || m[2];
      assert.doesNotMatch(ref, /^(?:https?:)?\/\//, name + " loads " + ref + " from another host");
    }
  }
  for (const f of ["tokens.css", "components.css", "style.css"]) {
    for (const m of read(f).matchAll(/url\(["']?([^)"']+)/g)) assert.doesNotMatch(m[1], /^(?:https?:)?\/\//, f + " loads " + m[1]);
  }
});

// ---------- Launch plan, Step 3: the shared frame ----------

test("every page has the same nav: Home, Math Hound, Worksheets (the worksheet generator, owner 2026-12-18), Support, with the current page marked (Step 3)", () => {
  const nav = (html) => (html.match(/<nav aria-label="Sections">[\s\S]*?<\/nav>/) || [""])[0];
  const links = (html) => [...nav(html).matchAll(/<a href="([^"]+)"( aria-current="page")?>([^<]+)<\/a>/g)].map((m) => [m[1], m[3]]);
  for (const [name, html] of Object.entries(PAGES)) {
    assert.deepStrictEqual(links(html), [["/", "Home"], ["/math-hound/", "Math Hound"], ["https://worksheets.hearthandwit.com/", "Worksheets"], ["/support/", "Support"]], name);
    assert.doesNotMatch(nav(html), /Make|Clickers|Learn|Play/i, name + "'s nav names something the launch dropped");
  }
  const current = { "index.html": "Home", "math-hound/index.html": "Math Hound", "support/index.html": "Support" };
  for (const [name, label] of Object.entries(current)) {
    const marked = [...nav(PAGES[name]).matchAll(/aria-current="page">([^<]+)</g)].map((m) => m[1]);
    assert.deepStrictEqual(marked, [label], name + " marks its own link");
  }
});

test("the footer has support, the store link, both privacy pages and the company line, and links no web play (Step 3, D3)", () => {
  const foot = (HOME.match(/<footer id="support" class="foot">[\s\S]*?<\/footer>/) || [""])[0];
  assert.match(foot, /href="mailto:support@hearthandwit\.com"/);
  assert.match(foot, /href="https:\/\/apps\.apple\.com\/us\/app\/math-hound\/id6832071385">Math Hound on the App Store</);
  assert.match(foot, /href="https:\/\/timestables\.hearthandwit\.com\/privacy\/"/);
  assert.match(foot, /href="https:\/\/worksheets\.hearthandwit\.com\/privacy\/"/);
  assert.match(foot, /Made by a small studio, with no ads, no AI chat, and nothing to chase\./);
  // The frame (header and footer) links the web app only through its policy pages. Home and /math-hound/ lose their
  // own web-play buttons in Steps 5 and 6.
  const frame = (html) => ((html.match(/<header class="top">[\s\S]*?<\/header>/) || [""])[0]) + ((html.match(/<footer id="support"[\s\S]*?<\/footer>/) || [""])[0]);
  for (const [name, html] of Object.entries(PAGES)) {
    for (const m of frame(html).matchAll(/href="https:\/\/timestables\.hearthandwit\.com([^"]*)"/g)) {
      assert.match(m[1], /^\/(?:privacy|accessibility)\/$/, name + " frame links the web app at " + m[1]);
    }
  }
});

test("the skip link has its rule in components.css, and an in-page anchor leaves room for the header (Step 3)", () => {
  const comp = read("components.css").replace(/\/\*[\s\S]*?\*\//g, "");
  assert.match(comp, /\.skip \{[^}]*position: absolute;/);
  assert.match(comp, /\.skip:focus \{ transform: none; \}/);
  assert.doesNotMatch(PAGE_CSS, /\.skip\b/, "the skip link's rule is in two stylesheets");
  assert.match(comp, /\[id\] \{ scroll-margin-top: var\(--header-room\); \}/);
});

test("every in-page anchor, and every link to an anchor on Home, lands on an id that exists (Step 3)", () => {
  const ids = (html) => new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [name, html] of Object.entries(PAGES)) {
    for (const m of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids(html).has(m[1]), `${name}: #${m[1]} has no target`);
    for (const m of html.matchAll(/href="\/#([^"]+)"/g)) assert.ok(ids(HOME).has(m[1]), `${name}: /#${m[1]} has no target on Home`);
  }
});

// ---------- Launch plan, Step 5: Home ----------

test("Home never says clickers: not in its meta, its social text, or anything a visitor reads (Step 5)", () => {
  const visible = HOME.replace(/<!--[\s\S]*?-->/g, "");
  assert.doesNotMatch(visible, /clicker/i);
  assert.doesNotMatch(HOME, /<meta[^>]+clicker/i);
});

test("Home's one lead action goes to the Math Hound page, and the store badge is the one store action (Step 5, D3)", () => {
  assert.equal((HOME.match(/class="play"/g) || []).length, 1);
  assert.match(HOME, /<a class="play" href="\/math-hound\/">Pick a house to start\.<\/a>/);
  const body = (HOME.match(/<main[\s\S]*<\/main>/) || [""])[0];
  assert.equal((body.match(/apps\.apple\.com/g) || []).length, 1, "one store link in the page body (the footer's text link is the frame's)");
  assert.doesNotMatch(HOME.replace(/<!--[\s\S]*?-->/g, ""), /Play on the website|Play Math Hound on the web/i);
});

test("Home links the web app only for its privacy and accessibility pages (Step 5, D3)", () => {
  for (const m of HOME.matchAll(/href="https:\/\/timestables\.hearthandwit\.com([^"]*)"/g)) assert.match(m[1], /^\/(?:privacy|accessibility)\/$/, "links the web app at " + m[1]);
});

test("Home has five house cards, with the ages, tables and grades the app states (round 6, Step 5)", () => {
  const cards = [...HOME.matchAll(/<a class="pick" href="([^"]+)">[\s\S]*?<b>([^<]+)<\/b><span>([^<]+)<\/span>/g)].map((m) => [m[1], m[2], m[3]]);
  assert.deepStrictEqual(cards.map((c) => c[1]), ["Plus and Minus", "Times tables", "Division", "Fractions", "Decimals"]);
  assert.deepStrictEqual(cards.map((c) => c[0]), ["/math-hound/#plus", "/math-hound/#times", "/math-hound/#division", "/math-hound/#fractions", "/math-hound/#decimals"]);
  assert.match(cards[0][2], /Ages 5 to 7/);
  assert.match(cards[1][2], /Tables 1 to 12/);
  assert.match(cards[3][2], /Grades 3 and 4/, "the Fractions card's age line (Q3)");
  assert.match(cards[4][2], /Grades 4 and 5/, "the Decimals card's grade line (the app's store words)");
  assert.match(text(HOME), /Ages 5 to 10/);
  // The Q1 line stays until 2.2 is on sale, and release day's one-line PR removes it with this assertion.
  assert.match(HOME, /<span>New in version 2\.2\.<\/span>/);
  // Decimals' line stays until 2.3 is on sale (issue 412): release day's one-line PR removes it with this assertion.
  assert.match(HOME, /<span>New in version 2\.3\.<\/span>/);
});

test("no page says Leo walks in Fractions: the Fractions card's link is Play, not Walk (claims.md)", () => {
  // Walks are a Plus and Minus, Times tables and Division feature. Fractions has a street picture and a ball, no walk.
  const frac = HOME.match(/<a class="pick" href="\/math-hound\/#fractions">[\s\S]*?<\/a>/)[0];
  assert.doesNotMatch(text(frac), /walk/i, "the Fractions card talks of a walk");
  assert.match(frac, /<span class="pick__go">Play this house<\/span>/);
  assert.doesNotMatch(text(MH.match(/<li id="fractions"[\s\S]*?<\/li>/)[0]), /walk/i, "the Math Hound Fractions entry talks of a walk");
});

test("the trust block sits directly under the hero and makes only the four claims the privacy page and the build back (Step 5, no AI added 2026-12-18)", () => {
  const hero = HOME.indexOf('aria-labelledby="hero-title"'), trust = HOME.indexOf('class="theme trusted"'), houses = HOME.indexOf('class="picks"');
  assert.ok(hero < trust && trust < houses, "the trust block is not between the hero and the houses");
  const block = HOME.slice(trust, houses);
  for (const claim of ["No account.", "No ads or tracking.", "Progress stays on the device.", "No AI, no chatbots."]) assert.ok(block.includes(claim), claim);
});

// ---------- Launch plan, Step 6: the Math Hound page ----------

test("the Math Hound page has no web-play link and links the web app only for privacy and accessibility (Step 6, D3)", () => {
  assert.doesNotMatch(MH.replace(/<!--[\s\S]*?-->/g, ""), /Play on the website/i);
  for (const m of MH.matchAll(/href="https:\/\/timestables\.hearthandwit\.com([^"]*)"/g)) assert.match(m[1], /^\/(?:privacy|accessibility)\/$/, "links the web app at " + m[1]);
});

test("the five houses each have the anchor Home links to, Pull together is named, and clickers are absent (Step 6)", () => {
  for (const id of ["plus", "times", "division", "fractions", "decimals"]) assert.match(MH, new RegExp(`<li id="${id}" class="house--`), id);
  for (const m of HOME.matchAll(/href="\/math-hound\/#([^"]+)"/g)) assert.match(MH, new RegExp(`\\bid="${m[1]}"`), "Home links #" + m[1] + " but the Math Hound page has no such id");
  assert.doesNotMatch(MH.replace(/<!--[\s\S]*?-->/g, ""), /clicker/i);
  const mh = text(MH);
  assert.match(mh, /Pull together is for two children on one team/);
  // The Fractions entry says what the claims table backs: grades 3 and 4, eight questions, no clock, and the version line.
  const frac = MH.match(/<li id="fractions"[\s\S]*?<\/li>/)[0];
  for (const w of ["grades 3 and 4", "Rounds are eight questions", "There is no clock", "New in version 2.2."]) assert.ok(frac.includes(w), "the Fractions entry lacks: " + w);
  // The Decimals entry says what the app backs: grades 4 and 5, its three games, eight questions, no clock, and the version line.
  const dec = MH.match(/<li id="decimals"[\s\S]*?<\/li>/)[0];
  for (const w of ["grades 4 and 5", "tenths, hundredths and thousandths", "Rounds are eight questions", "There is no clock", "New in version 2.3."]) assert.ok(dec.includes(w), "the Decimals entry lacks: " + w);
  assert.doesNotMatch(dec, /walk|chart|diploma/i, "Decimals has no walk, chart or diploma");
});

test("the Math Hound page has the Open Graph and Twitter tags, and the image is a 1200 by 630 PNG that exists (Step 6)", () => {
  const meta = (name, attr = "property") => (MH.match(new RegExp(`<meta ${attr}="${name}" content="([^"]+)"`)) || [])[1];
  assert.equal(meta("og:url"), "https://hearthandwit.com/math-hound/");
  assert.ok(meta("og:title") && meta("og:description"));
  assert.doesNotMatch(meta("og:description"), /clicker/i);
  const image = meta("og:image");
  assert.match(image, /^https:\/\/hearthandwit\.com\/art\/og\/math-hound-1200x630\.png/);
  assert.equal(meta("twitter:card", "name"), "summary_large_image");
  assert.equal(meta("twitter:image", "name"), image);
  assert.ok(meta("og:image:alt"));
  // A PNG's width and height are the two big-endian 32-bit numbers at bytes 16 and 20 of the file.
  const png = fs.readFileSync(path.join(ROOT, "art/og/math-hound-1200x630.png"));
  assert.equal(png.slice(1, 4).toString(), "PNG");
  assert.deepStrictEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
});

// ---------- Launch plan, Steps 8 and 9: the 404 page and the demoted clickers page ----------

test("the 404 page names Leo in one line, links home, and links no clickers (Step 8)", () => {
  assert.match(text(LOST), /Leo sniffed all along the street and could not find it\./);
  assert.match(LOST, /<a class="press press--quiet" href="\/">Go to the home page<\/a>/);
  assert.match(LOST, /href="\/math-hound\/"/);
});

test("the clickers page stays at its address with a noindex tag, and no other page links to it (Step 9)", () => {
  assert.match(CK, /<meta name="robots" content="noindex">/);
  assert.ok(text(CK).includes("Math Hound clickers"), "the page keeps its content");
  for (const [name, html] of Object.entries(PAGES)) {
    if (name === "clickers/index.html") continue;
    assert.doesNotMatch(html, /href="[^"]*\/clickers\/?(?:[#?"][^"]*)?"/, name + " links the clickers page");
  }
  // Only the clickers page and the 404 page (an error page, never worth indexing) ask to be left out of search.
  for (const [name, html] of Object.entries(PAGES)) if (!["clickers/index.html", "404.html"].includes(name)) assert.doesNotMatch(html, /name="robots"/, name);
});

test("the clicker-only door and help rules are gone, and the tokens the clickers page uses are kept (Step 9)", () => {
  const css = ["components.css", "style.css"].map(read).join("\n");
  assert.doesNotMatch(css, /door--ck|help--ck/);
  for (const used of ["press--ck", "tile--ck"]) assert.match(css, new RegExp(used));
  for (const token of ["--ck:", "--ck-deep:", "--on-ck:", "--print-ground:"]) assert.ok(read("tokens.css").includes(token), token + " is used by the clickers page");
});

// ---------- Launch check copy fixes (Step 11) ----------

test("the Diplomas line names no website, since Home and the Math Hound page send no one there (D3)", () => {
  // Build 30's iOS app has no Print button (app.js, G.canPrint), so the printable diploma is only on the web version.
  for (const html of [HOME, MH]) {
    assert.match(html, /<h3>Diplomas<\/h3><p>Pass one, and its certificate shows on screen in the app\.<\/p>/);
    assert.doesNotMatch(text(html), /on the website/);
  }
});

test("Clear progress is named as the app's button says, and the houses are counted as three", () => {
  // The button in build 30 reads "Clear progress on this device" (app.js, clearProgressBox); the chart covers
  // Times tables and Division (app.js, the Grown-ups page's line on the chart).
  assert.match(text(SUP), /Open the chart for Times tables and Division, and choose Clear progress on this device\./);
  assert.match(text(SUP), /in all five houses at once: Plus and Minus, Times tables, Division, Fractions and Decimals\./);
  assert.doesNotMatch(text(SUP), /both sides/);
});

test("Support offers no web play either: the web app is linked only for its privacy and accessibility pages (D3, extended by the owner)", () => {
  const html = SUP.replace(/<!--[\s\S]*?-->/g, "");
  assert.doesNotMatch(html, /Play on the website/i);
  const web = [...html.matchAll(/href="(https:\/\/timestables\.hearthandwit\.com[^"]*)"/g)].map((m) => m[1]);
  assert.deepStrictEqual([...new Set(web)].sort(), ["https://timestables.hearthandwit.com/accessibility/", "https://timestables.hearthandwit.com/privacy/"]);
});

test("Home and the Math Hound page offer the ten-minute web preview beside the store badge, and no other page or frame links it (owner, 2026-12-18)", () => {
  const link = /<a class="hero2__try" href="https:\/\/try\.hearthandwit\.com\/">Try it for ten minutes<\/a>/;
  const frame = (html) => ((html.match(/<header class="top">[\s\S]*?<\/header>/) || [""])[0]) + ((html.match(/<footer id="support"[\s\S]*?<\/footer>/) || [""])[0]);
  for (const [name, html] of Object.entries(PAGES)) {
    if (name === "index.html" || name === "math-hound/index.html") {
      assert.match(html, link, name);
      assert.doesNotMatch(frame(html), /try\.hearthandwit\.com/, name + "'s frame links the preview");
    } else {
      assert.doesNotMatch(html, /try\.hearthandwit\.com/, name + " links the preview");
    }
  }
});

test("the no-AI wording is on Home, the Math Hound page, Support and every footer, and claims only what is true (owner, 2026-12-18)", () => {
  assert.match(HOME, /<li><b>No AI, no chatbots\.<\/b> Your child never talks to a computer helper\.<\/li>/);
  assert.match(MH, /Think flashcards, but more fun: a dog, a street, and five houses of facts to practice\./);
  assert.match(MH, /<h3>No AI, no chatbots<\/h3>/);
  assert.match(SUP, /<summary>Does Math Hound use AI\?<\/summary>/);
  for (const [name, html] of Object.entries(PAGES)) assert.match(html, /no ads, no AI chat, and nothing to chase\./, name + " footer");
  // The owner has not said how the pictures and words were made, so no page may say they are "AI-made" or "human-made".
  // The claim is about what a child meets in the app: no chatbot and no computer helper.
  for (const [name, html] of Object.entries(PAGES)) assert.doesNotMatch(html.replace(/<!--[\s\S]*?-->/g, ""), /AI-made|made without AI|human-made|no algorithm/i, name);
});
