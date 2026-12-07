# hearthandwit-site

The home page of Hearth & Wit, served by GitHub Pages at https://hearthandwit.com, a page for Math Hound at https://hearthandwit.com/math-hound/, a page for the clickers at https://hearthandwit.com/clickers/, and a support page at https://hearthandwit.com/support/. Plain HTML, three stylesheets (`tokens.css`, `components.css`, `style.css`), and a few font files, with no build step and no outside requests.

The page is the home of a family brand: the headline "Things to do together", two doors to two themes (Learn together, Make and hold), a short tile for each product, the owner's promises, and the shared footer with the support address. It also serves as the App Store support and marketing page. See "The home page", "The Math Hound page", "The clickers page", "The support page", and "The footer" below.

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

## The home page

Step 4.1 of the redesign (pull request #7, 2026-12-06) rebuilt `index.html` on the design system, as round 4's I, split doors, on the quiet studio frame (decision D7). Decision D8 (pull request #8, the same day) took Cornice off the page, which left two doors. From top to bottom:

- A sticky header with the logo and name and links to the two themes and Support, which goes to `/support/` (since step 4.5). On a phone only Support shows, since the doors lead to the themes.
- The headline, "Things to do together", then a lead that opens with "Games for the table, sheets to print, clickers to hold." (the page description opens with the same line), then two doors. Each door is a white card whose picture panel is in that product's own look (Leo for Math Hound, a clicker render for the clickers). The whole card links to its theme.
- Learn together (`#learn`): a tile for Math Hound, with its 2.1 home screen (`art/math-hound/home-phone.png`), "Play on the website", and a quiet "More about Math Hound" button that opens `/math-hound/`, and a tile for the printable worksheets, with a drawn sheet of the 4 times table.
- Make and hold (`#make`): four clicker tiles (Leo's House, Leo's Walk, Collar Tag, Up and Away), "Opening on Etsy soon", a "See the clickers" button that opens `/clickers/`, and a note that the pictures are renders of the print models. Since step 4.4 each clicker's name links to its design on `/clickers/` (for example `/clickers/#leos-house`), and the link's target is stretched over the whole tile, so a tap anywhere on the tile opens that design. On a phone the row scrolls sideways; it is a labeled region that takes focus, so the arrow keys scroll it too.
- How we make things: the owner's promises, word for word as the latest promises section of `PROJECTPLAN.md` records them ("The promises without skiing", D8). They took the place of a separate About section. The owner chose them from three revisions of their own draft:

  > We make things to be used with care, a little at a time, alongside someone you like. So there are no ads, no streaks to keep alive, and no buzzing reminders. When you're done, put it down and go have fun.
  >
  > Your stuff stays yours. Our apps never send your data anywhere, so we never see it, and we never sell or share it.

  The privacy claim was checked against the Times Tables Games and worksheets privacy pages; if either changes, these words change with it. When the shop opens, its own privacy note will say what Etsy keeps and that addresses are used only to ship.
- The footer (`#support`), the same on every page (see "The footer" below).

Links shared before the redesign still land: `#math-hound` and `#worksheets` are the two tiles' ids, and an empty `<span id="times-tables-games">` sits in the Math Hound tile.

The worksheet is a drawing in HTML and CSS (`.sheet` in `style.css`), one element with `role="img"` and an `aria-label`. Its parts carry `aria-hidden="true"` as well, because Chromium does not hide the children of a `role="img"` element on its own; keep that on any part added to it.

`404.html` moved to the new look in the same pull request, since it loaded `style.css`: a paper card under the same header, linking Math Hound and the worksheets (Cornice's link went with D8).

New pictures for the page are in `apps/`: `math-hound-icon.png` and the four clicker renders `clicker-leos-house.jpg`, `clicker-leos-walk.jpg`, `clicker-collar-tag.jpg`, `clicker-up-and-away.jpg`. The clickers page uses the same four renders. They stand in until there are photos of real prints. Cornice's two pictures, `apps/cornice-icon.svg` and `apps/cornice-mountain.jpg`, were deleted under D8.

## The Math Hound page

Step 4.2 of the redesign (pull request #9, 2026-12-06) added `math-hound/index.html`, served at https://hearthandwit.com/math-hound/. It keeps the site's header and the shared footer. From top to bottom:

- Math Hound's own look, with its sky, the name on its sign board on posts, and the 2.1 street (`art/math-hound/street.png`). The H1 is the name alone, and the tagline is a paragraph on the same board. Under it are "Play on the website" and a line that the iPhone and iPad app is on its way to the App Store. Version 2.0 waits at Apple, so there is no store link yet. Step 7.3 of `PROJECTPLAN.md` swaps the line for an App Store button on release and adds the button to Home's tile.
- What a child does, with the three sides as cards in their roof colors, and Walk with Leo.
- What a grown-up sees, with the chart of every fact, the diplomas, misses that are never shown in red, and nothing collected, plus links to the privacy and accessibility pages.
- Hold it in your hand, a door to the clickers page (`/clickers/`). Until step 4.4 it led to the clickers on Home (`/#make`).

Every claim on the page was checked against the Times Tables Games README and code. If the app changes, the page changes with it.

The page's styles are a section of `style.css`, and the houses and the walk share one card rule. The house pictures in `art/math-hound/` (`house-plus.png`, `house-times.png`, `house-div.png`) are not used, because the street at the top already shows the houses.

## The clickers page

Step 4.4 of the redesign (pull request #10, 2026-12-06) added `clickers/index.html`, served at https://hearthandwit.com/clickers/. It keeps the site's header and the shared footer. From top to bottom:

- The headline, "Math Hound clickers", and a line that the shop opens on Etsy soon.
- The designs: one tile each for Leo's House (`#leos-house`), Leo's Walk (`#leos-walk`), Collar Tag (`#collar-tag`), and Up and Away (`#up-and-away`). Each tile has its render from `apps/`, a line on what it is, and its keys and size, taken from the print plans in times-tables-games `docs/clicker/`. If a print plan changes, the tile changes with it. The grid shows one, two, or four columns, so no tile is left alone on a row.
- Each tile's button reads "Coming soon" and opens an email to support with the design in the subject. Hidden words in a `.visually-hidden` span finish the link's name for screen readers ("Coming soon: email us about Leo's House"). Step 5.3 of `PROJECTPLAN.md` swaps the buttons for the Etsy listings.
- How they're made: designed from the app's drawings, printed in PLA on our own printer, real mechanical keyboard switches, a QR code that leads home, and a line that Etsy shares a buyer's name and address with us only so we can ship. The QR line says each clicker "is designed to carry" the code. Step 6.4 scans a printed code on each design, and only then can the page say "carries".
- The game they come from, a door to `/math-hound/` with Leo (`art/math-hound/leo.png`).

The page names no price, colors, or age until decisions D5 and D6. Park Path is left out until its keys are ready. The note under the tiles says the pictures are renders and that photos of real prints, prices, and colors come before the shop opens.

The Math Hound page's door and this page's door stand alone in their sections, so they share `.door--solo` in `style.css`.

### Math Hound's old screenshot

`apps/math-hound-home.png` is the 2.0 home screen that the page showed before step 4.1. No page loads it now; the Math Hound tile uses `art/math-hound/home-phone.png` (see "Math Hound's art for the redesign"). A script in the times-tables-games repository, `node tools/site-screenshot.js <path to this repository>`, still writes the old picture, and that repository's `WORKFLOW.md` ("The company site's picture") still asks for it to be retaken.

The fonts are served from the site, never from Google. The home page uses only the frame's Bricolage Grotesque and Figtree (see the design system below). Math Hound's faces are declared in `tokens.css` for its own pages, and a browser fetches a face only when a page uses it:

- `fonts/andika-400.woff2` and `fonts/andika-700.woff2` are Andika, the typeface of Times Tables Games, with its license in `fonts/OFL-Andika.txt`.
- `fonts/atkinson-hyperlegible-400.woff2` and `fonts/atkinson-hyperlegible-700.woff2` are Atkinson Hyperlegible, Math Hound's UI face (`--mh-font-body`), with its license in `fonts/OFL-AtkinsonHyperlegible.txt`.
- `fonts/fredoka-600-latin.woff2` is Fredoka, Math Hound's heading face (`--mh-font-head`).

## The support page

Step 4.5 of the redesign (pull request #11, 2026-12-06) added `support/index.html`, served at https://hearthandwit.com/support/. It keeps the site's header and footer, and the header's Support link is marked as the current page there. From top to bottom:

- The headline, "Help and questions", and the support address, with a line that a person will write back.
- One card per product, in its color. Each says where its data lives in the words of that product's own privacy page, so if a privacy page changes, its card changes with it.
  - Math Hound (`#math-hound`): progress lives only on the family's own device, in the browser on the website and on the iPhone or iPad in the app. It links Play, Privacy and data, Accessibility, and About Math Hound. Its line that the app is on its way to the App Store falls under step 7.3 of `PROJECTPLAN.md`, like the Math Hound page's.
  - The worksheets (`#worksheets`): settings stay in the browser. It links the worksheets and their privacy page.
  - The clickers (`#clickers`): the shop opens on Etsy soon, and orders, payment, returns, and shipping will go through Etsy under Etsy's privacy policy. Etsy shares a buyer's name and address with us only so we can ship. It links `/clickers/` and Etsy's privacy policy.

There is no Cornice card (D8). Its help stays on its own site.

## The footer

Since step 4.5 all five pages have the same footer: the support address, then links to Help and questions (`/support/`), Math Hound privacy, and Worksheets privacy. Its id stays `support` on every page, because the home page is the App Store's support address and links to `/#support` from before the support page still land on it. On `/support/` its Help and questions link is marked as the current page. `tests/home.test.js` fails if any page's footer differs from Home's.

## The redesign's design system

The site is being redesigned as the home of a family brand. `PROJECTPLAN.md` is the plan. Step 1 made a design system for the new pages, and step 4.0 brought it in line with the owner's choice (decision D7, 2026-12-06):

- `tokens.css` holds every color, type role, size, space, radius, and duration. The frame is a quiet studio on warm paper, with the logo's ember as the accent.
- `components.css` builds the parts from those tokens: flat pill buttons, the doors, the product tile, the paper card, Math Hound's sign board, and `.visually-hidden` for words that only screen readers read (moved from `style.css` in step 4.4).
- `DESIGN.md` documents the tokens and each component, with its states and accessibility notes.

Since step 4.1 `index.html` and `404.html` load them, in that order, then `style.css`, since step 4.2 so does `math-hound/index.html`, since step 4.4 so does `clickers/index.html`, and since step 4.5 so does `support/index.html`. `style.css` is layout only: it places the parts on the page and takes every color and space from the tokens.

Step 4.0 is done (pull request #6). The frame now uses Cornice's Bricolage Grotesque and Figtree, thin lines, soft card shadows, and flat round buttons that turn a deep shade on hover. Fredoka, Andika, the ink edge, the lip, and Math Hound's corners moved to `--mh-*` tokens, and only Math Hound's sign board uses them. The doors stack on a phone and stand side by side when there is room. At the owner's word, the Math Hound door has no line beside Leo. Tiles have a fixed 260 px picture.

The font files are in `fonts/`, served from the site:

- `fonts/bricolage-grotesque-700.woff2`, with its license in `fonts/OFL-BricolageGrotesque.txt`.
- `fonts/figtree-400.woff2`, `fonts/figtree-600.woff2`, and `fonts/figtree-700.woff2`, with their license in `fonts/OFL-Figtree.txt`.

Three tests hold the rules. `tests/tokens.test.js` checks the contrast of every text pair, the type roles, the deep shades, the font licenses, and that fonts come only from the site's `fonts/` folder. `tests/components.test.js` checks that the components use no raw colors, that Math Hound's tokens stay on its sign board, that buttons are flat, and that every pressable part is at least 44 px tall. `tests/home.test.js` checks the five pages: every local file they load exists, the old anchors still land, every in-page link has a target, Flip Wits is gone, no page mentions Cornice or skiing (D8), the promises match the latest "#### The promises" section of `PROJECTPLAN.md` word for word and paragraph for paragraph, all five pages load the same `?v=` tags, `style.css` has no raw colors and no comment inside a selector list, there are no inline styles, and each page has one H1 with the skip link first. For the Math Hound page it also checks that the H1 is the name alone, that Home's tile links to it and it links back to the clickers, and that neither it nor the support page ever has both the "on its way" line and a store link. For the clickers page it checks that there is one tile per design and Home leads to it, that every button is Coming soon and opens an email, that no page loads anything from Etsy, that the page names no price or age, and that each clicker named on Home is a link whose target covers its whole tile. For the support page it checks that every page has the same footer with id `support` and a nav link to `/support/`, that there is one card per product, each linking its privacy page or Etsy's, that the footer's link to the page is marked current there, and that `tools/check-links.sh` reads every page. For 200% text it checks that an email address may break anywhere and that no grid column has a bare rem minimum. For Larger Text it checks that only iOS takes the root size from the device, that every breakpoint is a rem container query and none a px media query, that long words in headings and buttons may break, that nothing hyphenates, and that the button corners are in em. Run them with Node, no install needed (66 tests pass):

```
node --test tests/*.test.js
```

## Math Hound's art for the redesign

`art/math-hound/` holds the app's own drawings for the redesigned pages. Nothing in it is edited by hand: `node tools/site-art.js <path to this repository>`, run from the times-tables-games repository (issue #331), writes all of it.

- `tree.svg`, `fence.svg`, `cloud.svg`, `flowers.svg`, `bush.svg`, `hills.svg`: drawings from the app's `ios/look/look-art.js`, unchanged but for the SVG namespace.
- `street.png` (Home on a big iPad held sideways, 2732 by 2048), `home-phone.png` (Home on an iPhone, 696 by 1513, the live picture's size), `leo.png`, and `house-plus.png`, `house-times.png`, `house-div.png` (Leo and each house on a clear background): Home in the app's 2.1 look, rendered in headless Chromium with nothing saved, so the dog is Leo.

The home page uses two of them, `leo.png` on the Learn together door and `home-phone.png` in the Math Hound tile. The Math Hound page uses `street.png` at the top, and the clickers page uses `leo.png` on its door to the Math Hound page. The three house pictures are not used. times-tables-games' `WORKFLOW.md` asks any pull request that changes the look's houses, Leo, trees, or colors to rerun the tool.

## The design rounds

`design/round-1/` to `design/round-4/` hold the source and screenshots of step 3's four design rounds. Each was a clickable prototype in one private claude.ai artifact (https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL), built in React and Vite only for choosing. None of it ships, and no page loads these files. They are public all the same, because GitHub Pages serves the whole repository. Each folder's `README.md` says how to rebuild it, and `PROJECTPLAN.md` holds every round, its gates, and its critique.

The owner picked round 4's I, split doors, on round 3's E, the quiet studio frame (D7). Each door is a white card with a picture panel in that app's own look.

## Changing the stylesheet

GitHub Pages lets browsers cache files for ten minutes, so a page change and a stylesheet change can arrive apart. When `tokens.css`, `components.css`, `style.css`, `favicon.svg`, or `logo.svg` changes, bump the `?v=` tag everywhere that file is linked in `index.html`, `404.html`, `math-hound/index.html`, `clickers/index.html`, and `support/index.html` so all five pages load the new file at once. `tests/home.test.js` fails if the pages' tags differ. Since step 6.1, `tokens.css` is at `?v=2`, `components.css` at `?v=4` and `style.css` at `?v=11`. Size layout in rem, never px: on an iPhone or iPad the rem follows the device's Larger Text setting (see DESIGN.md), so a breakpoint is a container query in rem, not a media query in px. Pictures carry a `?v=` tag too; raise it when a picture is replaced.

## Checking a change

Run `node --test tests/*.test.js`. Then open `index.html` in a browser, or serve the folder with `python3 -m http.server`. Every outside link on the five pages should answer 200:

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
