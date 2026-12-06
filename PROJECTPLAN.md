# Hearth & Wit site redesign

Status: draft, 2026-12-06. The owner answered D1 to D4 the same day (see "Decisions"); the plan waits on their approval. Nothing in it is built yet.

## Goal

Turn hearthandwit.com from a page of three app cards into the home of a small family brand: wholesome things to do together, at the table and outside. It should:

1. Carry Math Hound's new look (the full-screen street of version 2.1: the houses, Leo, the sky, the sign boards) instead of the old Ruby screenshot.
2. Bring in Cornice, the 3D ski map app, as the brand's outdoor app.
3. Sell the 3D-printed Math Hound clicker toys (Leo's House, Leo's Walk, the Collar Tag, Park Path, Up and Away).
4. Keep what the site is now: plain HTML and CSS on GitHub Pages, no build step, no outside requests from our own pages, and the App Store support page for every app.

## What exists today

| Piece | Where | State |
|---|---|---|
| The site | `hearthandwit-site/` (this repo), one `index.html`, `style.css`, `logo.svg`, `favicon.svg`, fonts | Live. Hero with the philosophy, three app phones (Math Hound, worksheets, Flip Wits), Support, footer |
| Math Hound's new look | `times-tables-games/ios/look/` (`look-art.js` draws the street, houses, trees, hills, Leo's map; `look.css` the parts) | In the iOS app from 2.1 only, never on the website. Drawn by code, so there are no image files yet |
| Math Hound's picture on the site | `apps/math-hound-home.png`, taken by `times-tables-games/tools/site-screenshot.js` | Stale: still the 2.0 Ruby home screen |
| Cornice | `mammoth-3d/ios/` (the app), `mammoth-3d/web/` (the website "Mammoth 3D" on Railway) | TestFlight with a public link (build 12 public, build 14 to friends). Not in the App Store. Says it is unofficial and not connected with Mammoth Mountain |
| Clickers | `times-tables-games/docs/clicker/` (models, print plans, mock-ups in `out/*.png`) | Printed on the owner's Bambu P2S. Seven designs. Nothing sold yet |

## The design system audit (design-system skill)

### Summary

Three products, three looks, and one shared thread nobody planned: the ember orange. The site's ampersand is `#c2481a`, Cornice's accent is `#c2481f`, and both sit on warm paper in their best moments. Math Hound's look is the richest system of the three and the one families will recognize.

### Token coverage

| Category | Site (`style.css`) | Math Hound look | Cornice (`web/src/style.css`) |
|---|---|---|---|
| Color | 17 custom properties, but about 25 raw hex values outside them; cool slate and navy (`--accent #1e3a5f`) | Named constants in `look-art.js`: ink `#17202b` on every built edge, tree `#2f8a4c`, grass `#9fd196`, hedge `#5fa657`, wood `#a9784f`, yellow `#f5c13e`, times blue `#2c5ba6`, division purple `#6a4fa3`, sky from `look.css` | Full token set: page `#fff9f3`, ink `#1e2733`, accent `#c2481f`, route yellow `#ffd23f`, line `#eadfd3` |
| Type | Inter or system sans for text, Fredoka 600 for the name, Andika for one drawing; 20 different font sizes (most of them the 7 to 11 px text inside the phone drawings) | Andika for numbers and headings, Atkinson Hyperlegible for UI | System sans |
| Radius | 10 different values (2 to 40 px, plus 999 and 50%) | Big soft rounds on boards and buttons, dark edge, flat drop "lip" under pressable things | Card radii |
| Breakpoints | 1020, 760, 340 px | Scales with the window (`--s`) | 720 px |

### Components Math Hound already has

The look's parts (`ios/README.md`, "The look's parts") are a ready vocabulary for a family brand: the **sign board** on two posts (`look-board`, `look-sign`), the **press** key with its lip (`look-press`), the **round button** with a tag under it (`look-round`, `look-tag`), and **paper** cards (`look-paper`). The site's colored buttons with a darker lip already copy the press key, so this is a short step.

### Priority actions

