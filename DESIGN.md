# Hearth & Wit design system

The rules every page of hearthandwit.com follows (PROJECTPLAN.md, steps 1 and 4.0). Two files carry them:

- `tokens.css`: every color, type role, size, space, radius, and duration. Pages never write a raw hex or a one-off size.
- `components.css`: the parts below, built only from the tokens. It loads after `tokens.css`; `style.css` (every page) and `home.css` (Home only) do layout and nothing else. `math-hound.css` (the Math Hound page only) draws that page's street.

Two tests hold the rules. `tests/tokens.test.js` checks the contrast of every text pair, the type roles, the font licenses, and Less motion. `tests/components.test.js` checks that the components use no raw colors, that Math Hound's look stays on its sign board and the one play action, that buttons are flat, that every pressable part is at least 44 px tall (the play action 48), that no stylesheet has a container query or a px width in a media query, and that each new part has a forced-colors rule. Run `node --test tests/*.test.js` after any change.

## Where the look comes from

The site is for the whole family, grown-ups included, so the company speaks as a quiet studio. The owner chose this after four design rounds (decision D7, 2026-12-06; the rounds are in `design/`). The frame borrows from Cornice: its warm paper (`#fff9f3`), its type (Bricolage Grotesque and Figtree), thin lines, and soft card shadows. The accent is the logo's ember, which Cornice's accent already matches.

Each app keeps its own spirit in its own pictures. Math Hound's look (its rounded faces, its dark ink edge, the lip under anything pressable) lives in the `--mh-*` tokens and appears only on Math Hound's own pictures and pages, never in the frame. The frame moves nothing on its own: a button changes color on hover, and a door lifts 2 px.

### The frame rule since the launch revision (decision D2, 2026-12-17)

Before the app's public launch the owner chose "scene bands" (round 5, design-system option B): the frame may stand on the app's scene, and no further.

