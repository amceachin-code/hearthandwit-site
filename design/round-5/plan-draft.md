# Hearth & Wit launch revision (round 5): plan draft

Status: pass 2 draft (2026-12-17), after the clip and artifact check, on top of the skeptic pass of the same date. Nothing here is pushed, merged or published. Every PR below waits for the owner's yes before merge, and any push or publish waits for the owner's word.

Date: 2026-12-17. Repo: hearthandwit-site, worktree `launch-plan` (branch `launch-plan`, behind main). Application source: times-tables-games.

## Goal

Revise the whole site (Home, /math-hound/, /support/, /clickers/, 404, and the shared frame) for the public launch of Math Hound. The revision must:

1. Show real gameplay video, self-hosted, so a parent or child sees the game before downloading it.
2. Look more modern and closer to the 2.1 game scenes (the drawn street, Leo, the sign boards), while keeping the studio's quiet frame.
3. Attract both parents (trust, scope, progress) and kids (one clear way in).

Clickers come off Home and the Math Hound page and stay out of the promotion. PR #17 (the removal) is already merged on main as 0cf5b43, so the work is a rebase, not a merge. /clickers/ stays on the site, demoted and intact. PR push starts within a week of 2026-12-17.

## Hard rules (carried into every step)

- No em dashes in any prose.
- Every claim about the app is literally true of the 2.1 app build that is on sale (see Launch facts). No invented features, no screens the app does not have.
- Misses are never shown in red in the app.
- No tracking, no ads, no analytics, no third-party embeds (no YouTube, no Vimeo). Video is self-hosted files.
- No requests to any outside host from our own pages (stylesheets, fonts, images, video, scripts). Outbound `<a href>` links to the App Store, the web app and the worksheets site are navigation, not loads, and are allowed.
- Contrast floors in DESIGN.md (the pairs are checked by tests/tokens.test.js).
- Larger Text works: sizes in rem or em, no px breakpoints, no inline style attributes.
- prefers-reduced-motion stops autoplay. Nothing autoplays in the recommended path.
- Any moving content over 5 s gets a pause control (WCAG 2.2.2). Native video controls count for user-started clips.
- Touch targets at least 48 px (DESIGN.md buttons floor; decision 21 asks the owner to confirm this over the 44 px in components.test.js).
- iPad Safari matters: the pilot district uses iPads, and at least some may run iPadOS 15 (decision 18).
- Cache tags: when tokens.css, components.css, style.css, favicon.svg or logo.svg changes, raise its `?v=` in all five HTML pages in the same PR. Current values: tokens.css ?v=2, components.css ?v=4, style.css ?v=11, favicon.svg ?v=4. Art files that change get their `?v=` raised too.

## Launch facts (to pin before any copy PR)

The store copy and the site must describe the same build. What is known from the repo:

