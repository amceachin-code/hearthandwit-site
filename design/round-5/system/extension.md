# Design system extension, launch revision (round 5)

Companion to `audit.md`. The candidate tokens are in `tokens-proposal.css`, in this folder, not wired into any page. Nothing in `tokens.css`, `components.css`, or any page has been changed.

Contrast figures were computed by `/private/tmp/claude-501/s/412224066030/scratchpad/contrast.js` (WCAG 2.x relative luminance, the same formula as `tests/tokens.test.js`). Re-run it after any color change.

## How far to relax "Math Hound's look only on its own pictures"

The current rule (DESIGN.md) keeps Math Hound's faces, ink edge and lip out of the frame, so parents see a quiet studio. The launch asks for a look that borrows from the game scenes and attracts kids too. Three options:

| Option | What the frame gets | For | Against |
|---|---|---|---|
| A. Pictures only | Clips and screenshots from the game, nothing else new | Safest; no change to the frame's voice | Does not meet "more modern, like the game scenes" |
| **B. Scene backdrops, kid action, no edges in the frame (recommended)** | Sky and hill bands behind the hero and the video section, carrying ink text only; the yellow action for kids with an ink edge; screenshots in a hairline frame with a soft shadow | Looks like the game without moving the frame's type; keeps the parents' quiet look; every text pair passes | Needs the sky value to change (open question 2) |
| C. Full Math Hound on the frame | Fredoka and Andika in the frame, ink edges on cards, the sign board on the home page | Strongest kid pull | Reverses D7 (2026-12-06) for the whole site; mixes two type voices; the frame would look like the app's own screens, which parents may not expect from a studio site |

**Recommendation: B.** Reasons: the scene's sky and hills are the most recognizable part of the app and carry no text problem when ink is the only text color on them; the ink edge stays on the app's own pictures (the screenshots keep the app's look, since they are the app); the frame's type stays Bricolage and Figtree, so the studio voice for parents is unchanged; and only one product color (the yellow) comes into the frame, for one action per page.

**Rules that come with B:**

1. Scene grounds (`--sky-top`, `--sky-low`, `--hill-back`, `--grass`) carry ink text only, except secondary text on `--sky-low`, which passes at 7.40 to 1. Never `--ink-soft` on `--sky-top` (5.54 to 1), on `--grass` (4.67 to 1), or on `--hill-back` (5.51 to 1).
2. Hill and tree lines are drawings: `aria-hidden`, no text in them.
3. The yellow action is the only Math Hound color in the frame, and it appears at most once per screen.
4. No ink edge in the frame's text cards. The ink edge stays on the sign board (Math Hound's pages) and on the screenshots and clips, where it is part of the picture.
5. Math Hound's faces (Fredoka, Andika) stay out of the frame's type.

## Computed contrast

Pairs marked `NEW` are proposed. The test floors are the site's own: 7 to 1 for body and secondary text, 4.5 to 1 for button labels and small links, 3 to 1 for large text, a control's edge, and non-text parts that identify a control.

