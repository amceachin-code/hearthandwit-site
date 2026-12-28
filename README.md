# hearthandwit-site

The site of Hearth & Wit, served by GitHub Pages at https://hearthandwit.com: a home page, a page for Math Hound at https://hearthandwit.com/math-hound/, a support page at https://hearthandwit.com/support/, and a clickers page at https://hearthandwit.com/clickers/ that is kept but not linked or indexed. Plain HTML, three stylesheets shared by every page (`tokens.css`, `components.css`, `style.css`), one for Home (`home.css`) and one for the Math Hound page (`math-hound.css`), a few font files, and nine short gameplay clips in `video/`. There is no build step, no script on the pages, and no outside requests.

Home is the page of a small, mindful app studio (owner, 2026-12-21; `design/round-7/decisions.md`): a kitchen table with a place for each of the two things on offer, Math Hound and the worksheets. The Math Hound page is the app's street, with each house's words on its sign (owner, 2026-12-21, the same file). The other pages keep the look of the public launch revision (2026-12-17, PRs #17 to #26; `PROJECTPLAN.md` is the plan and `design/round-5/decisions.md` the owner's decisions). The site is also the App Store's support and marketing page. See the page sections below.

The products themselves live in their own repositories and subdomains:

- Math Hound (Times Tables Games on the web): https://timestables.hearthandwit.com/
- Printable worksheets: https://worksheets.hearthandwit.com/

Flip Wits left the page in step 4.1 (decision D4). Its own site at https://flipwits.hearthandwit.com/ is untouched. Cornice: 3D Ski Maps left the page under decision D8 (pull request #8, 2026-12-06), at a peer's suggestion that the owner agreed with. Its own site at https://cornice.hearthandwit.com/ and its TestFlight are untouched, and its colors and door and tile styles stay in `tokens.css` and `components.css` so it can come back.

## DNS

The domain's DNS is at Squarespace. The apex has four A records pointing at GitHub Pages and `www` is a CNAME to `amceachin-code.github.io`; the three app subdomains are CNAMEs to the same host. The MX, SPF, and DKIM records carry the company email and must stay as they are.

## The logo

The logo is four rounded tiles: a flame for the hearth, a times sign for math, a die showing five for games, and a brain for thinking. The brain is a side view in cream lines, with interlocking folds and a ring of short "idea" rays around it. The name sits beside it in rounded lowercase lettering with an ember-colored ampersand. The design came from a Claude design canvas (https://claude.ai/artifact/UZc7dp4b7V5o7L8tVmPri6, direction G, "Game tiles").

- `logo.svg` is the full mark. It is used once on each page, in the header beside the name.
- `favicon.svg` is a simpler version of the same tiles for a browser tab: a solid cream brain with one groove and fewer, thicker rays, a heavier times sign and pips. The folds of the full brain turn to noise at tab size.
- The name beside the logo (`.wordmark`, in the header and the footer) is set in Bricolage Grotesque, the frame's brand face (`--font-brand`). Until step 4.1 it was Fredoka (`fonts/fredoka-600-latin.woff2`, license `fonts/OFL.txt`), which is now one of Math Hound's faces (`--mh-font-head`) and is not used on the home page.

The name is written "Hearth & Wit" in the markup and shown lowercase by CSS, so screen readers and copied text keep the proper name.

## The launch revision (2026-12-17)

This is the record of that revision. Home and the Math Hound page have changed since: see their sections.

The owner chose Direction D, "Street with a play reel", with the scene-band frame (decisions D1 to D4 in `design/round-5/decisions.md`). What changed, by pull request:

| PR | What |
|---|---|
| #17 | The clickers left Home and the Math Hound page, and the nav's Make link went. |
| #18 | The launch plan, the round 5 designs, and the browser test tooling (pinned `playwright-core` and `axe-core`, `tests/vendor/axe.min.js`). |
| #19 | Step 2: the scene-band tokens and parts, and layout with no queries (below). |
| #20 | Step 3: one nav and footer on every page, the skip link in `components.css`, and `tests/browser/axe.test.js`. |
| #21 | Step 5: Home. |
| #22 | Step 6: the Math Hound page, with its Open Graph image. |
| #23 | Step 4: the eight clips and posters in `video/`. |
| #24 | The clip rows on Home and the Math Hound page. |
| #25 | Step 7: the Support page. |
| #26 | Steps 8 and 9: the 404 page, and `/clickers/` demoted. |

- **The frame rule (D2).** Sections may stand on the app's sky and hills; words on them are ink. One yellow play-style action carries Math Hound's ink edge. `DESIGN.md` has the rule and the new parts (scene band, play action, shot frame, clip, feature row, trust block, FAQ).
- **No layout queries.** Every `@container` rule, the body's query container and the px breakpoints are gone. Grids are `repeat(auto-fit, minmax(min(100%, Nrem), 1fr))`, so a big Larger Text size gets one column, and Safari 15 on an old iPad (no container queries) gets a layout that fits. A test forbids `@container` and any px width in a `@media` rule. The header is no longer pinned to the top, for the same reason.
- **No web play (D3).** No page offers the web version as the way to play. The App Store badge is the one store action. The web app is linked only for its privacy and accessibility pages (and the support page's help for web users).
- **Ages (D4).** One line, "Ages 5 to 10". Plus and Minus's card says "Ages 5 to 7"; Times tables says "Tables 1 to 12".
- **The build on sale** is Math Hound 2.2.0 (released 2026-12-20), with four houses. At the launch it was 2.1.0 build 30 (commit f6a4d49), with three. **Round 6** put Fractions (version 2.2, build 35, submitted for App Review 2026-12-17) on Home, the Math Hound page and Support before it was on sale, with "New in version 2.2." on the Math Hound entry and Home's card. That line and its test went on 2026-12-21, once 2.2 was in the App Store; a test now fails if the page says it. For the next version, do the same on release day, and move `tools/build-on-sale.txt` in times-tables-games to the released build. A test fails if "fraction" appears on a page that has no business naming it (every page except Home, the Math Hound page and Support). The claims are in `design/round-6/claims.md`.

## The home page

`index.html` with `home.css`, "Places at the table" (owner, 2026-12-21). `DESIGN.md` has the rules and `design/round-7/` the picked design and the decisions. Top to bottom:

- "A small app studio with room at the table", beside a drawing of the whole table with three places laid.
- "What mindful means here", on a cloth across the table: the promises, word for word as the latest "The promises" section of `PROJECTPLAN.md`.
- Two places, as equals. **Math Hound**: the App Store badge, a link to `/math-hound/` and "Try it for ten minutes". **Printable worksheets**: a link to the worksheet maker.
- "A place for what's next": an empty place, with no link and nothing named.
- The shared footer.

The drawings are inline SVG. The screens in them are the posters `home-ipad.jpg`, `tug-ipad.jpg` and `walk-iphone.jpg` from `video/`, so a new poster changes Home too: raise its `?v=` in `index.html`. The sheets copy the worksheet maker's own titles and layouts, and a test fails if one shows a problem the maker does not print. `art/home/wood.svg` is the table top.

Old links still land: `#learn` and `#times-tables-games` are empty anchors just above the places, `#math-hound` and `#worksheets` are the places themselves, and `#support` is the footer. Home has no social picture: the one the site has is Math Hound's, and it would show one product as the whole studio.

The kid-facing lines the reading level test holds (`tests/kid-lines.json`, grade 3 or under, a ceiling the owner confirmed) are on the Math Hound page now, since Home speaks to grown-ups.

## The Math Hound page

`math-hound/index.html` with `lane.css` and `math-hound.css`: a lane over green hills, then the park (owner, 2026-12-21). `DESIGN.md`, "The Math Hound page's lane" and "The Math Hound page's park", has the rules. Top to bottom:

- The name in the sky and Leo on the first hill, with "See the four houses", the App Store badge and "Try it for ten minutes".
- "What a child does": the four houses down the lane, doors shut, each with its name and one line on a board, at the anchors `#plus`, `#times`, `#division` and `#fractions`. Leo trots across each hill as it passes. Then "Walk with Leo" at the park gate, where he sits down.
- "Watch the games played": seven iPad clips.
- "For the grown-ups": five facts on a noticeboard, and the privacy and accessibility links.
- The shared footer.

Its Open Graph and Twitter picture is `art/og/math-hound-1200x630.png`, drawn with the site's fonts and the four-house street. The claims are in `design/round-6/claims.md`.

## Clips

`video/` holds nine H.264 MP4 clips with JPG posters, recorded from builds 30 and 35 by the app repository's `tools/record-site-clips.sh`. `video/README.md` is the generated per-clip entry: route, build, what is on screen, a text description, and whether the dog is named on screen. The Math Hound page plays the seven iPad clips. The two iPhone clips play on no page since 2026-12-21, though the walk's poster is drawn on Home. Each clip is set up with the browser's own controls, muted, looping, `preload="metadata"`, a poster and no autoplay, and a caption that is its text description. There is no WebM and no script. Leo is named in a caption only where the recording shows him by name. `tests/video.test.js` checks the references, formats and sizes (under 4 MB a clip, 40 MB the folder). To replace a clip, record it again from the app repository, copy the files and the generated README here, and run the tests. Posters must be at most 764 px wide (a clip shows about 382 CSS px wide), because every poster loads with the page: the six iPad posters were resized for the launch check (Step 11) to keep the Math Hound page under its 600 KB budget, and a test checks it. Resize a new poster the same way (`ffmpeg -i in.jpg -vf scale=764:-2:flags=lanczos -q:v 4 out.jpg`) and bump its `?v=` tag.

## The support page

`support/index.html`: "Help and questions" with the support address, one block each for Math Hound and the worksheets (where progress lives, in the words of each privacy page), "What Math Hound needs" (an iPhone or iPad on iOS or iPadOS 26 or later, an Apple Account to download, works offline), and five questions as native `details`. The support address is `support@hearthandwit.com` only. There is no clickers block and no Etsy link.

## The 404 page

`404.html`: "That page is not here.", one line naming Leo, a link home, and links to the Math Hound page and the worksheets. `tests/browser/404.test.js` serves an unknown path as GitHub Pages does and checks the page, its home link and axe.

## The clickers page

`clickers/index.html` is kept at its address with its content and a `noindex` tag, but nothing links to it (a test checks every other page). The shop is not open. Its tile and press-button rules and the tokens `--ck`, `--ck-deep`, `--on-ck` and `--print-ground` stay in the stylesheets because this page still uses them.

## The footer

All five pages share one nav (Home, Math Hound, Worksheets, Support, the current one marked) and one footer: the support address, Help and questions, Math Hound on the App Store (the live listing, id6832071385), Math Hound privacy, Worksheets privacy, and a company line. Its id stays `support`, because the home page is the App Store's support address and old `/#support` links still land there. The skip link is the first stop, and its rule lives in `components.css`.

## The redesign's design system

The site is being redesigned as the home of a family brand. `PROJECTPLAN.md` is the plan. Step 1 made a design system for the new pages, and step 4.0 brought it in line with the owner's choice (decision D7, 2026-12-06):

- `tokens.css` holds every color, type role, size, space, radius, and duration. The frame is a quiet studio on warm paper, with the logo's ember as the accent.
- `components.css` builds the parts from those tokens: flat pill buttons, the doors, the product tile, the paper card, Math Hound's sign board, and `.visually-hidden` for words that only screen readers read (moved from `style.css` in step 4.4).
- `DESIGN.md` documents the tokens and each component, with its states and accessibility notes.

Since step 4.1 `index.html` and `404.html` load them, in that order, then `style.css` (Home then loads its own `home.css`, and the Math Hound page its `lane.css` and `math-hound.css`), since step 4.2 so does `math-hound/index.html`, since step 4.4 so does `clickers/index.html`, and since step 4.5 so does `support/index.html`. `style.css` is layout only: it places the parts on the page and takes every color and space from the tokens.

Step 4.0 is done (pull request #6). The frame now uses Cornice's Bricolage Grotesque and Figtree, thin lines, soft card shadows, and flat round buttons that turn a deep shade on hover. Fredoka, Andika, the ink edge, the lip, and Math Hound's corners moved to `--mh-*` tokens, and only Math Hound's sign board uses them. The doors wrap side by side as the room allows, with no query. At the owner's word, the Math Hound door has no line beside Leo. Tiles have a fixed 260 px picture.

The font files are in `fonts/`, served from the site:

- `fonts/bricolage-grotesque-700.woff2`, with its license in `fonts/OFL-BricolageGrotesque.txt`.
- `fonts/figtree-400.woff2`, `fonts/figtree-600.woff2`, and `fonts/figtree-700.woff2`, with their license in `fonts/OFL-Figtree.txt`.

Since the launch revision the tests also cover: that Math Hound's edge tokens appear only on `.sign` and the play action, that no stylesheet has a container query or a px width in a media rule, that each new part has a forced-colors rule, the reading level, the clips, and the browser checks (axe, Tab order, Larger Text overflow, the 404 page). Three tests hold the original rules. `tests/tokens.test.js` checks the contrast of every text pair, the type roles, the deep shades, the font licenses, and that fonts come only from the site's `fonts/` folder. `tests/components.test.js` checks that the components use no raw colors, that Math Hound's tokens stay on its sign board, that buttons are flat, and that every pressable part is at least 44 px tall. `tests/home.test.js` checks the five pages: every local file they load exists, the old anchors still land, every in-page link has a target, Flip Wits is gone, no page mentions Cornice or skiing (D8), the promises match the latest "#### The promises" section of `PROJECTPLAN.md` word for word and paragraph for paragraph, all five pages load the same `?v=` tags, `style.css` has no raw colors and no comment inside a selector list, there are no inline styles, and each page has one H1 with the skip link first. For the Math Hound page it also checks that the H1 is the name alone, and that neither it nor the support page ever has both the "on its way" line and a store link. For Home it checks the decisions of 2026-12-21: two products and their links, the more-to-come words once each, the promises before the products, no unlaunched name, and only sheets the worksheet maker prints. `tests/math-hound.test.js` holds the Math Hound page's street. For the clickers page it checks that there is one tile per design, that every button is Coming soon and opens an email, that no page loads anything from Etsy, and that the page names no price or age. For the support page it checks that every page has the same footer with id `support` and a nav link to `/support/`, that there is one card per product, each linking its privacy page or Etsy's, that the footer's link to the page is marked current there, and that `tools/check-links.sh` reads every page. For 200% text it checks that an email address may break anywhere and that no grid column has a bare rem minimum. For Larger Text it checks that only iOS takes the root size from the device, that no stylesheet has a container query or a px width in a media query, that long words in headings and buttons may break, that nothing hyphenates, and that the button corners are in em. Run them with Node, no install needed:

```
node --test tests/*.test.js
```

## Math Hound's art for the redesign

`art/math-hound/` holds the app's own drawings for the redesigned pages. `node tools/site-art.js <path to this repository>`, run from the times-tables-games repository (issue #331), writes the files listed here; do not edit those by hand.

- `tree.svg`, `fence.svg`, `cloud.svg`, `flowers.svg`, `bush.svg`, `hills.svg`: drawings from the app's `ios/look/look-art.js`, unchanged but for the SVG namespace.
- `street.png` (Home on a big iPad held sideways, 2732 by 2048), `home-phone.png` (Home on an iPhone, 696 by 1513, the live picture's size), `leo.png`, and `house-plus.png`, `house-times.png`, `house-div.png` (Leo and each house on a clear background): Home in the app's 2.1 look, rendered in headless Chromium with nothing saved, so the dog is Leo.

The rest were made for the Math Hound page, in the same colors, and the tool does not write them: `park-*.svg` here, and the lane's drawings in `art/lane/`. `street-house-*.png` are the tool's four houses from an earlier run, about 1020 px wide, under names of their own so that a new run cannot replace them: `tools/lane-houses.py` makes `art/lane/house-*.png` from them, with the painted name taken off.

`leo.png` is on the Math Hound page and the clickers page. `street.png`, `home-phone.png` and `house-*.png` are used by no page since 2026-12-21, and neither is `apps/math-hound-icon.png` (256 px), which only the round 5 example D still shows; the page uses `apps/math-hound-icon-144.png`. times-tables-games' `WORKFLOW.md` asks any pull request that changes the look's houses, Leo, trees, or colors to rerun the tool.

## The design rounds

`design/round-1/` to `design/round-4/` hold the source and screenshots of step 3's four design rounds. Each was a clickable prototype in one private claude.ai artifact (https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL), built in React and Vite only for choosing. None of it ships, and no page loads these files. They are public all the same, because GitHub Pages serves the whole repository. Each folder's `README.md` says how to rebuild it, and `PROJECTPLAN.md` holds every round, its gates, and its critique.

The owner picked round 4's I, split doors, on round 3's E, the quiet studio frame (D7). Each door is a white card with a picture panel in that app's own look.

## Changing the stylesheet

A push to `main` tests the site and publishes it (`.github/workflows/pages.yml`). Only the files `tools/gather-site.sh` names go out; these notes, the plans, the tests and `design/` do not. A new top-level file or folder is private until it is named there. The repository's Pages source must be "GitHub Actions".

GitHub Pages lets browsers cache files for ten minutes, so a page change and a stylesheet change can arrive apart. When `tokens.css`, `components.css`, `style.css`, `favicon.svg`, or `logo.svg` changes, bump the `?v=` tag everywhere that file is linked in `index.html`, `404.html`, `math-hound/index.html`, `clickers/index.html`, and `support/index.html` so all five pages load the new file at once. `tests/home.test.js` fails if the pages' tags differ. `home.css` is linked only in `index.html`, and `math-hound.css` only in `math-hound/index.html`. As of 2026-12-21, `tokens.css` is at `?v=5`, `components.css` at `?v=10`, `style.css` at `?v=22`, `home.css` at `?v=1` and `math-hound.css` at `?v=1`. Size layout in rem, never px: on an iPhone or iPad the rem follows the device's Larger Text setting (see DESIGN.md), and there are no breakpoints: use wrapping flex rows or auto-fit grids with a rem basis. Pictures carry a `?v=` tag too; raise it when a picture is replaced.

## Checking a change

Run `node --test tests/*.test.js` (static checks: tokens, components, pages, reading level, video), then `npm ci` and `npm run test:browser` (headless Chromium from the cached Playwright build 1208, or `CHROMIUM_PATH`): axe at 320, 390 and 1280 px on every page, the Tab order, no sideways scroll up to 312 percent text, page weight, the Math Hound page's street, and the 404 page. Two checks also run in Safari's engine and need `npx playwright install webkit`. Then open `index.html` in a browser, or serve the folder with `python3 -m http.server`. Every outside link on the five pages should answer 200:

```
sh tools/check-links.sh
```

It prints each link's status and exits 1 if any is not 200. Etsy refuses curl with a 403 but opens in a browser, so its 403 is reported as expected.

## Working on a branch

Make each branch's worktree inside the repo, in `.claude/worktrees/`, which git ignores:

```
git worktree add .claude/worktrees/<branch> -b <branch>
```

After the branch merges, remove the worktree with `git worktree remove .claude/worktrees/<branch>` and delete the branch locally and on GitHub. Until 2026-12-06 worktrees went in `~/projects/hw-site-*`; those are gone.
