/*
 * Shared by the browser tests: a small static server for the repository root, and the cached Chromium's path.
 * Pages are served over http rather than file:// because they link to /logo.svg and /tokens.css from the site root.
 * Set CHROMIUM_PATH on another machine.
 */
"use strict";
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");

const ROOT = path.join(__dirname, "..", "..");
const CHROMIUM = process.env.CHROMIUM_PATH ||
  path.join(os.homedir(), "Library/Caches/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-mac-arm64/chrome-headless-shell");
// Full Chromium, for tests that compare what is drawn (the headless shell now and then paints a swung wall flat). It falls
// back to the shell where the full build is not cached. Set CHROMIUM_FULL_PATH on another machine.
const FULL = process.env.CHROMIUM_FULL_PATH ||
  path.join(os.homedir(), "Library/Caches/ms-playwright/chromium-1208/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
const CHROMIUM_FULL = fs.existsSync(FULL) ? FULL : CHROMIUM;
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".mp4": "video/mp4" };

/**
 * Serve ROOT on a free local port: a folder's index.html, and no path outside the root. Resolves to the server.
 * With { pagesStyle404: true } an unknown path answers 404 with 404.html as its body, as GitHub Pages does.
 */
function serve(options = {}) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let file = path.normalize(path.join(ROOT, decodeURIComponent(req.url.split("?")[0])));
      if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      if (!fs.existsSync(file)) {
        if (options.pagesStyle404) { res.writeHead(404, { "content-type": "text/html" }).end(fs.readFileSync(path.join(ROOT, "404.html"))); return; }
        res.writeHead(404).end();
        return;
      }
      res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }).end(fs.readFileSync(file));
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

module.exports = { ROOT, CHROMIUM, CHROMIUM_FULL, serve };