- **Allowed.** A section may sit on the scene's grounds (`--sky-top` to `--sky-low`, with the hill lines `--hill-back` and `--grass` at its foot): the scene band. Pictures and clips of the app sit on the page in a hairline frame. One yellow play action per screen carries Math Hound's ink edge.
- **Words on a scene ground are ink.** Ink-soft is never used on `--sky-top`, `--grass`, or `--hill-back`, where it is under 7 to 1 (it holds 7.4 on `--sky-low`, so secondary lines may sit on the low sky only). Links on the band use `--ember-deep`.
- **The Math Hound edge, lip, and radius tokens** (`--mh-edge`, `--mh-lip-size`, `--mh-radius`, and the play action's `--lead-edge`) appear only on `.sign`, on `.play`, inside the app's own screenshots, and on the Math Hound page's own street (`math-hound.css`). `tests/components.test.js` holds the two selectors in the shared parts.
- **Math Hound's faces stay out of the frame's type.** Headings, buttons, and body text use Bricolage Grotesque and Figtree everywhere, including on the scene band.
- **Nothing moves on its own.** A clip has a poster and the browser's own controls, with no autoplay; under Less motion nothing differs, because nothing started.

### Home: places at the table (owner, 2026-12-21)

Home is the studio's page. It is a kitchen table: first the whole table from above, then the same table close up, with one placemat for each thing we make. Source and decisions are in `design/round-7/`; the layout is `home.css`, which only Home loads.

- **The products are equals.** Each has one mat (`section.place`), the same size, with one picture, one `h2`, and its own way in. A new product gets a mat of its own, not a bigger one.
- **The empty place** (`.place--next`) says there is more to come. It has no link, and nothing unreleased is named or hinted at.
- **The promises come first**, on the linen cloth (`.runner`) that crosses the table before the products.
- **Words on the floor, the linen and the mats are ink.** Ink-soft and `--ember-deep` links fall under 7 to 1 on the mats, so neither goes there. No words sit on the wood.
- **Shadows are flat** (`--table-shade`) and fall down and to the right.
- **Pictures are inline SVG**, each with one description and its raw colors inside the drawing. The screens are real posters from `video/`. A drawn worksheet must be one the maker prints, in its own title and layout.
- The frame is the same header, footer, buttons and type as every page, with three differences in `home.css`: its links are 48 px tall, the four nav links share one row on a phone, and the footer's links are `--ember-ink`.

## Tokens

### Color

| Token | Value | Use |
|---|---|---|
| `--paper` | `#fff9f3` | The page |
| `--band` | `#f7f0e6` | A quieter section, the footer |
| `--card` | `#ffffff` | Cards, doors, tiles |
| `--ink` | `#17202b` | Text |
| `--ink-soft` | `#465060` | Secondary text |
| `--line` | `#eadfd3` | Hairlines and card edges; never a control's only edge |
| `--control-edge` | `#7a6f62` | The edge of a control that needs one, such as a quiet button |
| `--ember` | `#c2481a` | The ampersand, a door's arrow, large display text only |
| `--ember-deep` | `#9a3510` | Links, small ember text, the eyebrow line |
| `--ember-ink` | `#8a2f0e` | The footer's links on Home and the Math Hound page, at 7 to 1 on the band |

Each product has a color, a deep shade for its button's hover and pressed ground, and a fixed text color for words on both:

| Product | Color | Deep | Text on it | Contrast (color, deep) |
|---|---|---|---|---|
| Math Hound (`mh`) | `#f5c13e` yellow | `#e0a91f` | ink | 9.8, 7.7 to 1 |
| Printable worksheets (`ws`) | `#b3261e` red | `#8f1d17` | white | 6.5, 8.9 to 1 |
| Cornice (`cn`) | `#4f5722` moss, from its icon | `#3b4119` | white | 7.7, 10.7 to 1 |
| The clickers (`ck`) | `#2c5ba6` blue, the times house's roof | `#21478a` | white | 6.7, 9.0 to 1 |
| Brand (no product) | ink | black | white | 16.4 to 1 |

Picture grounds sit behind a product's picture and never behind text: `--cn-tint` (`#e9ecd9`, a light moss for Cornice's tile, so the screen carries the color), `--print-ground` (`#eef1f5`, behind clicker renders and photos), and `--cn-contour` (the faint cream lines on Cornice's door panel).

Math Hound's scene colors (`--sky-*`, `--hill-back`, `--grass`, `--hedge`, `--tree`, `--trunk`, `--wood`, `--roof-*`) are for drawings and for the grounds under ink text in the scene band, never for text themselves. They are copied from `look-art.js` and `look.css`; if the app's change, change them here. `--sky-low` is `#e9f6fd`, the app's `--look-sky-low` (it was `#e4f3fb` until 2026-12-17). The `--roof-*` colors are used by no page since 2026-12-21, when the Math Hound page's houses became pictures.

The Math Hound page's street adds `--road`, `--road-line`, `--kerb` and `--shade`, for drawings only, and two grounds that carry words: `--plank` (ink is 8.6 to 1 on it) and `--chalkboard` (`--on-chalkboard`, white, is 11.0 to 1 on it).

Home's table has its own grounds and cloths: `--floor-tile` and `--floor-tile-2`, `--table-top`, `--table-edge` and `--table-shade`, `--linen`, and a cloth and a band for each mat (`--mat-blue`, `--mat-green`, `--mat-peach`, each with `-band`). Ink is 9.8 to 1 or better on all that carry words; `tokens.css` has each number and `tests/tokens.test.js` holds them at 7.

New with the launch revision: `--video-ground` and `--video-on` (the ink stage behind a clip and its glyphs), `--play-ground`, `--play-on`, `--play-edge` (a control drawn over a picture), `--lead-edge` (the play action's 2 px ink edge), `--target-min` (48 px, the least height of a pressable part), `--press-sink` (how far a sign board sinks when pressed; 0 under Less motion), `--ratio-ipad` and `--ratio-phone` (the two picture frames), `--radius-shot`, and `--shadow-shot`.

**Contrast floors**, held by the test: 7 to 1 for body and secondary text on paper, band, and card; 4.5 to 1 for button labels (on the color and on its deep shade) and links; 3 to 1 for large display text, a door's arrow, and a control's edge.

### Type

| Role | Token | Face | Use |
|---|---|---|---|
| Brand | `--font-brand` | Bricolage Grotesque 700 | The name (`.wordmark`, lowercase by CSS, so readers and copied text keep "Hearth & Wit") |
| Head | `--font-head` | Bricolage Grotesque 700 | Headings, door and tile names |
| Body | `--font-body` | Figtree 400, 600, 700 | Everything else; 600 for buttons |

Math Hound's own faces stay for its pictures and pages: `--mh-font-brand` (Fredoka 600), `--mh-font-head` (Andika 700), `--mh-font-body` (Atkinson Hyperlegible, Math Hound's UI face, made for readers who mix up letters). The worksheets keep Atkinson Hyperlegible too.

Six sizes, `--step--1` to `--step-4`, in rem so a browser's text size setting carries through. Body is 17 px at the default size. H1 and H2 grow with the window by `clamp()`. Headings pull in by `--tracking-head` (-0.02em), since Bricolage sets wide at large sizes. Running text stops at `--measure` (62 characters).

All nine font files are in `fonts/`, each family with its license: `OFL-BricolageGrotesque.txt`, `OFL-Figtree.txt`, `OFL.txt` (Fredoka), `OFL-Andika.txt`, `OFL-AtkinsonHyperlegible.txt`. Bricolage Grotesque and Figtree are the Latin files Cornice ships (`@fontsource`, in mammoth-3d).

### Space, shape, motion

- Space: `--space-1` to `--space-9` (4, 8, 12, 16, 24, 32, 48, 64, 96 px). Content is at most `--page-max` (1120 px) wide.
- Radius: `--radius-sm` 8 (icons beside a name), `--radius-md` 12 (pictures inside a card), `--radius-lg` 16 (cards, doors, tiles), `--radius-pill` 1.5em (buttons: round ends on one line, a rounded box when Larger Text wraps the words).
- Edge: `--hairline`, 1 px of `--line`, on cards and tiles, with `--shadow-card` under them. Math Hound's `--mh-edge` (2.5 px of ink), `--mh-lip-size` (4 px), and `--mh-radius` (22 px) are for its sign board and the play action only.
- Focus: `--focus-ring`, a paper gap then an ink ring, so it shows on every ground including the product colors.
- Motion: `--dur-quick` 120 ms (a button's color, a door's lift), `--lift` (-2 px), and `--press-sink` (3 px, a pressed sign board). With Less motion all three are 0, so nothing moves.

## Components

### Button

**What it is.** The site's action: a link or button in a product's color, flat and round, with no edge. Hover and press darken it to the product's deep shade, so it answers the hand without moving.

| Variant | Class | Use when |
|---|---|---|
| Brand | `.press` | An action that belongs to no one product (Email us) |
| Product | `.press--mh`, `--ws`, `--cn`, `--ck` | Opening or buying that product |
| Quiet | `.press--quiet` | A second action beside a button; white with a control edge |

| State | Looks | Behaves |
|---|---|---|
| Default | Product color, pill shape | |
| Hover, active | Deep shade | 120 ms color change, none with Less motion |
| Focus | The focus ring | Tab reaches it; Enter activates |
| Not yet (`aria-disabled="true"`) | Band ground, soft text, control edge | Not pressable; still reachable and read, so "Coming soon" is heard |
| Forced colors | System `ButtonText` border | |

**Accessibility.** At least 48 px tall. A link (`<a>`) when it goes somewhere, a `<button>` when it does something on the page. The words say where it goes ("Open Math Hound", "Buy on Etsy"); an arrow icon, if any, is `aria-hidden`. A button for something not ready uses `aria-disabled` rather than `disabled`, so it stays in the Tab order and is read.

| Do | Don't |
|---|---|
| One product button per tile | Two product colors side by side |
| Say the place: "Join the TestFlight", "Buy on Etsy" | "Click here", "Learn more" |

**The App Store badge.** A link to an app's App Store listing is Apple's own "Download on the App Store" badge (`.badge`, the unaltered black SVG in `art/badges/`), beside the page's other action, which is then a quiet button. Never redraw or recolor it, and never put a product button next to it. It is 48 px tall like a button, and the 12 px gap around it is Apple's quarter-height clear space. Its `alt` names the app: "Download Math Hound on the App Store".

```html
<a class="press press--cn" href="https://testflight.apple.com/join/...">Join the TestFlight</a>
<a class="press press--ck" aria-disabled="true">Coming soon</a>
```

### Doors

**What it is.** A way in to a theme or a page: a list of white cards, one per theme, each card a single link. A picture panel shows the theme in its product's own look; beside it are the theme's name, what is in it, and an arrow. The panel sits at the left of each door, and the doors wrap side by side as the room allows (each wants 20rem), with no query: a narrow screen or a big text size gives one door a row.

| Part | Class | Holds |
|---|---|---|
| List | `ul.doors` | The doors, as `li` |
| Door | `a.door.door--mh`, `--cn`, `--ck` | One theme; the whole card is the link |
| Panel | `.door__panel` | Math Hound: its sky and Leo. Cornice: moss, an svg of contour lines, and the app icon. Clickers: blue and a print. |
| Words | `.door__words` | `b` the theme's name, `span` what is in it |
| Arrow | `.door__go` | `→`, `aria-hidden` |

| State | Looks | Behaves |
|---|---|---|
| Default | White card, soft shadow | |
| Hover | Lifts 2 px | 120 ms, none with Less motion |
| Focus | The focus ring | Tab reaches it; Enter opens the theme |
| Forced colors | `ButtonText` border | |

No panel has an edge between picture and words. The Math Hound panel had an ink edge in round 4; the owner found it left Leo "staring at a wall", and the other two had none.

**Accessibility.** At least 84 px tall. Everything in the panel is decoration (`alt=""`, the svg `aria-hidden`), and the panel holds no text, so the link's name is the words: "Learn together, Math Hound and printable worksheets".

```html
<ul class="doors">
  <li><a class="door door--mh" href="#learn">
    <span class="door__panel"><img src="art/math-hound/leo.png" alt=""></span>
    <span class="door__words"><b>Learn together</b><span>Math Hound and printable worksheets</span></span>
    <span class="door__go" aria-hidden="true">→</span>
  </a></li>
</ul>
```

### Product tile

The worksheets' ground (`.tile--ws`) is used by no page since 2026-12-21; the clickers page uses the tile.

**What it is.** One product: a picture on the product's ground, its name with the app's icon, two or three lines, its button, and small links. It holds any kind of product: a screen, a map, or a photo of a print. The picture area is always 260 px tall, so tiles in a row line up.

| Part | Class | Holds |
|---|---|---|
| Picture | `.tile__art` | A real screenshot, an icon, or a photo, on the product's ground |
| Body | `.tile__body` | `h3` name (with a `.name-icon`), `p` description |
| Actions | `.tile__actions` | One button, maybe a quiet button |
| Small links | `.tile__links` | Privacy, Accessibility, Support; each a 44 px target |
| Note | `.tile__note` | A required line, such as Cornice's unofficial line |

Grounds: Math Hound's sky, the worksheets' red, Cornice's light moss tint, and the print grey for the clickers.

| State | Looks |
|---|---|
| Default | White, hairline edge, soft shadow |
| Forced colors | `CanvasText` border |

The tile itself is not a link and has no hover state, so its button and small links never nest inside another link.

**Accessibility.** An `<article>` with the product's name as its `h3`. A picture that shows something a blind visitor should know (the app's first screen) has real `alt`; a decorative one, such as the icon beside the name, has `alt=""`. Text inside a screenshot is never the only place information appears.

