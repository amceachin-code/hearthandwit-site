# hearthandwit-site

The home page of Hearth & Wit, served by GitHub Pages at https://hearthandwit.com. Plain HTML, one stylesheet, and a few font files, with no build step and no outside requests.

The page gives the philosophy behind the apps, one short description and link for each, and the support address, so it also serves as the App Store support and marketing page. Its look comes from a Claude design canvas (desktop and phone artboards), rebuilt here by hand so the page needs no build step and makes no outside requests.

The apps themselves live in their own repositories and subdomains:

- Times Tables Games: https://timestables.hearthandwit.com/
- Printable worksheets: https://worksheets.hearthandwit.com/
- Flip Wits: https://flipwits.hearthandwit.com/

## DNS

The domain's DNS is at Squarespace. The apex has four A records pointing at GitHub Pages and `www` is a CNAME to `amceachin-code.github.io`; the three app subdomains are CNAMEs to the same host. The MX, SPF, and DKIM records carry the company email and must stay as they are.

## The logo

The logo is four rounded tiles: a flame for the hearth, a times sign for math, a die showing five for games, and a brain for thinking. The brain is a side view in cream lines, with interlocking folds and a ring of short "idea" rays around it. The name sits beside it in rounded lowercase lettering with an ember-colored ampersand. The design came from a Claude design canvas (https://claude.ai/artifact/UZc7dp4b7V5o7L8tVmPri6, direction G, "Game tiles").

- `logo.svg` is the full mark. It is used in the top bar of both pages and in the hero.
- `favicon.svg` is a simpler version of the same tiles for a browser tab: a solid cream brain with one groove and fewer, thicker rays, a heavier times sign and pips. The folds of the full brain turn to noise at tab size.
- `fonts/fredoka-600-latin.woff2` is the lettering font, Fredoka, in one weight and the latin subset. `fonts/OFL.txt` is its SIL Open Font License. The font is served from the site itself, so the page still makes no outside requests. The name in the top bar (`.brand`) and the hero heading (`.wordmark`) use it, and so do the numerals on the drawing of Flip Wits' screen (see below).

The name is written "Hearth & Wit" in the markup and shown lowercase by CSS, so screen readers and copied text keep the proper name.

## The app phones

"The apps" section shows each app as a phone with its real first screen, so a visitor sees what they will get: a screenshot for Math Hound, and a drawing for the other two. The design is option G, "Phones, real screens", from a Claude design canvas.

- Math Hound (the iPhone and iPad app of Times Tables Games; this section had the website's name until 2026-11-17): a screenshot of the app's first screen, Leo home, with the dog and a house for each side. See "Math Hound's screenshot" below.
- Printable worksheets: the worksheet form in its answer-key red, with a printed sheet of stacked 4 times problems sliding out under the Print worksheet button.
- Flip Wits: an iPhone held sideways on its turn screen (the number 42 to guess), on a pale disc with two turning arcs.

Under each phone are the app's mark (inline SVG in `index.html`), its name, the description, an Open button in the app's color, and the small links.

The worksheets and Flip Wits screens are drawings in HTML and CSS (the `.ws-` and `.fw-` classes in `style.css`), not screenshots. They copy the live screens by hand, so when an app's first screen changes, redraw its phone here. Each drawing is one element with `role="img"` and an `aria-label` that describes it, so a screen reader reads the label and not the tiny screen text. The parts inside it carry `aria-hidden="true"` as well, because Chromium does not hide the children of a `role="img"` element on its own; keep that on any part added to a drawing. If a drawing changes, update its label too. Every real link sits outside the drawings.

### Math Hound's screenshot

`apps/math-hound-home.png` is a real screenshot of the app's home screen, 696 by 1513 pixels (three times the 232 pixel glass of the phone on the page). It is never edited by hand. A script in the times-tables-games repository takes it from the iOS Simulator and writes it here:

```
node tools/site-screenshot.js <path to this repository>
```

That repository's `WORKFLOW.md` ("The company site's picture") makes this part of the work there: any pull request that changes how the app's home screen looks retakes the picture and opens a pull request here with it. In that pull request:

- Raise the `?v=` tag on the `<img>` in `index.html`, so browsers fetch the new picture.
- Update the `alt` text if what the screen shows has changed in a way a blind visitor should hear about.
- If the script prints a new size, set the `<img>`'s `width` and `height` to it.

The picture is a real `<img>` with its own `alt`, so its phone has no `role="img"`. The glass crops the last 12 pixels of the picture's height (`object-fit: cover`, held to the top), and the camera island is drawn over the status bar by `.mh::before`. The section's Open button still goes to the website, Times Tables Games, until the app is in the App Store; an empty `<span id="times-tables-games">` keeps old links to the section's first name working.

The fonts are served from the site, never from Google:

- `fonts/andika-400.woff2` and `fonts/andika-700.woff2` are Andika, the typeface of Times Tables Games, copied from the `fonts/` folder of the times-tables-games repository, with its license in `fonts/OFL-Andika.txt`. The worksheets screen uses it (Math Hound's screen did too while it was a drawing). A browser fetches a weight only when the page uses it, so today only the bold one loads.
- `fonts/atkinson-hyperlegible-400.woff2` and `fonts/atkinson-hyperlegible-700.woff2` are Atkinson Hyperlegible, Math Hound's UI face, copied from the times-tables-games repository, with its license in `fonts/OFL-AtkinsonHyperlegible.txt`. In the redesign's design system it is Math Hound's body face (`--mh-font-body`), and the frame uses Figtree (see below); the live pages do not use it yet.
- Flip Wits' rounded numerals use the site's Fredoka. The design drew them in a heavier rounded face (Nunito), but the site serves only Fredoka 600, so the drawing is set at 600 to avoid a faked bold.
- The small screen text uses the page's system sans.

Three phones sit in a row on a wide screen. At 1020 pixels and narrower they stack one per row, each held to a 480 pixel column.

## The redesign's design system

The site is being redesigned as the home of a family brand. `PROJECTPLAN.md` is the plan. Step 1 made a design system for the new pages, and step 4.0 brought it in line with the owner's choice (decision D7, 2026-12-06):

- `tokens.css` holds every color, type role, size, space, radius, and duration. The frame is a quiet studio on warm paper, with the logo's ember as the accent.
- `components.css` builds the parts from those tokens: flat pill buttons, the doors, the product tile, the paper card, and Math Hound's sign board.
- `DESIGN.md` documents the tokens and each component, with its states and accessibility notes.

The redesigned pages will use these files. The live `index.html` and `404.html` do not load them yet; they still use `style.css`, so the site looks the same until step 4.1.

Step 4.0 is done (pull request #6). The frame now uses Cornice's Bricolage Grotesque and Figtree, thin lines, soft card shadows, and flat round buttons that turn a deep shade on hover. Fredoka, Andika, the ink edge, the lip, and Math Hound's corners moved to `--mh-*` tokens, and only Math Hound's sign board uses them. The doors stack on a phone and stand three across when there is room. At the owner's word, the Math Hound door has no line beside Leo. Tiles have a fixed 260 px picture.

The font files are in `fonts/`, served from the site:

- `fonts/bricolage-grotesque-700.woff2`, with its license in `fonts/OFL-BricolageGrotesque.txt`.
- `fonts/figtree-400.woff2`, `fonts/figtree-600.woff2`, and `fonts/figtree-700.woff2`, with their license in `fonts/OFL-Figtree.txt`.

Two tests hold the rules. `tests/tokens.test.js` checks the contrast of every text pair, the type roles, the deep shades, the font licenses, and that fonts come only from the site's `fonts/` folder. `tests/components.test.js` checks that the components use no raw colors, that Math Hound's tokens stay on its sign board, that buttons are flat, and that every pressable part is at least 44 px tall. Run them with Node, no install needed (38 tests pass):

```
node --test tests/*.test.js
```

## Math Hound's art for the redesign

`art/math-hound/` holds the app's own drawings for the redesigned pages. Nothing in it is edited by hand: `node tools/site-art.js <path to this repository>`, run from the times-tables-games repository (issue #331), writes all of it.

- `tree.svg`, `fence.svg`, `cloud.svg`, `flowers.svg`, `bush.svg`, `hills.svg`: drawings from the app's `ios/look/look-art.js`, unchanged but for the SVG namespace.
- `street.png` (Home on a big iPad held sideways, 2732 by 2048), `home-phone.png` (Home on an iPhone, 696 by 1513, the live picture's size), `leo.png`, and `house-plus.png`, `house-times.png`, `house-div.png` (Leo and each house on a clear background): Home in the app's 2.1 look, rendered in headless Chromium with nothing saved, so the dog is Leo.

The live page does not use these yet, and `apps/math-hound-home.png` stays the 2.0 picture until the 2.1 look is in the App Store. times-tables-games' `WORKFLOW.md` asks any pull request that changes the look's houses, Leo, trees, or colors to rerun the tool.

## The design rounds

`design/round-1/` to `design/round-4/` hold the source and screenshots of step 3's four design rounds. Each was a clickable prototype in one private claude.ai artifact (https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL), built in React and Vite only for choosing. None of it ships, and no page loads these files. They are public all the same, because GitHub Pages serves the whole repository. Each folder's `README.md` says how to rebuild it, and `PROJECTPLAN.md` holds every round, its gates, and its critique.

The owner picked round 4's I, split doors, on round 3's E, the quiet studio frame (D7). Each door is a white card with a picture panel in that app's own look.

## Changing the stylesheet

GitHub Pages lets browsers cache files for ten minutes, so a page change and a stylesheet change can arrive apart. When `style.css`, `favicon.svg`, or `logo.svg` changes, bump the `?v=` tag everywhere that file is linked in `index.html` and `404.html` so both pages load the new file at once. `logo.svg` is linked twice in `index.html`, in the top bar and in the hero.

## Checking a change

Open `index.html` in a browser, or serve the folder with `python3 -m http.server`. Every link on the page should answer 200:

```
grep -o 'href="https://[^"]*"' index.html | cut -d'"' -f2 | sort -u | xargs -I{} curl -s -o /dev/null -w "%{http_code} {}\n" {}
```
