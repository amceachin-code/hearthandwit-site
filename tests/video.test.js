/*
 * The clips in video/ (launch plan, Step 4): every reference on a page points at a file that exists, each file is within
 * the size budget, and the folder holds only H.264 MP4 clips with a poster and a README entry each (no WebM, by the
 * owner's default). The reference check is a function so a fixture with a deliberately missing clip can prove it fails.
 *
 * Budgets: 4 MB a clip, 40 MB for the folder, and never 100 MB for any one file (GitHub's own limit).
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const VIDEO = path.join(ROOT, "video");
const PAGES = ["index.html", "math-hound/index.html", "support/index.html", "clickers/index.html", "404.html"];

/** Every video src, source src and poster in a page's HTML (comments removed), as site-root paths. */
function videoRefs(html) {
  const refs = [];
  for (const tag of html.replace(/<!--[\s\S]*?-->/g, "").match(/<(?:video|source)\b[^>]*>/g) || []) {
    for (const m of tag.matchAll(/\b(?:src|poster)="([^"]+)"/g)) refs.push(m[1]);
  }
  return refs;
}

/** The references in `html` that do not exist as files under `root` (a leading slash means the site root). */
function missingRefs(html, root) {
  return videoRefs(html).filter((ref) => !fs.existsSync(path.join(root, ref.split("?")[0].replace(/^\//, ""))));
}

test("a page that points at a clip that is not there fails the reference check", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "video-fixture-"));
  fs.mkdirSync(path.join(dir, "video"));
  fs.writeFileSync(path.join(dir, "video/here.mp4"), "x");
  fs.writeFileSync(path.join(dir, "video/here.jpg"), "x");
  const good = '<video poster="/video/here.jpg"><source src="/video/here.mp4?v=1" type="video/mp4"></video>';
  const bad = '<video poster="/video/here.jpg"><source src="/video/gone.mp4" type="video/mp4"></video>';
  assert.deepStrictEqual(missingRefs(good, dir), []);
  assert.deepStrictEqual(missingRefs(bad, dir), ["/video/gone.mp4"]);
  assert.deepStrictEqual(videoRefs("<!-- <video src=\"/video/x.mp4\"> -->"), [], "a comment is not a reference");
});

test("every video reference on every page exists in video/", () => {
  for (const page of PAGES) assert.deepStrictEqual(missingRefs(fs.readFileSync(path.join(ROOT, page), "utf8"), ROOT), [], page);
});

test("each clip is a small H.264 MP4 with a poster and a README entry, and nothing else is in video/", () => {
  const files = fs.readdirSync(VIDEO).filter((f) => f !== "README.md").sort();
  const readme = fs.readFileSync(path.join(VIDEO, "README.md"), "utf8");
  const clips = files.filter((f) => f.endsWith(".mp4"));
  assert.ok(clips.length >= 8, "expected the eight clips, found " + clips.length);
  assert.deepStrictEqual(files.filter((f) => !/\.(mp4|jpg)$/.test(f)), [], "only mp4 and jpg belong in video/ (no WebM)");
  let total = 0;
  for (const f of files) {
    const size = fs.statSync(path.join(VIDEO, f)).size;
    total += size;
    assert.ok(size < 100 * 1024 * 1024, f + " is over 100 MB");
    if (f.endsWith(".mp4")) assert.ok(size < 4 * 1000 * 1000, f + " is over 4 MB");
  }
  assert.ok(total < 40 * 1000 * 1000, "video/ is over 40 MB");
  for (const clip of clips) {
    const slug = clip.replace(/\.mp4$/, "");
    assert.ok(files.includes(slug + ".jpg"), slug + " has no poster");
    assert.match(readme, new RegExp("^## " + slug + "$", "m"), slug + " has no README entry");
    // An MP4 begins with a box whose type, at bytes 4 to 8, is "ftyp".
    assert.equal(fs.readFileSync(path.join(VIDEO, clip)).slice(4, 8).toString(), "ftyp", slug + " is not an MP4");
  }
});

// ---------- Clip rows on the Math Hound page ----------

const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const strip = (html) => html.replace(/<!--[\s\S]*?-->/g, "");
/** Each video tag, with the text of the figcaption its aria-describedby names. */
function clipsOf(html) {
  const out = [];
  for (const m of strip(html).matchAll(/<video\b([^>]*)><\/video>[\s\S]*?<figcaption id="([^"]+)">([\s\S]*?)<\/figcaption>/g)) {
    out.push({ attrs: m[1], id: m[2], caption: m[3].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() });
  }
  return out;
}

