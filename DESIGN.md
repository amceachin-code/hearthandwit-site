# Hearth & Wit design system

The rules every page of hearthandwit.com follows (PROJECTPLAN.md, step 1). Two files carry them:

- `tokens.css`: every color, type role, size, space, radius, and duration. Pages never write a raw hex or a one-off size.
- `components.css`: the four parts below, built only from the tokens. It loads after `tokens.css`; each page's own stylesheet does layout and nothing else.

`tests/tokens.test.js` checks the contrast of every text pair and a few promises in this file. Run `node --test tests/*.test.js` after any change to the tokens.

## Where the look comes from

Math Hound's 2.1 street (`ios/look/` in times-tables-games): flat shapes, a dark ink edge on anything built, a darker lip under anything pressable, and round sign boards. A family who knows the app should see at once what can be pressed here. The paper ground is Cornice's (`#fff9f3`), and the accent is the logo's ember, which Cornice's accent already matches.

## Tokens

### Color

| Token | Value | Use |
|---|---|---|
| `--paper` | `#fff9f3` | The page |
| `--band` | `#f7f0e6` | A quieter section, the footer |
| `--card` | `#ffffff` | Paper cards, tiles, sign boards |
| `--ink` | `#17202b` | Text, and the edge on anything built |
| `--ink-soft` | `#465060` | Secondary text |
| `--line` | `#eadfd3` | Hairlines; never a control's only edge |
| `--control-edge` | `#7a6f62` | The edge of a control with no ink edge |
| `--ember` | `#c2481a` | The ampersand and large display text only |
| `--ember-deep` | `#9a3510` | Links and small ember text |

Each product has a color, a darker lip, and a fixed text color for words on it:

| Product | Color | Lip | Text on it | Contrast |
|---|---|---|---|---|
| Math Hound (`mh`) | `#f5c13e` yellow | `#c99a22` | ink | 9.8 to 1 |
| Printable worksheets (`ws`) | `#b3261e` red | `#7e1a15` | white | 6.5 to 1 |
| Cornice (`cn`) | `#4f5722` moss, from its icon | `#343a1b` | white | 7.7 to 1 |
| The clickers (`ck`) | `#2c5ba6` blue, the times house's roof | `#1d3f78` | white | 6.7 to 1 |
| Brand (no product) | ink | black | white | 16.4 to 1 |

Math Hound's scene colors (`--sky-*`, `--grass`, `--hedge`, `--tree`, `--trunk`, `--wood`, `--roof-*`) are for drawings only, never for text. They are copied from `look-art.js` and `look.css`; if the app's change, change them here.

**Contrast floors**, held by the test: 7 to 1 for body and secondary text on paper, band, and card; 4.5 to 1 for button labels and links; 3 to 1 for large display text and a control's edge.

### Type

| Role | Token | Face | Use |
|---|---|---|---|
| Brand | `--font-brand` | Fredoka 600 | The name (`.wordmark`, lowercase by CSS, so readers and copied text keep "Hearth & Wit") |
| Head | `--font-head` | Andika 700 | Headings, sign boards, numbers: Math Hound's face |
| Body | `--font-body` | Atkinson Hyperlegible 400 and 700 | Everything else: Math Hound's UI face, made for readers who mix up letters |

Six sizes, `--step--1` to `--step-4`, in rem so a browser's text size setting carries through. Body is 17 px at the default size. H1 and H2 grow with the window by `clamp()`. Running text stops at `--measure` (62 characters).

All five font files are in `fonts/` with their licenses (`OFL.txt` for Fredoka, `OFL-Andika.txt`, `OFL-AtkinsonHyperlegible.txt`). Inter and the system sans stack of the old page are gone.

### Space, shape, motion

- Space: `--space-1` to `--space-9` (4, 8, 12, 16, 24, 32, 48, 64, 96 px). Content is at most `--page-max` (1120 px) wide.
- Radius: `--radius-sm` 8, `--radius-md` 14 (buttons), `--radius-lg` 22 (cards, tiles, boards), `--radius-pill`.
- Edge: `--edge`, 2.5 px of ink. Lip: `--lip-size`, 4 px, dropping to 1 px when pressed.
- Focus: `--focus-ring`, a paper gap then an ink ring, so it shows on every ground including the product colors.
- Motion: `--dur-quick` 120 ms (a press), `--dur-calm` 320 ms (a lift, a scene settling). With Less motion both are 0, so anything built on them stands still.

## Components

### Press button

**What it is.** The site's action: a link or button in a product's color, with an ink edge and a lip that sinks when pressed. Copied from Math Hound's `look-press`.

| Variant | Class | Use when |
|---|---|---|
| Brand | `.press` | An action that belongs to no one product (Email us) |
| Product | `.press--mh`, `--ws`, `--cn`, `--ck` | Opening or buying that product |
| Quiet | `.press--quiet` | A second action beside a press; white, no lip |

