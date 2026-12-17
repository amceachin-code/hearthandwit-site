# Design system audit, launch revision (round 5)

Scope: `tokens.css`, `components.css`, `style.css`, `DESIGN.md`, `tests/tokens.test.js`, `tests/components.test.js`, and the pages `index.html`, `math-hound/index.html`, `support/index.html` in the launch-plan worktree, read against the Math Hound look in `ios/look/look-art.js` and `ios/look/look.css`. Nothing was edited. `node --test tests/*.test.js` runs 67 of 67 passing on the current tree.

## Summary

**Components reviewed:** 9 (button, door, product tile, paper card, sign board, visually-hidden, eyebrow and wordmark, base type, forced colors) | **Issues found:** 22 | **Score:** 62/100 for launch readiness. The current system is clean and tested for the old frame. It has no vocabulary for video, scenes, screenshots, features, trust, or FAQs, so the launch goals cannot be built from it without new parts.

## What the system has today

| Area | State |
|---|---|
| Color | 9 frame colors, 4 product colors with a deep shade and a fixed text color, 3 picture grounds, 11 Math Hound scene colors (drawings only). Every text pair in the test is checked at 7, 4.5, or 3 to 1. |
| Type | Three roles (Bricolage, Figtree, and the Math Hound faces kept for its pictures). Six sizes in rem. Larger Text wired for iPhone and iPad. |
| Shape and space | Four radii, a 4 px space scale, a 62ch measure, a 1120 px page max. |
| Motion | Two durations and a hover lift, all zeroed under reduced motion. No animation exists anywhere else. |
| Components | `.press` (button), `.door`, `.tile`, `.paper`, `.sign`, `.visually-hidden`, `.eyebrow`, `.wordmark`, `.badge`. |
| Tests | 67 checks: contrast of 25 text pairs, font licenses, self-hosted fonts only, reduced-motion zeroing, no raw hex or rgba in components, Math Hound tokens only on `.sign`, flat buttons, 44 px targets, Larger Text rules. |

## Gaps for the launch goals

| Launch goal or part | Status in the system | Gap |
|---|---|---|
| Video examples of gameplay | Missing | No clip component, no poster, no pause control, no reduced-motion rule for video. Nothing in the tests covers a moving picture (WCAG 2.2.2 needs a pause for anything over 5 s, and the clips loop). |
| Scene bands and backdrops | Missing | Only `.mh-hero` exists, and it is an ad hoc class in `style.css`. No token for a sky gradient band or hill lines that carry ink text. |
| Kid-facing call to action | Partial | `.press--mh` exists, but it is 48 px, has no edge on paper (1.6 to 1 against paper), and reads as one more product button. Nothing marks it as the action for a child. |
| Motion with a reduced-motion fallback | Partial | Only hover lift and color change exist. See finding 3 below: the sign's press sink is not zeroed. |
| Screenshot or device frame | Missing | `.tile__art` (260 px fixed height) holds screenshots, but there is no frame with an aspect ratio for iPad landscape or iPhone portrait. `.mh-hero__street` is a page class in `style.css` with a literal 760 px. |
| Feature row (picture with words, repeated) | Missing | The home page's "What a child does" and "What a grown-up sees" lists are page-level markup in `style.css`, not a component. |
| Parent-trust block | Partial | `.paper` is the nearest part, with no list or fact styling. |
| Testimonial | Missing | Deliberately not built yet: there are no real quotes with permission. Do not invent them (see extension.md, open question 5). |
| FAQ | Missing | No disclosure component. A native `details` and `summary` would need no script. |

## Naming issues

