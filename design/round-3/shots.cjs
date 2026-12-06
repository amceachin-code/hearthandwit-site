// Round 3: measure the phone gates for the options, then take screenshots in both frames.
// Gates (PROJECTPLAN.md, round 2): on a 390 by 664 window the headline and all three theme entry points are fully in
// view; the page is at most 4,500 px tall at 390; no sideways page scroll at 320 or 390; every control that is not a
// link inside running text is at least 44 px tall and wide.
const path = require("path");
const { chromium } = require(path.join(process.env.HOME, ".npm/_npx/e41f203b7505f1fb/node_modules/playwright"));
const DIRS = [["e", "E. Quiet studio", ".e-row"], ["f", "F. A room for each", ".f-door"], ["g", "G. Field guide", ".g-stop"]];
(async () => {
  const b = await chromium.launch({ executablePath: path.join(process.env.HOME, "Library/Caches/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-mac-arm64/chrome-headless-shell") });
  const pg = await b.newPage({ viewport: { width: 1320, height: 900 } });
  const errs = []; pg.on("console", (m) => m.type() === "error" && errs.push(m.text())); pg.on("pageerror", (e) => errs.push(e.message));
  await pg.goto("file://" + path.resolve("bundle.html")); await pg.waitForTimeout(500);
  const results = {};
  for (const [key, label, entry] of DIRS) {
    await pg.setViewportSize({ width: 1320, height: 900 });
    await pg.getByRole("button", { name: label }).click(); await pg.getByRole("button", { name: "Desktop" }).click();
    // Measure as a real phone browser would: the page fills the window, without the prototype's bar or stage.
    await pg.addStyleTag({ content: ".proto-bar{display:none}.proto-stage{padding:0!important}.page{box-shadow:none}" });
    const r = {};
    for (const w of [320, 390]) {
      await pg.setViewportSize({ width: w, height: 664 }); await pg.waitForTimeout(200); await pg.evaluate(() => scrollTo(0, 0));
      const m = await pg.evaluate((entry) => {
        const vw = innerWidth, vh = innerHeight;
        const inView = (el) => { const b = el.getBoundingClientRect(); return b.top >= 0 && b.left >= -1 && b.right <= vw + 1 && b.bottom <= vh; };
        const h1 = document.querySelector("h1");
        const entries = [...document.querySelectorAll(entry)];
        const small = [...document.querySelectorAll(".page a, .page button")].filter((el) => {
          if (el.closest("p, li:not(:has(> a.e-row, > a.f-door, > a.g-stop))") && !el.matches(".press, .e-row, .f-door, .g-stop, .round-btn")) return false; // links in running text
          if (el.matches(".skip")) return false;
          const b = el.getBoundingClientRect(); return b.width > 0 && (b.height < 44 || b.width < 44);
        }).map((el) => el.textContent.trim().slice(0, 30) + " " + Math.round(el.getBoundingClientRect().width) + "x" + Math.round(el.getBoundingClientRect().height));
        return { h1Bottom: Math.round(h1.getBoundingClientRect().bottom), entriesInView: entries.filter(inView).length + "/" + entries.length,
          pageHeight: document.querySelector(".page").scrollHeight, sideways: document.documentElement.scrollWidth - vw, small };
      }, entry);
      r[w] = m;
    }
    results[key] = r;
    await pg.reload(); await pg.waitForTimeout(400);
  }
  console.log(JSON.stringify(results, null, 1));
  // Screenshots: each direction in the phone frame (grown to its full height) and on a desktop window.
  await pg.setViewportSize({ width: 1320, height: 900 });
  for (const [key, label] of DIRS) for (const frame of ["Desktop", "Phone"]) {
    await pg.getByRole("button", { name: label }).click(); await pg.getByRole("button", { name: frame }).click(); await pg.waitForTimeout(300);
    const page = pg.locator(".page");
    if (frame === "Phone") await page.evaluate((el) => { el.style.height = el.scrollHeight + "px"; });
    else await pg.setViewportSize({ width: 1320, height: await page.evaluate((el) => el.scrollHeight + 200) });
    await page.screenshot({ path: `../proto-${key.toUpperCase()}-${frame}.png` });
    await page.evaluate((el) => { el.style.height = ""; }); await pg.setViewportSize({ width: 1320, height: 900 });
  }
  console.log("errors", errs);
  await b.close();
})();