```html
<article class="tile tile--mh">
  <div class="tile__art"><img src="apps/math-hound-home.png" alt="Math Hound's home: four houses on a street, Plus and Minus, Times tables, Division, Fractions, with Leo the dog on the sidewalk." width="..." height="..."></div>
  <div class="tile__body">
    <h3><img class="name-icon" src="..." alt="">Math Hound</h3>
    <p>Math practice you can play, with a dog to walk to the park.</p>
    <div class="tile__actions"><a class="press press--mh" href="https://timestables.hearthandwit.com/">Open Math Hound</a></div>
    <div class="tile__links"><a href="...">Privacy</a><a href="...">Accessibility</a></div>
  </div>
</article>
```

### Paper card

**What it is.** A plain white card for text: About, a support block. No edge and a soft shadow, so it reads as paper and never as something to press.

**Accessibility.** A container only. Use a heading inside it when it starts a topic.

```html
<div class="paper"><h3>About</h3><p>...</p></div>
```

### Sign board (Math Hound's pages only)

**What it is.** Math Hound's board: white, its ink edge, round corners, words in Andika. It names a place in a Math Hound scene. `.sign--posts` stands it on two wooden posts. A sign that is a link gets the ink lip and lifts on hover. The company frame never uses it; there, the door is the way in.

