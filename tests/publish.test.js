/*
 * What goes out (tools/gather-site.sh, .github/workflows/pages.yml): every file the pages and stylesheets use, and none of
 * the notes, plans, tests or drawings kept in the same repository. Also the policy each page carries.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const PAGES = ["index.html", "404.html", "math-hound/index.html", "clickers/index.html", "support/index.html"];
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "hw-publish-"));
const OUT = path.join(tmp, "_site");
test.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
execFileSync("sh", ["tools/gather-site.sh", OUT], { cwd: ROOT });
const published = fs.readdirSync(OUT, { recursive: true }).filter((f) => fs.statSync(path.join(OUT, f)).isFile());

/** The site paths a file names (src, href, srcset, poster, og:image, url()), from the root, without ?v= or #id; other sites and mail are left out. */
function used(file) {
  const body = read(file).replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, "");
  const raw = [...body.matchAll(/\b(?:src|href|poster)="([^"]+)"/g)].map((m) => m[1])
    .concat([...body.matchAll(/\bsrcset="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((s) => s.trim().split(/\s+/)[0])))
    .concat([...body.matchAll(/url\(["']?([^"')]+)/g)].map((m) => m[1]))
    .concat([...body.matchAll(/content="(https:\/\/hearthandwit\.com\/[^"]*)"/g)].map((m) => m[1]));
  return raw.map((u) => u.replace(/^https:\/\/hearthandwit\.com\//, "/")).filter((u) => !/^(?:[a-z]+:|#|\/\/)/.test(u))
    .map((u) => path.posix.normalize(path.posix.join(u.startsWith("/") ? "" : path.posix.dirname(file), u.replace(/[?#].*$/, ""))).replace(/^\//, ""));
}

test("everything the pages and their stylesheets use is published", () => {
  const files = PAGES.concat(fs.readdirSync(ROOT).filter((f) => f.endsWith(".css")));
  let count = 0;
  for (const file of files) for (const u of used(file)) {
    const at = path.join(OUT, u);
    assert.ok(fs.existsSync(at) && (fs.statSync(at).isFile() || fs.existsSync(path.join(at, "index.html"))), file + " uses " + u);
    count += 1;
  }
  assert.ok(count > 60, "found the files the pages use: " + count);
  for (const page of PAGES.concat("CNAME")) assert.ok(published.includes(page), page);
});

test("nothing else is: no notes, plans, tests, tools or drawings", () => {
  assert.deepEqual(published.filter((f) => !/^(CNAME|.+\.(html|css|svg|png|jpg|webp|mp4|woff2|txt))$/.test(f)), []);
  assert.deepEqual(published.filter((f) => /^(design|tests|tools|tasks|node_modules|\.)/.test(f)), []);
  for (const f of published) assert.ok(fs.readFileSync(path.join(OUT, f)).equals(fs.readFileSync(path.join(ROOT, f))), f + " goes out as it is");
});

test("the workflow publishes that folder, tests first, with every action pinned to a commit", () => {
  const yml = read(".github/workflows/pages.yml");
  assert.match(yml, /run: sh tools\/gather-site\.sh _site\n[\s\S]*path: _site\n/);
  assert.match(yml, /\n {2}publish:\n {4}needs: test\n/);
  assert.match(yml, /\n {2}deploy:\n {4}needs: publish\n/);
  const uses = yml.split("\n").filter((line) => /uses:/.test(line));
  assert.equal(uses.length, 5);
  for (const line of uses) assert.match(line, /@[0-9a-f]{40} {2}# v\d+\.\d+\.\d+$/, line);
});

test("every page carries the policy: this site's own files only, and no scripts at all", () => {
  const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'">`;
  for (const page of PAGES) {
    const html = read(page), at = html.indexOf(policy);
    assert.ok(at > 0, page + " has the policy");
    assert.ok(at < html.search(/<link|<style|<script/), page + ": before the first thing it governs");
    assert.doesNotMatch(html.replace(/<!--[\s\S]*?-->/g, ""), /<script|<style|\sstyle="|\son[a-z]+="/, page + " has nothing inline, which the policy would refuse");
  }
});
