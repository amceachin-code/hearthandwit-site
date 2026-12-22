/*
 * Checks the pages (PROJECTPLAN.md, step 4.1) without a browser: what each page links to exists, old addresses still
 * land, the owner's promises are word for word, the page stylesheets keep to the tokens, and Home keeps the owner's
 * decisions of 2026-12-21 (design/round-7/decisions.md): a studio with two products, shown as equals.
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
const noComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
// The page stylesheets together: style.css, which every page loads, and home.css, which only Home does. The Math Hound
// page's own math-hound.css is held to the same rules in tests/math-hound.test.js.
const PAGE_CSS = noComments(read("style.css")) + noComments(read("home.css"));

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

/** One of Home's places, from its section tag to its close, by the class that names it: mh, ws or next. */
const place = (name) => (HOME.match(new RegExp(`<section[^>]*class="place place--${name}"[\\s\\S]*?</section>`)) || [""])[0];
/** The words of a page with its drawings taken out: what is set as text, not what is drawn on a sheet of paper. */
const words = (html) => text(html.replace(/<svg[\s\S]*?<\/svg>/g, " "));

test("every local file the home page and the 404 page load exists", () => {
  for (const [name, html] of [["index.html", HOME], ["404.html", LOST], ["math-hound/index.html", MH], ["clickers/index.html", CK], ["support/index.html", SUP]]) {
    const files = localFiles(html);
    assert.ok(files.length >= 3, name + " lists " + files.length + " files");
    for (const f of files) assert.ok(fs.existsSync(path.join(ROOT, f)), name + " loads a missing file: " + f);
  }
});