| State (link) | Looks | Behaves |
|---|---|---|
| Hover | Lifts 2 px, lip grows | None with Less motion |
| Focus | Lip plus focus ring | |
| Active | Sinks by `--press-sink`, lip shrinks to match | None with Less motion (the sink is 0) |

**Accessibility.** The board's words are its name; a `<small>` inside gives a second line that is read as part of the link. The posts are drawn by pseudo-elements and carry no text.

### Scene band

**What it is.** A section that stands on the app's scene: the sky running from `--sky-top` down to `--sky-low`, with the two hill lines (`--hill-back`, `--grass`) drawn at its foot, behind a headline, a lead, and one action. Class `.scene`; the content goes in `.scene__body` (page width, centered) and an optional `svg.scene__hills` at the foot, `aria-hidden`, with `.hill-back` and `.hill-near` paths.

**Accessibility.** The sky and hills are a background and a drawing: no text, not announced. Words on the band are ink (`--ink`; ink-soft only on `--sky-low`); links use `--ember-deep`. Nothing on the band moves. Under forced colors the gradient goes, so the band keeps a 2 px `CanvasText` border. The band grows with Larger Text; it never crops its words.

### Play action

Used once, on the Math Hound page ("Pick a house to start").

**What it is.** The one thing a child should press on a page ("Play"): Math Hound yellow with ink words and a 2 px ink edge (`--lead-edge`), because yellow alone is 1.6 to 1 on paper. Class `.play`, on a link. Flat like the other buttons (no shadow), `--target-min` (48 px) tall, rounded by `--radius-pill`. At most one a screen.

