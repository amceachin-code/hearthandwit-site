# Progress

A dated log of the work, newest first.

## 2026-12-21, later: "Down the lane" on the Math Hound page

The owner asked for another pass at the scrolling street, "especially for how it could look on a phone", picked "Down the lane" from three flat designs ("down the lane is great"), and put it on the Math Hound page. PR #48, live.

- **What changed:** one lane winds down over green hills with a house on each, in place of the row of four houses. Leo trots across each hill as it passes, sits down in the park, and the lane runs on as the park's path. The houses' words, shut doors and addresses are the same.
- **Decisions:** the houses' boards are not links, since this is the page they led to. The prototype's worksheet stand came off, since Home covers worksheets. The two designs not picked, and the measurements, stay in `design/open-house/` (`SPEC.md`, "Second pass").
- **Checked:** 158 static and 25 browser tests and the link check pass. The live page loads without errors at a phone and a laptop size. In a slowed-down Chromium 14 of 458 frames were late, against 11 of 394 on the page before it. It is 558 KB of its 580 KB limit, and 10.8 screens tall on a phone (9.5 before).
- **Found on the way:** in Safari 15, which has no `overflow: clip`, anything reaching past the lane's foot lets an anchor scroll the lane inside itself. A test holds that now (D16).
- **Not checked:** a real iPhone or iPad, and VoiceOver.
- **Files touched:** `math-hound/index.html`, `lane.css` (new), `art/lane/` (new), `tools/lane-houses.py` (new), `math-hound.css`, `tokens.css`, `tests/` (lane, math-hound, home, browser), `design/open-house/`, `DESIGN.md`, `README.md`; `index.html`, `support/`, `clickers/` and `404.html` only for their `?v=` numbers.
- **Next:** the owner's scroll on an iPhone. The next steps under the entry below still stand.

## 2026-12-21, Home for the studio, and a street of houses for Math Hound

The owner, after trying the rotating street on their iPhone ("it really struggles on a phone"), asked for a home page about "a small mindful app studio less just about the math hound game", and picked the test Math Hound page to take forward. Decisions and the picked design: `design/round-7/`. All of it is live.

| PR | What |
|---|---|
| #44 | Home is a kitchen table, "Places at the table": Math Hound, the printable worksheets, and an empty place for what's next. New `home.css` and `art/home/wood.svg`. |
| #45 | The Math Hound page is the app's street: four houses, doors shut, one sign of words each, then the park gate, the clips and the grown-ups' notes. New `math-hound.css` and street drawings. "New in version 2.2." is gone, since 2.2.0 went on sale on 2026-12-20. |
| #46 | Three lines on Home: "You buy it once.", "Try it for ten minutes", and that nothing typed in the worksheet maker is sent anywhere. |

- **Owner decisions:** only the two live things on Home, and no Cornice ("It's too different"); "Places" from the kitchen table options; no opening doors, and one short set of words a house; five wording changes and a shorter Walk with Leo board on the Math Hound page; the three Home lines.
- **The rotating street is parked**, not dropped: "a spec that's being developed, but still needs work before it's a live feature". It is on the local branch `street-5c-full` (`design/open-house/SPEC.md`: why it is parked, and what it must do before it goes live). That branch is not on GitHub.
- **Checked:** 157 static and 20 browser tests pass. The live pages load without errors at phone and laptop widths, all seven clips play, and `tools/check-links.sh` finds no broken link. In a slowed-down Chromium the new Math Hound page scrolls like the old one. The owner tried the shut-door version on an iPhone: "it works on a phone".
- **Found on the way:** WebKit screenshots from Playwright flatten all 3D, so never judge 3D from them. In Playwright's WebKit a link straight to a house sometimes opens at the top of the page (4 of 40 tries, and 7 of 40 on the old page). The site's gliding scroll causes it; nobody has seen it on a real iPhone.
- **Not checked:** a real iPad on iPadOS 15 (it was simulated), and VoiceOver on the two new pages.

### Files touched

`index.html`, `home.css`, `math-hound/index.html`, `math-hound.css`, `tokens.css`, `style.css`, `art/home/`, `art/math-hound/`, `apps/math-hound-icon-144.png`, five posters in `video/`, `tests/` (home, math-hound, tokens, video, reading-level, kid-lines.json, browser), `design/round-7/`, `DESIGN.md`, `README.md`, `PROJECTPLAN.md`; `support/`, `clickers/` and `404.html` only for their `?v=` numbers.

### Next steps

