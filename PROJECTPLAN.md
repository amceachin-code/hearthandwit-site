# Fractions on the site (round 6)

Status: approved by the owner, 2026-12-17, with Q1 to Q3 answered (each took the recommended choice). Nothing in it is built yet.

## Goal

Math Hound 2.2.0 (build 35, from times-tables-games main at fcc4d8d3) adds a fourth house, Fractions, and a Plus and Minus game, Pull together. It was submitted for App Review on 2026-12-17; 2.1.0 (build 30, three houses) is on sale. The site shows three houses in its words, its street pictures, its Open Graph image and its clips. This round brings all four up to date: words, pictures and clips.

## Decisions (owner, 2026-12-17)

- **F1 Plan first.** This plan, approved before any build.
- **F2 Merge when ready,** even if 2.2.0 is not yet on sale. The tests that forbid "fraction" on the pages (launch plan decision 6) are retired by this round.
- **F3 Words, pictures and clips.** New four-house street and Open Graph image, and new clips from build 35.

## Questions for the owner (answered 2026-12-17)

Answers: **Q1 A**, "New in version 2.2" until release day; **Q2** one sentence, no clip; **Q3** "Grades 3 and 4".


- **Q1. What the site says while 2.1.0 is still on sale (follows from F2).** Until Apple approves 2.2.0 and the owner releases it, a family that buys the app gets three houses, not four.
  - A (recommended): the Fractions card and the Math Hound page carry one line, "New in version 2.2". A one-line PR removes it on release day.
  - B: say nothing; the site describes 2.2.0 from the day this merges.
  - C: hold the merge until release after all (a change to F2).
- **Q2. Pull together.** It is new in 2.2.0 too (store text: "two children on one team take turns pulling a rope against the park's dogs"). Recommended: one sentence on the Math Hound page's Plus and Minus entry, no clip.
- **Q3. The Fractions card's age line.** The store text says "about grades 3 and 4". Recommended: "Grades 3 and 4" on the card, in the store's words. The hero's "Ages 5 to 10" stays (grade 4 ends at about age 10).

## Assumptions (labeled, with evidence)

- **A1.** Build 35 is what Apple releases as 2.2.0. Evidence: the submission names build 35 (times-tables-games PROGRESS, 2026-12-17). If Apple rejects and a new build ships, Step 2's staleness check against the new build says which clips to retake.
- **A2.** Every claim on the site comes from build 35's code or the owner-approved store text in `ios/store/2.2/` (PR #388). Nothing is written from memory.
- **A3.** Clear progress also clears the Fractions record in build 35. Evidence so far: `clearProgressBox` removes the whole record and the settings (app.js, build 35). Step 1 confirms it before Support's answer names four houses.

## Findings that shape the steps