| State | Looks | Behaves |
|---|---|---|
| Hover, active | `--mh-deep` | 120 ms; none with Less motion |
| Focus | Focus ring | Tab reaches it |
| Forced colors | 2 px `ButtonText` border | |

### Shot frame

**What it is.** A screenshot of the app as a picture: hairline, `--radius-shot` corners, `--shadow-shot`, a caption under it. Class `.shot` on a `figure`, with `.shot--ipad` (4 to 3) or `.shot--phone` (9 to 19.5, at most 20rem wide). No device bezel and no label over the picture; the picture already carries the app's own ink edge. **Accessibility.** The `alt` says what a blind visitor would miss: the houses, the dog, what presses. The caption states the same fact in words.

### Clip

The phone shape (`.clip--phone`) is used by no page since 2026-12-21; the Math Hound page's iPad clips are `.clip--tall` (upright) and `.clip--wide`, on wooden stands.

**What it is.** A short gameplay video, self-hosted, on an ink stage. `figure.clip` holds `.clip__stage` with a `video` (muted, `loop`, `playsinline`, `poster`, `preload="metadata"`, **the browser's own `controls`, no `autoplay`**) and a `figcaption` that says what the clip shows. `.clip--ipad` (4 to 3) and `.clip--phone` (9 to 19.5). No script: the native controls are the visitor's pause button on every device, and the poster shows until they press play, so under Less motion and in Low Power Mode nothing moves on its own. A clip with sound would need a captions track.

**Keyboard and screen reader.** The video takes focus and its controls are the browser's. The caption is the text alternative; no fact appears only in the clip.

### Feature row

**What it is.** One picture (a clip or a shot) beside a heading and a few lines, repeated down the page: `ul.features` of `li.feature`, each with `.feature__media` and `.feature__words`. The row wraps by itself (the picture takes 20rem at most, the words want 18rem), so a phone or a big text size stacks them, with the picture centered; the words start level with the picture's top; every second row puts its picture on the other side.

### Trust block

**What it is.** A few short, checkable facts a parent looks for, on the band ground with a hairline: `section.trust` with `ul.trust__list` (a bold lead, then a sentence). It states what the app does and does not do. It never says "safe", "certified", or "approved", and it holds no testimonial; every line must be true of the build on sale and match the privacy page.

### FAQ

**What it is.** A list of questions, each a native disclosure: `div.faq` of `details.faq__item` with a `summary` and a `p`. No script; the browser announces open and closed. The summary is at least 48 px tall and shows a plus, which becomes a minus when open (drawn with text, no picture). Under forced colors each item has a 2 px `CanvasText` border.

### Words for screen readers only

`.visually-hidden` keeps words off screen but in the accessibility tree. Use it to finish a short control's name, with the visible words first (the clickers page's "Coming soon" buttons add ": email us about" and the design). Never hide the only label a control has.