| State | Looks | Behaves |
|---|---|---|
| Default | Product color, ink edge, 4 px lip | |
| Hover | 6% brighter | |
| Focus | Lip plus the focus ring | Tab reaches it; Enter activates |
| Active | Sinks 3 px, lip to 1 px | 120 ms, none with Less motion |
| Not yet (`aria-disabled="true"`) | Band ground, soft text, control edge | Not pressable; still reachable and read, so "Coming soon" is heard |
| Forced colors | System `ButtonText` border, no lip | |

**Accessibility.** At least 48 px tall. A link (`<a>`) when it goes somewhere, a `<button>` when it does something on the page. The words say where it goes ("Open Math Hound", "Buy on Etsy"); an arrow icon, if any, is `aria-hidden`. A button for something not ready uses `aria-disabled` rather than `disabled`, so it stays in the Tab order and is read.

| Do | Don't |
|---|---|
| One product press per tile | Two product colors side by side |
| Say the place: "Join the TestFlight", "Buy on Etsy" | "Click here", "Learn more" |
| Leave the lip room (the class adds a margin under it) | Put a press flush against the next line |

```html
<a class="press press--cn" href="https://testflight.apple.com/join/...">Join the TestFlight</a>
<a class="press press--ck" aria-disabled="true">Coming soon</a>
```

### Sign board

**What it is.** Math Hound's board: white, ink edge, round corners, words in Andika. It names a place in a scene or heads a theme. `.sign--posts` stands it on two wooden posts.

| Variant | Use when |
|---|---|
| `<span class="sign">` | A label in a drawing |
| `<a class="sign">` | A place in the home scene that opens a page; gets the lip, lifts on hover |
| `.sign--posts` | A board standing in a scene, as on Math Hound's Home |

| State | Looks | Behaves |
|---|---|---|
| Default | White, ink edge | |
| Hover (link) | Lifts 2 px, lip grows | |
| Focus (link) | Lip plus focus ring | |
| Active (link) | Sinks, lip to 1 px | |
| Forced colors | `ButtonText` border on links, `CanvasText` on labels | |

**Accessibility.** The board's words are its name. A `<small>` inside gives a second line ("Cornice: 3D Ski Maps") that is read as part of the link. The posts are drawn by pseudo-elements and carry no text. In a drawing with `role="img"`, a label board is `aria-hidden` and the drawing's own label says it; a link board never sits inside a `role="img"` element.

```html
<a class="sign" href="/cornice/">Get outside<small>Cornice: 3D Ski Maps</small></a>
```

### Product tile

**What it is.** One product: a picture on the product's color, its name, two or three lines, its press, and small links. It holds any kind of product: a screen, a map, or a photo of a print. The critique of the old page found it could only show an app in a phone; this replaces the three phone treatments.

| Part | Class | Holds |
|---|---|---|
| Picture | `.tile__art` | A real screenshot, an icon, or a photo, on the product color, 4 by 3 |
| Body | `.tile__body` | `h3` name, `p` description |
| Actions | `.tile__actions` | One press, maybe a quiet press |
| Small links | `.tile__links` | Privacy, Accessibility, Support |
| Note | `.tile__note` | A required line, such as Cornice's unofficial line |

| State | Looks |
|---|---|
| Default | White, ink edge, colored picture band |
| Forced colors | `CanvasText` border |

The tile itself is not a link and has no hover state, so its press and small links never nest inside another link.

**Accessibility.** An `<article>` with the product's name as its `h3`. A picture that shows something a blind visitor should know (the app's first screen) has real `alt`; a decorative one has `alt=""`. Text inside a screenshot is never the only place information appears.

```html
<article class="tile tile--mh">
  <div class="tile__art"><img src="apps/math-hound-home.png" alt="Math Hound's home: three houses on a street, Plus and Minus, Times tables, Division, with Leo the dog on the sidewalk." width="..." height="..."></div>
  <div class="tile__body">
    <h3>Math Hound</h3>
    <p>Math practice you can play, with a dog to walk to the park.</p>
    <div class="tile__actions"><a class="press press--mh" href="https://timestables.hearthandwit.com/">Open Math Hound</a></div>
    <div class="tile__links"><a href="...">Privacy</a><a href="...">Accessibility</a></div>
  </div>
</article>
```

### Paper card

**What it is.** A plain white card for text: the promises, About, a support block. No edge and a soft shadow, so it reads as paper and never as something to press.

| State | Looks |
|---|---|
| Default | White, round corners, soft shadow |

**Accessibility.** A container only. Use a heading inside it when it starts a topic.

```html
<div class="paper"><h3>No ads, nothing to chase</h3><p>...</p></div>
```

## Rules for pages

- Load `tokens.css`, then `components.css`, then the page's own stylesheet, each with a `?v=` tag raised on every change (GitHub Pages lets browsers cache for ten minutes).
- No raw colors or sizes in a page stylesheet. A new need is a new token here, with a row in the test if it carries text.
- No outside requests: fonts, art, and scripts come from this site. A link to Etsy, the App Store, or TestFlight is a plain link and loads nothing until pressed.
- Every page keeps a skip link first in the Tab order, one `main`, and headings in order.