| Foreground on background | Ratio | Floor | Result | Used for |
|---|---|---|---|---|
| ink on paper | 15.73 | 7 | pass | body (existing) |
| ink-soft on paper | 7.80 | 7 | pass | secondary (existing) |
| ink-soft on band | 7.20 | 7 | pass | secondary (existing) |
| ink-soft on card | 8.15 | 7 | pass | secondary (existing) |
| ember-deep on paper | 6.95 | 4.5 | pass | links (existing) |
| ember on paper | 4.74 | 3 | pass | door arrows, large ember (existing) |
| ink on mh (yellow) | 9.84 | 4.5 | pass | Math Hound button (existing) |
| ink on mh-deep | 7.72 | 4.5 | pass | hover (existing) |
| white on ck | 6.66 | 4.5 | pass | blue button (existing) |
| white on ck-deep | 9.00 | 4.5 | pass | (existing) |
| white on cn | 7.72 | 4.5 | pass | moss button (existing) |
| white on ws | 6.54 | 4.5 | pass | red button (existing) |
| control-edge on paper | 4.70 | 3 | pass | quiet button edge (existing) |
| control-edge on card | 4.91 | 3 | pass | (existing) |
| **ink on sky-low `#e9f6fd`** | **14.92** | 7 | pass | NEW: scene band, body text |
| **ink on sky-top `#a9dcf7`** | **11.16** | 7 | pass | NEW: scene band, headings |
| **ink-soft on sky-low** | **7.40** | 7 | pass | NEW: secondary text on a band |
| **ink-soft on sky-top** | **5.54** | 7 | FAIL | not allowed; use `--sky-low` |
| **ember-deep on sky-low** | **6.60** | 4.5 | pass | NEW: links on a band |
| **ember-deep on sky-top** | **4.94** | 4.5 | pass | NEW: links on a band's deeper part |
| **ember on sky-low** | **4.50** | 3 | pass | NEW: large ember on a band |
| **ink on hill-back `#b8dfae`** | **11.12** | 7 | pass | NEW: words on the far hill line |
| **ink on grass `#9fd196`** | **9.42** | 7 | pass | words on the near hill line (existing test) |
| **ink-soft on grass** | **4.67** | 7 | FAIL | not allowed |
| **ink-soft on hill-back** | **5.51** | 7 | FAIL | not allowed |
| **ink on wood `#a9784f`** | **4.29** | 4.5 | FAIL | not allowed; posts are never a text ground |
| **white on wood** | **3.83** | 4.5 | FAIL | not allowed |
| **paper on ink (video stage)** | **15.73** | 7 | pass | NEW: `--video-on` on `--video-ground` |
| **ink on card (play control)** | **16.43** | 7 | pass | NEW: `--play-on` on `--play-ground` |
| **ink on band** | **14.52** | 7 | pass | NEW: trust block words |
| **white on roof-frac `#b4471d`** | **5.44** | 4.5 | pass | NEW: only if a product uses it as a button ground |
| ink on print-ground | 14.50 | 7 | pass | (existing) |
| control-edge on sky-top | 3.34 | 3 | pass | NEW: a control's edge on the sky |
| control-edge on sky-low | 4.46 | 3 | pass | NEW |
| **mh (yellow) on paper** | **1.60** | 3 | FAIL as a shape | the kid action needs an ink edge (component C) |
| mh on sky-low | 1.52 | 3 | FAIL as a shape | same |
| ck on paper | 6.37 | 3 | pass | (existing) |
| roof-times on sky-low | 6.04 | 3 | pass | NEW |
| roof-frac on paper | 5.21 | 3 | pass | NEW |
| hill-back on sky-low | 1.34 | none | decorative | a drawing edge only; no text |

Test rows to add to `tests/tokens.test.js` `PAIRS` (the first six pass now; the test is the record): ink on `--sky-low` at 7; ink-soft on `--sky-low` at 7; ember-deep on `--sky-low` at 4.5; ink on `--hill-back` at 7; `--control-edge` on `--sky-top` at 3; `--play-on` on `--play-ground` at 7. Add a negative test: ink-soft on `--sky-top` must not be used on a band (assert the rule in DESIGN.md, since a pair test cannot say "not used").

## Tokens

### Changed

| Token | Now | Proposed | Why |
|---|---|---|---|
| `--sky-low` | `#e4f3fb` | `#e9f6fd` | Matches `look.css --look-sky-low`, the app's sky. Changes the existing door panel and product tile by a very small amount. Owner to confirm. |

### New