### The eyebrow and the wordmark

`.eyebrow` is a short line above a headline in small ember capitals ("A family of small things"). `.wordmark` sets the name in Bricolage Grotesque, lowercase by CSS, with the ampersand in ember.

## Rules for pages

- Load `tokens.css`, then `components.css`, then the page's own stylesheet, each with a `?v=` tag raised on every change (GitHub Pages lets browsers cache for ten minutes).
- No raw colors or sizes in a page stylesheet. A new need is a new token here, with a row in the test if it carries text.
- Math Hound's tokens (`--mh-*`) only on Math Hound's own pictures and pages, the sign board, and the play action (the frame rule above).
- No layout query of any kind: no `@container` rule and no px width in a `@media` rule. Layout is intrinsic (`repeat(auto-fit, minmax(min(100%, Nrem), 1fr))`). Lists that must not leave one item alone on a line (the clips; the Math Hound page's houses and notes) are wrapping flex rows whose item basis picks the column count against a rem threshold; the rule is in `style.css`, "Rows that never leave one item alone", and the Math Hound page's counts are in `math-hound.css`. The phone nav gets its two by two from a min-width on each link (`.top nav a`).
- No outside requests: fonts, art, and scripts come from this site. A link to Etsy, the App Store, or TestFlight is a plain link and loads nothing until pressed.
- Every page keeps a skip link first in the Tab order, one `main`, and headings in order.

## The Math Hound page's street

The owner picked this page on 2026-12-21, after trying it on an iPhone (`design/round-7/decisions.md`). It is the app's home street opened up: the name, with Leo on the road; four houses with their front walls swung open; the park gate; and across the road the park, with the clips and the grown-ups' notes. All of it is in `math-hound.css`, which only this page loads. `tests/math-hound.test.js` holds the structure and `tests/browser/math-hound.test.js` measures the laid-out page.

- **One column.** The hero, the houses' heading, the clips and the noticeboard share `--col` and start their words `--col-pad` in. The street alone is wider (76rem), so the houses stand larger on a laptop.
- **The hero.** The name and lead are ink on the sky. The one yellow action jumps to the houses; the store badge and the ten-minute link are beside it. Leo stands on the road at the right, or under the words where they do not fit side by side.
- **The road shows twice**, at the top of the street and at its end. The houses between stand on a pavement with a lawn. The first lot's lawn runs on down behind every later row, so no sky shows between rows. That hillside is a box-shadow which the section clips: as a tall box it gave Safari 15 (no `overflow: clip`) something to scroll, and an anchor scrolled the houses out of sight. Keep Plus and Minus first, and give the street and the park no background.
- **The houses.** Two to a row where two 21rem lots fit, never three, else one. The houses of a row are one height. Each is a roof (the picture) over a room (a drawing in three slices, so it never stretches). A chalkboard on the back wall holds the house's words and is as tall as they are.
- **The wall above a board.** Where a taller neighbour leaves 104 px or more of it, a window hangs there. Division's hangs a window over a shelf of twelve treats in three jars. Times tables and Division also have a chalk sketch of their fact, which is a mask in forced colors, so it still shows.
- **The front walls.** Each is a leaf on a side hinge, opened 97 degrees, so it stands beside the house and never over a board. Hinges go left, right, left, right, so leaves open away from each other. As a house comes up the screen its wall swings open with the scroll, and it is done by 25vh, before the board is where anyone reads. A house the address names (`#plus`, `#times`, `#division`, `#fractions`) is open at once.
- **Still layout.** Under Reduce Motion, and in a browser without scroll timelines (Safari 15), every house stands open and nothing moves. Forced colors drop the walls.
- **The house pictures** are `art/math-hound/street-house-*.png`. The roof, room and wall numbers in `math-hound.css` are percentages measured from those files, so a picture of another size or crop needs its own numbers. `house-*.png` are the same houses at 723 px with thicker lines, too small for a laptop's sharp screen.
- **A fifth house** needs its own `house--` rule, a picture at the size of the others, and a room and wall drawing. The layout needs no change: it stands alone in the middle of the third row, at the size of its neighbours, hinged on the left. Tried on 2026-12-21 at 390, 820 and 1440 px.
- **The park.** Drawn grass, a path from the kerb down, and trees along the far hedge. No words sit on the grass. Each clip is a screen on a wooden stand, its description lettered in ink on the plank: four and three to a row, two on a phone, one at 320 px and at the largest text sizes. The stands of a row share their tops, and a short one stands on longer posts. The grown-ups' facts are paper notes on a noticeboard; the two long notes are drawn last by `order`, and the markup keeps the reading order.
- **Sizes.** Drawings are in px or vw, and anything with words is in rem. At the largest text sizes a board's words are held to 10vw, its name to 11vw and the two policy links to 9.5vw, so no word is split on a 390 px phone. Every link is a 48 px target.
- **Weight and layers.** Each wall is two layers, a face and a back, and nothing keeps `will-change`. The page is held to 580 KB without its clips (`tests/browser/weight.test.js`).

## Larger Text (step 6.1)

On an iPhone or iPad the root size comes from the device's Larger Text setting (`font: -apple-system-body` on `html`, only where `-webkit-touch-callout` exists, because the same keyword is a fixed 13 px on a Mac). Every rem follows it: 17 px at the default setting, up to 53 px at the largest accessibility size. So the layout never measures in px, and since the launch revision it has no breakpoints at all: grids say `repeat(auto-fit, minmax(min(100%, Nrem), 1fr))`, so as the text grows fewer columns fit and a big size gets one column (Safari 15 on an old iPad has no container queries, and a px or em media query ignores the Larger Text setting). The minimum is capped at 100% so a track cannot outgrow the page, a long word may break (`overflow-wrap`), and a button's corners are in em. Words drawn inside a picture (Home's worksheets) are SVG text in the drawing's own units, so they scale with the picture and not with the text setting; the picture's description says what they are. `--art-label` and `--art-sheet`, for a sheet drawn in HTML, are used by no page since 2026-12-21.