1. **Math Hound scene tokens are unprefixed.** `--sky-top`, `--sky-low`, `--grass`, `--roof-plus` sit beside `--mh-*` tokens for the same app, so a reader cannot tell which family a value belongs to. Propose `--mh-sky-top`, `--mh-sky-low`, `--mh-grass`, `--mh-roof-*`, with the old names kept as aliases for one round. The tests read `--sky-top` and `--grass` by name, so the rename is a migration, not a find-and-replace.
2. **Two names for one blue.** `--ck` (the clickers' product color) and `--roof-times` (`#2c5ba6`, the times house roof) are the same value under different ideas. After PR #17 removes the clickers, `--ck` should stay as the times-house color under a name that says so (`--mh-roof-times`), and the clicker-only names can go.
3. **Picture grounds are not grouped.** `--cn-tint`, `--print-ground`, `--cn-contour` and the tile's `--tile-bg` have different prefixes for the same job. Propose a `--ground-*` group.
4. **`--sky-low` value does not match the app.** The site has `#e4f3fb`; the app's `look.css` `--look-sky-low` is `#e9f6fd`. The drift is small, but the launch asks for the site to look like the game scenes, so the value should be one value (see extension.md).
5. **`--step-0` is the body size, and the name reads as zero.** Low priority; leave it, but document it in DESIGN.md.
6. **`.press--quiet` is a variant of a button, not a product.** The name is fine; the docs list it under "Variant" correctly. No change.
7. **`--radius-pill` is a rounded box, not a pill.** The token name and its comment disagree in the case of a wrapped Larger Text label. Rename to `--radius-button` at the migration.
8. **`--mh-lip-size` vs `--lip-size`.** The test asserts the frame has no `--lip-size`. Keep the `--mh-` prefix; it is correct.

## Token coverage (hardcoded values)

| Category | Defined | Hardcoded values found |
|---|---|---|
| Colors | 9 frame, 4 product, 3 grounds, 11 scene | 0 raw hex or rgba in `components.css` and `style.css`. The 3 rgba values are in `tokens.css` only (`--cn-contour` and the two shadow layers). Clean. |
| Spacing | 9-step scale | 0 px spacing literals in components. |
| Sizes | 6 type steps | 0 in components for type. `--art-label` and `--art-sheet` are px on purpose. |
| Touch targets | none | 44 px and 48 px are literals in five rules (`.press`, `.door`, `.tile__links a`, `.brand`, `.foot__links a`). The test checks the literals. Propose `--target-min` and `--target-press`. |
| Picture sizes | none | 32 px (`.name-icon`), 260 px (`.tile__art`), 210, 220 and 240 px (`style.css` overrides), 150 px (door row), 84 px (door min-height), 96 px (door column), 52, 66, 72 and 110 px (door panel pictures), 8 px (sign post), 760 px (`.mh-hero__street`). About 14 literal sizes. |
| Breakpoints | none | `@container (min-width: 700px)` in `components.css` is in px. DESIGN.md says breakpoints are in rem so Larger Text works. This is a conflict between the rule and the file (finding 1 below). |

## Findings that need a decision or a fix before launch

1. **Breakpoint in px breaks the Larger Text rule.** `components.css` line 103, `@container (min-width: 700px)`, is px. DESIGN.md's Larger Text section says every breakpoint is a container query in rem. At the largest text the doors stay stacked later than they should, and the wrong rule is documented. Fix: write it as `47.5rem` or `43.75rem` and add a test that no `@container` or `@media` query uses px.
2. **Container queries and iPadOS 15.** `components.css` uses `container-type`, `container:` and `@container`. Safari 16 introduced container queries; iPadOS 15 (the iPad Air 2 the project already tests on) does not support them, so the doors and tiles fall back to the narrow layout there. This is unverified on a device. Check the home page on iPadOS 15 if any pilot iPad still runs it, and decide whether to keep a fallback (a plain `flex-wrap` with a fixed min width).
3. **The sign's press sink is not zeroed under reduced motion.** `a.sign:active` sets `transform: translateY(calc(var(--mh-lip-size) - 1px))`, a 3 px sink. The reduced-motion block zeroes `--lift` and `--dur-quick` but not this sink, so a visitor who asked for less motion still sees the board move on press. Fix: a `--press-sink` token, set to 0 under reduced motion, used by `a.sign:active`.
4. **The product yellow on paper is too pale to see as a shape.** `--mh` on `--paper` is 1.60 to 1. Its text is ink (9.8 to 1), so the words still identify the button, but a kid-facing action needs an edge (extension.md, component C).
5. **Ink-soft is not safe on the sky.** `--ink-soft` on `--sky-top` is 5.54 to 1, under the 7 to 1 floor the site sets for secondary text. On `--sky-low` it is 7.40 to 1, and on `--grass` 4.67 to 1. Rule: secondary text on any scene ground uses `--sky-low` only, and words on grass or hill lines are ink only.
6. **Ink on wood fails.** `--ink` on `--wood` is 4.29 to 1, `--paper` on wood 3.83 to 1. The posts are drawn, never text grounds. Add a rule in DESIGN.md and a test row so no text sits on a post.
7. **Video does not exist.** There is no moving-content rule in `tokens.test.js` or `components.test.js`. Add the clip component (extension.md, A) with its tests before any clip is published.
8. **The site has no scripts today.** None of the three pages has a script tag. DESIGN.md says "no outside requests" and "scripts come from this site." The clip needs one small deferred script (for the autoplay check and the pause button). Decide the file name and location before the PRs start.
9. **Clicker remnants.** `.door--ck`, `.tile--ck`, `.clickers`, `.clickers .tile__art` (220 px), `--print-ground`, `--ck-deep`, and `--on-ck` exist for the clickers. PR #17 removes them from the pages but not from the system. Delete after #17 merges, keeping `--ck` as the times-house blue.
10. **Page-specific sizes live in `style.css`.** `.theme__tiles .tile__art` (210 px and 260 px), `.designs .tile__art` (240 px), `.clickers .tile__art` (220 px). These are the system's variants and belong in `components.css` as named sizes (`--tile-art-h-short`, and so on), or the tile's height drifts from DESIGN.md's "always 260 px."
11. **Test gaps.** No check that every `--sky-*` or scene pair is contrast-tested (only `--ink` on `--sky-top` and `--grass` is). No check for a px query. No check that a `transform` in a rule is zeroed under reduced motion. No check that new parts have a forced-colors rule.
12. **`--header-room` and `--tile` naming are fine.** No change; listed so the migration keeps them.
13. **The frame's Math Hound edge is in a comment, not a rule.** `components.css` says the ink edge "appears only on its sign board." That is true; the file also says the frame has no edge. Both hold. No change.
14. **Pages reference clickers.** `index.html` and `math-hound/index.html` still show the clicker door and tile (PR #17 is not merged in this worktree). The audit reflects the tree as it is.
15. **Focus ring on the sign.** `a.sign:focus-visible` combines the lip and the focus ring. That works. No change.
16. **Forced colors does not cover new parts yet.** `.press`, `a.sign`, `.door`, `.tile`, `.sign`, `.paper` are covered. The new clip control, scene band, feature, trust and FAQ parts need their own rules (extension.md).
17. **Larger Text on the sign.** `.sign` uses `--step-2` (rem) and `padding` in tokens. Fine.
18. **`overflow-wrap` is set in three places.** Body, headings and `.press`. Intentional, and tested. No change.
19. **DESIGN.md's "Math Hound's look only on its own pictures" will not survive the launch.** The owner asked for a more modern look that borrows from the game. See extension.md for how far to relax it, with three options.
20. **`--tile-bg` is set per tile modifier.** Good pattern; reuse for scene bands.
21. **The FAQ and feature row are page markup today.** Any new home-page layout would copy them. Make them components before the launch pages are built.
22. **Owner-facing words.** Several DESIGN.md examples say "Open Math Hound", "Join the TestFlight". Fine. The launch copy must keep every claim literally true of the 2.1 app; no token work changes that, but the trust block (extension.md, F) needs the owner's check.

## Priority actions

1. Fix the px breakpoint and the sign's reduced-motion sink (findings 1 and 3). Both are small and tested.
2. Decide how far the frame relaxes toward the game (extension.md, "How far to relax"), and the sky-low value. Everything else depends on it.
3. Add the clip, scene band, lead action, shot frame, feature row, trust block and FAQ components, each with its tests and forced-colors rule, in that order: the clip first, since it carries the launch goal of video.