- **The art tool was never merged.** `tools/site-art.js`, which drew `street.png`, `home-phone.png` and the house pictures, is in times-tables-games PR #332 (open, branch `331-site-art`). The site's current `street.png` and `home-phone.png` already show a Fractions house, from an older commit.
- **The clip recorder records only the build on sale.** `tools/record-site-clips.sh` refuses any checkout but `tools/build-on-sale.txt` (2.1.0, f6a4d49). Recording 2.2.0 before release needs an explicit, tested override; `build-on-sale.txt` itself changes only when 2.2.0 is on sale.
- **Posters must stay at most 764 px wide,** and Home and the Math Hound page under 600 KB without video (tests since PR #28; `encode.sh` since PR #391).

## Steps

| Step | Repo | What | Model, effort |
|---|---|---|---|
| 1 | app (read only) | Facts and claims table from build 35 | Sonnet 5.5, medium |
| 2 | app | Recorder override, new clip rows, record from build 35 | Sonnet 5.5, medium |
| 3 | - | Owner picks the takes (gate) | Opus 5.5 for the review, high |
| 4 | app | Four-house art from build 35 | Sonnet 5.5, medium |
| 5 | site | Home: four houses | Sonnet 5.5, medium |
| 6 | site | Math Hound page: Fractions, clips, Open Graph image | Sonnet 5.5, medium |
| 7 | site | Support, tokens, DESIGN, README notes | Sonnet 5.5, low |
| 8 | site | Launch check again | Opus 5.5, high |
| 9 | both | PROGRESS and README record, in the main session | Sonnet 5.5, low |

Order: Step 1 first. Then Steps 2 and 4 at once (different files in the app repo). Step 3 after Step 2. Steps 5, 6 and 7 one after another, in that order (each edits `tests/home.test.js` and may move cache tags). Then Step 8 and Step 9. Each step is one PR and merges on the owner's word.

## Steps in detail

### Step 1. Facts and claims table (app repo, read only)

1. From build 35 (fcc4d8d3): the house's name and its note (`FR.WORDS.house`, `houseNote`), the six game names and what a child does in each (`/fractions/street`, `share`, `lineup`, `same`, `half`, `together`), which are grade 3 and which grade 4, whether pictures show the parts, and whether any game has a clock.
2. Pull together: its name on screen and what the two children do.
3. Clear progress: confirm A3 (the Fractions record is cleared too).
4. A claims table: every sentence Steps 5 to 7 will add, with its source (file and line in build 35, or the store text file).
5. Files: none changed; the table goes in the Step 5 PR body and in `design/round-6/claims.md`.
6. Check: every new sentence has a source; any claim without one is dropped.

### Step 2. Clips from build 35 (app repo)

1. `record-site-clips.sh`: an explicit override (`CLIP_BUILD=<commit>:<version>:<build>`) to record from a build that is not yet on sale. Without it, nothing changes. The clip metadata records the build it came from, as today.
2. `test-encode.sh`: the override records only from a clean checkout at the named commit, and a mismatch still fails.
3. `tools/site-clips.tsv`: new rows `home-ipad` and `home-iphone` (four houses; the same names, so the site's references hold), and two Fractions takes on iPad, for example the number-line game and Share it (picked in Step 1 by what shows best in 10 to 14 seconds).
4. Record and encode from build 35. Posters 764 px or narrower.
5. Files: `tools/record-site-clips.sh`, `tools/test-encode.sh`, `tools/site-clips.tsv`, `tools/README.md`.
6. Check: `tools/test-encode.sh` passes; `check-clip-staleness.sh` with the override lists the new clips as current; each clip under 4 MB.

### Step 3. Owner picks the takes (gate)

1. Send the four new clips (and a second take where one is weak) to the owner.
2. Check: the owner names each take to use. Nothing moves to the site before this.

### Step 4. Four-house art (app repo)

1. Bring PR #332's `tools/site-art.js` up to build 35 (on its own branch, or a new one), and render: the street with four houses (wide, and the cropped band the site uses), `house-frac.png`, and `home-phone.png`.
2. Files: `tools/site-art.js` and its test, in PR #332 or its successor. The pictures go to the site in Step 5.
3. Check: each picture shows the four houses, Leo by his default name, no status bar; the owner looks at the street.

### Step 5. Home: four houses (site)

1. The hero line names fractions ("Plus and minus, times tables, division and fractions." or the Step 1 wording); the street picture shows four houses, with a new alt text.
2. A fourth house card: Fractions, its line from Step 1, its age line (Q3), linking `/math-hound/#fractions`; the Q1 line if A.
3. The two iPhone clips: `home-iphone` replaced by the four-house take.
4. Tests: retire the three "no fraction" assertions; four cards in order with their anchors; the new kid lines in `tests/kid-lines.json` at grade 3 or under; the clip test's caption rule.
5. Files: `index.html`, `art/math-hound/` (new street band and `house-frac.png`), `video/` (new home-iphone files and README), `style.css` if the four cards need it, `tests/home.test.js`, `tests/kid-lines.json`, `tests/video.test.js`; the cache rule if any CSS changes.
6. Check: static and browser tests; Home under 600 KB; screenshots at 320, 390 and 1280; claims table attached.

### Step 6. The Math Hound page (site)

1. "What a child does" gains Fractions with the `#fractions` anchor, and (Q2) a Pull together sentence in Plus and Minus.
2. The clip row: `home-ipad` replaced by the four-house take, and the two Fractions clips added (eight clips; the page must still meet 600 KB, so a clip may be dropped if not).
3. The Open Graph image redrawn with the four-house street; the meta description names fractions.
4. Files: `math-hound/index.html`, `art/og/math-hound-1200x630.png`, `video/`, `tests/home.test.js`, `tests/video.test.js`.
5. Check: as Step 5, plus the Open Graph image at its size.

### Step 7. Support and the record of the house color (site)

1. Support's "How do I start over?" names four houses (once A3 holds). "What Math Hound needs" is unchanged.
2. `tokens.css`: `--roof-frac`'s comment no longer says it is held back. `DESIGN.md` and `README.md` say the fourth house is on the pages.
3. Files: `support/index.html`, `tokens.css` (comment only, so no cache move unless a rule changes), `DESIGN.md`, `README.md`, `tests/home.test.js`.
4. Check: static and browser tests.

### Step 8. Launch check again (site)

1. Local links, axe at 320, 390 and 1280, layout to 312 percent, page weight, the video budget, the live publish.
2. The owner's iPad Air 2 (Safari 15) plays each new clip; VoiceOver reads each new caption.
3. Once 2.2.0 is on sale: `tools/build-on-sale.txt` moves to build 35 and `check-clip-staleness.sh` reports every clip current; the Q1 line comes off if A.
4. Check: all pass, or each failure has an owner decision.

### Step 9. Record (both repos, main session)

1. Site `PROGRESS.md` and `README.md`; app `PROGRESS.md` for Steps 2 and 4 at merge (WORKFLOW).
2. Check: every PR of the round and each open decision is listed.

## Risks

- Apple rejects 2.2.0 and the site already shows Fractions (F2). Q1's line A limits the harm; reverting Step 5 and 6 is the fallback.
- Eight clips on the Math Hound page break the 600 KB budget. Posters are capped, so the check is on the count; drop the weakest clip if needed.
- PR #332 may be far behind main; bringing it to build 35 may take a rebase of its own.

---

# Earlier: the launch revision (round 5)

# Hearth & Wit launch revision (round 5)

Status: waiting on the owner's approval, 2026-12-17.

Repo: hearthandwit-site, worktree `launch-plan`. Application source: times-tables-games. Plan inputs: design/round-5/plan-draft.md (pass 2), design/round-5/system/, design/round-5/video/README.md.

## Goal

Launch Math Hound's public site: Home, /math-hound/, /support/, the 404 page and the shared frame. Each page must:

1. Show real gameplay, self-hosted, so a parent or child sees the game before downloading it.
2. Look closer to the 2.1 game scenes (the drawn street, Leo, the sign board) while keeping the studio's quiet type and voice.
3. Give parents checkable trust lines, and give a child one clear way in: "Pick a house to start."

Clickers are off Home and /math-hound/ (PR #17, merged on main as 0cf5b43). /clickers/ stays at its path, demoted. No Fractions anywhere until a store build with Fractions is live. Nothing is pushed or merged without the owner's yes. The first PRs open 2026-12-18 and no later than 2026-12-19, as the dated sequence below says; the PR push follows from there.

## Decisions

### Owner decisions (2026-12-17, final)

- D1. Direction D, "Street with a play reel". Artifact https://claude.ai/artifact/NE4kR8RmqjuoGmaLHCsvvP, source design/round-5/directions/D/. Fix before or during build: the three house cards link to /math-hound/ (its sections); add a Home link in the nav; every claim not verified in build 30's code is checked at f6a4d49 or dropped (list below).
- D2. Frame "scene bands" (design-system Option B). Sky and grass section grounds carry ink text only; one yellow Play action per screen with the game's ink edge; hairline screenshot and device frames. The frame's type (Bricolage Grotesque, Figtree) and company voice stay. DESIGN.md's frame rule and tests/components.test.js line 44 change in the same PR (Step 2).
- D3. Remove every "Play on the website" button and every link to timestables.hearthandwit.com from Home and /math-hound/. The App Store badge is the one action. The web app stays at its own address. Privacy and accessibility links on timestables.hearthandwit.com stay, because they are the app's policy pages.
- D4. Ages: one line on the site, "Ages 5 to 10". Each house keeps its own wording on its card: Plus and Minus "Ages 5 to 7" (see the open point below); Times tables "Tables 1 to 12". The store's age band is the owner's separate concern and this plan does not change it. Open point for the owner, not decided here: "as the app shows" is not literally true of the card. The app's own sentence is "For ages 5 to 7." (app.js:1028); "Ages 5 to 7" is a card label that no screen shows. Before the Step 5 PR the owner picks the card's wording: keep "Ages 5 to 7", or use "For ages 5 to 7." "Tables 1 to 12" is the app's tile and button wording (app.js:1321-1324), not a sentence; it is accurate as a card label.

### Defaults (from the draft, not overridden by the owner)

- Sky: `--sky-low` becomes #e9f6fd, the app's sky.
- Dog: Leo. A caption names him only where he is on screen.
- Houses: three (Plus and Minus, Times tables, Division) until a store build with Fractions is live. No Fractions card, art or alt text.
- Testimonials: none at launch.
- Every planned clip is recorded. No poster stands in for gameplay.
- Video: 4 MB cap per clip; H.264 MP4 only (no WebM); `preload="metadata"`; no autoplay; native controls; no clip.js. The site gets no new script for video.
- /clickers/: page kept at its path with a noindex tag; unlinked from nav and promotion; no footer link.
- Parents' trust lines are page text in a trust block, in the store's wording.
- Kids' line: "Pick a house to start."
- Layout: Safari 15 safe. No container queries and no px breakpoints. Any breakpoint is a rem `@media` query. Larger Text must work.
- Touch targets: 48 px minimum.
- Reading level: a grade ceiling checked by a local test, plus a child walk-through and the learning-design-reviewer skill on the copy.
- Store badge: Apple's official download artwork, unaltered; source recorded in the PR.
- walk-ipad is trimmed to 12 s or less. If the trim loses the cat, the copy changes instead.
- Clip provenance: every clip is recorded from commit f6a4d49 by the Step 1 script, in a Debug build with MARKETING_VERSION=2.1.0 and CURRENT_PROJECT_VERSION=30. Debug is required: Release builds ignore the -route and -seed launch arguments the script drives (times-tables-games ios/README.md, "Launch arguments"). Debug and Release draw the same screens from the same commit.
- The staging harness moves into tracked times-tables-games `tools/record-site-clips.sh`. Staging copies are never the source of a published clip.
- Artifacts are published only from copies in /Users/andrewmceachin/projects/times-tables-games/.claude/tmp/site-round5/.

### Build on sale

2.1.0 build 30, from f6a4d49, before Fractions. The sale date (2026-12-16, from the owner's notes) is cited from App Store Connect's version status, not from PROGRESS.md: the f6a4d49 PROGRESS.md does not record it. The store description and review notes describe the same three houses; their text is cited from App Store Connect, since neither file is in the f6a4d49 tree. The owner confirms the build in App Store Connect before the Step 5 copy merges.

### Claims to check in code at f6a4d49, or drop

Each page PR carries a claim table: claim, source file (games-core.js, look-art.js, app.js, description.txt, review-notes.txt), build and screen checked. description.txt and review-notes.txt are not in the f6a4d49 tree (ios/store holds only screenshots and a README), so a claim that cites them names the App Store Connect page for 2.1 build 30 instead.

- "plays offline, even in the car" (app only, not the web version). Offline holds in code: the iOS app loads its files from the bundle, and tools/build-ios.js refuses to build unless signInLive is false. "Buy once" is not in the code; it is checked against the App Store Connect copy for 2.1 build 30, and that page is cited in the claim table, or the phrase is dropped from site copy.
- "pass one, and a certificate shows on the screen" (use the store wording: "a certificate on screen in the app, and a printable one on the website")
- "On a diploma, every answer is typed against one clock" (app.js:10530, 10548, 10571). Not a general claim: other games offer four-choice answers, and Balloon pop gives each question its own time.
- Balloon pop's faster speeds (app.js:5632, games-core balloonLimit); Tag Shuffle's timed turn, marked "app only" (APP_ONLY_GAMES, app.js:695; no website version). The Tag Shuffle claim stays out of Home, /math-hound/ and /support/.
- A Less motion switch; "answers that go in by themselves", named for Tug of war only (an answer goes in at its last digit with no Go: README, build 22 #251). No other game gets this line.
- "Walk with Leo: each walk takes Leo down one street, and Another street walks the next" (app.js:11896-11900; games-core 8676, "Next: Oak Street"). The app says walk, not round, since "round" means something else here (Balloon pop, Lightning round).
- Shell Beach and Snowy Hill; Puppy to Top Dog; Up and Away
- "Tables 1 to 12" (app: tiles 1 to 12 and an "All 1 to 12" button, app.js:1321-1324); Plus and Minus "Ages 5 to 7" (app: "For ages 5 to 7." on the Grown-ups page, app.js:1028; no card label says it; see D4); the Division wording
- "Tug of war: two players, one screen"; Leo's Dash; Leo's map
- The chart: four states (Fast, Known, Still learning, Not tried); a fact is Known after three right in a row
- "A wrong answer is never shown in red"; the typing sentence on /math-hound/ is qualified to Practice or dropped
- "No account"; "no ads or tracking"; "progress stays on the device"

## What exists today

- Plain hand-written HTML and CSS on GitHub Pages. No build step. No inline style attributes.
- Root pages: index.html, math-hound/index.html, support/index.html, clickers/index.html, 404.html. Shared: tokens.css (`?v=2`), components.css (`?v=4`), style.css (`?v=11`), favicon.svg (`?v=4`), DESIGN.md, README.md.
- The launch-plan branch is based on 1beb942. Main has 0cf5b43 (PR #17). Rebase first.
- Clicker remnants in the launch-plan tree: the "Make" nav link, the "Make and hold" door and section (index.html lines 28, 46, 83). Re-check the line numbers after the rebase.
- math-hound/index.html lists three houses (lines 49 to 53); the hero alt text names four. Fixed in Step 5 and Step 6.
- Container and media rules: components.css:103 is a px container query (must go); components.css:19 (body container) and :71 (.doors container-type) are container machinery too (must go); style.css:47 to 217 are rem `@container` rules (dropped by default); components.css:188 (forced colors) and style.css:15 and tokens.css:130 (reduced motion) stay.
- Tests: tests/tokens.test.js (contrast), tests/components.test.js (token scope, line 44), tests/home.test.js (local links, no inline style, clicker assertions). The count changes; each PR states its own count.
- Art: art/math-hound/street.png (2732x2048, about 84 KB), home-phone.png, SVG hills and trees. No Fractions house art.
- Design system: design/round-5/system/ (audit.md: 22 findings, 62/100; extension.md; tokens-proposal.css).

## Round 5 summary

Directions. Scores come from the critique record (parents, kids and brand, accessibility and build). D has no score on file.

| Direction | Artifact | Parents | Kids and brand | Access and build | Status |
|---|---|---|---|---|---|
| A, Step into the street | https://claude.ai/artifact/9phFKTs4kXYivNxRQJyhFY | 7 | 8 | 6 | Alternative. Later artifact https://claude.ai/artifact/7yU7gvmQ5ojJ1wEbQZj1fP has clean links and no phone file. |
| B, Parent-trust first | https://claude.ai/artifact/6nz2pdv57Qx6qzgCJjh7Lm | 6 | 6 | 5 | Not chosen. Overview text only. |
| C, Play reel | https://claude.ai/artifact/EiaTYM64f8WGr2YMLyHpzi | 5 | 7 | 7 | Not chosen. Empty canvas; production notes visible. |
| D, Street with a play reel | https://claude.ai/artifact/NE4kR8RmqjuoGmaLHCsvvP | not scored | not scored | not scored | Chosen (D1). House links, Home link and claims to fix. |

Clips. Checked 2026-12-17 from the pass-2 set. The existing clips are candidates only until re-recorded in Step 4.

| File | Length, size, frame | Shows | Status |
|---|---|---|---|
| walk-ipad.mp4 | 16.1 s, 426 KB, 982x1280 | Tiptoe prompt 2 x 9 = 18, "A flip!", sleeping cat, houses | Trim to 12 s or less (default 25 in the draft) |
| home-ipad.mp4 | 9.0 s, 124 KB, 982x1280 | Three houses, Leo on the road, Walk with Leo menu | Candidate; no Fractions |
| dash-ipad.mp4 | 8.3 s, 149 KB, 1280x930 | Leo's Dash, "Yes! 6 x 4 = 24", "Leo found the ball!" | Candidate |
| tug-ipad.mp4 | 9.6 s, 220 KB, 1280x930 | Blue and Yellow teams, "Right!" | Candidate; dog name not on screen, so caption does not name Leo |
| balloons-ipad.mp4 | 10.0 s, 70 KB, 982x1280 | Plus and Minus Balloons, a difference over four balloons | Candidate; check the miss state at full size |
| map-ipad.mp4 | 11.0 s, 167 KB, 982x1280 | Snowy Hill, Squishy Square, Encino Circle; Shell Beach with Sandy Cove next | Candidate |
| walk-iphone.mp4 | 10.0 s, 140 KB, 604x1280 | 5 x 7 keypad, "Over!", tiptoe over the cat | Status bar cropped (owner, 2026-12-17); re-record in Step 4 |
| home-iphone.mp4 | 10.0 s, 106 KB, 604x1280 | Three houses, Times tables menu | Status bar cropped; re-record in Step 4 |

The /math-hound/ page shows six clips: walk-ipad, home-ipad, dash-ipad, tug-ipad, balloons-ipad, map-ipad. Home's video row shows the two iPhone clips (a plan choice; the owner confirms it in the Step 5 PR). The pass-1 clips (commit fcc4d8d3 in times-tables-games, not in this repo; home-ipad with Fractions, a settling screen) are superseded and are not carried over.

## Risks

- Video is the proof and is not yet recorded from the build on sale. Mitigation: Step 1 records all eight from a Debug build of f6a4d49; the owner watches one walk clip before the rest are recorded.
- Claims not true of build 30. Mitigation: the claim table in each page PR; any claim that fails is dropped.
- Safari 15 and Larger Text. Mitigation: no container queries and no px breakpoints; the iPad Air 2 check at the largest text size, with no horizontal overflow.
- The frame relaxes toward the game. Mitigation: DESIGN.md and the frame test change in the same PR; ink-soft is banned on the sky, grass and hill grounds by a test.
- Store and site age wording differ (site "Ages 5 to 10"; store Kids band "Ages 6 to 8" in the decision of 2026-11-10). Mitigation: the owner's separate decision; the site copy matches the app's own words.
- Trust lines read as a privacy promise. Mitigation: store wording, checked against the 2.1 app and the privacy policy by the owner before merge.
- Git history grows with each clip re-encode. Mitigation: a 40 MB folder budget; a retake only when a PR changes a screen a clip shows, or on each App Store version.
- A failed GitHub Pages publish poisons its commit. Mitigation: push a new commit; never rerun. Wait for a merge's publish to finish before judging the live site. A live page can show the old code (publish lag).
- Closing keywords. A PR body never says "close #N", even "does not close", because GitHub links the issue at creation.
- Shared working tree. Each PR gets its own worktree under .claude/worktrees/, removed with its branches after the merge.
- The worksheets footer link goes to a second product on a kids' site. Mitigation: a tracker check in Step 3; the link goes if the check fails.
- Old /clickers/ links. Mitigation: the page stays at its path; a test checks it returns 200.

## Steps in detail

Each step is one pull request on hearthandwit-site unless it says otherwise. No merge happens without the owner's yes.

Cache rule (every step that changes tokens.css, components.css or style.css): raise that file's `?v=` by one on all five HTML pages (index.html, 404.html, math-hound/index.html, support/index.html, clickers/index.html) in the same PR, after rebasing onto main. The tags on main at 0cf5b43 (after PR #17) are tokens 2, components 4 and style 12; Step 2 sets 3, 5 and 13, and each later step takes the next number on main.

Model and effort for each step. The rule from the Plus and Minus look (issue 329): Opus 5.5 for drawing rounds and reviews, Sonnet 5.5 for building from a settled design. At the start of each step the session offers the switch with the session model tool, and the app asks the owner before it changes.

| Step | Model | Effort |
|---|---|---|
| 0 | Sonnet 5.5 | medium |
| 1 | Sonnet 5.5 | high |
| 2 | Sonnet 5.5 | high |
| 3 | Sonnet 5.5 | medium |
| 4 | Sonnet 5.5 | low |
| 5 | Sonnet 5.5, then Opus 5.5 for the screenshot review | high |
| 6 | Sonnet 5.5, then Opus 5.5 for the screenshot review | high |
| 7 | Sonnet 5.5 | medium |
| 8 | Sonnet 5.5 | low |
| 9 | Sonnet 5.5 | low |
| 10 | Sonnet 5.5 | low |
| 11 | Opus 5.5 | high |

### Step 0. Rebase, decisions record and test tooling (hearthandwit-site)

Model: Sonnet 5.5. Effort: medium. Why: a rebase, a decisions record and test tooling with named files; little judgment.

1. Rebase launch-plan onto main (0cf5b43, PR #17). Where a conflict touches a clicker line, keep main's removal.
2. Add design/round-5/decisions.md: D1 to D4 with the date, the defaults list, the build on sale and the claims list.
3. Remove the clicker remnants still in the tree: the "Make" nav link, the "Make and hold" door and the clicker section (index.html lines 28, 46 and 83 before the rebase; re-checked after it), the math-hound/index.html door (door--ck door--solo, href /clickers/), and any anchor to #make.
4. Fractions comes off the two pages that name it: index.html line 61 (alt text) and math-hound/index.html line 38 (alt text). Both pictures (art/math-hound/home-phone.png, art/math-hound/street.png) are checked by eye in this PR; if either shows a Fractions house, that tile or hero picture is hidden until Step 5 (no Fractions until a store build with Fractions is live). The alt text names the three live houses.
5. tests/home.test.js: (a) retire the clicker assertions that break in this PR, by name and line: line 107 (Math Hound's door--ck link to /clickers/, in the test at lines 105 to 108); lines 132 to 135 (Home links to /clickers/ and its clicker tiles link to /clickers/#id, in the test at lines 129 to 137; its clickers-page assertions at lines 136 to 137 stay); lines 168 to 171 (each clicker named on Home links to its tile, which goes with Home's clicker tiles). The clickers-page tests at lines 139 to 161 test /clickers/ itself and stay. Line 108 (Math Hound's timestables link) is retired in Step 6 with the play action (D3). (b) Add one mechanical test: index.html and math-hound/index.html have no href to /clickers/ or #make, and no "fractions" (any case) appears on any of the five HTML pages. The clicker-word rule (meta, og, lead, visible text) is not tested here, because index.html still has those words at lines 7, 9 and 39 until Step 5; that test is added in Step 5.
6. Test tooling for later steps: package.json with devDependencies playwright-core (pinned to the version whose Chromium is the cached 1208) and axe-core (pinned). tests/vendor/axe.min.js and tests/vendor/LICENSE-axe.txt are copied from the pinned axe-core package; the owner approves the file at the Step 3 PR. Browser tests live in tests/browser/ and run with `npm run test:browser` (`node --test tests/browser/`). Static tests stay on `node --test tests/*.test.js`, which does not read subfolders.
7. Files: design/round-5/decisions.md, index.html, math-hound/index.html, tests/home.test.js, package.json, tests/vendor/axe.min.js, tests/vendor/LICENSE-axe.txt.
8. Check: `node --test tests/*.test.js` passes; the PR states the new count; `npm ci` installs the pinned packages.

### Step 1. Clip pipeline (times-tables-games, its own PR, parallel with Steps 0 and 2)

Model: Sonnet 5.5. Effort: high. Why: Simulator and XCUITest driving is fiddly and each clip's frames must be looked at; the route is settled, so Opus is not needed.

1. Add tools/record-site-clips.sh. It boots the named iPad and iPhone Simulators, installs a Debug build of commit f6a4d49 built with MARKETING_VERSION=2.1.0 and CURRENT_PROJECT_VERSION=30 (not main; Debug because Release ignores -route and -seed), drives the scripted routes from the seed (Leo, first blonde coat, seed-leo.json), records with `xcrun simctl io recordVideo`, and deletes its devices at the end. The harness is copied from times-tables-games .claude/tmp/site-round5/harness/ into tools/ in this PR; the copy under .claude/tmp is git-ignored and is not the source. The script must not refer to .claude/tmp.
2. The script refuses to write a clip unless the build's commit is f6a4d49 and its version is 2.1.0 (30).
3. The script reads the first frame: the house names must be the three live houses, and the dog's name is written into the clip's README.
4. Add tools/encode.sh: ffmpeg, H.264 Main profile at level 3.1 or lower, yuv420p, faststart, no audio. ffprobe checks profile, level and pixel format. The iPhone clips crop the status bar band (height measured on a full-size first frame). walk-ipad is trimmed to 12 s or less. A poster JPG comes from a chosen frame.
5. Each clip gets a generated README entry: route, seed, commit, configuration, duration, size, on-screen content, dog name, and a text description for screen readers. Output goes to ios/build (git-ignored) and is not committed.
6. Add tools/check-clip-staleness.sh: compares each clip's commit with the build on sale and lists the stale ones.
7. tools/README.md gets the retake rule: retake a clip when a PR changes ios/look/ or a screen a clip shows, and on every App Store version.
8. Add tools/test-encode.sh: encodes a fixture and fails if the MP4 is over 4 MB, if the profile or level check fails, or if the poster is missing.
9. seed-leo.json is not tracked (git ls-files finds nothing), so this PR tracks it: it moves to tools/ or tests/fixtures/, and the PR names its path. A check greps record-site-clips.sh for ".claude/tmp" and fails on a match.
10. Files: tools/record-site-clips.sh, tools/encode.sh, tools/check-clip-staleness.sh, tools/test-encode.sh, tools/README.md, tools/seed-leo.json (or tests/fixtures/seed-leo.json).
11. Check: tools/test-encode.sh passes; the grep for .claude/tmp finds nothing; the staleness script runs; `xcrun simctl list devices` shows no devices left from the run. Owner gate: one walk clip is reviewed for the build, the houses and the dog's name before the rest are recorded.

### Step 2. Tokens and components (hearthandwit-site, after Step 0)

Model: Sonnet 5.5. Effort: high. Why: builds from the settled design-system extension, but contrast math and the token and component tests must be exact.

1. Remove the container machinery and the px breakpoint: components.css:103 (the px `@container` rule); the body `container: page / inline-size` at components.css:19 and the `container-type: inline-size` on .doors at components.css:71, with the comments at components.css:17 and 67 to 68 that describe them; and the rem `@container` rules at style.css:47, 54, 61, 72, 113, 125, 180, 196, 197 and 217. The comment at style.css:7 to 8 describes them and is rewritten. Check style.css for `cqw`, `cqi` and `container-name` before the PR (none expected). Replace the layout with flow layout (`repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` or similar). Keep the forced-colors rule (components.css:188) and the reduced-motion rules (style.css:15, tokens.css:130).
2. tokens.css: apply tokens-proposal.css, changing only `--sky-low` to #e9f6fd. Add `--hill-back` (#b8dfae), `--roof-frac` (#b4471d), `--video-ground`, `--video-on`, `--play-ground`, `--play-on`, `--play-edge`, `--lead-edge` (2px solid ink), `--target-min` (48px), `--press-sink` (0 under reduced motion), `--ratio-ipad` (4 / 3), `--ratio-phone` (9 / 19.5), `--radius-shot`, `--shadow-shot`. `--bp-doors` and `--bp-wide` are documentation only; each query writes its rem value.
3. components.css: add the scene band, lead action, shot frame, feature row, trust block, FAQ (native details, no script) and clip (figure with native controls; no clip.js). Each has its states, keyboard use, forced-colors outline, Larger Text rule and reduced-motion rule. `a.sign:active` uses `--press-sink`.
4. DESIGN.md: the frame rule is rewritten for D2. Scene grounds carry ink text only. ink-soft is not used on sky-top, grass or hill-back. The Math Hound edge, lip and radius tokens appear only on `.sign`, on the lead action and inside the app's own screenshots. The Math Hound faces stay out of the frame's type.
5. tests/components.test.js line 44 changes to the exact allowed selector set (`.sign`, `.lead`).
6. Cache tags: tokens.css `?v=2` becomes `?v=3`, components.css `?v=4` becomes `?v=5`, and style.css `?v=11` becomes `?v=12`, on all five HTML pages (index.html, 404.html, math-hound/index.html, support/index.html, clickers/index.html). The test at tests/home.test.js lines 76 to 83 fails if the tags differ.
7. tests/tokens.test.js: add PAIRS (ink on `--sky-low` at 7; ink-soft on `--sky-low` at 7; ember-deep on `--sky-low` at 4.5; ink on `--hill-back` at 7; `--control-edge` on `--sky-top` at 3; `--play-on` on `--play-ground` at 7). Add a negative test that DESIGN.md forbids ink-soft on sky-top, grass and hill-back.
8. tests/components.test.js: (a) no px in any `@media` or `@container` rule in any .css file; (b) the lead action's min-height is 48px; (c) `--press-sink` is 0 under reduced motion; (d) each new part has a forced-colors rule; (e) the Math Hound edge test (lines 44 to 49) matches `--(mh|lead|play)-(edge|lip-size|radius|font-)`, since `--lead-edge` and `--play-edge` do not match the old pattern; the allowed selectors are exactly `.sign` and `.lead` (`^a?\.(sign|lead)\b`), per D2. (f) the test at lines 77 to 79 ("the body is the rem container") keeps its `overflow-wrap` assertion and asserts that body has no `container:` declaration.
9. tests/home.test.js: (a) no `style=` attribute in any page or CSS file; (b) no src, srcset, url() or stylesheet link to another host (outbound `a href` is allowed); (c) lines 214 to 217 (the Larger Text test) change to: no `@container` rule remains, and no px media query. Step 2 removes the rem container queries, so the old assertion that each `@container` is `page (min-width: rem)` no longer holds.
10. Baseline: record the first-load bytes of the current Home and Math Hound (HTML, CSS, fonts, images at display size) in the PR. Add no WebP or srcset unless the baseline says it is at risk.
11. Files: tokens.css, components.css, style.css, DESIGN.md, tests/tokens.test.js, tests/components.test.js, tests/home.test.js, and the five HTML pages (index.html, 404.html, math-hound/index.html, support/index.html, clickers/index.html; cache tags only).
12. Check: `node --test tests/*.test.js` passes with the stated count; `grep -c 'style="'` is 0; the baseline is in the PR; owner gate: screenshots of the frame at 320, 390 and 1280 px, kept in .claude/tmp and not committed.

### Step 3. Shared frame, nav, footer and skip link (hearthandwit-site, after Steps 0 and 2)

Model: Sonnet 5.5. Effort: medium. Why: the same header, nav and footer on five pages, held by tests.

1. Nav on every page: Home, Math Hound, Support. No "Make", no Clickers, no Play on the web (D3). The Home link is added to the nav on /math-hound/ (D1).
2. Footer: privacy, support, the store link and the company line. The store link is new work in this repo (the footer has none today). The store link on the times-tables-games privacy page is PR #387 in times-tables-games, a different repo, and this PR does not depend on it. The worksheets link stays only if the tracker check passes; the result goes in the PR. The Etsy legal link on the support page is replaced by the studio's own statement or removed.
3. A skip link styled in components.css, so it gets the page's real stylesheet (the a.css problem does not repeat). It shows on focus and points at the main element.
4. `scroll-margin-top: var(--header-room)` on every in-page anchor target.
5. The badge: art/badges/download-on-the-app-store.svg is Apple's official artwork, unaltered and sized to Apple's badge rules; its source is recorded in the PR. The link goes only to the live listing (id6832071385). If the file is replaced, its ?v= tag goes up on every page that uses it. tests/home.test.js lines 117 to 128 still require Apple's title (Download_on_the_App_Store_Badge) and one badge link per page.
6. Cache tags for any changed shared file (Step 2 rule).
7. Files: index.html, math-hound/index.html, support/index.html, clickers/index.html, 404.html, style.css, components.css, tests/browser/axe.test.js (new).
8. Check: tests/home.test.js: every internal href and anchor resolves, including the skip link; neither index.html nor math-hound/index.html links to timestables.hearthandwit.com except /privacy/ and /accessibility/ (D3). axe runs from tests/vendor/axe.min.js (vendored in Step 0; the owner approves the file) in tests/browser/axe.test.js, with the cached Chromium (Playwright chromium 1208), on each page at 320, 390 and 1280 px. Tab order is checked in a screenshot gate. The worksheets tracker result is in the PR.

### Step 4. Clips into video/ (hearthandwit-site, after Step 1 is merged and the clips are recorded)

Model: Sonnet 5.5. Effort: low. Why: copies the recorded clips and posters in, with a size and format test.

1. Copy the eight MP4 files and their JPG posters from ios/build into video/ at the site root. This worktree has no video/ folder, so this PR creates it. No WebM (default). No pass-1 clip is tracked here (git ls-files video finds none at launch-plan); the pass-1 clips are in times-tables-games, commit fcc4d8d3, so nothing is removed in this PR. If a tracked pass-1 clip turns up, the PR names it for removal before merge.
2. video/README.md is replaced by the generated per-clip entries. It is the caption source, not a report file.
3. Each clip has a visible caption under it and a text description. Each alt text is checked by eye against the clip. "Pick a house" appears only where a pick is on screen. The dog is named only where he is shown.
4. Files: video/*.mp4, video/*.jpg, video/README.md, tests/video.test.js (new: the reference check in item 5).
5. Check: a test confirms every video reference (video src, source src, poster) exists in video/, and a fixture with a deliberately missing clip fails it. Each file is under 4 MB; the folder is under 40 MB; each file is under 100 MB. Each clip plays from its MP4 alone on the iPad Air 2 (Safari 15), checked by hand. Owner gate: the owner watches each clip once.

### Step 5. Home (hearthandwit-site, after Steps 2, 3 and 4 and the owner's build check)

Model: Sonnet 5.5, then Opus 5.5 for the screenshot review. Effort: high. Why: Sonnet builds Home from Direction D; Opus reviews the 320, 390 and 1280 screenshots and the claims, as in the drawing rounds, where review caught subtle layout bugs.

1. Hero: art/math-hound/street.png on a sky band. The sign's kid line is "Pick a house to start." The hero line names only the three live houses; "covers fractions" is dropped. Hero copy is drafted in the PR and checked against build 30's screens.
2. One lead action: "Pick a house to start." links to /math-hound/. The App Store badge is the one store action. No Play on the website (D3): remove the button at index.html line 65 ("Play on the website"); the timestables links at lines 66 and 128 stay only for /privacy/ and /accessibility/.
3. Age line: "Ages 5 to 10" as one line (D4).
4. House cards: Plus and Minus ("Ages 5 to 7"), Times tables ("Tables 1 to 12"), Division (wording taken from the app's own screen at f6a4d49). Each card is a whole link to its section on /math-hound/ (D1), with a picture and a name.
5. Trust block directly under the hero, in the store's wording: no account; no ads or tracking; progress stays on the device. The offline line is included only if the app's code supports it (the store line covers the app, not the web version).
6. Video row: walk-iphone and home-iphone with native controls, muted, playsinline, `preload="metadata"`, a poster, no autoplay, a visible caption and a text description. MP4 only.
7. Grown-ups band: the store lines. The chart line uses the four states. The certificate line reads "a certificate on screen in the app, and a printable one on the website".
8. Meta description (index.html line 7), og:description (line 9) and the lead (line 39) are rewritten without the word clickers. Step 0 does not test this, since these lines remain until this step; the word test is added here (see the check).
9. Reading level: tests/reading-level.test.js reads tests/kid-lines.json (every kid-facing line on the page) and fails above a grade ceiling set in the test, which the owner confirms in the PR. The learning-design-reviewer skill runs on the copy.
10. Files: index.html, style.css, components.css, tests/home.test.js, tests/reading-level.test.js, tests/kid-lines.json, tests/browser/layout.test.js (new: the scrollWidth check), and the five HTML pages if a shared CSS file changes (cache rule).
11. Check: tests/home.test.js and tests/reading-level.test.js pass. The PR body holds the claim table (claim, source file, build, screen) and no closing keyword. Screenshots at 320, 390 and 1280 px are reviewed by the owner. At the largest Larger Text setting, scrollWidth equals clientWidth at 320 and 390 px. tests/browser/layout.test.js sets the root font size to 200 percent at run time (on the test page's document, not in any file, so no style attribute appears). axe and the contrast test pass. The iPad Air 2 (Safari 15) screenshot gate passes. A child walk-through is done (gate). tests/home.test.js gets a clicker-word test for index.html's meta, og and visible text; it passes only after items 1 to 8.

### Step 6. /math-hound/ (hearthandwit-site, after Steps 2, 3 and 4)

Model: Sonnet 5.5, then Opus 5.5 for the screenshot review. Effort: high. Why: same as Step 5: the six clips, true copy and og:image need a careful review pass.

1. The sign board on the street. The ink edge and lip go on the pressable part only (D2).
2. The houses list shows the three live houses (math-hound/index.html lines 49 to 53). The title states the live count and does not say "Three houses" next to a fourth house. No Fractions.
3. Six clips: walk-ipad, home-ipad, dash-ipad, tug-ipad, balloons-ipad, map-ipad, each with native controls and a caption. walk-ipad is 12 s or less.
4. The clicker link (`door--ck door--solo` with href="/clickers/") and its copy are removed (also Step 0).
5. The App Store badge is the one action. No Play on the web (D3): remove the "Play on the website" button at math-hound/index.html line 41; the timestables links at lines 71 and 94 stay only for /privacy/ and /accessibility/ (re-checked after the rebase). The "misses are never red" card keeps "A wrong answer is never shown in red"; the typing sentence is qualified to Practice or dropped.
6. Open Graph: og:title, og:description (no clickers), og:image as an absolute URL to art/og/math-hound-1200x630.png, og:url and the twitter card. Neither page has an og:image today (both have only og:url, at line 10); the tree has no art/og/ folder or source image, so the file is new in this PR, drawn with the three live houses.
7. The grown-ups band, as on Home.
8. Files: math-hound/index.html, style.css (math-hound/mh.css does not exist in the tree), art/og/math-hound-1200x630.png (new), tests/home.test.js (line 108 is retired here, with the play link), and the five HTML pages (cache rule).
9. Check: an og test (tags present; the image file exists and is 1200x630 from its PNG header); no link to timestables.hearthandwit.com except /privacy/ and /accessibility/ (D3); the Home-to-Math-Hound link works; the claim table is in the PR; axe and screenshot gates at 320, 390 and 1280 px; cache tags current.

### Step 7. /support/ (hearthandwit-site, after Steps 2 and 3; parallel with Steps 8 and 9)

Model: Sonnet 5.5. Effort: medium. Why: one page on the new frame, with its existing tests.

1. The frame is updated. The support contact is support@hearthandwit.com only.
2. Plain-language help: what the app needs, the store link, the privacy link, and a FAQ (the native details component).
3. The Etsy legal link is replaced or removed (Step 3).
4. Files: support/index.html, tests/home.test.js (lines 184 to 186: the block list loses the Etsy "clickers" block, and line 187's privacy link assertion stays), and style.css or components.css only if needed (then the cache rule applies to all five pages, and Step 8 waits for this PR to merge).
5. Check: local links pass; the email link is exact; axe passes at 320, 390 and 1280 px; the contrast test passes; the Larger Text overflow check passes.

### Step 8. 404 page (hearthandwit-site, after Steps 2 and 3; parallel)

Model: Sonnet 5.5. Effort: low. Why: a small page on the new frame.

1. 404.html in the new frame: Leo (the default name) in one line and a link home.
2. Add tests/404.test.js: a small static server serves the folder; an unknown path returns the 404 page; the home link works; axe passes.
3. Files: 404.html, components.css (only if a rule is needed; then the cache rule applies to all five pages), tests/404.test.js.

### Step 9. /clickers/ demoted, intact (hearthandwit-site, after Step 3; parallel)

Model: Sonnet 5.5. Effort: low. Why: a noindex tag and removed links, held by tests.

1. Keep the page and its content at its path. Change only the frame, and add a noindex meta tag.
2. No link to /clickers/ on any page except the clickers page itself (the Step 0 test covers Home and Math Hound; this step extends it to the 404 and support pages, which are clean after Steps 7 and 8). No footer link.
3. Remove the clicker-only system parts (.door--ck, .tile--ck, .clickers, --print-ground, --ck-deep, --on-ck) if no page uses them. Keep --ck as the times-house blue.
4. Files: clickers/index.html, components.css, tests/home.test.js, and the five HTML pages (cache rule).
5. Check: /clickers/ returns 200 from a local server; the noindex tag is present; the grep test finds no link to /clickers/ on any page.

### Step 10. README and PROGRESS (hearthandwit-site and times-tables-games)

Model: Sonnet 5.5. Effort: low. Why: writing up what was done; in the main session, not a background agent.

1. At the end of the session, once, as the owner's rule says: README.md gets the frame change, the removal of container queries and the clip pipeline. PROGRESS.md gets the changes, decisions, files touched, next steps and open items (the store age band; Fractions). times-tables-games gets the matching tool notes.
2. Check: both files list every PR merged in the round and each open decision.

### Step 11. Launch check (hearthandwit-site)

Model: Opus 5.5. Effort: high. Why: judgment across the whole site: accessibility review, iPad Safari 15 and VoiceOver, claims, page weight and links.

1. Local link test over every page, including the 404 and /clickers/. The owner runs tools/check-links.sh with network for outside links.
2. Page weight: Home and Math Hound first load is under 600 KB without video. The video folder is checked against its budget.
3. axe on every page at 320, 390 and 1280 px in the cached Chromium.
4. iPad: the owner's iPad Air 2 (iPadOS 15, Safari 15) and one current iPad. Each page at the largest text size, with reduced motion on and no horizontal overflow. Each clip is played and paused by hand.
5. VoiceOver on iPad: each page is read through once; each clip's description and its play or pause control are announced.
6. Publish: after merge, wait for the Pages publish to finish green. If it fails, push a new commit; never rerun it. Check the live page for the new code before diagnosing any old look.
7. Run tools/check-clip-staleness.sh against the build on sale.
8. Check: all of the above pass, or each failure has an owner decision.

## Parallel work and dated sequence

Parallel groups:
- Start: Step 0 (hearthandwit-site) and Step 1 (times-tables-games) at once. Step 2 follows Step 0 and is rebased on it before it merges.
- After Step 2 and Step 0 merge: Step 3.
- After Step 1 is merged and the clips are recorded: Step 4.
- After Steps 3 and 4: Steps 7, 8 and 9 one after another, in that order (each bumps the same cache tags and edits tests/home.test.js); then Steps 5 and 6 in series (both touch style.css and components.css; the second PR rebases after the first merges).
- Then Step 11, Step 10, and launch on the owner's word.

Dates are targets. They assume the plan is approved on 2026-12-18 and the owner's yes comes the same day for each PR.

- 2026-12-18: owner approves the plan. Step 0 PR and Step 1 PR open. Step 2 PR opens once Step 0 is rebased.
- 2026-12-19 to 2026-12-21: Step 1 records all eight clips from a Debug build of f6a4d49. Owner gate on one walk clip (by 2026-12-21).
- 2026-12-22: Step 0 merges. 2026-12-23: Step 2 merges, rebased on Step 0. 2026-12-24: Step 3 (opened after Step 2 merges) merges.
- 2026-12-23: Step 4 PR (clips into video/) opens, after the Step 1 PR merges.
- 2026-12-24 to 2026-12-29: Steps 7, 8 and 9 open and merge one after another, in that order.
- 2026-12-29 to 2027-01-05: Step 5 (Home), then Step 6 (/math-hound/). The owner confirms build 30 and the claims table before Step 5 merges.
- 2027-01-05 to 2027-01-08: Step 11 launch check, with the iPad and VoiceOver gates.
- 2027-01-08 onward: Step 10 record, and launch when the owner says go.

---

# Earlier: the 2026-12-06 redesign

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

#### The promises (2026-12-21)

Home became the page of a small, mindful app studio (`design/round-7/decisions.md`), and the owner picked the design "Places at the table" with its words. The promises are now under "What mindful means here", before the products. They say what the ones above said, in three paragraphs: the opening speaks of everything we make, "Your stuff stays yours." is gone, and the privacy sentence is unchanged. These words replace the ones above on the page:

> Everything we make is meant to be used with care, a little at a time, alongside someone you like.
>
> There are no ads, no streaks to keep alive and no buzzing reminders. Our apps never send your data anywhere, so we never see it, and we never sell or share it.
>
> When you're done, put it down and go have fun.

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