- The build on sale is 2.1.0 build 30 per PROGRESS.md (2026-12-15 rejection under 2.3.6, resubmitted; 2026-12-16 "2.1.0 went on sale"). Build 30 is from commit f6a4d49, which is before Fractions merged (PRs #363 and #368, 2026-12-10).
- The store description (ios/store/2.1/description.txt) and the review notes (ios/store/2.1/review-notes.txt) describe three houses: Plus and Minus, Times tables, Division. Neither mentions Fractions.
- The site already shows four houses, Fractions included (the hero alt text, the Math Hound page list, and the street art). That is a site screen the live app may not have.
- Owner to confirm in App Store Connect which build is on sale (expected build 30). Until a store build with Fractions is live, the site shows the three houses only, and the Fractions card, the four-house art and its alt text are held (decision 6 and decision 16).
- Claim table: each page PR lists each app claim, its source file in times-tables-games and the build and screen it was checked on. The table is pinned to the build the owner confirms.

## What exists today

- Site: plain hand-written HTML and CSS on GitHub Pages, no build step, no inline style attributes (site policy). Root pages: index.html, math-hound/index.html, support/index.html, clickers/index.html, 404.html. Shared files: tokens.css, components.css, style.css, DESIGN.md, PROJECTPLAN.md (previous redesign, done 2026-12-06: quiet studio frame, Cornice paper, Bricolage Grotesque and Figtree, ember accent, Math Hound look only on its own pictures).
- Main has PR #17 merged (0cf5b43). main's index.html and math-hound/index.html contain no clicker mentions. The launch-plan branch is behind main, so its tree still shows clickers. Step 1 rebases onto main.
- Clicker remnants still to remove after the rebase: the "Make" nav link (index.html line 28, `class="top__theme" href="#make"`), the "Make and hold" door (index.html line 46, `door--ck`, href="#make"), and the "Make and hold" section (index.html line 83, id make-title). Math Hound has its own clicker link (`door--ck door--solo` href="/clickers/", tested at tests/home.test.js line 107).
- Meta and social text still say clickers: Home's meta description and og:description ("Games for the table, sheets to print, clickers to hold"). Step 6 and Step 7 rewrite them.
- Tests: tests/tokens.test.js (contrast of every text pair), tests/components.test.js (token scope, including --mh-edge, --mh-lip-size and --mh-radius only on the sign board, line 44), tests/home.test.js (local files exist, in-page links have targets, no inline style on the pages, clicker assertions at lines 105 to 186). The current run is 67 tests, but the count changes with the clicker assertions; the PR states the new count and does not assume 67. tools/check-links.sh checks outside https links only and needs network.
- Container and media rules today (all must be listed and decided in Step 2):
  - components.css:103 `@container (min-width: 700px)` (a px breakpoint, not caught by any test).
  - components.css:188 `@media (forced-colors: active)`.
  - style.css:15 `@media (prefers-reduced-motion: no-preference)`.
  - style.css:47, 54, 61, 72, 113, 125, 180, 196, 197, 217: `@container page` rules in rem (22rem to 62.5rem), for the sticky header, the nav, the hero, the facts, the designs grid and the help grid.
  - tokens.css:130 `@media (prefers-reduced-motion: reduce)`.
- Art ready: art/math-hound/ (street.png 2732x2048, about 84 KB on disk, home-phone.png, leo.png, house-*.png, tree, fence, cloud, flowers, bush, hills SVGs). No Fractions house picture exists yet.
- App: Math Hound 2.1, iOS (App Store id 6832071385). Web version "Times Tables Games" at timestables.hearthandwit.com. The 2.1 look is drawn by code in times-tables-games/ios/look/look-art.js and look.css. App Store screenshots of 2.1 are in times-tables-games/ios/store/screenshots/2.1/ (07-pm.png shows Plus and Minus in its old art and is excluded).
- Round-5 outputs so far (all under design/round-5/):
  - system/: audit.md, extension.md, tokens-proposal.css (a candidate, not wired in, not yet run against the tests). The tokens-proposal changes only --sky-low (from #e4f3fb to the app's #e9f6fd).
  - canvas/: street-at-golden-hour.png (hero candidate), kids-invitation.png (kids' poster candidate), parents-table.png (defect: renders the street with a title, not the parents layout its brief describes), og-math-hound-1200x630.png (share image candidate; its line must name the houses actually live).
  - video/: pass-1 walk-ipad and home-ipad (.mp4, .webm, .jpg), recorded from main and a Debug build with a Ruby seed. Not usable for launch; superseded by the pass-2 clip set below.
  - directions/: A, B, C (see below), with screenshots in directions/.
- Copy conflicts (corrected): the Math Hound page's "What a child does" list names three houses (Plus and Minus, Times tables, Division) and omits Fractions, while the hero alt text names four. The "Three houses on one street" line is not in the tree; the only "three houses" text is the example in DESIGN.md (line 162). The dog is called Leo in the brief and copy, but DOG_NAMES (games-core.js) holds twelve names, Leo is the default only when the saved name is missing, and the seeded device shows Ruby.

## Pass 2 (2026-12-17): clip set and artifact status

Checked this date: the content of each clip (three frames at 300 px wide, so a faint red cannot be fully ruled out) and each artifact's page. Not checked: which commit and configuration produced each clip. That gap is the first item below.

Clip set (all H.264 MP4, no audio stream, far under the 4 MB cap in decision 9):

| File | Length and size | Content | Status |
|---|---|---|---|
| balloons-ipad.mp4 | 10.0 s, 70 KB, 982x1280 | Balloons, 5 - 4 sum over four balloons, no red seen | Candidate; full-size re-check of the miss state |
| dash-ipad.mp4 | 8.33 s, 149 KB, 1280x930 | Leo's Dash, "Yes! 6 x 4 = 24", "Leo found the ball!", no status bar | Candidate |
| home-ipad.mp4 | 9.0 s, 124 KB, 982x1280 | Three houses (Plus and Minus, Times tables, Division), Leo on the road, Walk with Leo menu, Next: Sandy Cove | Candidate; no Fractions |
| home-iphone.mp4 | 10.0 s, 106 KB, 604x1280 | Right content, but the iOS status bar (09:41, signal, battery) is in all three frames | Crop the status bar, then candidate |
| map-ipad.mp4 | 11.0 s, 167 KB, 982x1280 | Snowy Hill, Squishy Square, Encino Circle; Shell Beach with Sandy Cove next | Candidate |
| tug-ipad.mp4 | 9.57 s, 220 KB, 1280x930 | Blue and Yellow teams, "Right!"; the dog's name is not on screen | Candidate; caption must not name Leo |
| walk-ipad.mp4 | 16.1 s, 426 KB, 982x1280 | 2 x 9 = 18 tiptoe prompt, "A flip!", sleeping cat and houses | Candidate; 16.1 s is longer than the "under twelve seconds" copy on D (default 25) |
| walk-iphone.mp4 | 10.0 s, 140 KB, 604x1280 | Right content (5 x 7, hop the puddle, 35 entry, Go button), but the status bar is in all three frames | Crop the status bar, then candidate |

Provenance gap: the check confirmed what is on screen, not the commit or the Release configuration. Each clip needs a README that shows commit f6a4d49 and a Release build (Step 4 item 4), or it is re-recorded (default 27). Still to record: a clean home-iphone, and any iPhone clips beyond walk and home if decision 8 keeps the record-all default.

Artifacts (the four Hearth and Wit launch drafts):

| Direction | Link | Filled | Three houses | Pass-2 status |
|---|---|---|---|---|
| A, Step into the street | https://claude.ai/artifact/7yU7gvmQ5ojJ1wEbQZj1fP | Yes | Yes in the copy and alt text (hero picture not opened from the artifact) | Links go to /math-hound/index.html. No Home label (the logo links home). No phone-width file. Local A-desktop.png shows a Fractions card and is stale: re-shoot before use as evidence. |
| B, Parent-trust first | https://claude.ai/artifact/6nz2pdv57Qx6qzgCJjh7Lm | No (32-line description) | Fails: local hero and B/home.html show a Fractions house or card | Not a candidate until rebuilt. Its "video not yet encoded" text is stale. |
| C, Play reel | https://claude.ai/artifact/EiaTYM64f8WGr2YMLyHpzi | No (desktop draft, "to record" placeholders) | Fails: local hero and Fractions card | Visible production notes ("current take shows Ruby", "current capture shows a Fractions house") must never reach the public site. |
| D, Street with a play reel (recommended) | https://claude.ai/artifact/NE4kR8RmqjuoGmaLHCsvvP | Yes (desktop, responsive media query) | Yes, no Fractions | Fails the link rule: all three house cards go to timestables.hearthandwit.com. Fix: link them to /math-hound/index.html and add a Home link. Copy "each clip is under twelve seconds" is false for walk-ipad. Unverified claims are on the defaults list (default 30). No phone-width file: check at 390 px in the Step 6 gate. |

Pass-2 fixes that every pick needs: crop the iPhone status bars; trim walk-ipad to 12 s or under, or change the copy (default 25); remove the stale Fractions screenshots from any evidence set; keep internal production notes out of every page. Artifacts are published only from copies in .claude/tmp/site-round5/ (default 29).

## Round-5 design summary

Three directions were built by hand-written HTML and CSS. Each has a Claude artifact link. Scores are from the two critique passes (parents and kids/brand, then accessibility and buildability).

| Direction | Artifact | Parents lens | Kids and brand lens | Accessibility and build lens | Status |
|---|---|---|---|---|---|
| A, Step into the street | https://claude.ai/artifact/9phFKTs4kXYivNxRQJyhFY | 7 | 8 | 6 | Full pages in directions/A/ (Home, Math Hound, support, 404 sketch). Skip link unstyled (a.css does not load style.css). Container queries fall back to one column on Safari 15. |
| B, Parent-trust first, scene accents | https://claude.ai/artifact/6nz2pdv57Qx6qzgCJjh7Lm | 6 | 6 | 5 | Artifact is overview text only; full pages not delivered to it. clip.js sets data-autoplay on clips (remove it). Label reads "Pause video" before the script runs. |
| C, Play reel | https://claude.ai/artifact/EiaTYM64f8WGr2YMLyHpzi | 5 | 7 | 7 | Artifact is an empty canvas (no artboards written). No script, native controls, no container queries. Uses rem media queries. Orphan card in the 2-column grid at 48rem. |

Design system (design/round-5/system/): the audit found 22 issues in the current tree. The two most urgent are a px container breakpoint that breaks Larger Text (components.css:103), and a sign press sink that is not zeroed under reduced motion. The recommended frame is Option B: scene bands with ink text only, one yellow kid action with an ink edge, screenshots in a hairline frame, with the frame's type and quiet voice unchanged. Ink-soft fails on the sky-top and grass grounds, ink on wood fails, and the Math Hound yellow is 1.60 to 1 against paper, so the kid action needs an edge. The edge conflicts with the frame rule in DESIGN.md and components.test.js line 44; that is decision 2.

Critique recommendations (three lenses, with a scope note: the critique read summaries and reported problems, not the screenshots):

- Parents lens: build on A. Put B's trust block directly under the hero. Use C's reel pattern for video (native controls, no autoplay). Add a visible pause on any clip over 5 s. Fix the 404 and support pages in the same frame. Do not launch with posters standing in for gameplay.
- Kids and brand lens: adopt A's structure and fill its gaps (a Fractions card once the store build has it, the missing clips or a smaller row, the skip link). Take C's bolder yellow frames and a sixth clip for the grid. Take B's short parent lines, placed after the kid path. Take the kids' poster headline for the Home sign.
- Accessibility and build lens: build on C. It is the only direction with no script, no container queries and native video controls, which best fits Safari 15 and school iPads. Fix its rem media queries, sticky header anchors, fixed dock, outline removal and orphan card. Take from B the labeled, focusable clip strip with a 48 px pause button (only if a script stays), and from A the drawn device frame around each clip and the srcset street image.

Disagreement to settle with the owner: the parents and kids lenses favor A; the accessibility lens favors C. The recommended combination (below) is a graft, so the owner's pick is decision 1.

Recommended combination (for the owner to accept or change): A's street hero on a sky band and the house cards; B's trust block directly under the hero; C's reel with native controls and no script for the video row; the yellow kid action with an ink edge (if decision 2 allows it); the grown-ups band; the Safari 15 fallback as plain flow, if decision 20 drops container queries. This is one frame, built from the design-system extension (Option B).

## Owner decisions (the six that need you)

Decision numbers match the earlier draft, so the Step references still work. Only these six need the owner's answer. Every other decision is on the defaults list below.

1. Direction. Options: (a) A as built; (b) B as built; (c) C as built; (d) the recommended combination; (e) D as built. Recommendation: (e), D (artifact https://claude.ai/artifact/NE4kR8RmqjuoGmaLHCsvvP), with the pass-2 fixes first (house links to /math-hound/index.html, a Home link, walk-ipad length or copy, unverified claims checked or dropped). A is the close alternative for its clean links (https://claude.ai/artifact/7yU7gvmQ5ojJ1wEbQZj1fP). The choice sets which build of the frame Step 2 starts from. The first PRs (Steps 1 and 4) do not wait for it.

2. How far the frame relaxes toward the game. Options: A (pictures only, frame unchanged); B (scene bands with ink text, one yellow kid action with an ink edge, hairline screenshot frames); C (full Math Hound type and ink edges on the frame). Recommendation: B. Note: B's ink edge breaks the DESIGN.md rule that Math Hound's edge, lip and radius tokens live only on its own pictures, and tests/components.test.js line 44 enforces it. If B is chosen, that rule and the test change in the same PR (Step 2), with the exact allowed selector set (the kid action only).

5. Parent-trust lines. Candidates: "no account", "no ads or tracking", "progress stays on the device", "a wrong answer is never shown in red", and the store's offline line, which applies to the app only (not the web version, decision 13). Recommendation: keep the store's wording and drop any line the privacy policy does not back. Avoid "no network" and "never sends data" (the app makes one age-range request where a law requires it, review-notes.txt). The owner checks each line against the 2.1 app and the privacy policy before it ships.

11. Build on sale, and whether to ship a new build. The pass-2 facts say the build on sale is 2.1.0 build 30 (commit f6a4d49, before Fractions), but that came from PROGRESS.md, so confirm it in App Store Connect. Options: (a) keep build 30 and the three-house copy; (b) ship a new build with Fractions and align the store copy and the site. Recommendation: (a) now; the owner decides (b) separately.

13. Web links on public pages. The live Home page has a "Play on the website" button to timestables.hearthandwit.com, and the Math Hound hero has one too. The web app's sign-in and pilot are on hold (web-sign-in-on-hold note). The store text names the free website, which shows it exists, not that it is open to parents at launch. Options: keep both links; change them; remove them. Recommendation: the owner decides. Until then Steps 6 and 7 keep the links, and the Play button is removed if the target is not live at launch.

17. Age wording. Sources disagree: the app's review notes say "about ages 5 to 7" for Plus and Minus and "about grades 2 to 5" for the times tables; the store Kids band is recorded as "Ages 6 to 8" (decision of 2026-11-10); the site alt text says ages 5 to 7. Options: (a) use the app's own wording on the site and list the store band as an open conflict; (b) change the store band first. Recommendation: (a) until the owner resolves the store band. The site copy must match the store listing before the first copy PR.

## Defaults we will use unless you say otherwise

These stand as written. Each one can be overridden in one line of chat.

3. Sky token (--sky-low): change to the app's #e9f6fd. It is a small visible change to the door panel and the tile, and it matches the app.
4. Dog's name: closed. The dog is Leo, the default in DOG_NAMES (games-core.js), and the pass-2 clips seed Leo. Captions name him only where the clip shows him. The rename in Settings stays a claim row.
6. Fractions: three houses now. The Fractions card, the four-house art and its alt text stay held until a store build with Fractions is live (decision 11, option b).
7. Testimonials: none at launch. No quote is used without the parent's permission.
8. Video plan: record every planned clip with Step 4. No poster stands in for gameplay.
9. Per-clip size cap: 4 MB, H.264 MP4, preload metadata, no autoplay.
10. Clip controls: native controls only, no clip.js. Nothing autoplays, so reduced motion needs no code.
12. /clickers/: keep the page at its path, add a noindex meta tag, unlink it from nav and promotion, no footer link.
14. Parents board: the trust sentences go in page text over the open field; the parents board is redrawn in a Step 2 art task.
15. Kids' poster line: the app's own words, "Pick a house to start.", on the poster. The parent line stays on the page.
16. Hero line: name the live houses (Plus and Minus, Times tables, Division). Drop "covers fractions".
18. Pilot iPads (an assumption, not verified for the pilot district): the Safari 15 fallback is required for launch, not optional.
19. Launch timing: all pages together, since the frame is shared.
20. Container queries: drop them for flow layout with fluid sizes (auto-fit with minmax on min(100%, a rem value)). No px breakpoint survives. DESIGN.md, README.md and tests/home.test.js change in the same PR.
21. Touch targets: 48 px. tests/components.test.js changes from 44 to 48.
22. Video source: MP4 (H.264) only. No WebM copy; the iPad Air 2 check decides if this is ever revisited.
23. Reading level: a grade ceiling checked by a local script in tests/, plus the child walk-through gate and the learning-design-reviewer skill on the copy. The script is a rough gate, not proof.
24. Store badge: Apple's official download artwork, unaltered; its source is recorded in the PR.
25. walk-ipad length: trim the clip to 12 s or under. If the trim loses the cat, change the copy instead.
26. iPhone clips: crop the status bar band (Step 4 item 3) before any clip is used.
27. Clip provenance: any clip whose README does not show commit f6a4d49 and a Release build is re-recorded through Step 4.
28. Harness: the staging harness moves into tracked times-tables-games tools/record-site-clips.sh (Step 4). Staging copies are never the source.
29. Artifact publishing: assets are copied into /Users/andrewmceachin/projects/times-tables-games/.claude/tmp/site-round5/ and published from there, because the artifacts client refuses files outside the working folder.
30. Unverified claims in D: "you buy it once, and it plays offline, even in the car"; "pass one, and a certificate shows on the screen"; "every answer is typed against one timer"; "Balloon pop's faster speeds and Tag Shuffle's timed turn"; "a Less motion switch ... answers can go in by themselves". Each is checked in code or dropped before its copy ships. The store's own certificate wording ("a certificate on screen in the app, and a printable one on the website") is the one to use.

## Risks

- Video is the core proof and is mostly missing. The existing clips are not usable (see Round-5 outputs). Mitigation: Step 4 records from the exact build on sale; Step 5 records the missing clips before the video row ships, or the row is cut (decision 8).
- Claims that are not true of the build on sale. Mitigation: the Launch facts check and the claim table in each page PR. Unverified claims include "Shell Beach and Snowy Hill", "Puppy to Top Dog", "Tables 1 to 12", "Tug of war: Two players, one screen", "Leo's Dash", "Leo's map", "Walk with Leo: each round walks Leo another street" (the street rule is not yet read in code, and the round count is not checked), "printable certificates" (see the next risk) and "a chart of every fact" (the chart shows Fast, Known, Still learning or Not tried; a fact is Known after three right answers in a row). Each row names its source file (games-core.js, look-art.js, description.txt, app.js).
- Certificates. app.js says the certificate prints on the website only; the store review notes say the app has no printing or sharing, and the certificate shows on screen. Copy must say: "a certificate on screen in the app, and a printable one on the website".
- Offline. The store says the app plays offline from first launch. The web version's offline behaviour is not established (PROGRESS 2026-12-10 says the demo has no sw.js; a root sw.js exists in times-tables-games but the live web build is unchecked). Mitigation: the web sentence is dropped unless the live web build is checked offline (load, go offline, play a round).
- Safari 15 and Larger Text. Container queries are not supported on Safari 15, and browser media queries use the default font size, so rem breakpoints may not follow Safari's text size setting. Mitigation: decision 20; test on the iPad Air 2 at the largest text size with no horizontal overflow (scrollWidth equals clientWidth).
- Autoplay and motion. Mitigation: no autoplay (native controls only), or the clip.js path with data-autoplay removed; prefers-reduced-motion checked on the iPad.
- Page weight. The street PNG is about 84 KB on disk, not heavy. The risk is pixel dimensions far above the phone display, which matters only if the measured first load says so. Mitigation: measure the current Home first load before any WebP or srcset work (Step 2 baseline); keep the PNG unless the measurement says it is at risk. The fonts total about 176 KB.
- The contrast script lives only in the scratchpad. Mitigation: its pairs move into the existing tests/tokens.test.js (not a new file), in Step 2.
- Site publish. A failed GitHub Pages publish run poisons that commit: push a new commit, never rerun. Wait for a merge's publish before pushing the record. Live-site screenshots can show the old page after a merge (publish lag); check for the new code before diagnosing.
- Closing keywords. A PR body must not contain a closing keyword with an issue number, even "does not close", because GitHub links the issue at creation and edits do not unlink it. Use plain text references.
- Working tree. The worktree is shared with another agent writing in sibling folders. Each PR branch gets its own worktree in .claude/worktrees/, removed with its branches after the merge. No commit or push until the owner's yes.
- /clickers/ removal from search or links can strand old links. Mitigation: keep the page at its path, and check that the old URL still loads.
- Parent-facing claims could read as a promise about privacy. Mitigation: the trust lines use the store's wording and are reviewed against the privacy policy (decision 5).
- The worksheets site (worksheets.hearthandwit.com, linked from the footer) and its privacy page are a second product on a kids' site. Mitigation: a Step 3 check of that site for trackers and third-party requests before the link stays. The support page's Etsy legal link is replaced by the studio's own statement or removed.
- Git history growth. Each clip re-encode adds MP4 (and WebM) blobs to history permanently. Mitigation: Step 5's budget and removal rule; the owner chooses how often the retake rule runs.

## Page weight budget (proposed, to confirm in Step 11)

- Step 2 measures the current Home and Math Hound first-load bytes (HTML, CSS, fonts, images at the size shown) as the baseline. The budget below is kept only if the baseline says it is at risk.
- Home and Math Hound, first load without video: under 600 KB total.
- Each video clip: under 4 MB (decision 9), preload=metadata only, no autoplay.
- Video folder total: under 40 MB (proposed, owner to confirm). Every file under 100 MB (GitHub's hard limit), checked in Step 5.
- Nothing loads from outside the site (tested in Step 2).

## Steps in detail

Each step is one pull request on hearthandwit-site unless it says times-tables-games. Each task names its files and a check. No step is merged without the owner's yes.

### Step 0. Decisions (owner, no PR)

Owner answers the six owner decisions (1, 2, 5, 11, 13 and 17) in chat. The defaults list below stands unless the owner overrides a line. Record the answers and the defaults in design/round-5/decisions.md (committed in Step 1's PR). Check: every owner decision has an answer or an explicit "later" with a deadline before the step that needs it. Decisions 5, 11, 13 and 17 gate the Home and Math Hound copy.

### Step 1. Rebase on main and the decisions record (hearthandwit-site)

1. Rebase the launch-plan branch onto main (0cf5b43 has PR #17). No merge is needed: PR #17 is already merged. Decision 11 confirms which build is on sale first.
2. Add design/round-5/decisions.md with the answers from Step 0.
3. Remove the clicker remnants the rebase does not clear: the "Make" nav link (index.html line 28), the "Make and hold" door (index.html line 46) and the "Make and hold" section (index.html line 83). Math Hound's clicker link is removed in Step 7. Repoint or remove any anchor that targets #make.
4. Update tests/home.test.js: retire the clicker assertions (Math Hound linking to /clickers/ at line 107; Home linking to /clickers/#... at lines 129 to 136; the clickers page tile count at line 131; the clickers block at line 186; the clicker tile link checks at lines 168 to 171). Keep the clickers page test only if the page stays (decision 12), and invert one test: no href to /clickers/ on index.html or math-hound/index.html, and no href to #make.
5. Files: design/round-5/decisions.md, index.html, math-hound/index.html (Math Hound's clicker link is in Step 7), tests/home.test.js.
6. Check: a mechanical test, not a grep by eye: no href to /clickers/ or #make on index.html or math-hound/index.html; no clicker word in any meta description, og attribute, alt text or visible text on those two pages (the test reads the whole file, not only the body); `node --test tests/*.test.js` passes with the new count stated in the PR (not assumed to be 67).

Parallel: can run with Step 2. Needed before Steps 3 and 6 to 10.

### Step 2. Tokens and components, the container and media decision (hearthandwit-site)

1. Owner decision 20 first. Under option (b), remove every @container rule and replace it with flow layout (auto-fit with minmax on min(100%, a rem value)), and remove the px breakpoint at components.css:103. Under option (a), keep the rem container queries and state each grid's Safari 15 fallback. Either way the same PR updates DESIGN.md (the Larger Text section), README.md and the home.test.js assertions that every breakpoint is a rem container query.
2. The rules to decide, by file and line: components.css:103 (px, must go); components.css:188 (forced-colors, keep); style.css:15 and tokens.css:130 (reduced motion, keep); style.css:47, 54, 61, 72, 113, 125, 180, 196, 197, 217 (rem container queries, decision 20).
3. Apply tokens-proposal.css to tokens.css, keeping every existing first-block value except --sky-low (decision 3). Add the new tokens from the extension: scene band colors (sky, hills, grass grounds with ink text), the kid action (Math Hound yellow with an ink edge and lip, if decision 2 allows it), the shot frame (hairline), the feature row, the trust block, the FAQ, the video frame. Name the label pair (ink on the yellow and on its deep shade) and add it to tests/tokens.test.js.
4. Add components from design/round-5/system/extension.md to components.css: scene band, lead action, shot frame, feature row, trust block, FAQ, video frame. Each with states, keyboard, screen-reader text, forced-colors outline, Larger Text (em or rem), and reduced-motion rules. Touch targets 48 px (decision 21). Zero the sign press sink under prefers-reduced-motion.
5. If decision 2 allows the ink edge outside the sign board, change DESIGN.md's frame rule and tests/components.test.js line 44 in this PR, with the exact allowed selector set (the kid action only).
6. Add an outline in forced-colors mode and a plain :focus fallback beside :focus-visible.
7. Measure the baseline first-load bytes of the current Home and Math Hound (the budget note). Record the numbers in the PR. Do not add WebP or srcset unless the baseline says it is at risk.
8. Cache tags: raise each `?v=` (tokens.css from 2, components.css from 4, style.css from 11, and favicon.svg or logo.svg if they change) in all five HTML pages in this PR; the test fails if the tags differ.
9. Tests: tests/tokens.test.js gains the new pairs and the contrast floors (the contrast scratchpad script is retired; no new contrast test file). tests/home.test.js gains: (a) a test that fails on any `style="` attribute in the pages and in .css and video files; (b) a test that fails on any src, srcset, url() or rel=stylesheet pointing off-site (outbound a href is allowed); (c) a test that fails on px inside any @media or @container rule in every .css file (the current test covers style.css only). The video existence test is extended in Step 5.
10. Files: tokens.css, components.css, style.css (only where the frame or decision 20 changes it), DESIGN.md, README.md, tests/tokens.test.js, tests/components.test.js, tests/home.test.js, and the five HTML pages for the `?v=` tags.
11. Check: `node --test tests/*.test.js` passes with the stated count; no px in @media or @container in any .css file; grep finds no `style="`; no outside load; the baseline numbers are in the PR; a screenshot of the frame at 390 px and 1280 px is reviewed by the owner (gate).

Parallel: can run with Steps 1, 4 and 5 (recording) after Step 0.

### Step 3. Shared frame: header, nav, footer, skip link (hearthandwit-site)

1. Update the header and nav in every page for the new frame; keep the studio mark and the quiet voice. The nav links are Math Hound, Support and the App Store badge. The "Make" item is removed (Step 1 item 3). Clickers is not in the nav (decision 12).
2. Update the footer: privacy, support, the store link (already on the privacy page via PR #387), and the company line. Check the worksheets site (linked from the footer) for trackers and third-party requests before its link stays; drop the link if the check fails. Replace the Etsy legal link on the support page with the studio's own statement or remove it.
3. Add a skip link styled in components.css (the a.css problem must not repeat: the skip link loads its styles from the page's real stylesheet).
4. Sticky header: add scroll-margin-top on every in-page anchor (var(--header-room)).
5. Badge: confirm art/badges/download-on-the-app-store.svg is Apple's official marketing artwork, unaltered and sized per Apple's badge rules (48 px tall, decision 24); record its source in the PR; the link goes only to the live listing (id6832071385).
6. Cache tags for any changed shared file (Step 2 item 8 rule).
7. Files: index.html, math-hound/index.html, support/index.html, clickers/index.html, 404.html, style.css, components.css.
8. Check: tests/home.test.js: every internal href and anchor resolves (this already exists for local files and in-page links; extend it to the skip link and the anchors); tools/check-links.sh is run by the owner with network for outside links, and its page list is updated if a page is added; axe-core, vendored into tests/vendor/ with its MIT license file (owner to approve the file), run in the cached Chromium (Playwright chromium 1208, per the memory note) on each page at 390 px and 1280 px; keyboard tab order reviewed in a screenshot gate; the worksheets trackers check result is in the PR.

Depends on Steps 1 and 2.

### Step 4. Video pipeline (times-tables-games)

1. Add tools/record-site-clips.sh in times-tables-games/tools/. It boots a Simulator (iPad and iPhone, named devices), installs a Release build of the exact commit that the build on sale comes from (decision 11), drives a fixed scripted route by taps from a seed file, records with `xcrun simctl io recordVideo`, and writes the clip. It does not record from main or from a Debug build. The starting point is the pass-2 harness at /Users/andrewmceachin/projects/times-tables-games/.claude/tmp/site-round5/harness/ (git-ignored staging). It moves into tracked tools/ as record-site-clips.sh, keeping its routes, the Leo seed and the Release-only build check; the staging copy is never the source of a published clip.
2. Before a clip is accepted, the script reads the build id and the house names on the first frame and fails if they do not match the build on sale. It also reads the dog's name on the first frame and records it in the README (decision 4).
3. Encode with ffmpeg: H.264 MP4 with the Main profile at level 3.1 or lower (decision 22), yuv420p, faststart, no audio; verify with ffprobe (profile, level, pixel format). The two iPhone clips crop the status bar band (height measured on a full-size first frame), because the pass-2 check found 09:41, signal and battery in every frame. Optional WebM only if decision 22 keeps it. A poster JPG from a chosen frame. Output names match the plan: walk-ipad, home-ipad, dash-ipad, tug-ipad, balloons-ipad, map-ipad, walk-iphone, home-iphone.
4. Write a README per clip, generated by the script: route, seed, build commit and configuration (Release), duration, size, on-screen content, the dog's name, and a text description for screen readers.
5. Add the retake rule to tools/README.md: retake a clip when any PR changes the screens it shows (ios/look/, the game's screen files), and on every App Store version. tools/check-clip-staleness.sh compares each clip's build commit against the build on sale and lists stale clips.
6. Add tests: tools/test-encode.sh encodes a fixture and fails if the MP4 is over the size cap, if the profile or level check fails, or if the poster is missing.
7. Files: times-tables-games/tools/record-site-clips.sh, tools/encode.sh, tools/check-clip-staleness.sh, tools/README.md, tools/test-encode.sh. Recording output goes to ios/build (git-ignored) and is not committed.
8. Check: the test script passes; the staleness script runs; the Simulator devices are deleted after the run. Owner gate: one walk clip is reviewed for accuracy (the build, the houses, the dog name) before the rest are recorded.

Parallel: runs with Steps 1 to 3 (different repo). Blocks Step 5.

### Step 5. Clips for the site (hearthandwit-site, video/ folder)

1. Pass-2 clips (balloons, dash, home, map, tug and walk for iPad) are re-recorded with Step 4's script from commit f6a4d49, Release, or their README must prove that build. Until then they are candidates only (see Pass 2). Then record the iPhone clips: walk-iphone and a clean home-iphone (the pass-2 home-iphone and walk-iphone show the status bar and must be cropped or re-recorded). The pass-1 home-ipad is replaced: it shows Fractions and a settling screen.
2. Copy the MP4 (and WebM only if decision 22 keeps it) and JPG files into video/ at the site root. Record each clip's README text in video/README.md (not a report file; it is the caption source).
3. Captions say what the clip shows. Check each alt text by eye against the clip and correct it (the existing walk-ipad text says "passing a sleeping cat", which the notes do not show). Each clip has a visible caption under it, not only alt or aria-describedby text. Avoid "pick a house" unless a pick is on screen.
4. Files: video/*.mp4, video/*.webm (if kept), video/*.jpg, video/README.md.
5. Check: every clip is under the size cap (decision 9); the video folder is under the budget; every file is under 100 MB; each clip has a poster and a text description; tests/home.test.js is extended so that every video reference (video src, source src and poster) in a page exists in video/, with a test case using a deliberately missing clip that must fail; each clip plays on an iPad Air 2 (iPadOS 15, Safari 15) from its MP4 alone, checked by hand (gate); the owner watches each clip once (gate); the dog's name matches decision 4 in every caption.

Depends on Step 4 and decision 8. Blocks Steps 6 and 7.

### Step 6. Home (hearthandwit-site)

1. Hero: the street art (art/math-hound/street.png, kept as PNG unless Step 2's baseline says otherwise). The hero line is held until decision 16 is answered. Play button (yellow, ink edge, 48 px min) only if decision 13 keeps a live web target; the App Store badge (id 6832071385) stays.
2. Trust block directly under the hero (decision 5), as plain text in the trust component, in the store's wording. The offline line applies to the app only.
3. Video row: the clips from video/ with native controls (decision 10), muted, playsinline, preload metadata, poster, no autoplay. Source order MP4 first (decision 22). Each clip has a visible caption and a text description.
4. House cards: Plus and Minus, Times tables, Division. Fractions only after decision 6 (a store build with Fractions is live). Each card is a whole link into the Math Hound page section, with a picture plus name (reading-level gate, decision 23).
5. One kid action: "Pick a house to start." as a single link (the target is the Math Hound page or the store, decisions 2 and 13). No second kid action on the screen.
6. Grown-ups band: the store's lines (decision 5). The chart line uses the four states in the store's wording. The certificate line reads "a certificate on screen in the app, and a printable one on the website".
7. Meta description and og:description rewritten without clickers (they say "clickers to hold" now). Add the alt text check.
8. Reading-level check: a local readability script in tests/ with a stated grade ceiling for kid-facing text (decision 23), and the learning-design-reviewer skill run on the copy.
9. Files: index.html, style.css, components.css, tests/home.test.js.
10. Check: tests/home.test.js passes (the no-clicker mechanical test from Step 1, the ?v= test, the no-outside-load test, the video existence test); a claim table in the PR body (each app claim, its source file, the build and the screen it was checked on), with no closing keyword and no issue number closing; the iPad Air 2 at Safari 15 screenshot gate; Larger Text at the largest setting with no horizontal overflow; contrast test passes; axe run passes; the child walk-through gate (decision 23).

Depends on Steps 2, 3, 5 (clips) and decisions 1, 2, 5, 6, 10, 13, 16, 20, 21, 23, 24.

### Step 7. /math-hound/ page (hearthandwit-site)

1. The sign board on the street (the app's sign style, with the ink edge and lip on pressable parts only, as decision 2 allows).
2. The houses list shows the three houses now. A Fractions item is added only after decision 6 (cite math-hound/index.html lines 49 to 53 for the list). The title says the number of houses that are live, not "Three houses on one street" while listing four.
3. Walk with Leo: clips from video/ (walk-ipad, walk-iphone), with captions that match the clip and the dog's name per decision 4.
4. Remove the clicker link (`door--ck door--solo` href="/clickers/") and its copy.
5. The App Store badge; "Play on the web" only if decision 13 keeps it, linking to timestables.hearthandwit.com. The "Misses are never red" card keeps "A wrong answer is never shown in red"; the typing sentence is qualified to Practice ("In Practice, the child types the right answer") or dropped, because Plus and Minus Play picks one of four answers and Pull together lights the answer.
6. Open Graph: og:title, og:description (no clickers), og:image (absolute URL to art/og/math-hound-1200x630.png, redrawn in a Step 2 art task so its line names the houses live), og:url, twitter card. Each canvas candidate is checked against the build on sale.
7. Grown-ups band (same store lines as Home, with the page's scope added).
8. Files: math-hound/index.html, math-hound/mh.css or style.css, art/og/math-hound-1200x630.png, tests/home.test.js (or tests/math-hound.test.js).
9. Check: the same as Step 6, plus an og tag test (tags present, image file exists) and a link from Home to this page works. Cache tags as in Step 2.

Depends on Steps 2, 3, 5 and decisions 1, 6, 13, 14, 16, 20, 23.

### Step 8. /support/ page (hearthandwit-site)

1. Update the frame; keep the support contact as support@hearthandwit.com only (the ajm@ address ended 2026-11-07).
2. Plain-language help: what the app needs, the store link, the privacy link, a FAQ block from the components (FAQ component from Step 2). The Etsy legal link is replaced or removed (Step 3 item 2).
3. Files: support/index.html, style.css if needed.
4. Check: the email link is correct; the local link test passes; axe on the page at both sizes; Larger Text check; contrast test.

Depends on Steps 2 and 3. Parallel with Steps 9 and 10.

### Step 9. 404 page (hearthandwit-site)

1. A 404.html in the new frame with Leo (the default name; decision 4), one line, and a link home. Keep the wording plain.
2. Files: 404.html, style.css or components.css.
3. Check: a request to an unknown path returns the 404 page locally (a test serving the folder with a simple static server); the home link works; axe passes.

Depends on Steps 2 and 3.

### Step 10. /clickers/ demoted but intact (hearthandwit-site)

1. Keep the page at its path with its content; update only the frame (Step 3) and add the robots noindex meta if decision 12 says so.
2. Remove it from the nav and any promotional copy on the site; leave one footer link only if decision 12 says so.
3. Files: clickers/index.html.
4. Check: the old URL loads with status 200 locally; no link on Home, Math Hound or Support points to it except the footer if kept (the mechanical test from Step 1); the page text is unchanged except the frame.

Depends on Step 3. Parallel with Steps 8 and 9.

### Step 11. Launch check (hearthandwit-site)

1. Links: the local link test over all pages, including the 404 and the clickers page; tools/check-links.sh with network for outside links, run by the owner.
2. Page weight: measure the first-load bytes per page against the budget; video files are checked separately against the cap and the 100 MB limit.
3. Lighthouse: run locally against the cached Chromium only if it can run offline; otherwise say so in the PR and record the axe and contrast results instead.
4. axe-core on every page at 390 px and 1280 px, in the cached Chromium (vendored per Step 3).
5. iPad Safari: the owner's iPad Air 2 (iPadOS 15, Safari 15) and one current iPad (iPadOS 17 or later): every page at the largest text size, reduced motion on, no horizontal overflow, and each video played and paused by hand.
6. VoiceOver on iPad: each page read through once; each clip's text description and the pause control announced.
7. Publish: after merge, wait for the Pages publish to finish green before judging the live site (a failed run is fixed by a new commit, never a rerun); check the live page for the new code before diagnosing any old look (publish lag).
8. Files: the report goes in the PR body and in PROGRESS.md (Step 12), not as a separate report file.
9. Check: all of the above pass, or each failure has an owner decision.

Depends on all page steps.

### Step 12. README and PROGRESS (hearthandwit-site and times-tables-games)

1. Update README.md and PROGRESS.md once, at the end of the session or when the owner wraps up: changes, decisions, files touched, next steps (per the owner's CLAUDE.md rule; not after each step).
2. Track the steps in tasks/todo.md during the work.
3. Check: the two files list every PR merged in the round and the open decisions still left.

## Sequence and parallel work

First PR within days of approval:

- Day 0: owner answers decisions 1, 2, 5, 11, 13 and 17 (Step 0). Decision 11 (which build is on sale) is confirmed in App Store Connect in the same reply.
- PR A (Step 1): rebase on main (PR #17 is already merged), clicker remnants removed, decisions record added. Small; opens first.
- PR B (Step 2): tokens, components and the container decision, with tests. Opens once decision 2 is answered and the defaults for 3, 20 and 21 stand. It is the first design PR.
- In parallel in times-tables-games: PR C (Step 4), the video pipeline, built from the build on sale. Opens now; the defaults for 8, 10 and 11 stand unless the owner overrides them.

After PR A and PR B merge (both need the owner's yes):

- PR D (Step 3): shared frame, nav, footer, skip link, badge check.
- Parallel after Step 3: PR E (Step 8, support), PR F (Step 9, 404), PR G (Step 10, clickers demoted).
- Step 5 (clips into video/) after PR C is merged and the clips are recorded from the build on sale.
- PR H (Step 6, Home) and PR I (Step 7, Math Hound) after Steps 3 and 5. They share style.css and components.css, so the second PR rebases after the first merges.
- Step 11 (launch check) after all pages merge. Step 12 at the end.

Parallel groups: {Step 1, Step 2, Step 4} at the start; {Steps 8, 9, 10} after Step 3; {Steps 6, 7} after Step 5. Serial: Step 0, then Steps 1 and 2, then Step 3, then Step 5, then Steps 6 and 7, then Step 11, then Step 12.

## Recommended direction and order of the owner's answers

The fastest path to the first PR is to answer decisions 1, 2 and 11 in the next reply; the defaults for 3, 20 and 21 then stand. Decisions 5, 13 and 17 gate the Home and Math Hound copy, so answer them before PR H and PR I. Every other decision is on the defaults list and needs an answer only if the owner wants a change.

## Review notes

Skeptic pass of 2026-12-17: 45 findings across three lenses. Fixed in this draft: all blockers (container queries and the px breakpoint, the store build and the Fractions copy, the clips recorded from main) and all majors, with the minors taken where cheap. Rejected or narrowed:

- Reading level as an automatic test: narrowed. A readability script is a rough gate only; the child walk-through and learning-design-reviewer carry the judgment (decision 23).
- Closing decision 13 (web link) on the store's text: rejected. The store names the free website, which shows it exists, not that parents should be sent there at launch; the owner decides.
- Closing decision 17 (age wording) on the store text: rejected. The store Kids band ("Ages 6 to 8") conflicts with the app's own notes ("about ages 5 to 7" and "about grades 2 to 5"), so it stays open.
- Dropping the worksheets footer link outright: rejected for now. It stays pending a tracker check in Step 3; if the check fails, the link goes.
- Dropping WebM outright: narrowed. WebM is kept only if decision 22 says so; the iPad Air 2 test decides (decision 22 option c recommends dropping it).
- Lighthouse as a required gate: narrowed. It runs only if it can run offline; axe and the contrast test are the required checks.