test("the Math Hound page shows seven clips, each set up the way the plan says, and Home shows none", () => {
  // Home shows three of the clips' posters as still pictures on drawn screens (owner, 2026-12-21), so nothing there plays.
  assert.doesNotMatch(strip(read("index.html")), /<video/);
  const mh = clipsOf(read("math-hound/index.html"));
  assert.deepStrictEqual(mh.map((c) => c.attrs.match(/src="\/video\/([^.]+)/)[1]), ["walk-ipad", "home-ipad", "fractions-street-ipad", "fractions-same-ipad", "dash-ipad", "tug-ipad", "balloons-ipad"]);
  for (const c of mh) {
    // Native controls, muted, looping, inline, nothing loaded but the first frame's data, a poster, and never autoplay.
    for (const a of ["controls", "muted", "loop", "playsinline", 'preload="metadata"', "poster=", "width=", "height="]) assert.ok(c.attrs.includes(a), `${c.id}: missing ${a}`);
    assert.doesNotMatch(c.attrs, /autoplay/, c.id + " autoplays");
    assert.ok(c.attrs.includes(`aria-describedby="${c.id}"`), c.id + " is not described by its caption");
    assert.ok(c.caption.length > 40, c.id + " has no real caption");
  }
});

test("the dog is named in a caption only where the recording shows him by name", () => {
  const readme = read("video/README.md");
  for (const html of [read("math-hound/index.html")]) {
    for (const c of clipsOf(html)) {
      const slug = c.attrs.match(/src="\/video\/([^.]+)/)[1];
      const shown = /shown on screen in this clip: yes/.test(readme.split("## " + slug + "\n")[1].split("\n## ")[0]);
      if (!shown) assert.doesNotMatch(c.caption, /\bLeo\b/, `${slug}'s caption names the dog, but he is not shown by name`);
    }
  }
});

test("Home's drawn screens keep the same rule: a picture's description names the dog only where the recording does", () => {
  const readme = read("video/README.md");
  let checked = 0;
  for (const [svg] of strip(read("index.html")).matchAll(/<svg [\s\S]*?<\/svg>/g)) {
    const slugs = [...svg.matchAll(/<image href="\/video\/([^.]+)\.jpg/g)].map((m) => m[1]);
    if (!slugs.length) continue;
    checked++;
    const title = svg.match(/<title [^>]*>([^<]+)<\/title>/)[1];
    // A drawing may hold two screens under one description, so one screen without his name is enough to keep it out.
    const shown = slugs.every((s) => /shown on screen in this clip: yes/.test(readme.split("## " + s + "\n")[1].split("\n## ")[0]));
    if (!shown) assert.doesNotMatch(title, /\bLeo\b/, slugs.join(" and "));
  }
  assert.equal(checked, 2, "the whole table and Math Hound's place");
});

// ---------- Launch check (Step 11): posters sized for how big they show ----------

/**
 * The pixel width and height of a baseline or progressive JPEG, read from its first start-of-frame marker
 * (no image library: the site has no build step and the tests pull in nothing). Returns null if no frame marker is found.
 */
function jpegSize(buf) {
  let i = 2; // skip the SOI marker (FF D8)
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    // SOF0 to SOF15 carry the frame size, except C4 (Huffman tables), C8 (reserved) and CC (arithmetic coding).
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

test("the posters on Home's drawn screens are at most 764 px wide too", () => {
  const drawn = [...strip(read("index.html")).matchAll(/<image href="\/([^"?]+)\?v=\d+"/g)].map((m) => m[1]);
  assert.deepStrictEqual(drawn, ["video/home-ipad.jpg", "video/tug-ipad.jpg", "video/walk-iphone.jpg"]);
  for (const f of drawn) assert.ok(jpegSize(fs.readFileSync(path.join(ROOT, f))).width <= 764, f);
});

test("jpegSize reads a real poster and finds nothing in a file that is not a JPEG", () => {
  assert.deepStrictEqual(jpegSize(fs.readFileSync(path.join(VIDEO, "balloons-ipad.jpg"))), { width: 764, height: 994 });
  assert.strictEqual(jpegSize(Buffer.from("not a jpeg at all, just some words")), null);
});

test("every poster is at most 764 px wide and has its clip's shape (the Math Hound page's 600 KB budget)", () => {
  // Every browser fetches every poster when the page opens, so a full-size poster costs page weight for nothing.
  // A clip shows at most about 382 CSS px wide, and 764 px covers that on a 2x screen.
  for (const html of [read("math-hound/index.html")]) {
    for (const tag of html.match(/<video\b[^>]*>/g)) {
      const poster = tag.match(/poster="\/([^"?]+)/)[1];
      const { width, height } = jpegSize(fs.readFileSync(path.join(ROOT, poster)));
      assert.ok(width <= 764, `${poster} is ${width} px wide`);
      const ratio = Number(tag.match(/width="(\d+)"/)[1]) / Number(tag.match(/height="(\d+)"/)[1]);
      assert.ok(Math.abs(width / height - ratio) / ratio < 0.01, `${poster} is not the shape of its clip`);
    }
  }
});