- **Decimals (PR #43, open):** do not merge it as it is; it was built for the old pages. Rework it before Math Hound 2.3 goes on sale: "decimals" in Home's Math Hound line, and one more hill on the lane, with its own house picture, garden and board. The page is 558 KB of its 580 KB limit.
- **times-tables-games:** `tools/build-on-sale.txt` still names 2.1.0 build 30. Move it to 2.2.0 build 35 and run `tools/check-clip-staleness.sh`.
- **Optional:** a sharing picture for Home, and whether to keep the two iPhone clips that no page plays.

## 2026-12-18 to 2026-12-20, Worksheets tab, the ten-minute try, and no AI

| PR | What |
|---|---|
| #38 | A Worksheets tab in the nav on every page. |
| #39 | "Try it for ten minutes" on Home and the Math Hound page, to try.hearthandwit.com. |
| #40 | The site says plainly that Math Hound has no AI or chatbots. |
| #41 | The quick fixes from a design review: the Fractions line and the grid gaps. |
| #42 | The Math Hound pictures retaken with the fifth house, Decimals. |

## 2026-12-18, Round 6: Fractions on the site

The owner asked for the Fractions update ("words, pictures and clips", merged as soon as ready, before 2.2.0 is on sale). Plan: `PROJECTPLAN.md` (top part). Facts and claims: `design/round-6/claims.md`, checked against build 35 (Math Hound 2.2.0, commit fcc4d8d3, in App Review since 2026-12-17). Steps 1 to 8 are merged; Step 9 is this record.

| PR | Step | What |
|---|---|---|
| #31 | plan | The round 6 plan. |
| #32 | 1 | The facts and claims table. |
| times-tables-games #393, #395 | 2, 4 | Clips from build 35 and the art tool with the Fractions house (app repo). |
| #33 | 5 | Home: four houses, a Fractions card ("Grades 3 and 4", "New in version 2.2."), the four-house iPhone clip. |
| #34 | 6 | The Math Hound page: a Fractions entry (`#fractions`), a Pull together sentence, the four-house home clip and two Fractions clips, a new Open Graph image. Leo's map clip dropped to stay under 600 KB. |
| #35 | 7 | Support names four houses; README and DESIGN updated; the unused three-house street picture removed. |
| #36 | 8 | A stale comment in Home's source. |

- **Owner decisions:** Q1 show "New in version 2.2." until release day; Q2 one sentence on Pull together, no clip; Q3 the card says "Grades 3 and 4"; F2 merge before release; all four new clips used.
- **Checked:** 113 static and 5 browser tests pass (axe, layout, 404, tooling, weight: Home and Math Hound each under 600 KB); the live Home, Math Hound and Support pages returned 200 for all 56 local links and assets, with no clip over 4 MB; screenshots at 320, 390 and 1280 had no sideways overflow.
- **Not checked (the owner's):** the iPad Air 2 (Safari 15) and a current iPad at largest text with reduced motion, clips played by hand, VoiceOver reading the new captions; a child walk-through.
- **Release day (one small PR):** remove "New in version 2.2." from Home and the Math Hound entry and its test; in times-tables-games move `tools/build-on-sale.txt` to build 35 and run `tools/check-clip-staleness.sh`.

## 2026-12-17, Launch revision: the site for the app's public launch

The owner asked for a revision of the whole site for the public launch: videos of game play, a look closer to the game's scenes, and a pull for parents and kids. Plan: `PROJECTPLAN.md` (the top part), decisions: `design/round-5/decisions.md`. Steps 0 to 9 are merged; the launch check (Step 11) is not.

### Changes (site repository, `amceachin-code/hearthandwit-site`)

| PR | Step | What |
|---|---|---|
| #17 | before the plan | Clickers off Home and the Math Hound page; the nav's Make link removed. |
| #18 | 0, 1 plan | The plan, the round 5 designs, pinned `playwright-core` and `axe-core`, a smoke test. |
| #19 | 2 | Scene-band tokens and parts; no layout queries; header no longer pinned. |
| #20 | 3 | One nav and footer on all pages; skip link in `components.css`; the axe browser test. |
| #21 | 5 | Home on the scene band, with the trust block, three house cards and the reading-level test. |
| #22 | 6 | The Math Hound page on the scene band; Open Graph tags and image. |
| #23 | 4 | Eight clips and posters in `video/`, and `tests/video.test.js`. |
| #24 | 5, 6 | The clip rows on Home (2) and the Math Hound page (6). |
| #25 | 7 | The Support page: needs list, FAQ, no clickers block; a FAQ overflow fixed in `components.css`. |
| #26 | 8, 9 | The 404 page with Leo; `/clickers/` noindex and unlinked. |
| times-tables-games #389 | 1 | The clip pipeline (`tools/record-site-clips.sh` and friends). Open, not merged. |

### Decisions (owner, 2026-12-17)

- D1 Direction D, "Street with a play reel". D2 the scene-band frame rule (`DESIGN.md`). D3 no web-play button or link on Home and the Math Hound page; the App Store badge is the one store action. D4 "Ages 5 to 10", with "Ages 5 to 7" on the Plus and Minus card.
- Build 30 (commit f6a4d49, three houses) is the build on sale; the owner confirmed it. No Fractions on the site yet.
- The owner approved the reading ceiling (grade 3), the vendored `tests/vendor/axe.min.js`, the walk-ipad retake (cat tiptoe) and the walk-iphone take with the cat.
- Differences from the plan, each in its PR: the action class is `.play` not `.lead`; the clip component takes its shape from each clip's own width and height; the clicker tokens `--ck-deep`, `--on-ck`, `--print-ground` stay because `/clickers/` still uses them.

### Files touched

`tokens.css`, `components.css`, `style.css`, `DESIGN.md`, all five HTML pages, `video/` (new), `art/math-hound/street-three-houses.png`, `art/og/math-hound-1200x630.png`, `tests/` (components, tokens, home, video, reading-level, kid-lines.json, browser/axe, layout, 404, helpers, vendor/axe), `package.json`, `README.md`, `PROGRESS.md`.

### Checks

108 static tests and 4 browser tests pass. axe finds no violation on any page at 320, 390 and 1280 px. No page scrolls sideways at 320 or 390 px up to 312 percent text. All links answer 200 (Etsy's 403 to curl is expected, and no page links Etsy now).

### Next steps and open items

1. **Launch check (Step 11):** an Opus pass over the whole site; the iPad Air 2 (Safari 15) screenshot gate and each clip playing from its MP4 there; VoiceOver on an iPad; the child walk-through; the learning-design-reviewer on the copy. None is done.
2. Merge times-tables-games PR #389 (the clip pipeline), or decide otherwise. It holds the driver and the clip table; the clips are git-ignored there.
3. Confirm in App Store Connect: the "no ads" line, the "iOS or iPadOS 26 or later" requirement on the Support page, and the store's age band (the owner's separate concern).
4. Whether "Play on the website" stays on the Support page (D3 covered only Home and the Math Hound page).
5. **Fractions:** when a store build with Fractions is live, add the fourth house, its card and picture, the `--roof-frac` house, and new clips, and redo the three-house crop and the Open Graph image. Until then a test forbids "fraction" on the pages.
6. Home has no `og:image` (the plan named only the Math Hound page).
7. Remove the old worktrees `358-fractions-home` and `launch-plan` once nothing is wanted from them.
8. The clickers shop is not open; `/clickers/` waits for the Etsy listings (decisions D5 and D6).

## 2026-12-07, Redesign step 6.3: the App Store support URL

Math Hound's App Store Connect listing gives `https://hearthandwit.com` as its support and marketing URL and `https://timestables.hearthandwit.com/privacy/` as its privacy policy URL (times-tables-games, `ios/README.md`). Checked live with curl:

- `https://hearthandwit.com` answers 200 and names Math Hound. Its footer gives support@hearthandwit.com and links to `/support/`.
- `https://hearthandwit.com/support/` answers 200, with sections for Math Hound, the worksheets and the clickers, and the support address.
- The privacy policy URL answers 200 and still has its section on the app for iPhone and iPad, which App Review reads.

Nothing changed in the site. Since D8, Cornice's support lives on its own site and is not checked here.

## 2026-12-06, Redesign step 6.4, part one: the QR codes in the print files

Before anyone scans a printed clicker, checked that each design's print file carries the right code. The clicker repo's own decode tests (`docs/clicker/test_qrback.py`, `test_outings.py` in times-tables-games) could not run on this Mac: they need `manifold3d`, `segno` and `opencv`, none installed, and installing them needs the owner's OK. Instead a scratch script (not in either repository) read each design's dark-brown part from its STL, drew the faces at the print's back at 0.05 mm per pixel, and had Apple's Vision framework read the picture.

| Design | File (times-tables-games, `docs/clicker/out/`) | Reads as |
|---|---|---|
| Leo's House | `leos-house/base_brown.stl` | `https://hearthandwit.com/` |
| Leo's Walk | `leos-walk/base_brown.stl` | `https://hearthandwit.com/` |
| Collar Tag | `collar-tag/qr-charm_brown.stl` | `https://hearthandwit.com/` |
| Up and Away | `up-and-away/base_brown.stl` | `https://hearthandwit.com/` |

Vision reads a mirror image as well, so this does not show the code is the right way round; the clicker repo's `test_back_is_the_code_the_right_way_round` covers that where its tools are installed. The `.3mf` project files were not opened; they are built from these STLs.

### Next steps

The owner scans each printed clicker with a phone from about 15 cm in room light (the step in `PRINT-PLAN-outings.md`). When all four open hearthandwit.com, `/clickers/` changes "is designed to carry" to "carries".

## 2026-12-06, Redesign step 6.1, part one: Larger Text

Branch `redesign-6-1-larger-text`, merged as PR #13 (merge commit b1f5cc3) and live; all five live pages load `style.css?v=11`. In Safari on a simulated iPad (iOS 27) the live site looked right, but the device's Larger Text setting did not change it at all: at the largest size Safari's own toolbar grew and the page stayed the same. A website follows that setting only if it asks to, and the site did not.

### Changes

- `components.css`: on iOS and iPadOS only, `html` takes its font from `-apple-system-body`, so the root size, and every rem, follows Larger Text (17 px at the default setting, 53 px at the largest). Limited by `-webkit-touch-callout`, because on a Mac the keyword is a fixed 13 px. The body is the layout's container (`container: page / inline-size`) and lets an overlong word break; headings and buttons, which are flex boxes, may break a word anywhere.
- `style.css`: the nine px media queries are now rem container queries on the body (the old width over 16), because a px media query ignores the text size and kept four narrow columns at large sizes. One-column grids say `minmax(0, 1fr)`; the Math Hound hero holds its parts to the column; the header wraps and stays pinned only while it fits (22rem). The worksheet drawing uses a fixed `--art-label` size, as a picture.
- `tokens.css`: `--radius-pill` is 1.5em instead of 999px, so a button that wraps is a rounded box, not an oval. New: `--art-label` and `--art-sheet` (the drawn worksheet's text and width, fixed in px as a picture) and `--header-room` (4rem, the room a jumped-to section leaves for the pinned header, growing with the text).
- Version tags: `tokens.css?v=2`, `components.css?v=4`, `style.css?v=11` on all five pages.
- Tests: one in `tests/home.test.js` (rem container queries, no hyphens), two in `tests/components.test.js` (the iOS-only rule, the body container and word breaks), one in `tests/tokens.test.js` (button corners in em, the picture sizes, the header room) (66 pass).

### Results

| Check | How | Result |
|---|---|---|
| Layout at Apple's sizes | Headless Chromium with the root at 17, 23 and 53 px, on 390x844, 820x1180 and 1180x820, all five pages; sideways scroll and text spilling out of its box | 15 failing page views before (all at 53 px), none after |
| Larger Text in Safari | iPhone 17 Simulator (iOS 27), the branch served locally, at the default and the largest accessibility size | The page follows the setting; at the largest size the header wraps and unpins, and nothing runs off the screen |
| Default size | Same Simulator | Text is about 6% larger than before (17 px root, not 16); the hero line wraps to two lines on a phone |

A first try also set `hyphens: auto`; at the default size it split "togeth-er" and "stu-dio", so it was removed and a test keeps it out.

### Not checked

VoiceOver (the Simulator has none) and Safari's aA page zoom, both on the owner's iPad and iPhone. At the largest size some long words break mid-word ("Printabl / e"), and headings are very large; nothing is cut off.

### Files touched

`components.css`, `style.css`, `tokens.css`, the five pages, `tests/home.test.js`, `tests/components.test.js`, `tests/tokens.test.js`, `DESIGN.md`, `README.md`, `PROJECTPLAN.md`, `PROGRESS.md`, `tasks/todo.md`.

### Next steps

The owner's walk of step 6.1 on real devices with VoiceOver and page zoom; then the log here.

## 2026-12-06, Redesign step 6.2: contrast, forced colors, reduced motion, 200% text

Branch `redesign-6-2-checks`, merged as PR #12 (merge commit 60b32c1) and live; all five live pages load `style.css?v=10`. Checked all five pages (`/`, `/math-hound/`, `/clickers/`, `/support/`, `404.html`) in headless Chromium with a script that is not in the repository (it uses the machine's cached Playwright).

### Results

| Check | How | Result |
|---|---|---|
| Contrast | Every visible text run's color against the first solid ground behind it; 4.5:1, or 3:1 for large text | 218 text runs, none below the bar. The one line on a gradient (the Math Hound page's App Store line, `--ink-soft` on the sky) was worked out by hand: 5.54:1 at the top of the sky, 7.18:1 at the bottom |
| Forced colors | `forced-colors: active`; every link and button keeps text and does not match its ground; screenshots looked at | Passes on every page. Doors, tiles, and buttons get real borders from `components.css`'s forced-colors rules |
| Reduced motion | `prefers-reduced-motion: reduce`; any transition or animation longer than 0 s, and smooth scrolling | Nothing moves, and scrolling to an anchor jumps |
| 200% text | The root font size doubled at 390 and 1280 px; sideways overflow, and text cut off inside its box | Passed at 1280. At 390 every page scrolled sideways: the email address is one long word, and the Math Hound page's house cards had a 14rem column minimum (448 px at 200%). Both fixed, then every page passed |

### Changes

- `style.css` (now `?v=10` on all five pages): `a[href^="mailto:"]` may break anywhere, the footer's text column may shrink, and the house cards' column minimum is capped at the container's width (`minmax(min(100%, 14rem), 1fr)`).
- `tests/home.test.js`: two tests, one for the email rule and one that refuses a grid column with a bare rem minimum. 62 tests pass.

### Not checked

- axe-core is not installed; downloading it needs the owner's OK (the plan says so).
- Real devices: VoiceOver, Larger Text, and Safari on the iPad and iPhone are step 6.1, on the owner's devices.

### Files touched

`style.css`, the five pages (the `?v=` tag only), `tests/home.test.js`, `PROJECTPLAN.md`, `README.md`, `PROGRESS.md`.

### Next steps

- 6.1 Safari on the owner's iPad and iPhone, with VoiceOver and Larger Text.
- 6.4 Scan the printed QR codes.
- Step 5 (Etsy) after D5 and D6.
- 7.3 when Math Hound 2.0 is in the App Store.

## 2026-12-06, Redesign step 4.5: the support page

Merged as pull request #11 (commit 5267442, merge commit b022f1b). It is live at https://hearthandwit.com/support/.

### Changes

- New page `support/index.html`, "Help and questions".
  - The support address comes first, with a line that a person will write back.
  - One card per product, in its color. Math Hound says where a child's progress lives, in the words of its privacy page: in the browser on the website, on the iPhone or iPad in the app, and nowhere else. It links Play, Privacy and data, Accessibility, and About Math Hound.
  - The worksheets card says settings stay in the browser and links the worksheets and their privacy page.
  - The clickers card says the shop opens on Etsy soon, and that orders, payment, returns, and shipping will go through Etsy under Etsy's privacy policy. Etsy shares a buyer's name and address with us only so we can ship. It links `/clickers/` and Etsy's privacy policy.
  - There is no Cornice card (D8). Its help stays on its own site.
- All five pages (`index.html`, `404.html`, `math-hound/index.html`, `clickers/index.html`, `support/index.html`) share one footer: the support address, then Help and questions, Math Hound privacy, and Worksheets privacy. It keeps the id `support`, because the home page is the App Store's support address and old `/#support` links still land there.
- The nav's Support link goes to `/support/` on every page and is marked as the current page there. On `/support/` the footer's Help and questions link carries `aria-current="page"` too.
- `style.css` went to `?v=9` on all five pages.
- New script `tools/check-links.sh` checks every outside link on all five pages. It expects Etsy's 403 to curl and exits 1 on anything else that is not 200. It replaced the README's one-page curl line in the same pull request, and step 4.5's check in `PROJECTPLAN.md` now names it.
- Step 7.3 of `PROJECTPLAN.md` now covers the support page's App Store line as well as the Math Hound page's, and its test checks both pages.
- `tests/home.test.js` adds four tests: every page has the same footer with id `support` and a nav link to `/support/`; the support page has one card per product, each linking its privacy page or Etsy's; the footer's link to the support page is marked current there; and `tools/check-links.sh` reads every page.
- `README.md` describes the new page, the shared footer, the five pages, the new tests, and the count of 60.

### Decisions

- The footer keeps the id `support` on every page, so the App Store's support address and old links still land on it.
- No Cornice card, under D8.
- Each product card says where its data lives in the words of that product's own privacy page. If a privacy page changes, its card changes with it.
- Etsy's 403 to curl is expected, since the page opens in a browser. The link script reports it and does not fail on it.

### Files touched

- Added: `support/index.html`, `tools/check-links.sh`.
- Changed: `index.html`, `404.html`, `math-hound/index.html`, `clickers/index.html`, `style.css`, `tests/home.test.js`, `PROJECTPLAN.md`, `tasks/todo.md`, `README.md`, `PROGRESS.md`.

### Checks

- `node --test tests/*.test.js`: 60 tests pass.
- `sh tools/check-links.sh`: every outside link answered 200 except Etsy's privacy policy, which refuses curl with a 403. Opened in a browser, it loads.
- Headless Chromium at 1280, 768, 390, and 320 on all five pages, with a network log, passed. There was no overflow, headings and landmarks were in order, the skip link came first, the only small targets were the home page's clicker names (their target is the whole tile), there were no console errors, and no request went to any outside host.
- Not checked on a real iPad in Safari.

### Next steps

- Step 4.6, what is left of the `?v=` work. It is likely nothing more than confirming all five pages match, and the tests already hold them equal.
- Step 4.3 `/cornice/` is on hold under D8.
- Step 5, the Etsy shop, after D5 and D6. Then step 5.3 swaps the Coming soon buttons for the listings.
- Step 6.1, Safari on the owner's iPad and iPhone with VoiceOver.
- Step 6.2, the contrast script and forced colors.
- Step 6.4, scan the printed QR codes.
- Photos of real clicker prints, prices, and colors.
- Step 7.3 when Math Hound 2.0 is released.

## 2026-12-06, Redesign step 4.4: the clickers page

Merged as pull request #10 (commit f402893, merge commit dde4d46). It is live at https://hearthandwit.com/clickers/.

### Changes

- New page `clickers/index.html`.
  - One tile per design: Leo's House, Leo's Walk, Collar Tag, and Up and Away. Each has its render, a line on what it is, and its keys and size, taken from the print plans in times-tables-games `docs/clicker/`.
  - Each tile's button reads "Coming soon" and opens an email to support with the design in the subject. Hidden words (`.visually-hidden`) finish the link's name for screen readers, so it reads as "Coming soon: email us about Leo's House".
  - How they're made says each clicker is designed from the app's drawings, printed in PLA on our own printer, and built on real keyboard switches. It says each clicker "is designed to carry" a QR code that leads home, and that Etsy shares a buyer's name and address only so we can ship.
  - A door at the bottom leads to `/math-hound/`.
- Home's Make and hold has a "See the clickers" button. Each clicker's name on Home links to `/clickers/#<design>`, and the link's target is stretched over the whole tile, so a tap anywhere on the tile opens that design.
- The Math Hound page's door now leads to `/clickers/` instead of `/#make`.
- A doorway standing alone (the Math Hound page's and the clickers page's) shares one class, `.door--solo`.
- `.visually-hidden` moved from `style.css` to `components.css`, which went to `?v=3`, and is documented in `DESIGN.md`. `style.css` went to `?v=8` on all four pages (`index.html`, `404.html`, `math-hound/index.html`, `clickers/index.html`).
- `PROJECTPLAN.md` adds step 6.4. Once a printed QR code on each design has been scanned, the page can say "carries" instead of "is designed to carry".
- A review pass before the merge softened the QR wording, set the design grid to one, two, or four columns so no tile is left alone on a row, shared the doorway and clicker heading rules, linked Home's clicker tiles to their designs, and moved the hidden-text helper to `components.css`. One of those edits put a comment inside a selector list and cut a rule in two. A click test caught it, and a new test refuses a comment inside a selector list.
- `tests/home.test.js` adds six tests: one tile per design and Home leads to the page; every button is Coming soon and opens an email; no page loads anything from Etsy; no price or age; no comment inside a selector list; each clicker named on Home is a link whose target covers its tile.
- `README.md` describes the new page, the four pages that share `?v=` tags, the new tests, and the count of 56.

### Decisions

- No price, colors, or age on the page until decisions D5 and D6.
- Park Path is left out until its keys are ready.
- The buttons stay "Coming soon" email links until the Etsy listings are up. Step 5.3 swaps them for listing links, and a plain link makes no request until it is pressed.
- The QR code is worded as a design intent until a printed one has been scanned (step 6.4).

### Files touched

- Added: `clickers/index.html`.
- Changed: `index.html`, `404.html`, `math-hound/index.html`, `style.css`, `components.css`, `DESIGN.md`, `tests/home.test.js`, `PROJECTPLAN.md`, `tasks/todo.md`, `README.md`, `PROGRESS.md`.

### Checks

- `node --test tests/*.test.js`: 56 tests pass.
- Headless Chromium at 1280, 768, 390, and 320 on Home, the Math Hound page, and the clickers page, with a network log, passed. There was no overflow, headings and landmarks were in order, the skip link came first, there were no small targets, every image loaded, there were no console errors, and no request went to any outside host. A click on a clicker tile on Home opened that design on `/clickers/`.
- Not checked on a real iPad in Safari.

### Next steps

- 4.5 the support page and footer, and 4.6 the new pages' `?v=` tags.
- Step 4.3 `/cornice/` is on hold under D8.
- Step 5, the Etsy shop, after D5 and D6. Then step 5.3 swaps the Coming soon buttons for the listings.
- Step 6.4, scan the printed QR codes.
- Photos of real clicker prints, prices, and colors.
- Step 7.3 when Math Hound 2.0 is released.
- Check the live site in Safari on an iPad.

## 2026-12-06, Redesign step 4.2: the Math Hound page

Merged as pull request #9 (commit 7746c5c, merge commit c0b41dc). It is live at https://hearthandwit.com/math-hound/.

### Changes

- New page `math-hound/index.html`.
  - The top wears Math Hound's look, with its sky, the name on its sign board on posts, and the 2.1 street (`art/math-hound/street.png`). Under it are "Play on the website" and a line that the iPhone and iPad app is on its way to the App Store. Version 2.0 waits at Apple, so there is no store link yet.
  - What a child does shows the three sides as cards in their roof colors, and Walk with Leo.
  - What a grown-up sees covers the chart of every fact, the diplomas, misses that are never shown in red, and nothing collected, with links to the privacy and accessibility pages.
  - Hold it in your hand is a door to the clickers on Home until step 4.4 gives them a page.
  - Every claim was checked against the Times Tables Games README and code.
- Home's Math Hound tile has a quiet "More about Math Hound" button. `#math-hound` and `#times-tables-games` still land on that tile.
- The page's styles are a new section of `style.css`. `style.css` went to `?v=7` on all three pages.
- `PROJECTPLAN.md` adds step 7.3. When 2.0 is in the App Store, the "on its way" line becomes an App Store button, and Home's tile gets the button too.
- A review pass before the merge made the H1 the name alone, with the tagline as a paragraph on the same board. It also made the home button quiet, added step 7.3 and its test, shared one card rule between the houses and the walk, and dropped a rule that did nothing.
- `tests/home.test.js` covers the new page. Its loaded files exist, its `?v=` tags match the other pages, its H1 is the name alone, Home's tile links to it, it links back to the clickers, and it never has both the "on its way" line and a store link.
- `README.md` describes the new page, its place in the design system, the picture it uses, the three pages that share `?v=` tags, and the test count of 50.

### Decisions

- No App Store link until 2.0 is released. Step 7.3 makes the swap, and a test holds the page to exactly one of the line and a store link.
- The house pictures in `art/math-hound/` are not used, because the street already shows the houses.
- The clickers get a door back to Home for now, not a page, until step 4.4.
- The page's styles live in `style.css` rather than a new stylesheet, so all three pages still share the same three files and tags.

### Files touched

- Added: `math-hound/index.html`.
- Changed: `index.html`, `404.html`, `style.css`, `tests/home.test.js`, `PROJECTPLAN.md`, `tasks/todo.md`, `README.md`, `PROGRESS.md`.

### Checks

- `node --test tests/*.test.js`: 50 tests pass.
- Headless Chromium at 1280, 768, 390, and 320 passed, with no overflow, one H1 and no skipped heading levels, landmarks, the skip link first, no small targets, every image loaded, and no console errors.
- Not checked on a real iPad in Safari.

### Next steps

- 4.4 `/clickers/`, 4.5 support, and 4.6 the new pages' `?v=` tags.
- Step 4.3 `/cornice/` is on hold under D8.
- Step 5, the Etsy shop, after D5 and D6.
- Step 7.3 when Math Hound 2.0 is released.
- Photos of real clicker prints in place of the renders.
- Check the live site in Safari on an iPad.

## 2026-12-06, Decision D8: skiing leaves the company site

Merged as pull request #8 (commit 222e7d8, merge commit ac2da87). It is live on hearthandwit.com.

### Changes

- Cornice: 3D Ski Maps left hearthandwit.com for now. The Get outside door, its section, and its nav link are gone, so the home page has two doors, Learn together and Make and hold.
- The lead line and the page description now open with "Games for the table, sheets to print, clickers to hold."
- `404.html` links Math Hound and the worksheets only.
- `apps/cornice-icon.svg` and `apps/cornice-mountain.jpg` were deleted.
- `style.css` lost the wide tile rules that only Cornice used.
- The promises are the owner's chosen version 1, recorded in `PROJECTPLAN.md` under "The promises without skiing":
  > We make things to be used with care, a little at a time, alongside someone you like. So there are no ads, no streaks to keep alive, and no buzzing reminders. When you're done, put it down and go have fun.
  >
  > Your stuff stays yours. Our apps never send your data anywhere, so we never see it, and we never sell or share it.
- `tests/home.test.js`: the promises test reads the latest "#### The promises" section in `PROJECTPLAN.md` and checks the paragraph count. A new test fails if ski words or Cornice come back to either page.
- `PROJECTPLAN.md` records D8 and the new promises, and marks step 4.3 (`/cornice/`) on hold.
- `README.md`: the product list, the home page section, the 404 note, the picture list, the promises, and the test list now describe the two-door page, with a short note that Cornice left under D8. The test count is 48.

### Decisions

- D8: Cornice leaves the company site for now. A peer suggested it and the owner agreed. Cornice's own site (cornice.hearthandwit.com) and its TestFlight are untouched.
- Cornice's colors and its door and tile styles stay in `tokens.css` and `components.css`, so it can come back without new design work.
- The owner chose version 1 of three revisions of their draft promises. The privacy claim was checked against the Times Tables Games and worksheets privacy pages (nothing collected or sent; settings stay in the browser).
- When the shop opens, its own privacy note says what Etsy keeps and that addresses are used only to ship. The promises speak only for the apps.

### Files touched

- Deleted: `apps/cornice-icon.svg`, `apps/cornice-mountain.jpg`.
- Changed: `index.html`, `404.html`, `style.css`, `tests/home.test.js`, `PROJECTPLAN.md`, `README.md`, `PROGRESS.md`.

### Checks

- `node --test tests/*.test.js`: 48 tests pass.
- Headless Chromium at 1280, 768, 390, and 320 passed. The page is 3,244 px tall on a 390 px phone, down from 4,364.
- Not checked on a real iPhone or iPad in Safari.

### Next steps

- 4.2 `/math-hound/`, 4.4 `/clickers/`, 4.5 support, and 4.6 the new pages' `?v=` tags.
- Step 4.3 `/cornice/` is on hold under D8.
- Step 5, the Etsy shop, after D5 and D6.
- Photos of real clicker prints in place of the renders.
- Check the live site in Safari on an iPad.

## 2026-12-06, Redesign step 4.1: the new home page

Merged as pull request #7 (commit 640a4cb, merge commit 35d7666). It is live on hearthandwit.com.

### Changes

- `index.html` rebuilt on the design system with the split doors (D7). The headline is "Things to do together", over three doors to the three themes.
  - Learn together: Math Hound with its 2.1 home screen (`art/math-hound/home-phone.png`), and the printable worksheets with a drawn sheet.
  - Get outside: Cornice: 3D Ski Maps with its real screen, the TestFlight public link (https://testflight.apple.com/join/MHu7Kes2), and the browser version.
  - Make and hold: four clicker renders, "Opening on Etsy soon", and a note that the pictures are renders of the print models.
  - The owner's promises, word for word, under "How we make things".
  - Support in the footer.
- Flip Wits left the page (D4). The old anchors `#math-hound`, `#worksheets`, and `#times-tables-games` still work.
- `style.css` is now layout only and uses tokens for every color and space.
- `404.html` moved to the new look in the same pull request, since it loaded `style.css`. It is a paper card linking Math Hound, the worksheets, and Cornice.
- `components.css`: door pictures get `width: auto`, because their size attributes had stretched them.
- New pictures in `apps/`: `math-hound-icon.png`, `cornice-icon.svg`, `cornice-mountain.jpg`, `clicker-leos-house.jpg`, `clicker-leos-walk.jpg`, `clicker-collar-tag.jpg`, `clicker-up-and-away.jpg`.
- `tests/home.test.js` (new, 9 tests): every file the two pages load exists, the old anchors land, every in-page link has a target, Flip Wits is gone, the promises match `PROJECTPLAN.md` word for word, matching `?v=` tags, no raw colors in `style.css`, no inline styles, one H1 and the skip link first.
- `README.md`: the home page section replaces "The app phones"; the product list, the logo and font notes, the design system section, the test list, and the `?v=` rule now describe the new page.

### Decisions

- The promises replaced the separate About section.
- On a phone the header shows only Support, since the doors lead to the themes.
- On a phone the clickers scroll sideways in a labeled region that takes focus, so the arrow keys scroll it too.

### Files touched

- Added: `tests/home.test.js`, `apps/math-hound-icon.png`, `apps/cornice-icon.svg`, `apps/cornice-mountain.jpg`, `apps/clicker-leos-house.jpg`, `apps/clicker-leos-walk.jpg`, `apps/clicker-collar-tag.jpg`, `apps/clicker-up-and-away.jpg`.
- Changed: `index.html`, `404.html`, `style.css`, `components.css`, `PROJECTPLAN.md`, `tasks/todo.md`, `README.md`, `PROGRESS.md`.

### Checks

- `node --test tests/*.test.js`: 47 tests pass.
- Headless Chromium at 1280, 768, 390, and 320: no sideways overflow, headings in order, one header, nav, main, and footer, skip link first in Tab order. The page is 4,364 px tall on a 390 px phone, under the 4,500 px budget.
- Not checked on a real iPhone or iPad in Safari.

### Next steps

- 4.2 `/math-hound/`, 4.3 `/cornice/`, 4.4 `/clickers/`, 4.5 support, and 4.6 the new pages' `?v=` tags.
- Step 5, the Etsy shop, after D5 and D6.
- Picture fixes: a crop of Cornice's 3D map for its door, and photos of real clicker prints in place of the renders.
- Check the live site in Safari on an iPad.
- `apps/math-hound-home.png` is no longer on any page, but times-tables-games' `tools/site-screenshot.js` and its `WORKFLOW.md` still point at it.

## 2026-12-06, Redesign step 4.0: the design system to D7

Merged as pull request #6 (commit b5690e5, merge commit 2cfe69b). Its Pages publish succeeded. The live page still loads `style.css`, so the site looks the same until step 4.1.

### Changes

- `fonts/`: Cornice's Bricolage Grotesque 700 and Figtree 400, 600, and 700, the Latin files it ships, with `OFL-BricolageGrotesque.txt` and `OFL-Figtree.txt`.
- `tokens.css`: the frame's type roles use Bricolage and Figtree. Math Hound's faces, ink edge, lip, and corners moved to `--mh-*` tokens. Each product's lip became a deep shade for its button's hover and press. New: `--hairline`, `--lift`, `--tracking-head`, `--cn-tint`, `--print-ground`, `--cn-contour`, `--mh-radius`. Gone: `--edge`, `--lip-size`, `--dur-calm`.
- `components.css`: flat pill buttons with a deep shade on hover. New doors: the list is a size container, so the doors stack on a phone and stand three across when wide. Tiles have a hairline, a soft shadow, and a fixed 260 px picture. New `.name-icon` and `.eyebrow`. The sign board is for Math Hound only.
- `tests/components.test.js` (new): no raw colors in the components, Math Hound's tokens only on its sign board, flat buttons, and 44 px targets.
- `tests/tokens.test.js`: the type roles, the deep shades, the font licenses, and the hover lift under Less motion. 38 tests pass.
- The door panels carry no text, so the planned check of white text on each panel became a check of each button label on its deep shade.
- A review pass applied seven small cleanups: dead test code and two duplicate contrast rows removed, the sign board check tightened, and two one-off sizes turned into a token or a step of the type scale.
- `DESIGN.md` rewritten. `PROJECTPLAN.md` marks 4.0 done.
- `design/round-4/`: the prototype without the line beside Leo.
- `README.md`: the design system section says step 4.0 is done, names the new fonts and `tests/components.test.js`, and says how to run the tests.

### Decisions

- The Math Hound door has no line beside Leo (the owner, 2026-12-06). The ink line left him "staring at a wall", and the other two panels had none.
- Math Hound's look (Fredoka, Andika, the ink edge, the lip) lives only in the `--mh-*` tokens and its sign board, never in the frame.

### Files touched

- Added: `fonts/bricolage-grotesque-700.woff2`, `fonts/figtree-400.woff2`, `fonts/figtree-600.woff2`, `fonts/figtree-700.woff2`, `fonts/OFL-BricolageGrotesque.txt`, `fonts/OFL-Figtree.txt`, `tests/components.test.js`.
- Changed: `tokens.css`, `components.css`, `tests/tokens.test.js`, `DESIGN.md`, `PROJECTPLAN.md`, `tasks/todo.md`, `design/round-4/README.md`, `design/round-4/proto.css`, `README.md`, `PROGRESS.md`.

### Checks

- `node --test tests/*.test.js`: 38 tests pass.

### Next steps

- Step 4.1: the home page on the new design system, with the headline, the three split doors, the product sections, the promises, and About.
- Picture fixes before the doors ship: a crop of Cornice's real 3D map for its door, and photos of real clicker prints in place of the renders.
- times-tables-games pull request #332 (the art tool) is still open.

## 2026-12-06, Redesign steps 2 and 3: Math Hound's art and the choice

Step 2 merged as pull request #4 (merge commit 9386388). Step 3 merged as pull request #5 (merge commit 6408d53). Both are published. The live pages are unchanged.

### Changes

- Step 2: `art/math-hound/` holds Math Hound's 2.1 art for the new pages. Six SVG drawings come straight from the app's `look-art.js`. Six PNG pictures (the street, Home on a phone, Leo, and the three houses) come from a 2.1 build in headless Chromium. `tools/site-art.js` in times-tables-games writes all of it (issue #331, pull request amceachin-code/timestables#332, still open). The live picture, `apps/math-hound-home.png`, stays the 2.0 screen until 2.1 is in the App Store.
- Step 3: four design rounds, each a clickable prototype in one private claude.ai artifact (https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL), each with a critique in `PROJECTPLAN.md`.
  - Round 1: A, the street, and B, warm tiles. The owner: neither worked on a phone.
  - Round 2, phone first: C, swipe the street, and D, three doors. The owner: too childish to put Cornice on the home page.
  - Round 3, for the whole family: E, quiet studio; F, a room for each; G, field guide. The owner asked for F's doors on E's frame.
  - Round 4: H, color doors; I, split doors; J, icon doors. The owner picked I.
- From round 2 on, a script measured gates on a 390 by 664 phone: all three themes in the first screen (and at 320 wide), a page under 4,500 px, no sideways scroll, every control at least 44 px, no console errors. Every option passed them all but round 2's C, which showed one theme in the first screen.
- `design/round-1/` to `design/round-4/`: each round's source, gate script, and screenshots.
- The promises were rewritten in the owner's words, as "How we make things". The owner found the old slogans hollow. One old claim was wrong: "The apps collect nothing" is false for Cornice, which keeps the notes and photos people choose to post. Each new claim was checked against both apps' privacy pages and code.
- `PROJECTPLAN.md`: the rounds, critiques, the choice, the promises, a new step 4.0, and D7.
- `README.md`: a section on the design rounds, and a note that the design system changes in step 4.0.

### Decisions

- D7: the home page is round 4's I, split doors, on round 3's E, the quiet studio frame (the owner, 2026-12-06). Each door is a white card with a picture panel in its app's look. The whole card is the link.
- The company frame uses Cornice's Bricolage Grotesque and Figtree, thin lines, soft card shadows, and flat round buttons. There is no ink edge or lip outside Math Hound's own art and pages. Fredoka and Andika stay inside Math Hound only.
- A new step 4.0 brings the design system in line with D7 before any page is built.
- Nothing moves on its own. A card lifts 2 px on hover, and nothing moves under reduced motion.
- `design/` stays in the repository. It is public on the site, but no page loads it.

### Files touched

- Added: `art/math-hound/` (6 SVG, 6 PNG), `design/round-1/` to `design/round-4/`.
- Changed: `PROJECTPLAN.md`, `README.md`, `PROGRESS.md`, `tasks/todo.md`.

### Next steps

- Step 4.0: the design system to D7. Bricolage Grotesque and Figtree into `fonts/` with their licenses, the frame tokens and components changed, Math Hound's tokens kept for its pages, `DESIGN.md` and the tests updated.
- Step 4.1: the home page, with the headline, the three split doors, the product sections, the promises, and About.
- Picture fixes before the doors ship: a crop of Cornice's real 3D map behind its icon, and photos of real clicker prints in place of the renders.
- times-tables-games pull request #332 (the art tool) is still open.

## 2026-12-06, Redesign step 1: the design system

Committed to branch `redesign-1-design-system` (commit 127387e) and opened as pull request #3, merged the same day (merge commit 521475d). The live pages are unchanged.

### Changes

- `PROJECTPLAN.md`: the plan for a redesign. The goal is to turn the page of three app cards into the home of a small family brand, wholesome things to do together at the table and outside. It carries Math Hound's 2.1 street art (the houses, Leo, the sky, the sign boards) in place of the old screenshot, brings in Cornice as the brand's outdoor app, and sells the 3D-printed Math Hound clickers on Etsy. The site stays plain HTML and CSS on GitHub Pages with no build step and no outside requests from its own pages.
- The plan's design-system audit found three products with three looks and one shared thread, the ember orange (the site's ampersand and Cornice's accent). The site had about 25 raw hex values outside its custom properties, 20 font sizes, and 10 radii, in a cool slate and navy. It proposed one token file, three type roles (Fredoka, Andika, Atkinson Hyperlegible; Inter goes), and four components.
- The plan's critique of today's page found it clean and accessible but reading as a software company's page. The high findings: the hero's main button is "Email support", Math Hound's phone shows the old Ruby screen, and only one shape of product fits (an app in a phone), with nowhere for a map or a toy. The logo, the promises, no outside requests, focus rings, reduced motion, and the contrast stay.
- `tokens.css`: every color, type role, size, space, radius, and duration for the new pages. Math Hound's ink and flat palette on Cornice's warm paper, with the logo's ember as the accent, one color, lip, and text color per product, and `@font-face` rules for the five font files.
- `components.css`: the press button, sign board, product tile, and paper card, built only from the tokens.
- `DESIGN.md`: the tokens and the four components, each with its states (default, hover, focus, active, forced colors) and keyboard and screen reader notes.
- `tests/tokens.test.js`: checks the contrast of every text pair (7 to 1 for body text, 4.5 for button labels and links, 3 for display text and control edges), that fonts come only from `fonts/`, and that Less motion stops every duration.
- `fonts/`: Atkinson Hyperlegible 400 and 700 and its license, copied from times-tables-games.
- `tasks/todo.md`: the redesign's to-do list.
- `README.md`: a section on the design system, and Atkinson Hyperlegible in the fonts list.

### Decisions

- D1: sell the clickers on Etsy, with product pages on this site linking to the listings (the owner, 2026-12-06).
- D2: products only, with no written activity ideas (the owner, 2026-12-06).
- D3: Cornice is named "Cornice: 3D Ski Maps", with resorts named only in the description and the unofficial line kept (the owner, 2026-12-06).
- D4: Math Hound and the printable worksheets stay. Flip Wits leaves the company page; its own site is not touched (the owner, 2026-12-06).
- The live `index.html` and `404.html` do not load the new files yet. They switch over when the pages are rebuilt in step 4.
- `PROJECTPLAN.md` and `DESIGN.md` will be public on hearthandwit.com once merged, as `README.md` and `PROGRESS.md` are.

### Files touched

- Added: `PROJECTPLAN.md`, `DESIGN.md`, `tokens.css`, `components.css`, `tests/tokens.test.js`, `tasks/todo.md`, `fonts/atkinson-hyperlegible-400.woff2`, `fonts/atkinson-hyperlegible-700.woff2`, `fonts/OFL-AtkinsonHyperlegible.txt`.
- Changed: `README.md`, `PROGRESS.md`.

### Checks

- `node --test tests/*.test.js`: 25 tests pass.
- A swatch page of the tokens and components rendered in headless Chromium at 1280 and 390 wide: all five fonts load from the site, no horizontal overflow, no console errors.

### Also on 2026-12-06

- cornice.hearthandwit.com went live: the owner added a CNAME to Railway at Squarespace. This repository has no page or redirect at that name; the planned `/cornice/` page will link to it.

### Next steps

- Step 2: `tools/site-art.js` in times-tables-games, to write Math Hound's art as SVG files into this repo, and retake Math Hound's picture from a 2.1 build.
- Step 3: two clickable prototypes (the street scene and warm paper tiles), then a critique, for the owner to choose.
- Before the Etsy listings: the owner decides D5 (whether the clickers are children's products under US law) and D6 (prices, colors, and who prints and ships).
- Real photos of printed clickers, not only the mock-ups, before the product tiles.

## 2026-11-06, Each app as a phone

Pushed to `main` on 2026-11-06 on the user's go-ahead, after they saw screenshots of a local preview.

### Changes

- Outside feedback said the three apps were hard to tell apart (three identical white cards with navy line icons). The user asked for options, and on a new Claude design canvas (https://claude.ai/artifact/QHAFT6kerAe4Q3CWxsMuzw) chose option G, "Phones, real screens", a follow-up to option E.
- `index.html`: only "The apps" section changed. Each app is a phone drawn in HTML and CSS showing its real first screen: Times Tables Games' table picker in a phone's browser, the worksheets form in a new answer-key red with a printed sheet sliding out, and Flip Wits held sideways on its turn screen. Under each phone: the app's own mark (inline SVG) beside the name, the description, an Open button in the app's color, and the small links. The hero, Support section and footer are unchanged.
- Each app now has its own color and mark: Times Tables Games keeps pencil yellow and its times-sign tile; the worksheets get answer-key red #B3261E and a sheet mark; Flip Wits gets its iOS icon, the white 42 and green bar on near-black. The three step light, mid and dark, so they stay apart in grayscale.
- `style.css`: the old card rules are replaced by commented blocks for the stage, the phones, each screen (`.ttg-`, `.ws-`, `.fw-`), and the text under each phone. The apps section has a white ground so the hero's faint backdrop no longer shows through. The footer link is 44px tall. The stylesheet link is `?v=4` in both pages.
- `fonts/`: Andika 400 and 700 and its license, copied from the times-tables-games repository, for the game and worksheets screens. Flip Wits' numerals use the site's Fredoka. Still no outside requests.
- `README.md`: a section on the app phones.
- The same day, the worksheets site and the Flip Wits site got new tab icons to match (the red sheet, and the 42), in their own repositories.

### Decisions

- Phones showing real screens, so a visitor sees what each app is before tapping (the user, 2026-11-06). The two websites show their address in a browser strip; only Flip Wits is drawn as an installed app, and there are no App Store badges or fake status bars.
- Each drawing is one `role="img"` with a description, and its parts carry `aria-hidden`, because Chromium does not hide the children of `role="img"` on its own.
- At 1020px and narrower the phones stack one per row, each held to 480px.

### Checks

- Headless Chromium at 1440, 1280, 1024, 1020, 1019, 900, 768, 390, 375 and 320 wide: no horizontal overflow, nothing clipped, phones in the design's positions to within a third of a pixel, Andika and Fredoka load from the site, every request to the site's own host, no console errors.
- Accessibility: heading order, landmarks, skip link first, every link reachable by Tab with a visible focus ring, no Tab stops inside the drawings, each drawing exposed as one image with no inner text, every text color pair at least 4.5:1, every link at least 44px tall at 390 wide, every outbound link answers 200.
- Not run: axe-core.

### Next steps

- When an app's first screen changes, redraw its phone and update its description (README, "The app phones").

## 2026-11-05, A new brain tile

Later the same day as the new logo. Pushed to `main` on 2026-11-05 on the user's go-ahead, after they saw a local preview.

### Changes

- The brain tile of the logo is redrawn. Outside feedback said the first brain (seen from above, two mirrored halves with curly folds) looked like worms or noodles in a bowl, and suggested a side view.
- `logo.svg`: the brain is now a side view in cream lines on the green tile. It has an outlined bumpy silhouette, folds drawn as pairs of parallel lines that tuck under each other, a cerebellum and stem, and eleven short rays around it. Each fold is a wide cream stroke with a narrower green stroke on top, clipped to the inside of the brain by a clipPath (`inside-brain`). The outline is a `<use href="#cerebrum">` pair from `<defs>`.
- `favicon.svg`: at tab size the brain is a solid cream shape with one green groove, the cerebellum set off, and seven thicker rays.
- `index.html` and `404.html`: the `logo.svg` and `favicon.svg` links are bumped from `?v=3` to `?v=4`. `style.css` is unchanged and stays at `?v=3`.
- The design canvas (https://claude.ai/artifact/UZc7dp4b7V5o7L8tVmPri6) has two new boards, "G · Brain tile options" and "G · Brain, reference style", and board G now shows the new brain.

### Decisions

- A side view with outlined, interlocking folds and a ring of idea rays, option 4, "Bright idea" (the user, 2026-11-05). Two plain side views were rejected first. The user then shared a reference picture, a line drawing of a side-view brain with idea rays, and chose from three tiles drawn in that style. The drawing is original, in the reference's style, not a trace.
- The favicon gets its own simpler brain, because the folds turn to noise at 16 to 32 pixels. A version with three grooves was tried and dropped, because at 64 pixels it looked like a face.

### Files touched

- Changed: `logo.svg`, `favicon.svg`, `index.html`, `404.html`, `README.md`, `PROGRESS.md`.

### Checks

- Both SVGs rendered in headless Chromium: the logo at 200, 96, 40 and 28 pixels, the tab icon at 64, 32 and 16.
- In the browser on a local server at 1280 and 375 wide: both logo images load, the favicon link is `?v=4`, no horizontal overflow, no requests to outside hosts. The 404 page loads the new logo.
- Not run: axe-core. The outbound links were not re-checked, since they were not changed.

### Next steps

- None for the brain tile. The live check is recorded below.

### Live

- Commit fb3a545 was live at https://hearthandwit.com/ about 30 seconds after the push. The home page, `logo.svg?v=4` and `favicon.svg?v=4` answer 200 with the new drawings, and the custom 404 page shows the new logo.
- Checked with requests from the command line, not in a browser on the live address.

## 2026-11-05, The new logo

Pushed to `main` on 2026-11-05 on the user's go-ahead, after they saw a local preview.

### Changes

- A new logo, chosen by the user from a Claude design canvas (https://claude.ai/artifact/UZc7dp4b7V5o7L8tVmPri6, direction G, "Game tiles"): four rounded tiles, a flame (the hearth), a times sign (math), a die showing five (games), and a brain (thinking), with the name in rounded lowercase Fredoka lettering and an ember-colored ampersand. The user's steer was that the logo should balance the cosy hearth feeling with games, math, brains and thinking. The first round of ideas leaned too far toward cabin and fire.
- `logo.svg` is new and holds the full mark. It is shown at 28px in the top bar and at 200px in the hero, 152px on a phone. `favicon.svg` is replaced with a simpler version of the same tiles for browser-tab size: no brain folds, a heavier times sign and pips.
- A new `fonts/` folder holds `fredoka-600-latin.woff2` (16 KB, one weight, latin subset, downloaded from Google Fonts) and `OFL.txt`, its SIL Open Font License. The font is served from the site itself, so the page still makes no outside requests. It is used only for the name in the top bar (`.brand`) and the hero heading (`.wordmark`).
- `index.html`: the top bar brand is now the tile image plus the name. The hero's line-drawn flame in a grey circle is replaced by the tile mark. The hero h1 has the class `wordmark` and its ampersand is wrapped in `span.amp`.
- `404.html`: the same brand in the top bar. Its own h1 keeps the plain style.
- Both pages' stylesheet and favicon links are bumped from `?v=2` to `?v=3`, and `logo.svg` is linked with `?v=3` too.
- `style.css`: an `@font-face` rule for Fredoka, new `.brand` and `.brand img` rules, `.mark` without the circle, new `.wordmark` and `.wordmark .amp` rules (ampersand `#c2481a`, 4.9 to 1 on white), and phone sizes for `.wordmark` (42px) and `.mark` (152px).
- Left unchanged on purpose: the faint concentric-rings backdrop with its line flame, the navy accent, the app cards and their line icons, and the footer.

### Decisions

- The full logo G with a self-hosted font rather than the tiles alone (the user, 2026-11-05). Serving the one font file from the site keeps the promise of no outside requests.
- The favicon is a simplified cut of the tiles, not the full mark, because the brain folds and thin strokes do not hold up at browser-tab size.
- The name stays capitalised as "Hearth & Wit" in the markup and is shown lowercase by CSS, so screen readers and copied text keep the proper name.

### Files touched

- New: `logo.svg`, `fonts/fredoka-600-latin.woff2`, `fonts/OFL.txt`.
- Changed: `favicon.svg`, `index.html`, `404.html`, `style.css`, `README.md`, `PROGRESS.md`.

### Checks

- In the browser on a local server at 1280, 737 and 375 wide: no horizontal overflow, no console errors, Fredoka loads from the site's own folder, no requests to outside hosts. The brand link is 44px tall. The wordmark stays on one line at 375. The 404 page shows the new brand and keeps its plain heading.
- Not run: axe-core. The ten outbound links were not re-checked, since they were not changed.

### Next steps

- None for the logo. The live check is recorded below.

### Live

- Commit cddeb8c was live at https://hearthandwit.com/ about 35 seconds after the push. The home page, `logo.svg?v=3`, `favicon.svg?v=3`, `style.css?v=3`, the font file (served as `font/woff2`), and `fonts/OFL.txt` all answer 200. A missing path answers 404 with the custom page, which shows the new logo.
- Checked with requests from the command line, not in a browser on the live address.


## 2026-11-03, The modern look

### Changes

- The page was redesigned on a Claude design canvas (https://claude.ai/artifact/TTCScgfwjLVwmTNpnTZrmK, desktop and phone artboards) in the clean style of the user's personal site, which they named as the reference, and rebuilt from it as plain HTML and CSS: a sticky top bar with an uppercase wordmark and section links, a two-column hero with a line-drawn hearth mark in place of a photo, the philosophy, and an outlined email button; three white app cards with line icons; a Support section; a light footer band; a faint concentric-ring line drawing behind the hero. White ground, slate greys, one navy accent, a system sans typeface (Inter where installed) so the page still makes no outside requests. Light only, matching the reference; the earlier warm palette and dark mode are gone.
- A skip link, a visible focus ring, reduced-motion handling, and tap targets of at least 39px.

### Checks

- Headless Chromium at 1280, 768 and 375 wide (scratch script `hw-check.js`): no horizontal overflow, no console errors, only the page's own host requested, headings H1 > H2 > H3 in order, one each of header, nav, main and footer, the skip link first in the Tab order. Contrast of every text color at least 6.9 to 1. All ten outbound links answer 200.


## 2026-11-03, The home page goes live

### Changes

- First version of the page: `index.html`, `style.css`, `favicon.svg`, `404.html`, `CNAME`, `.nojekyll`, `README.md`. The house style is the Flip Wits site's (same palette, light and dark), widened to three app cards on a desktop and one column on a phone.
- Content: the headline "Wholesome games for families and classrooms."; the philosophy in the user's words (wholesome games, mindful focus, playing with peers, built with intention, age-appropriate, no ads, nothing addictive, progress not the point); one description and link per app, taken from each app's own page; a Support section and footer with ajm@hearthandwit.com. The page never names the personal site. It is the App Store support and marketing page for the Times Tables Games app.
- Hosting: GitHub Pages, legacy build from `main`, custom domain hearthandwit.com, HTTPS enforced.
- DNS at Squarespace, changed by the user: the "Squarespace defaults" group (four apex A records, the `www` CNAME, and an HTTPS record hinting Squarespace's addresses) deleted as a whole, since it cannot be edited; four apex A records to GitHub Pages and a `www` CNAME to amceachin-code.github.io added. The MX, SPF, and DKIM records and the three app CNAMEs were outside that group and are unchanged, confirmed from Squarespace's own nameservers before and after.

### Decisions

- GitHub Pages rather than Squarespace (the user, 2026-11-03): the apex showed only Squarespace's parking page, a Squarespace site would cost a plan and be edited by hand, and the three apps already serve from GitHub Pages in the same style.
- The philosophy's claims are limited to what the apps' own pages and privacy policies say; "free" is left out of the general text because the App Store apps' pricing is not stated anywhere.

### Checks

- Phone (375px) and desktop widths, light and dark, no horizontal overflow; contrast of every text color on every background at least 5.6 to 1; landmarks and heading order; every outbound link answers 200.

### Next steps

- Optional: verify hearthandwit.com for the GitHub account (Settings, Pages, Verified domains; one TXT record), so no other account can claim a subdomain whose CNAME still points at GitHub.
- Add an App Store badge for Times Tables Games when the app is listed.