| Token | Value | Source or reason |
|---|---|---|
| `--hill-back` | `#b8dfae` | `look-art.js` HILLS, morning, far line |
| `--roof-frac` | `#b4471d` | `look-art.js` SIDE.frac (the Fractions house) |
| `--video-ground` | `var(--ink)` | the stage behind a clip and its poster |
| `--video-on` | `var(--paper)` | the control's glyph on the stage, 15.73 to 1 |
| `--play-ground` | `var(--card)` | the play and pause control's ground |
| `--play-on` | `var(--ink)` | its glyph, 16.43 to 1 |
| `--play-edge` | `var(--control-edge)` | its edge against a picture, 4.91 to 1 on card |
| `--lead-edge` | `2px solid var(--ink)` | the kid action's edge on paper and sky |
| `--target-min` | `44px` | the floor for any pressable part |
| `--target-press` | `48px` | a button's height, as now |
| `--target-lead` | `56px` | the kid action (a child's hand, an iPad) |
| `--tile-art-h`, `--tile-art-h-short`, `--tile-art-h-clicker` | `260px`, `210px`, `220px` | named sizes for the tile picture (clicker one removed with PR #17) |
| `--name-icon` | `32px` | the app icon beside a name |
| `--door-panel-w`, `--door-panel-h-wide` | `96px`, `150px` | door picture sizes |
| `--sign-post` | `8px` | sign post width |
| `--ratio-ipad` | `4 / 3` | landscape iPad frames (the 13 inch iPad capture is 4:3) |
| `--ratio-phone` | `9 / 19.5` | portrait iPhone frames |
| `--radius-shot` | `var(--radius-lg)` | a screenshot's corners |
| `--shadow-shot` | soft, two layers | a screenshot's lift (the same family as `--shadow-card`, deeper) |
| `--bp-doors`, `--bp-wide` | `43.75rem`, `47.5rem` | documentation only: custom properties cannot be used inside `@container` or `@media` conditions, so each query writes the value in rem |

Motion: no new duration. The clip uses `--dur-quick` only for its control's color. Nothing new moves; the reduced-motion block in the candidate file has a comment that the clip does not autoplay there.

## Components (Document format)

### A. Clip (self-hosted gameplay video)

**What it is.** A short gameplay clip, one per product scene (walk, home, the times dash, tug, balloons, the map), on the video stage, with a visible play or pause button and a sentence describing what the clip shows. It is a picture that moves, so it follows the moving-content rules strictly.

**Anatomy**

```html
<figure class="clip" aria-describedby="walk-clip-desc">
  <div class="clip__stage">
    <video class="clip__video" muted playsinline loop preload="metadata"
           poster="/design/round-5/video/walk-ipad.jpg"
           width="1024" height="768">
      <source src="/design/round-5/video/walk-ipad.mp4" type="video/mp4">
    </video>
    <button class="clip__toggle" type="button" aria-label="Pause the walk video">
      <svg class="clip__icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><!-- pause glyph --></svg>
    </button>
  </div>
  <figcaption id="walk-clip-desc" class="clip__desc">Leo walks down a street of houses, past the trees, to the park. No sound.</figcaption>
</figure>
```

Rules for the markup:
- No `controls` attribute. No native controls bar (it adds clutter and differs on iPad).
- No `autoplay` attribute in the HTML. The page's small script sets autoplay only when motion is allowed (below).
- `playsinline` and `muted` are both needed for iPad Safari to start a clip inline.
- `preload="metadata"` with a poster, so the page shows the still at once and fetches little.
- Width and height on the `video` reserve its space (no layout shift).
- Self-hosted only: `.mp4`, H.264 video, AAC or no audio. The planned clips have no sound, so no captions track is needed now. If one gains sound, add a self-hosted `track kind="captions"` with a `.vtt` file, and a transcript in the figcaption.

**Behavior**

| Condition | What happens |
|---|---|
| Page loads, motion allowed (`prefers-reduced-motion: no-preference`) | The script calls `play()` once the clip can play. The clip loops. |
| Page loads, Less motion asked for | No autoplay. The poster stays. The visitor's own press on play starts it. |
| Low Power Mode or the browser blocks autoplay | The poster stays. The play control works. |
| Button pressed while playing | The clip pauses and stays paused until pressed again. The label changes to "Play the walk video". |
| Button pressed while paused | The clip plays from where it stopped. The label changes to "Pause the walk video". |
| Clip ends | With `loop`, it starts again. The pause control stays. |
| Scrolled away | The clip keeps playing unless the visitor paused it. Do not pause on scroll; that surprises people who set it going. |

The loop is moving content longer than 5 seconds, so the pause control is required (WCAG 2.2.2). It is always shown, not only on hover or focus.

**States**

| State | Looks | Notes |
|---|---|---|
| Playing | Control shows the pause glyph on a `--play-ground` disc at the stage's corner | 44 px at least (`--target-min`) |
| Paused | Play glyph, same disc | |
| Poster only (no motion, or not loaded) | The still, with the play glyph | The control is still the way to start |
| Focus | `--focus-ring` on the control | |
| Forced colors | Control gets a 2px `ButtonText` border; the stage gets a 1px `CanvasText` border | |

**Keyboard.** The control is in the Tab order, after the previous content. Enter and Space press it. The video element itself takes no focus, so no second stop.

**Screen reader.** The button's name changes with the state ("Pause the walk video" or "Play the walk video"). The figcaption is linked by `aria-describedby`, so a visitor who cannot see the clip hears what it shows. The clip itself is decorative; the description carries the meaning. Do not put words in the clip that are the only place a fact appears.

**Larger Text.** The figcaption is `--step--1` in rem and grows. The control is in the stage's corner at a fixed 44 px minimum, which is a touch size, so it does not grow with text; its glyph is an SVG at 1em.

**Reduced motion.** Autoplay is off; the still shows; the control still works. No transition on the stage.

**Tokens used:** `--video-ground`, `--video-on`, `--play-ground`, `--play-on`, `--play-edge`, `--target-min`, `--focus-ring`, `--radius-shot`, `--shadow-shot`, `--ratio-ipad` (or `--ratio-phone`), `--step--1`.

**The script (one file, deferred, same origin).** Named `/js/clip.js` in the proposal. It finds each `.clip`, reads `matchMedia("(prefers-reduced-motion: no-preference)")`, starts play only when that matches, and wires the button's label and `play()`/`pause()`. It loads with `defer` on pages that have a clip. It makes no request outside the site. If the site stays script-free on the home page until the launch, the clip still works as a still with a visible poster, so the first version can ship without the script (the clip is then a poster with no control, which is not acceptable for a loop; therefore the script is required for any loop). Owner to confirm the script rule (open question 4).

**Do and do not**

| Do | Don't |
|---|---|
| One clip per scene, under 20 seconds, looping cleanly | A clip with no pause control |
| Describe the clip in the figcaption | Autoplay with sound |
| Poster frame that shows the scene at rest | Hover-only play |
| Test on iPad Safari with Low Power Mode on and off | A third-party video host |

**Tests to add.** Every `.clip` has a `button` with a `aria-label`; every `video` has `muted`, `playsinline`, no `autoplay` attribute, a `poster`, and no `controls`; every clip has a `figcaption` referenced by `aria-describedby`; no `video` source is outside the site.

### B. Scene band

**What it is.** A full-width band whose backdrop is the app's scene: the sky gradient from `--sky-top` to `--sky-low`, and one or two hill lines (`--hill-back` and `--grass`) at its foot, drawn as an SVG (the existing `art/math-hound/hills.svg` is the start). The band holds headline, lead, and one action, all in ink.

**Anatomy**

```html
<section class="scene" aria-labelledby="hero-title">
  <div class="scene__sky" aria-hidden="true"><svg class="scene__hills" viewBox="0 0 1440 240" focusable="false"><!-- hills --></svg></div>
  <div class="scene__body">
    <h1 id="hero-title">...</h1>
    <p>...</p>
    <a class="press press--lead press--mh" href="...">Play Math Hound</a>
  </div>
</section>
```

**Anatomy rules.** The sky and hills are `aria-hidden`, with no text inside them. The body is the content, in the frame's type, with the site's own sizes.

**States.** Default only. Nothing on the band moves.

**Keyboard and screen reader.** The band is a `section` with a heading. The action is the only focusable part.

**Forced colors.** The sky is a background; it disappears under forced colors, so the band gets a `CanvasText` bottom border (2px) and the text keeps its own color.

**Larger Text.** The band grows in height with its text; the hill SVG is a fixed-height background behind the top of the band and is clipped, never stretched. Text lines are at most `--measure`.

**Reduced motion.** No motion in the band. (Parallax is not allowed.)

**Contrast.** Ink on `--sky-top` (11.16), `--sky-low` (14.92), and `--hill-back` (11.12). Secondary text only on `--sky-low` (7.40). Links on the band use `--ember-deep` (6.60 on `--sky-low`).

**Tokens used:** `--sky-top`, `--sky-low`, `--hill-back`, `--grass`, `--ink`, `--ink-soft` (sky-low only), `--ember-deep`, `--measure`, `--page-max`.

**Do and do not:** one band per page; text only in ink on sky; no Math Hound font in the band.

### C. Lead action (the kid-facing button)

**What it is.** The one action a child should press on a page: "Play Math Hound", at a larger size than a product button, in the Math Hound yellow with an ink edge so it reads as a shape on paper and on sky. It is `.press` with a modifier, so it keeps the button rules.

**Anatomy**

```html
<a class="press press--mh press--lead" href="https://timestables.hearthandwit.com/">Play Math Hound</a>
```

**Visual.** The yellow (`--mh`) fill, `--mh-deep` on hover and press, ink words (9.84 to 1; 7.72 to 1 on the deep shade). `--lead-edge` (2px ink) and a minimum height of `--target-lead` (56px). The corners stay `--radius-pill`. No shadow (the button rule forbids it).

**States**

| State | Looks | Behaves |
|---|---|---|
| Default | Yellow, 2px ink edge | |
| Hover, active | `--mh-deep` | 120 ms; none with Less motion |
| Focus | `--focus-ring` | Tab reaches it |
| Not yet (`aria-disabled`) | Band ground, control edge | Read as "Coming soon" |
| Forced colors | 2px `ButtonText` border (from the button rule) | |

**Accessibility.** A link (it goes to the app). Its words name the app. At most one lead action per screen, so a child has one thing to press. Its size is 56 px, above the 44 px floor.

**Keyboard and screen reader.** Standard link: Tab, Enter.

**Larger Text.** The label is the button's `--step-0`, in rem; the button grows with it and stays a rounded box when the words wrap.

**Reduced motion.** No motion.

**Tokens used:** `--mh`, `--mh-deep`, `--on-mh`, `--lead-edge`, `--target-lead`, `--radius-pill`, `--focus-ring`.

**Do and do not:** do use it once; do not use two lead actions on one screen; do not place it next to a quiet button of the same size.

### D. Shot frame (screenshot and device picture)

**What it is.** A screenshot of the app, framed as a picture: a hairline edge, `--radius-shot` corners, and the soft `--shadow-shot`. It is the app's own picture, so its ink edge (in the image itself) is left as drawn. The frame adds no device bezel: a drawn phone or iPad outline is a fake device and is not needed.

**Anatomy**

```html
<figure class="shot shot--ipad">
  <img src="/art/math-hound/street.png?v=3" width="2732" height="2048"
       alt="The Math Hound street: four houses, Plus and Minus, Times tables, Division, and Fractions, with Leo on the sidewalk.">
  <figcaption>The street, on an iPad.</figcaption>
</figure>
```

**Variants.** `.shot--ipad` (`--ratio-ipad`, 4:3) and `.shot--phone` (`--ratio-phone`, 9:19.5). Both use `aspect-ratio` with the token, and `object-fit: contain`.

**States.** Default only.

**Accessibility.** The `alt` describes what a blind visitor would miss on the screen: the houses, the dog, what is pressable. Text in the picture is never the only copy; a caption states the same fact.

**Larger Text.** The figcaption grows; the frame keeps its ratio, so the picture does not grow with text.

**Forced colors.** 1px `CanvasText` border on the frame.

**Tokens used:** `--ratio-ipad`, `--ratio-phone`, `--radius-shot`, `--shadow-shot`, `--line` (the hairline), `--step--1`.

**Do and do not:** use the real screenshot from `ios/store/screenshots/2.1/`; do not draw a device; do not add a label on top of the picture.

### E. Feature row

**What it is.** A row that pairs one picture (a clip or a shot) with a heading and two or three lines, and repeats down the page. It replaces the page-level lists "What a child does" and "What a grown-up sees" with one part.

**Anatomy**

```html
<ul class="features">
  <li class="feature">
    <div class="feature__media"><!-- a clip or shot --></div>
    <div class="feature__words">
      <h3>Walk with Leo</h3>
      <p>Each walk is a street of houses and a dog to take to the park.</p>
    </div>
  </li>
</ul>
```

**Layout.** One column in a narrow page. Two columns at `--bp-wide` (47.5rem), the picture alternating side by side on odd and even rows (done with `:nth-child(even)` on the row's order, not with a float). The feature's words sit on paper; no ground behind them.

**States.** Default only. A feature does not press; if it links, the link is a button (`.press`) below the words.

**Accessibility.** A list of features, each with a heading. The picture follows the rule for its kind (a clip's description or a shot's alt).

**Larger Text.** Stacks to one column earlier when text grows; the column widths are `minmax(0, 1fr)`.

**Tokens used:** `--space-5`, `--space-6`, `--bp-wide`, `--measure`, `--step-2` (h3).

### F. Parent-trust block

**What it is.** A paper card with three short, checkable facts a parent looks for. It is the launch's answer to "is this safe for my child" and to the owner's request to attract parents. It has no testimonials; it states what the app does and does not do.

**Anatomy**

```html
<section class="trust" aria-labelledby="trust-title">
  <h2 id="trust-title">For the grown-up</h2>
  <ul class="trust__list">
    <li><b>No account.</b> Nothing to sign up for.</li>
    <li><b>No ads and no tracking.</b> Nothing is sent to us about your child.</li>
    <li><b>Progress stays on your device.</b> You can see every fact your child has learned.</li>
  </ul>
  <p><a class="press press--quiet" href="/support/">Read the privacy page</a></p>
</section>
```

**Visual.** `--band` ground (14.52 to 1 for ink), a 1px `--line` edge, the paper's soft shadow. Bold lead words in `--font-head`.

**Claims.** Every line must be literally true of the 2.1 app. The three lines above are the ones the current site already makes (ads, tracking, account, progress on the device). The owner or the privacy policy must confirm each line before it ships (open question 3). Do not add "safe", "certified", or "approved".

**States.** Default only.

**Accessibility.** A section with a heading. A list, so a screen reader announces three items. The link names the page.

**Larger Text.** The list grows with text; the block's width is `--measure`.

**Forced colors.** 2px `CanvasText` border (from `.paper`'s rule, extended to `.trust`).

**Tokens used:** `--band`, `--ink`, `--ink-soft`, `--line`, `--font-head`, `--space-5`, `--measure`, `--control-edge`.

### G. FAQ

**What it is.** A short list of questions a parent asks, each a native disclosure. No script.

**Anatomy**

```html
<section class="faq" aria-labelledby="faq-title">
  <h2 id="faq-title">Questions</h2>
  <details class="faq__item">
    <summary>Does my child need an account?</summary>
    <p>No. There is no account in Math Hound.</p>
  </details>
</section>
```

**Visual.** Each item is a `--card` row with a `--line` edge, a summary at least `--target-min` tall, and a `+`/`−` marker drawn with CSS (no picture). The open answer is `--ink-soft` on card (8.15 to 1).

**States.** Closed, open, focus (`--focus-ring` on the summary), forced colors (the marker stays, with a 2px `ButtonText` border on the row).

**Keyboard.** Tab reaches each summary; Enter or Space opens it. Native behavior, nothing to wire.

**Screen reader.** Announced as a disclosure with its state (expanded or collapsed).

**Larger Text.** The summary and answer use the body sizes; the summary wraps and grows the row.

**Reduced motion.** No animation on open. (Do not animate the `details` height.)

**Tokens used:** `--card`, `--line`, `--ink`, `--ink-soft`, `--target-min`, `--focus-ring`, `--step-0`.

### H. Testimonial (not specified)

Not built. There are no real quotes with permission. When the owner has quotes, the component is a `blockquote` in `--card` with the parent's first name and the date, and every quote is the parent's own words, unedited except for length, with a link to the permission record. Do not write one in advance.

## Reduced-motion and moving-content summary

| Part | Moves? | Under Less motion |
|---|---|---|
| Clip | Yes (loop) | No autoplay; poster; control works |
| Scene band | No | Same |
| Lead action | Color only | Color stays; no change |
| Shot frame | No | Same |
| Feature row | No | Same |
| Trust block | No | Same |
| FAQ | No (native) | Same |
| Door and sign hover lift | Yes | Zero (`--lift: 0px`) |
| Sign press sink | Yes (3px) | Must be zero: add `--press-sink` (audit finding 3) |

## Open questions

1. **How far to relax the frame.** Option B is recommended. Does the owner accept the scene bands and one yellow action on the frame, with the ink edge kept off the frame's text cards?
2. **The sky value.** Change `--sky-low` from `#e4f3fb` to the app's `#e9f6fd`? It is a small visible change to the existing door panel and tile, and it makes the site's sky the app's sky.
3. **Trust block lines.** Each of the three lines needs the owner's check against the 2.1 app and the privacy policy before launch copy is final.
4. **One small script on the site.** None of the three pages has a script tag today, so the clip would be the site's first script. It needs one deferred same-origin file. Is that acceptable under "no outside requests" and "scripts come from this site"? If not, the loop cannot have an autoplay check and the clip ships as a still with a play link, which the owner should decide.
5. **Testimonials.** None until there are real quotes with the parents' permission.
6. **Video file budget.** Eight planned clips (four iPad, two iPhone, plus posters). A cap on size per clip (suggest under 4 MB each for a pilot on iPad Safari) should be set before filming, since no clip exists yet.
7. **Container queries and iPadOS 15.** Confirm whether any pilot iPad still runs iPadOS 15 before the doors and feature rows rely on `@container` (audit finding 2).
8. **The worktree's clickers.** PR #17 removes them from the pages. Confirm the clicker tokens (`--ck-deep`, `--on-ck`, `--print-ground`, the clicker tile and door classes) are deleted in the same PR as the page change.

## Migration order (for the PR push)

1. Fix the px breakpoint and the sign's reduced-motion sink (no visual change).
2. Land the new tokens with no page using them, and the new tests.
3. Land the scene band and the lead action on the home page.
4. Land the clip with the script, one scene first (walk, iPad), then the rest.
5. Land the shot frame, the feature row, the trust block and the FAQ.
6. Remove the clicker parts after PR #17.
