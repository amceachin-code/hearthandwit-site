// Screenshots of both directions in both frames, plus console errors and sideways overflow inside the page.
const path = require("path");
const { chromium } = require(path.join(process.env.HOME, ".npm/_npx/e41f203b7505f1fb/node_modules/playwright"));
(async () => {
  const b = await chromium.launch({ executablePath: path.join(process.env.HOME, "Library/Caches/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-mac-arm64/chrome-headless-shell") });
  const pg = await b.newPage({ viewport: { width: 1320, height: 900 } });
  const errs = []; pg.on("console", (m) => m.type() === "error" && errs.push(m.text())); pg.on("pageerror", (e) => errs.push(e.message));
  await pg.goto("file://" + path.resolve("bundle.html")); await pg.waitForTimeout(500);
  for (const dir of ["A. The street", "B. Warm tiles"]) for (const frame of ["Desktop", "Phone"]) {
    await pg.getByRole("button", { name: dir }).click(); await pg.getByRole("button", { name: frame }).click(); await pg.waitForTimeout(300);
    const page = pg.locator(".page");
    const info = await page.evaluate((el) => ({ w: el.clientWidth, sw: el.scrollWidth, h: el.scrollHeight }));
    if (frame === "Phone") await page.evaluate((el) => { el.style.height = el.scrollHeight + "px"; });
    await page.screenshot({ path: `../proto-${dir[0]}-${frame}.png` });
    if (frame === "Phone") await page.evaluate((el) => { el.style.height = ""; });
    console.log(dir, frame, JSON.stringify(info));
  }
  console.log("errors", errs);
  await b.close();
})();
