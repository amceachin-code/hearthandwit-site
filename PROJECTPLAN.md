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
| D5 | The children's product question above | Answered 2026-12-06: hold. No listing goes live until the owner has checked the rules (the CPSC's Small Business Ombudsman, and its small batch manufacturer registration, or a lawyer). Listings may be drafted meanwhile. |
| D6 | Prices, colors offered, and who prints and ships | Partly answered 2026-12-06: the owner prints on the Bambu P2S and ships from home. Prices come from a cost sheet (parts, postage, Etsy's fees per design), kept private and out of this public repository. Prices and colors are still open. |
| D8 | Skiing on the company site | Answered 2026-12-06: Cornice leaves hearthandwit.com for now (a peer's suggestion, the owner agreed). The Get outside door, section, and nav link go; the page keeps two doors, Learn together and Make and hold. Cornice's own site and TestFlight are untouched. |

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

Done 2026-12-06 after four rounds (branch `redesign-3-directions`, not yet committed): the owner picked round 4's I, split doors on E's quiet studio frame (D7). The rounds, their gates and critiques follow; the choice and what it changes are at the end.

#### Round 1 (2026-12-06)

The artifact: https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL (private to the owner). A bar at its top switches between the two directions and between a desktop window and a phone. Both use `tokens.css`, `components.css`, the art from step 2, Cornice's icon and a real screenshot, and the clicker renders from times-tables-games `docs/clicker/out/`. Below the hero both directions share the same theme sections and tiles, so the comparison is the top of the page. Source and screenshots: `design/round-1/`. Built with web-artifacts-builder's project (React and Vite); its bundle script fails under pnpm 12, so it is `vite build` then `inline.cjs`. Checked in headless Chromium at 1280 and 390: no console errors, no sideways overflow.

**A. The street.** The hero is a scene in Math Hound's world: the H1 on a sign board on posts, then three places on one street, each with a sign that links: Leo's times house (Learn together), a snowy mountain with a chairlift (Get outside), and a workshop with clickers in its window (Make and hold). Leo on the road, hills, trees, fence, flowers.

**B. Warm tiles.** Warm paper, the H1 and a lead paragraph on the left with two press buttons, the whole Math Hound street as a framed picture on the right, then a row of three theme signs.

#### Critique, round 1 (design-critique skill)

**A. The street**

*Overall.* In the first second it is plainly Math Hound's world: warm, readable to a child, and every sign is a door. It is the more distinctive of the two. Its risk is that the whole brand reads as a children's game.

| Finding | Severity | Recommendation |
|---|---|---|
| Grown-ups are the buyers of a ski map and of clickers on Etsy, and a street of cartoon houses says "for kids" about all of it | High | Keep the scene, but let the Cornice and clicker places look like their own products (Cornice's moss and cream, real clicker photos) |
| Tall: about 740 px on a desktop before the promises, and on a phone about 1,450 px of signs and drawings before the first product or button | Medium | Shorten the scene to one band (about 420 px), no subtitle board; on a phone, a sideways street or three small places in a row |
| Five boards compete at the top (H1 board, subtitle board, three place signs), and the three signs repeat the nav | Medium | Drop the subtitle board; let the H1 stand on the sky without a board, or keep the board and drop the posts |
| The mountain and the workshop are drawn by me in the app's manner but are not the app's art; the workshop window holds print-plan renders that read as icons | Medium | For the real page, draw both in `look-art.js`'s own shapes (or have them drawn), and put photos of prints in the window |
| Only one house from the app is used, so Math Hound's three sides are not shown here | Low | Fine for the hero; the Math Hound tile shows the three houses |

*What works:* every link is a real sign with words; the decoration has empty `alt`; the page needs no motion; on a phone it stacks with no overflow; contrast holds everywhere.

**B. Warm tiles**

*Overall.* Reads as a careful small company that respects grown-ups, with Math Hound's street as proof of the craft. Faster to act: two buttons are above the fold on a desktop and close to it on a phone.

| Finding | Severity | Recommendation |
|---|---|---|
| The hero shows only Math Hound, so the "family of things" idea (a map, a toy) is not seen until scrolling | Medium | Put a small Cornice phone and a clicker beside or over the street picture, or make the picture a strip of all three |
| Title left, picture right is the most common hero there is | Medium | Accept for clarity, or take A's street as the picture |
| The H1 runs five lines on a phone | Medium | Shorter headline ("Things to do together."), with the rest in the lead |
| The theme signs repeat the nav | Low | Drop them, or make them the nav on a phone |

**Shared (the tiles both directions use)**

| Finding | Severity | Recommendation |
|---|---|---|
| Four grey "Coming soon" buttons in a row read as a wall of disabled things | Medium | One line under the heading, "Opening on Etsy soon", and no button until the listings are live |
| The Collar Tag picture is wide, so its art band is shorter than its neighbours' and the row looks uneven | Low | Fixed art height for print tiles, or a square crop of one face |
| The Cornice tile's dark moss band is the heaviest thing on the page | Low | A lighter tint of moss behind the phone, moss kept for the button |
| The Cornice screenshot names Mammoth's runs and lodges; D3 says resorts are named only in the description | Low | Owner's call: fine as a real screen, or use a screen with the trail map style and fewer names |
| The clicker pictures are renders on the print plans' grey | Medium (before launch) | Photos of real prints, as planned |

#### Recommendation

A hybrid: B's structure and fast path to the products, with a short version of A's street as the hero band (one street, three places, the H1 above it on the sky, no subtitle board), and the mountain and workshop drawn in the app's shapes. If the owner sees the brand mainly as for children and their families, A with the fixes above; if mainly as for parents, B.

#### Owner, after round 1

"Both options have pros and cons, but neither works well on a phone. I want a second round." (2026-12-06)

#### Round 2 (2026-12-06): phone first

Same artifact, new version. This round starts from a 390 by 664 phone window (an iPhone's height less Safari's bars) and widens from there; round 1 was drawn on a desktop and squeezed. Source and screenshots: `design/round-2/`. The phone frame is now the prototype's default.

**Gates**, measured by `design/round-2/shots.cjs` in headless Chromium:

| Gate | C | D |
|---|---|---|
| H1 and all three theme entry points fully in view on 390 by 664 | H1 yes; 1 of 3 places (the second peeks in) | Yes, at 390 and at 320 |
| Page at most 4,500 px tall at 390 (round 1: about 7,700) | 3,353 px | 3,413 px |
| No sideways page scroll at 320 or 390 | Pass | Pass |
| Every control at least 44 by 44 px (links inside running text excepted) | Pass | Pass |
| No console errors | Pass | Pass |

**C. Swipe the street.** A short H1 ("Things to do together") and a one-line lead on the sky, then the street as three cards you swipe sideways: Leo's times house, the mountain, the workshop, each with its sign under the road. Previous and Next buttons and the arrow keys move it too. On a desktop the three cards stand side by side as one street.

**D. Three doors.** A thin band of the real Math Hound street (houses, road, Leo) under the top bar, the H1 and lead, then three big rows like a list in an app: a small picture on the theme's color, the theme's name, what is in it, a chevron. On a desktop the rows become three columns.

**Shared changes from round 1:** the top bar keeps only Support on a phone (the themes are in the hero); every tile picture has one fixed height (170 px on a phone); the Cornice picture sits on a light moss tint; the four "Coming soon" buttons are gone, replaced by one bold "Opening on Etsy soon." in the lead; the clickers swipe on a phone; the promises are a short list, not three cards.

#### Critique, round 2 (design-critique skill)

**C. Swipe the street**

*Overall.* Keeps what people liked in A (the street is the brand) at a third of the height. The swipe is natural on a phone, but only one theme shows at a time.

| Finding | Severity | Recommendation |
|---|---|---|
| Only Learn together is in the first screen; Get outside and Make and hold are behind a swipe many people never make | High | Accept only if the owner is happy for Math Hound to lead; else D |
| A sideways scroller inside a page is easy to miss with VoiceOver and with a keyboard (it is one stop, then arrows) | Medium | Keep the labeled region and the buttons; on the real page, also link the three themes in the footer |
| The mountain and workshop are still my drawings, not the app's art | Medium | Draw them in `look-art.js`'s shapes before step 4 |
| On a desktop the three cards read well, and the street looks like one place | Positive | Keep for desktop either way |

**D. Three doors**

*Overall.* The fastest page: every theme is one tap from the first screen, at 320 too. The banner keeps Math Hound's warmth without the height. It reads more like an app than a storybook.

| Finding | Severity | Recommendation |
|---|---|---|
| The banner is only the Math Hound street, so the brand still leans on one product at first sight | Medium | Fine if Math Hound is the flagship; the door pictures carry Cornice and the clickers |
| Door pictures are small (64 px; 52 px at 320); the clicker render reads as an icon | Low | Photos of prints, cropped tight, before launch |
| On a desktop three short doors under a tall banner leave the doors looking like buttons rather than places | Low | On desktop use C's three street cards; on a phone, D's doors |
| Very clear: big targets, a chevron that says "go", words that say what is inside | Positive | Keep |

**Shared**

| Finding | Severity | Recommendation |
|---|---|---|
| The sections below the hero are still about 2,700 px on a phone: five tiles one under another | Medium | Accept for now (each tile is one product); later, a Math Hound tile with the worksheets as a link inside it would save about 400 px |
| The clicker cards show a render, a name and one line; no price or link yet | Low (until D5, D6) | Price and an Etsy link per card when the shop opens |

#### Recommendation, round 2

D on a phone, and C's street cards on a desktop. They share the same three themes, words and links, so this is one page with a phone layout and a desktop layout, not a hybrid of two designs. If the owner wants the street to be the first thing on a phone too, C, accepting that two themes are a swipe away.

#### Owner, after round 2

"The animation for the math game is fine. I worry that the website itself is too childish in animation and design to have the cornice app on the homepage. Show a few options that strike a balance keeping the spirit of each app, while being more inclusive for the full website." (2026-12-06)

#### Round 3 (2026-12-06): for the whole family

Same artifact, new version. What made rounds 1 and 2 read as childish is not the colors (Cornice already uses the site's paper `#fff9f3`, ink, line, and ember) but four things borrowed from Math Hound for the whole site: the rounded type (Fredoka, Andika), the thick ink edge on everything, the lip under every button, and the cartoon street as the hero. Each option below changes those for the company frame and keeps them only where Math Hound itself is shown. None moves anything on its own: a card lifts 2 px on hover, and under reduced motion nothing moves. Source and screenshots: `design/round-3/`.

**E. Quiet studio.** The company speaks in Cornice's type (Bricolage Grotesque headings, Figtree body), thin lines, soft card shadows, round flat buttons, no drawings. The hero is the headline and three rows, each with a real picture: Math Hound's street, Cornice's 3D map, a clicker. Math Hound's look lives only inside its pictures.

**F. A room for each.** A neutral frame (Atkinson Hyperlegible, thin lines, flat buttons; the name keeps its rounded Fredoka). The hero's three doors are each dressed as their app: Math Hound's yellow with an ink edge, a lip and Leo; Cornice's moss with cream contour lines; the workshop's blue with a print. Below, each product's section is a full-width room in its own look: Math Hound's street and sky with its ink edges and lips, Cornice's moss tint with contour lines and its own type, the workshop's blue grid paper.

**G. Field guide.** Like a printed guide: a serif headline (the system's serif, so no download), Atkinson for the words, thin ink lines, small corners, line drawings of a house, a mountain and a clicker. The hero's three places are stops on one dashed trail (down the side on a phone, across on a desktop). Cornice's contour lines are a faint mark behind its section; Leo appears only in Math Hound's own picture.

**Gates** (`design/round-3/shots.cjs`):

| Gate | E | F | G |
|---|---|---|---|
| H1 and all three themes fully in view on 390 by 664, and at 320 | Pass | Pass | Pass |
| Page at most 4,500 px tall at 390 | 3,440 px | 3,744 px | 3,480 px |
| No sideways page scroll at 320 or 390 | Pass | Pass | Pass |
| Every control at least 44 by 44 px (links inside running text excepted) | Pass | Pass | Pass |
| No console errors | Pass | Pass | Pass |

#### Critique, round 3 (design-critique skill)

**E. Quiet studio**

*Overall.* The most grown-up and the most like a real small company: a parent who skis would trust it, and the real screens prove the products exist. It is also the plainest; the warmth comes only from the pictures.

| Finding | Severity | Recommendation |
|---|---|---|
| With the drawings gone, the brand's personality is mostly the pictures; without good photos of prints, the clicker row is weak | Medium | Photos of real prints are now a must before launch, not a nice-to-have |
| It borrows Cornice's type, so the company looks like Cornice's parent more than Math Hound's | Medium | Accept (it is the grown-up voice), or keep Fredoka for the name only, as F does |
| Real screens in small thumbnails are busy (Cornice's search bar, run names) | Low | Crop each to one clear thing; on the real page, a picture made for the row |
| Nothing childish; Math Hound still looks like itself inside its tile | Positive | Keep |

**F. A room for each**

*Overall.* The most faithful to each app: Math Hound is fully Math Hound, Cornice fully Cornice. The page reads as three products under one roof. The cost is three looks on one page.

| Finding | Severity | Recommendation |
|---|---|---|
| Three looks on one page can read as three sites; the frame between them is thin | Medium | Keep the frame's parts (top bar, headings outside the rooms, footer, promises) strictly neutral, and the same in every room |
| The Math Hound room still has the cartoon street at full width, so scrolling down still passes a children's scene before Cornice | Medium | Fine if the owner accepts it; or order the rooms Cornice, clickers, Math Hound, or shorten the street to a strip |
| Tallest of the three (3,744 px) | Low | Inside the gate |
| The doors say at a glance what each thing is, and in its own voice | Positive | Keep |

**G. Field guide**

*Overall.* Calm, warm and outdoorsy; the trail joins a game, a mountain and a toy into one idea ("things to do together") without picking one app's look. It needs care to avoid looking like a nature blog.

| Finding | Severity | Recommendation |
|---|---|---|
| The serif and line drawings are a new look that neither app has, so neither app's spirit leads; the bright product tiles (Math Hound's yellow, worksheets' red) clash a little with the quiet frame | Medium | Soften the tile color bands to tints in G, keeping the full color for buttons |
| The system serif differs by device (Iowan on Apple, Georgia on Windows) | Low | Accept, or ship one serif font file (about 25 KB) |
| The stops are text links with an icon, less obviously tappable than E's rows or F's doors | Low | The whole row is the link and 76 px tall; keep the underline on the name |
| The trail is the clearest picture of the brand's idea of the three | Positive | Keep |

#### Recommendation, round 3

F for the home page's top (its doors), on E's quiet frame. The doors give each app its own voice in the first screen, and the frame keeps the company grown-up. Below the top, E's plain sections with each product's own picture, not F's full rooms, so Cornice is not reached through a cartoon street. If the owner wants one look across everything, E. If the owner likes the "outings" idea best, G.

#### Owner, after round 3

"Let's see a few options of F doors, and E frame" (2026-12-06)

#### Round 4 (2026-12-06): F's doors on E's frame

Same artifact, new version. The frame in all three is E's: Cornice's Bricolage Grotesque and Figtree, thin lines, soft card shadows, flat round buttons, and plain sections with each product's real picture. Below the top, each app's icon now sits beside its name (Math Hound's dog icon, Cornice's mountain), as in an app store. The three variants differ only in how loud the doors are. Source and screenshots: `design/round-4/`.

**H. Color doors.** Each door is a full panel in its app's look: Math Hound's yellow with its ink edge, lip, rounded type and Leo; Cornice's moss with cream contour lines and its icon; the workshop's blue with a print. The loudest.

**I. Split doors.** White cards in the frame's style; only a picture panel is in the app's look (Leo on Math Hound's sky with an ink edge, Cornice's icon on moss and contours, a print on blue). Panel on the left on a phone, on top on a desktop.

**J. Icon doors.** White rows led by each product's own app icon (a print for the clickers) and a thin stripe of its color down the left edge. The quietest.

**Gates** (`design/round-4/shots.cjs`): all three pass every gate. All three themes are fully in view on 390 by 664 and at 320, no sideways scroll, every control at least 44 px, no console errors. Page heights at 390: H 3,515 px, I 3,411 px, J 3,483 px.

#### Critique, round 4 (design-critique skill)

| | H. Color doors | I. Split doors | J. Icon doors |
|---|---|---|---|
| First impression | Bright and confident; Math Hound's door, with its ink edge and lip, is the loudest thing on the page | Balanced: the frame is calm and each picture is clearly its app | Calm and grown-up, like an app store list |
| Does each app keep its spirit? | Fully, in color, type and art | Yes, in the picture; the words are the company's | Only through the icons and a stripe |
| Childish risk | Medium: one cartoon door out of three, and the biggest | Low | Very low |
| Desktop | Three bold blocks; the strongest at 1280 | Three cards with art on top; the most polished | Three short rows under a big headline look sparse |
| Weak spot | The three doors don't match each other (only Math Hound's has an edge and lip), on purpose but uneven | Cornice's panel is mostly contour lines with a small icon; it needs a better picture (a crop of the 3D map) | The clicker "icon" is a render, not an icon; the stripes are subtle enough to miss |
| Accessibility | White on moss and on blue pass AA; ink on yellow passes AAA | All text on white, AAA | All text on white, AAA |

#### Recommendation, round 4

I. It keeps each app's look where it counts (the picture) and gives the company one calm voice, and it is the most finished on both phone and desktop. Before step 4: give Cornice's panel a crop of the real 3D map behind its icon, and use a photo of a print for the clickers. Choose H if the page should feel bolder and more playful, J if quieter.

#### The choice (2026-12-06)

The owner picked **I. Split doors** on E's quiet studio frame. Step 3 is done.

What it changes for step 4 and the design system:

- **Type.** The company frame uses Cornice's Bricolage Grotesque (headings, the name) and Figtree (words). Fredoka and Andika stay only inside Math Hound's own pictures and pages, so `tokens.css` moves them to Math Hound tokens. Atkinson Hyperlegible stays for the worksheets pages unless step 4 finds a reason to change.
- **Edges and buttons.** No ink edge and no lip in the frame: thin lines (`--line`), soft card shadows, flat round buttons. The ink edge and the lip stay only in Math Hound's own art (its sign board, its pages). The door panel lost its edge too: the owner found the ink line beside Leo left him "staring at a wall", and the other two panels had none (2026-12-06). `components.css` and `DESIGN.md` change to match, and `tests/tokens.test.js` with them.
- **The doors.** A white card per theme, with a picture panel in that app's look (left on a phone, on top on a desktop), the theme's name and contents, and an arrow. The whole card is the link.
- **Below the doors.** Plain sections with each product's real picture, and each app's icon beside its name.
- **Two picture fixes before the doors ship.** Cornice's panel gets a crop of the real 3D map behind its icon, not only contour lines. The clickers' panel and tiles get photos of real prints (already needed before the shop opens).
- **Motion.** Nothing moves on its own; a card lifts 2 px on hover, and nothing moves under reduced motion.

#### The promises (2026-12-06)

The owner: the promises "read like AI slop, and not something thoughtful"; warmer language, revised with the writing-style skill. The old version was three bold slogans ("Better together", "Nothing to chase", "Yours stays yours"), each with a fragment under it, and one of its claims was wrong: "The apps collect nothing" is true of Math Hound but not of Cornice, which keeps on its server the notes and photos people choose to post (its privacy page, "What you post").

A first rewrite, "How we make things", went to the owner with three other directions; the owner wrote the final words from the third, and they are now in the prototype under "How we make things":

> The best part of a math game is who's sitting next to you. The best part of a ski map is who's skiing with you. We build for those moments, then step aside.
>
> So there are no ads, no streaks to keep alive, and no buzzing reminders. When you're done, put it down and go have fun.
>
> Your stuff stays yours. Math Hound never sends anything anywhere. Cornice keeps your location and ski days on your phone. Only the notes and photos you choose to share from your ski adventures ever leave it.

Each claim was checked against the source: Math Hound's privacy page (nothing collected or sent), Cornice's privacy page (location and recorded days stay on the phone; posts go to its server), and both apps' code (no notifications in either; neither keeps a daily streak). If a later version of either app changes any of these, this section changes with it. Step 4.1 uses these words, and step 6 rereads them against both privacy pages.

#### The promises without skiing (2026-12-06, decision D8)

With Cornice off the page, the promises could no longer speak of a ski map or ski days. The owner sent a new draft; three revisions came back (a concrete opening in place of "mindful practice and experiences", no second "no ads", and a privacy claim that stays true once Etsy orders bring in shipping addresses), and the owner chose the first. The claim was checked against the Times Tables Games and worksheets privacy pages (nothing collected or sent; settings stay in the browser). These words replace the ones above on the page:

> We make things to be used with care, a little at a time, alongside someone you like. So there are no ads, no streaks to keep alive, and no buzzing reminders. When you're done, put it down and go have fun.
>
> Your stuff stays yours. Our apps never send your data anywhere, so we never see it, and we never sell or share it.

When the shop opens, its own privacy note says what Etsy keeps and that addresses are used only to ship.

### Step 4. Build the pages

- 4.0 Design system to round 4's choice: Bricolage Grotesque and Figtree into `fonts/` (OFL, with their licenses), the frame tokens and components changed as "The choice" above lists, Math Hound's tokens kept for its own pages, `DESIGN.md` and `tests/tokens.test.js` updated. **Check:** `node --test tests/*.test.js` passes, and the contrast pairs include white text on each door panel color.
  Done 2026-12-06 (branch `redesign-4-design-system`). Bricolage Grotesque 700 and Figtree 400, 600 and 700 are in `fonts/` with `OFL-BricolageGrotesque.txt` and `OFL-Figtree.txt` (34 KB of Figtree, 22 KB of Bricolage). `tokens.css`: the frame's type roles are Cornice's faces; Math Hound's faces, ink edge, and lip moved to `--mh-*` tokens; each product's lip became a deep shade for its flat button's hover and pressed ground; `--hairline`, `--lift`, `--tracking-head`, `--cn-tint`, `--print-ground`, and `--cn-contour` are new; `--edge`, `--lip-size`, and the unused `--dur-calm` are gone; radii are 8, 12, and 16. `components.css`: flat pill buttons, the new doors (the list is a size container, so the doors stack or stand three across by the room the list has), tiles with a hairline, a shadow, and a fixed 260 px picture, `.name-icon`, `.eyebrow`, and the sign board kept for Math Hound's pages only. The door panels carry no text, so the planned check of white text on each panel became checks of each button label on its deep shade. `tests/components.test.js` is new (no raw colors, Math Hound's tokens only on its sign board, flat buttons, 44 px targets); `tests/tokens.test.js` checks the type roles, the deep shades, the font licenses, and the hover lift under Less motion. 38 tests pass. `DESIGN.md` is rewritten. A review pass then removed dead test code and two duplicate contrast rows, tightened the sign board check, and turned two one-off sizes into tokens (`--mh-radius`) or the type scale. The live page still uses `style.css`, so nothing on hearthandwit.com changes until 4.1.
- 4.1 Home: the headline, the three split doors (I, round 4), the product sections, the promises, About. **Check:** headless Chromium at 1280, 768, 390 and 320: no sideways overflow, H1 then H2s in order, one header, nav, main, footer; skip link first in Tab order.
  Done 2026-12-06 (branch `redesign-4-1-home`, PR #7, merged and live). `index.html` is rewritten on the design system: a sticky header (on a phone only Support shows, since the doors lead to the themes), the headline and three doors, Learn together (Math Hound with its 2.1 home screen, the worksheets with a drawn sheet), Get outside (Cornice with its real screen, the TestFlight link https://testflight.apple.com/join/MHu7Kes2, and the browser version), Make and hold (four clicker renders, a sideways row on a phone, "Opening on Etsy soon"), the promises in the owner's words, and Support in the footer. Flip Wits is gone. The promises took About's place, so there is no separate About. `style.css` is layout only, with no raw colors. Old anchors `#math-hound`, `#worksheets`, and `#times-tables-games` still land on their tiles. `components.css` gained `width: auto` on door pictures (their size attributes had stretched them). Checked in headless Chromium at all four widths: no sideways overflow, one H1 and no skipped heading levels, one header, nav, main and footer, skip link first, every image loads, no console errors, the H1 and three doors in view on a phone, page 4,364 px at 390 (budget 4,500). The only target under 44 px is the inline email link in a sentence, which WCAG 2.5.8 exempts. A review pass then moved the 404 page into this step (it loaded `style.css` and would have broken; it is now a paper card on the design system, linking Math Hound, the worksheets, and Cornice, with no Flip Wits), added `tests/home.test.js` (every file the two pages load exists, old anchors land, the promises match this plan word for word, no raw colors or inline styles, matching ?v= tags), scoped the phone picture height so it no longer depends on rule order, dropped two rules that did nothing, and set the scroll offset to the header's height. 47 tests pass.
- 4.2 `/math-hound/` with the 2.1 picture and the clickers link; keep `#math-hound` and `#times-tables-games` anchors on Home working by linking them on. **Check:** old anchors land on the right content.
  Done 2026-12-06 (branch `redesign-4-2-math-hound`, PR #9, merged and live). `math-hound/index.html`: Math Hound's own look at the top (its sky, the name on its sign board on posts, the 2.1 street), "Play on the website", and a line that the app is on its way to the App Store (2.0 waits at Apple, so no store link yet, and step 7.3 swaps the line for a store button); What a child does (the three sides as cards in their roof colors, and Walk with Leo); What a grown-up sees (the chart, diplomas, misses never red, nothing collected, with the privacy and accessibility links); and Hold it in your hand, a door to the clickers on Home until step 4.4 gives them a page. Every claim was checked against the Times Tables Games README and code. Home's Math Hound tile links on with "More about Math Hound", and `#math-hound` and `#times-tables-games` still land on that tile. The page's styles are a section of `style.css` (raised to `?v=7` on all three pages). The house pictures in `art/math-hound/` are not used: the street above already shows the houses. `tests/home.test.js` covers the new page too. A review pass then made the H1 the name alone (the tagline is a paragraph on the same board), made "More about Math Hound" a quiet button on Home's tile, added step 7.3 and a test that the page never has both the "on its way" line and a store link, shared one card rule between the houses and the walk, and dropped a rule that did nothing. 50 tests pass. Checked in headless Chromium at 1280, 768, 390 and 320: no overflow, one H1 and no skipped levels, landmarks, skip link first, no small targets, every image loads, no console errors.
- 4.3 `/cornice/`: icon from `mammoth-3d/design/icon-ideas/groomed/`, two or three screens from the Simulator, TestFlight link, unofficial line. The web map's link goes to cornice.hearthandwit.com (the owner's choice, 2026-12-06, from the ski map session), live and checked 2026-12-06 (HTTPS, 200). Link the map at https://cornice.hearthandwit.com/ and its privacy page at https://cornice.hearthandwit.com/privacy/. This site adds no page or redirect at that name. **Check:** the owner reads the words.
  On hold under D8 (2026-12-06): Cornice is off the company site for now, so there is no `/cornice/` page.
- 4.4 `/clickers/`: one tile per design with photos (real prints, not only renders, before launch), price, colors, Buy link. Until the Etsy listings are up, the button reads "Coming soon" and links to email. **Check:** no request to etsy.com on page load (network log).
  Done 2026-12-06 (branch `redesign-4-4-clickers`, PR #10, merged and live). `clickers/index.html`: the headline and a line that the shop opens on Etsy soon; one tile per design (Leo's House, Leo's Walk, Collar Tag, Up and Away), each with its render, a line on what it is, its keys and size from the print plans in times-tables-games `docs/clicker/`, and a "Coming soon" button that opens an email to support with the design in the subject (hidden words finish the link's name for screen readers); How they're made (designed from the app's drawings, printed in PLA on our own printer, real keyboard switches, a QR code that leads home, and the Etsy privacy line from the risks above); and a door to the Math Hound page. No price, colors, or age yet (D5, D6). Park Path is left out until its keys are all ready. Home's Make and hold gets a "See the clickers" button, and the Math Hound page's door now leads here. `style.css` is at `?v=8` on all four pages. `tests/home.test.js` adds four tests (one tile per design and the links between pages; every button is Coming soon and opens an email; nothing loads from Etsy; no price or age). A review pass then softened the QR line to "is designed to carry" until a printed code is scanned (new step 6.4), set the design grid to one, two, or four columns so no tile is left alone, shared one rule for doors standing alone (`.door--solo`) and one for the clicker headings, made each clicker's name on Home a link to its tile on `/clickers/` with the link's target stretched over the whole tile, and moved `.visually-hidden` to `components.css` (now `?v=3`, documented in DESIGN.md). One of those edits briefly cut a rule in two with a comment, so a test now refuses a comment inside a selector list. 56 tests pass. Checked in headless Chromium at 1280, 768, 390 and 320 with a network log: no overflow, headings and landmarks in order, skip link first, no small targets, every image loads, no console errors, and no request to any outside host.
- 4.5 `/support/` and the footer: support address, one block per app, privacy links, and a line that orders, returns, and the buyer's address are handled through Etsy under Etsy's privacy policy. **Check:** every link answers 200 (`sh tools/check-links.sh`).
  Done 2026-12-06 (branch `redesign-4-5-support`, PR #11, merged and live). `support/index.html`: "Help and questions" with the support address, then one card per product in its color. Math Hound (where a child's progress lives, in the words of its privacy page, with Play, Privacy and data, Accessibility, and About links), the worksheets (settings stay in the browser; Open and Privacy links), and the clickers (the shop opens on Etsy soon; orders, payment, returns, and shipping will go through Etsy under Etsy's privacy policy, and the name and address are used only to ship; links to `/clickers/` and Etsy's privacy policy). Cornice has no block (D8); its help stays on its own site. Every page now has the same footer (support address, then Help and questions, Math Hound privacy, Worksheets privacy), still with id `support`, since the home page is the App Store's support address and old `/#support` links land there. The nav's Support link goes to `/support/` on every page and is marked current there. `style.css` is at `?v=9` on all five pages. Tests: every page's footer matches Home's and its nav leads to `/support/`; the support page has one block per product with its privacy link and the Etsy line; 58 pass. Every outside link answered 200 to curl except Etsy's privacy policy, which refuses curl with a 403 and opens in a browser. A review pass then put the support page's App Store line under step 7.3 and its test, added the app to the progress answer, marked the footer's Help and questions link as the current page on `/support/`, and replaced the README's one-page curl line with `tools/check-links.sh`, which checks all five pages and expects Etsy's 403. Checked in headless Chromium at 1280, 768, 390 and 320 on all five pages with a network log: no overflow, headings and landmarks in order, skip link first, no small targets but the home clicker names (their target is the whole tile), no console errors, no outside requests.
- 4.6 Update `404.html` to the new look and raise every `?v=` tag. **Check:** both pages load the new stylesheet together. The 404 page was done in 4.1; what is left is the new pages' ?v= tags.

### Step 5. The Etsy shop (after D5, D6)

- 5.1 The owner opens the Etsy shop "Hearth and Wit", accepts Etsy's terms, and enters bank and tax details themselves. **Check:** the shop page loads.
- 5.2 One listing per design: real photos of printed clickers, colors, the "made by" and 3D-printed disclosure, age labeling per D5, shipping profile, processing time. Drafts can be written here for the owner to paste. **Check:** each listing previews correctly in Etsy.
- 5.3 Switch the Buy buttons from "Coming soon" to the listing links. **Check:** each button opens the right listing.

### Step 6. Checks before going live

- 6.1 Safari on the owner's iPad and iPhone (the families and the pilot use iPads), with VoiceOver and Larger Text. **Check:** a short log in `PROGRESS.md`.
  Larger Text part done 2026-12-06 in the Simulator (branch `redesign-6-1-larger-text`, PR #13, merged and live): Safari ignored the setting, so the site now takes its root size from it on iOS and iPadOS, with breakpoints as rem container queries so the layout gives way as text grows. Checked at 17, 23 and 53 px on a phone and an iPad both ways. VoiceOver and Safari's page zoom on the owner's real devices are still owed.
- 6.2 Contrast script, forced colors, reduced motion, and 200% text. axe-core is not installed; downloading it needs the owner's OK. **Check:** results in `PROGRESS.md`.
  Done 2026-12-06 (branch `redesign-6-2-checks`, PR #12, merged and live). Contrast (218 text runs, none below the bar; the sky line worked out by hand at 5.54:1 or better), forced colors, and reduced motion passed on all five pages. 200% text passed at 1280 but scrolled sideways at 390 (the email address, and the house cards' 14rem column minimum); both fixed and guarded by tests. axe-core was not used. Results are in `PROGRESS.md`.
- 6.3 The App Store support URL still answers and still names each app. **Check:** Math Hound's and Cornice's support links open the right section. Since D8, Cornice's support is on its own site, so only Math Hound's link (the home page, whose footer has the address and links to `/support/`) is checked here. **Done 2026-12-07:** live, `https://hearthandwit.com` answers 200 and names Math Hound, its footer gives support@hearthandwit.com and links to `/support/`, `/support/` answers 200 with a Math Hound section, and the privacy policy URL `https://timestables.hearthandwit.com/privacy/` answers 200 with its section on the iPhone and iPad app.
- 6.4 Scan the QR code on a printed Leo's House, Leo's Walk, Collar Tag, and Up and Away with a phone. **Check:** each opens hearthandwit.com; then `/clickers/` can say "carries" instead of "is designed to carry".
  Print files checked 2026-12-06: the code in each design's file (`out/leos-house/base_brown.stl`, `out/leos-walk/base_brown.stl`, `out/collar-tag/qr-charm_brown.stl`, `out/up-and-away/base_brown.stl` in the times-tables-games repo) reads as `https://hearthandwit.com/`. The phone scans of printed clickers are still owed.

### Step 7. Ship

- 7.1 One pull request per step from 4 on, each merged on the owner's yes; GitHub Pages publishes from `main`. **Check:** the live site shows the change (allow for the ten-minute cache).
- 7.2 README and PROGRESS updated by background agents at the end. **Check:** both describe the new pages, the art tool, the Etsy shop, and Flip Wits leaving the page.
- 7.3 When Math Hound 2.0 is in the App Store: on `/math-hound/` and in the support page's Math Hound card, swap the line "The iPhone and iPad app is on its way to the App Store" for an App Store link, and add a button to Home's Math Hound tile. **Check:** `tests/home.test.js` fails while either page has both the line and a store link.

## Decisions

- D1, 2026-12-06: sell the clickers on Etsy, with product pages on this site linking to the listings.
- D2, 2026-12-06: products only. No written activity ideas.
- D3, 2026-12-06: "Cornice: 3D Ski Maps", resorts named only in the description, the unofficial line kept.
- D4, 2026-12-06: Math Hound and printable worksheets stay. Flip Wits leaves the company page.
- D7, 2026-12-06: the home page is round 4's I (split doors) on E's quiet studio frame, after four rounds (step 3). The company frame uses Cornice's type and no ink edge or lip; each app's look stays in its own pictures.