test("addresses shared before the redesign still land on the page", () => {
  for (const id of ["learn", "math-hound", "worksheets", "times-tables-games", "support"]) {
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
  const section = HOME.slice(HOME.indexOf('class="runner"'), HOME.indexOf("</section>", HOME.indexOf('class="runner"')));
  assert.strictEqual((section.match(/<p\b/g) || []).length, quoted.length, "the page has a paragraph the plan does not");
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

test("Home's own stylesheet loads last, with a version, and on no other page", () => {
  const sheets = [...HOME.matchAll(/<link rel="stylesheet" href="([^"?]+)\?v=\d+">/g)].map((m) => m[1]);
  assert.deepStrictEqual(sheets, ["tokens.css", "components.css", "style.css", "home.css"]);
  for (const [name, html] of Object.entries(PAGES)) if (name !== "index.html") assert.doesNotMatch(html, /home\.css/, name);
});

test("the page stylesheets have no raw colors: every color comes from tokens.css", () => {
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

test("the Math Hound and support pages say where the app is: on its way, or in the App Store, never both (step 7.3)", () => {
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
  // Fractions is in the app on sale (2.2, 2026-12-20). Home, the Math Hound page and Support (the start-over answer names all four houses) say it; no other page
  // has a reason to, so a stray mention elsewhere fails.
  const NAMES_IT = ["index.html", "math-hound/index.html", "support/index.html"];
  const visible = (html) => html.replace(/<!--[\s\S]*?-->/g, "");
  for (const [name, html] of Object.entries(PAGES)) {
    if (NAMES_IT.includes(name)) assert.match(visible(html), /fraction/i, name + " does not name Fractions");
    else assert.doesNotMatch(visible(html), /fraction/i, name + " names Fractions, which it has no reason to");
  }
});

test("Math Hound's App Store link is Apple's badge, on Home's Math Hound place and the Math Hound page, once each", () => {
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

test("no page stylesheet has a comment inside a selector list (one once swallowed a rule whole)", () => {
  for (const f of ["style.css", "home.css"]) assert.doesNotMatch(read(f), /,\s*\/\*/, f + ": a comma followed by a comment: a selector list was cut in two");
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
  for (const f of ["tokens.css", "components.css", "style.css", "home.css", "lane.css", "math-hound.css"]) {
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

// ---------- Home: places at the table (owner, 2026-12-21; design/round-7/decisions.md) ----------

test("Home is a studio's page: its title, H1, description and social text say so", () => {
  const meta = (name, attr) => (HOME.match(new RegExp(`<meta ${attr}="${name}" content="([^"]+)"`)) || [])[1];
  assert.match(HOME, /<title>Hearth &amp; Wit: a small, mindful app studio<\/title>/);
  assert.match(HOME, /<h1 id="title">A small app studio with room at&nbsp;the&nbsp;table<\/h1>/);
  for (const words of [meta("description", "name"), meta("og:description", "property")]) {
    assert.match(words, /math app/, words);
    assert.match(words, /worksheet maker/, words);
  }
  // There is no studio picture yet. Math Hound's would show one product as the whole studio, so Home sends none.
  assert.doesNotMatch(HOME, /og:image|twitter:image/);
});

test("Home shows two products as equals: two places, each with one picture, one H2 and its own way in", () => {
  assert.deepStrictEqual([...HOME.matchAll(/class="place place--([a-z]+)"/g)].map((m) => m[1]), ["mh", "ws", "next"]);
  const links = (html) => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepStrictEqual(links(place("mh")), ["https://apps.apple.com/us/app/math-hound/id6832071385", "/math-hound/", "https://try.hearthandwit.com/"]);
  assert.deepStrictEqual(links(place("ws")), ["https://worksheets.hearthandwit.com/"]);
  for (const p of ["mh", "ws"]) {
    assert.equal((place(p).match(/<svg /g) || []).length, 1, p + " has one picture");
    assert.equal((place(p).match(/<h2 /g) || []).length, 1, p + " has one heading");
  }
  assert.match(text(place("mh")), /A math app for ages 5 to 10/, "the one age line (D4)");
  assert.match(text(place("ws")), /A free worksheet maker/);
});

test("Home says there is more to come, once in the opening and once at the empty place, and no more than that", () => {
  const main = words((HOME.match(/<main[\s\S]*<\/main>/) || [""])[0]);
  assert.equal((main.match(/more to come/gi) || []).length, 1);
  assert.equal((main.match(/plans for more/gi) || []).length, 1);
  const next = place("next");
  assert.match(text(next), /We have plans for more\. When something new is ready, we'll set it down here\./);
  assert.doesNotMatch(next, /<a |<image/, "the empty place links to nothing and shows no screen: it hints at nothing");
});

test("Home names nothing that is not live, in its words, its pictures' descriptions, its meta or its comments", () => {
  // Cornice is live but "too different" (owner, 2026-12-21), so it stays off with the unreleased things.
  assert.doesNotMatch(HOME, /decimal|flip ?wits|cornice|\bski\b|clicker|coming soon|sneak peek/i);
});

test("the promises come before the products", () => {
  const promises = HOME.indexOf('class="runner"'), products = HOME.indexOf('class="places"');
  assert.ok(promises > 0 && promises < products);
});

test("Math Hound's place makes only the claims its privacy page and the build back (owner, 2026-12-18 and 2026-12-21)", () => {
  // No account and nothing sent (privacy page); offline (the iOS build loads its files from the app); no AI (the app has none).
  // The app's price is said plainly beside the free worksheets, in the App Store text's own words (paid up front, nothing sold inside).
  assert.ok(place("mh").includes("You buy it once. There's no account to make, and no AI or chatbots. It works without internet, and progress stays on the device."));
});

test("every sheet drawn on Home is one the worksheet maker prints, in its own title and layout", () => {
  // The maker titles its sheets "Multiplication: 4s" and "Dividing by 6". It sets a times table on one line or stacked,
  // but division only stacked or as long division. Its color-by-number page prints one picture, so no other may be drawn.
  const drawn = [...HOME.matchAll(/<text class="s-h"[^>]*>([^<]+)<\/text>/g)].map((m) => m[1]);
  assert.deepStrictEqual(drawn, ["Multiplication: 4s", "Dividing by 6", "Dividing by 6", "Multiplication: 4s"]);
  const facts = [...HOME.matchAll(/<text class="s-f"[^>]*>([^<]+)<\/text>/g)].map((m) => m[1]);
  assert.ok(facts.length > 20, "found " + facts.length + " drawn facts; the class may have changed");
  for (const f of facts) {
    assert.match(f, /^(?:4 × (?:[1-9]|1[0-2]) =|÷|\d+)$/, "a problem in a layout the maker does not print: " + f);
    // Every number in a stacked problem is the 6 or something 6 divides, since the maker prints no remainders.
    if (/^\d+$/.test(f)) assert.equal(Number(f) % 6, 0, f + " does not divide by 6");
  }
  // True of the worksheet maker: its own tests/privacy.test.js bans every way of sending, and its privacy page says the same.
  assert.ok(place("ws").includes("<p>There's nothing to sign up for, and nothing you type is sent anywhere.</p>"));
  assert.match(text(place("ws")), /a times table, division or color-by-number sheet/, "the words name all three kinds");
});

test("each drawing on Home has a description or is hidden from screen readers", () => {
  const svgs = HOME.match(/<svg [^>]*>/g);
  assert.equal(svgs.length, 6);
  for (const tag of svgs) {
    if (/aria-hidden="true"/.test(tag)) continue;
    const id = (tag.match(/role="img" aria-labelledby="([^"]+)"/) || [])[1];
    assert.match(HOME, new RegExp(`<title id="${id}">[^<]{20,}</title>`), tag);
  }
  // An id used twice would give a picture another's clip or description.
  const ids = [...HOME.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.strictEqual(new Set(ids).size, ids.length, "an id is used twice");
});

test("no comment in an SVG file holds two hyphens, which would stop the picture from drawing", () => {
  // It happened to art/home/wood.svg: a token's name in its comment made the file invalid, and the table lost its boards.
  const svgs = fs.readdirSync(path.join(ROOT, "art"), { recursive: true }).filter((f) => f.endsWith(".svg"));
  assert.ok(svgs.length > 5);
  for (const f of svgs) for (const [, body] of read(path.join("art", f)).matchAll(/<!--([\s\S]*?)-->/g)) assert.doesNotMatch(body, /--/, f);
});

test("every pressable part of Home is at least 48 px tall, the shared header and footer links included", () => {
  assert.match(PAGE_CSS, /\.top \.brand, \.top nav a, \.foot a \{ min-height: var\(--target-min\); \}/);
  // The address is inline (a full stop follows it), where min-height does nothing, so padding makes its height.
  assert.match(PAGE_CSS, /\.foot p a \{ padding-block: 14px; \}/);
});

test("Home links the web app only for its privacy and accessibility pages (Step 5, D3)", () => {
  for (const m of HOME.matchAll(/href="https:\/\/timestables\.hearthandwit\.com([^"]*)"/g)) assert.match(m[1], /^\/(?:privacy|accessibility)\/$/, "links the web app at " + m[1]);
  assert.doesNotMatch(text(HOME), /Play on the website|Play Math Hound on the web/i);
});

test("the Math Hound page does not say Leo walks in Fractions (claims.md)", () => {
  // Walks are a Plus and Minus, Times tables and Division feature. Fractions has a street picture and a ball, no walk.
  assert.doesNotMatch(text(MH.match(/<div class="plot" id="fractions">[\s\S]*?<\/p>/)[0]), /walk/i, "the Math Hound Fractions entry talks of a walk");
});

// ---------- Launch plan, Step 6: the Math Hound page ----------

test("the Math Hound page has no web-play link and links the web app only for privacy and accessibility (Step 6, D3)", () => {
  assert.doesNotMatch(MH.replace(/<!--[\s\S]*?-->/g, ""), /Play on the website/i);
  for (const m of MH.matchAll(/href="https:\/\/timestables\.hearthandwit\.com([^"]*)"/g)) assert.match(m[1], /^\/(?:privacy|accessibility)\/$/, "links the web app at " + m[1]);
});

test("the four houses each keep their anchor, Fractions names its grades, and clickers are absent (Step 6)", () => {
  for (const id of ["plus", "times", "division", "fractions"]) assert.match(MH, new RegExp(`<div class="plot" id="${id}">`), id);
  assert.doesNotMatch(MH.replace(/<!--[\s\S]*?-->/g, ""), /clicker/i);
  // The Fractions sign says what the claims table backs: equal parts, number lines, and grades 3 and 4.
  const frac = MH.match(/<div class="plot" id="fractions">[\s\S]*?<\/p>/)[0].replace(/&nbsp;/g, " ");
  for (const w of ["Equal parts, number lines", "Grades 3 and 4"]) assert.ok(frac.includes(w), "the Fractions sign lacks: " + w);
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

test("the Diplomas line names no website, since the Math Hound page sends no one there (D3)", () => {
  // Build 30's iOS app has no Print button (app.js, G.canPrint), so the printable diploma is only on the web version.
  assert.match(MH, /<h3>Diplomas<\/h3><p>Pass one, and its certificate shows on screen in the app\. Diplomas and the Speed test are timed\. Practice and Fractions have no clock\.<\/p>/);
  assert.doesNotMatch(text(MH), /on the website/);
});

test("Clear progress is named as the app's button says, and the houses are counted as three", () => {
  // The button in build 30 reads "Clear progress on this device" (app.js, clearProgressBox); the chart covers
  // Times tables and Division (app.js, the Grown-ups page's line on the chart).
  assert.match(text(SUP), /Open the chart for Times tables and Division, and choose Clear progress on this device\./);
  assert.match(text(SUP), /in all four houses at once: Plus and Minus, Times tables, Division and Fractions\./);
  assert.doesNotMatch(text(SUP), /both sides/);
});

test("Support offers no web play either: the web app is linked only for its privacy and accessibility pages (D3, extended by the owner)", () => {
  const html = SUP.replace(/<!--[\s\S]*?-->/g, "");
  assert.doesNotMatch(html, /Play on the website/i);
  const web = [...html.matchAll(/href="(https:\/\/timestables\.hearthandwit\.com[^"]*)"/g)].map((m) => m[1]);
  assert.deepStrictEqual([...new Set(web)].sort(), ["https://timestables.hearthandwit.com/accessibility/", "https://timestables.hearthandwit.com/privacy/"]);
});

test("Home and the Math Hound page each offer the ten-minute web preview once, by the store badge, and no other page or frame links it (owner, 2026-12-18 and 2026-12-21)", () => {
  const link = /<a class="hero2__try" href="https:\/\/try\.hearthandwit\.com\/">Try it for ten minutes<\/a>/;
  const frame = (html) => ((html.match(/<header class="top">[\s\S]*?<\/header>/) || [""])[0]) + ((html.match(/<footer id="support"[\s\S]*?<\/footer>/) || [""])[0]);
  for (const [name, html] of Object.entries(PAGES)) {
    if (["index.html", "math-hound/index.html"].includes(name)) {
      assert.match(html, link, name);
      assert.equal(html.split("try.hearthandwit.com").length, 2, name + " links the preview more than once");
      assert.doesNotMatch(frame(html), /try\.hearthandwit\.com/, name + "'s frame links the preview");
    } else {
      assert.doesNotMatch(html, /try\.hearthandwit\.com/, name + " links the preview");
    }
  }
});

test("the no-AI wording is on Home, the Math Hound page, Support and every footer, and claims only what is true (owner, 2026-12-18)", () => {
  assert.match(HOME, /no AI or chatbots\./);
  assert.match(MH, /Think flashcards, but more fun: a dog, a street, and four houses of facts to practice\./);
  assert.match(MH, /<h3>No AI, no chatbots<\/h3>/);
  assert.match(SUP, /<summary>Does Math Hound use AI\?<\/summary>/);
  for (const [name, html] of Object.entries(PAGES)) assert.match(html, /no ads, no AI chat, and nothing to chase\./, name + " footer");
  // The owner has not said how the pictures and words were made, so no page may say they are "AI-made" or "human-made".
  // The claim is about what a child meets in the app: no chatbot and no computer helper.
  for (const [name, html] of Object.entries(PAGES)) assert.doesNotMatch(html.replace(/<!--[\s\S]*?-->/g, ""), /AI-made|made without AI|human-made|no algorithm/i, name);
});