1. One token file for the brand (`tokens.css`): Math Hound's ink and flat palette, the shared ember, warm paper from Cornice. Retire the slate and navy.
2. Three type roles instead of twenty sizes: Fredoka for the name and big headings, Andika for headings and numbers in the Math Hound style, Atkinson Hyperlegible for body text (already the app's UI face and made for readers who struggle). All served from the site. Inter goes (the artifacts skill also flags it as the generic default).
3. Four components, documented in `DESIGN.md` with states and accessibility notes: sign board, press button, product tile, paper card. One radius scale and one spacing scale.

## The critique of today's page (design-critique skill)

Screenshots: `hw-desk.png` and `hw-phone.png` (current site) and `home-ipad.png` (Math Hound 2.1 Home, rendered headless from a 2.1 build of the site), in the session scratchpad. Retake them before the design round.

**Overall.** Clean, honest, and accessible, but it reads as a software company's page, not a family's. The biggest opportunity is the art: Math Hound's street is warm and instantly readable, and the page shows none of it.

| Finding | Severity | Recommendation |
|---|---|---|
| The hero's main button is "Email support". The first thing a visitor is asked to do is report a problem | High | Lead with what to do together; move support to its own page and the footer |
| Math Hound's phone shows the old Ruby screen; the street look is not on the web at all | High | Use the 2.1 art (see step 2) |
| Only one shape of thing fits: an app in a phone. Nowhere for an outdoor app's map or a toy you hold | High | Product tiles that can hold a screen, a map, or a photo of a print |
| The name appears twice at the top (bar and hero), and the four logo tiles compete with the heading | Medium | One wordmark in the bar; the hero becomes a scene |
| The philosophy is two dense paragraphs above the products | Medium | Short promises (no ads, nothing to chase, play together) as a strip; the full text on an About section |
| Three phone treatments (portrait screenshot, portrait drawing with paper, a sideways phone on a disc) | Medium | One frame style per kind of product |
| Cool slate and navy against a name about a hearth | Medium | Warm paper ground, ink edges, ember accent |
| Three button colors with no system (yellow, red, black, each with its own lip) | Low | Keep each product's color, inside one press-button component |

**What works and stays:** the logo, the no-ads and no-tracking promises, no outside requests, the skip link, focus rings, reduced-motion handling, contrast of at least 6.9 to 1, and real screens rather than marketing mock-ups.

## The proposal

### Sitemap

| Page | What is on it |
|---|---|
| `/` Home | A neighborhood scene drawn in Math Hound's style: a street of places, one per kind of thing to do. Under it, three themes with their products, the promises strip, and a short About |
| `/math-hound/` | The app's page: the 2.1 street, what a child does, what a grown-up sees, App Store and website buttons, and "Hold it in your hand" linking to the clickers |
| `/cornice/` | The ski map: the app icon, two or three real screens, TestFlight or App Store button, the unofficial line |
| `/clickers/` | The shop: each design with photos, colors, price, and a Buy button |
| `/support/` | Questions and email, one block per app, links to each privacy page |
| Worksheets | Stays as a tile linking to its own subdomain (no page of its own here) |

Flip Wits leaves the site (D4). Its own site at flipwits.hearthandwit.com is not touched by this plan.

### The three themes (the "wholesome family activities" frame)

| Theme | Products today | Room later |
|---|---|---|
| Learn together | Math Hound, printable worksheets | More games |
| Get outside | Cornice | Other outdoor apps |
| Make and hold | The clickers | Other prints |

Products only (D2): no written activity ideas, and no empty slot held for them.

### The home scene

One street, drawn with `look-art.js`'s own house, tree, hill, and colors so it is plainly the same world as Math Hound: Leo's house (Math Hound), a snowy mountain behind the far end of the street with a lift line (Cornice), a workshop with a little window display of clickers (the shop), and a porch with a family at a table with a printed sheet (worksheets). Each place has a sign board that is a real link. On a phone it becomes a vertical walk down the street. With Less motion, nothing moves; otherwise Leo can trot once across on load and stop.

This is the direction to prototype first. A second, quieter direction (a warm paper page with product tiles and the street only as a banner) is drawn alongside it so the choice is real.

### How the site sells clickers (D1: Etsy)

An Etsy shop does the money: checkout, card data, sales tax (Etsy collects and remits it in most US states), and shipping labels. The site shows each design and links its Buy button to the Etsy listing. A plain link makes no request until it is pressed, so our pages keep their no-outside-requests rule.

What Etsy brings with it:

- **Etsy's rules for 3D prints.** Items the seller designed and printed count as "made by" the seller, which these are. Each listing must say so, and Etsy's own children's product and safety rules apply on top of the law (see the risks below).
- **Fees.** A listing fee per item and a cut of each sale, plus payment processing. Prices (D6) should allow for them.
- **The shop's name and look.** The Etsy shop should be called Hearth and Wit and use the logo and the same product photos, so a visitor who clicks Buy knows they are in the right place.
- **No subdomain.** The shop lives at its Etsy address; `shop.hearthandwit.com` and its DNS change drop out of the plan.

### Risks and things the owner must know before selling

- **Assumption, needs the owner's check: the clickers count as children's products under US law.** They carry Math Hound's dog and math signs and the site is for families, so the CPSC would likely treat them as made for children 12 and under. That brings third-party lab testing, a Children's Product Certificate, permanent tracking labels, and small-parts rules (the keycaps and switches are choking-size for under 3). Evidence: the designs and the brand; not yet checked with anyone. Options: test and certify; or sell them as desk toys for grown-ups and older kids (13+) with that labeling; or hold the shop until it is settled. This plan does not decide it.
- **The privacy promise changes.** Today the page says nothing is collected. The apps still collect nothing, but buying a clicker gives Etsy, and through Etsy the owner, a name and address to ship to. The words must say so plainly and point to Etsy's privacy policy.
- **Cornice and Mammoth.** Cornice is mainly a map of Mammoth Mountain. The site should lead with "Cornice: 3D Ski Maps", keep the "not connected with or approved by any resort" line, and use no resort logos (decision D3).
- **What is not in the App Store yet.** Math Hound 2.0 waits at Apple; Cornice is on TestFlight. Buttons must say what is true on the day ("Join the TestFlight", "Play on the website") and change when each is listed.
- **The 2.1 look is iOS only.** The site may show it as pictures of the app, but the Math Hound website keeps its own look (owner's decision). The page must not suggest the website looks like the app.

## Open decisions

| # | Decision | Recommendation |
|---|---|---|
| D1 | How to sell | Answered: Etsy |
| D2 | "Outdoor activities and so on" | Answered: products only |
| D3 | How Cornice is named and described | Answered: "Cornice: 3D Ski Maps" |
| D4 | Which apps stay | Answered: Math Hound and worksheets; Flip Wits leaves |
| D5 | The children's product question above | Owner decides before the shop goes live; the rest of the site does not wait on it |
| D6 | Prices, colors offered, and who prints and ships | Owner |

## Steps in detail

Each step names its files and the check that says it is done. Work goes in pull requests on this repo (and one on times-tables-games for the art tool). Nothing is pushed or merged without the owner's yes.

### Step 0. Decisions

- 0.1 The owner answers D1 to D4. Done 2026-12-06. D5 and D6 wait until step 5.

### Step 1. Design system (design-system skill, "extend")

Done 2026-12-06 on branch `redesign-1-design-system`, not yet committed: `tokens.css`, `components.css`, `DESIGN.md`, `tests/tokens.test.js` (25 checks pass), Atkinson Hyperlegible in `fonts/`.

- 1.1 Write `tokens.css`: color (ink, paper, ember, the product colors (Math Hound, worksheets, Cornice, clickers), Math Hound's flat palette), type roles, a spacing scale, a radius scale, the lip shadow, motion durations. **Check:** every color pair used for text meets 4.5 to 1 (6.9 to 1 to match today's bar), computed by a script and listed in `DESIGN.md`.
- 1.2 Add Atkinson Hyperlegible (regular and bold, latin subset, OFL) to `fonts/`, copied from times-tables-games. Drop Inter. **Check:** no font request leaves the site's host.
- 1.3 Write `DESIGN.md`: the four components (sign board, press button, product tile, paper card) in the skill's "Document" format, with states, keyboard, and screen reader notes. **Check:** each component has default, hover, focus, active, and forced-colors states described.

### Step 2. Art from Math Hound (times-tables-games repo)

Done 2026-12-06 (times-tables-games issue #331, branch `331-site-art`; this repo's branch `redesign-2-math-hound-art`), not yet committed. `tools/site-art.js` writes `art/math-hound/`: six SVG files straight from `look-art.js` (tree, fence, cloud, flowers, bush, hills) and, from a 2.1 build in headless Chromium with nothing saved (so the dog is Leo in his first coat), `street.png` (2732 by 2048), `home-phone.png` (696 by 1513), `leo.png`, and `house-plus.png`, `house-times.png`, `house-div.png` on clear backgrounds. 220 KB in all.

Changed from the steps below: the live page's `apps/math-hound-home.png` is not retaken. The 2.1 look is not in the App Store yet, and times-tables-games' WORKFLOW.md says the site never shows a screen the app does not have, so the redesign uses `art/math-hound/home-phone.png` and the live page keeps its picture until then. The SVGs are checked byte for byte against `look-art.js` by a test rather than by opening them in Safari.

- 2.1 Write `tools/site-art.js` there: it loads `ios/look/look-art.js` in Node or headless Chromium and writes standalone SVG files (house in each side color, tree, hill, Leo standing and trotting, sign board, the street) into this repo's `art/`. Same pattern as `site-screenshot.js`: the files are never edited by hand. **Check:** a test in times-tables-games compares the SVGs to the drawing functions' output; the SVGs open in Safari.
- 2.2 Retake `apps/math-hound-home.png` from a 2.1 build (the headless render worked on 2026-12-06 with `buildIOS(..., { version: "2.1.0", plusMinus: true })`), or from the Simulator with `site-screenshot.js` once it builds 2.1. **Check:** the picture shows the three houses and Leo, and its `alt` says so.
- 2.3 Add the rule to times-tables-games' `WORKFLOW.md`, "The company site's picture": a change to the look's houses, Leo, or colors reruns `site-art.js`. **Check:** the line is there.

### Step 3. Design round (web-artifacts-builder, then design-critique)

- 3.1 Build two clickable prototypes as one artifact with web-artifacts-builder: A, the street scene home; B, warm paper with product tiles. Both use the real SVGs from step 2, the real clicker mock-ups from `docs/clicker/out/`, Cornice's icon, and the tokens from step 1. Desktop and phone frames side by side. Bundle with `vite build` and inline the output (the skill's bundle script fails under pnpm 12). **Check:** the artifact opens at both widths with no console errors.
- 3.2 Run design-critique on both and put the findings in this file. **Check:** a critique table per direction.
- 3.3 The owner picks one, or asks for a second round (two rounds is normal here). **Check:** choice recorded.

The prototype is for choosing only. React and Tailwind never ship: the site stays hand-written HTML and CSS.

### Step 4. Build the pages

- 4.1 Home: the scene (or tiles), the three themes, the promises strip, About. **Check:** headless Chromium at 1280, 768, 390 and 320: no sideways overflow, H1 then H2s in order, one header, nav, main, footer; skip link first in Tab order.
- 4.2 `/math-hound/` with the 2.1 picture and the clickers link; keep `#math-hound` and `#times-tables-games` anchors on Home working by linking them on. **Check:** old anchors land on the right content.
- 4.3 `/cornice/`: icon from `mammoth-3d/design/icon-ideas/groomed/`, two or three screens from the Simulator, TestFlight link, unofficial line. The web map's link goes to cornice.hearthandwit.com (the owner's choice, 2026-12-06, from the ski map session), live and checked 2026-12-06 (HTTPS, 200). Link the map at https://cornice.hearthandwit.com/ and its privacy page at https://cornice.hearthandwit.com/privacy/. This site adds no page or redirect at that name. **Check:** the owner reads the words.
- 4.4 `/clickers/`: one tile per design with photos (real prints, not only renders, before launch), price, colors, Buy link. Until the Etsy listings are up, the button reads "Coming soon" and links to email. **Check:** no request to etsy.com on page load (network log).
- 4.5 `/support/` and the footer: support address, one block per app, privacy links, and a line that orders, returns, and the buyer's address are handled through Etsy under Etsy's privacy policy. **Check:** every link answers 200 (the README's curl line).
- 4.6 Update `404.html` to the new look and raise every `?v=` tag. **Check:** both pages load the new stylesheet together.

### Step 5. The Etsy shop (after D5, D6)

- 5.1 The owner opens the Etsy shop "Hearth and Wit", accepts Etsy's terms, and enters bank and tax details themselves. **Check:** the shop page loads.
- 5.2 One listing per design: real photos of printed clickers, colors, the "made by" and 3D-printed disclosure, age labeling per D5, shipping profile, processing time. Drafts can be written here for the owner to paste. **Check:** each listing previews correctly in Etsy.
- 5.3 Switch the Buy buttons from "Coming soon" to the listing links. **Check:** each button opens the right listing.

### Step 6. Checks before going live

- 6.1 Safari on the owner's iPad and iPhone (the families and the pilot use iPads), with VoiceOver and Larger Text. **Check:** a short log in `PROGRESS.md`.
- 6.2 Contrast script, forced colors, reduced motion, and 200% text. axe-core is not installed; downloading it needs the owner's OK. **Check:** results in `PROGRESS.md`.
- 6.3 The App Store support URL still answers and still names each app. **Check:** Math Hound's and Cornice's support links open the right section.

### Step 7. Ship

- 7.1 One pull request per step from 4 on, each merged on the owner's yes; GitHub Pages publishes from `main`. **Check:** the live site shows the change (allow for the ten-minute cache).
- 7.2 README and PROGRESS updated by background agents at the end. **Check:** both describe the new pages, the art tool, the Etsy shop, and Flip Wits leaving the page.

## Decisions

- D1, 2026-12-06: sell the clickers on Etsy, with product pages on this site linking to the listings.
- D2, 2026-12-06: products only. No written activity ideas.
- D3, 2026-12-06: "Cornice: 3D Ski Maps", resorts named only in the description, the unofficial line kept.
- D4, 2026-12-06: Math Hound and printable worksheets stay. Flip Wits leaves the company page.
