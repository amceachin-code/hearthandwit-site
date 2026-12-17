# Launch revision: decisions record

Recorded in Step 0 of the launch plan (PROJECTPLAN.md, 2026-12-17). The owner approved the plan on 2026-12-17. This file is a copy of the plan's Decisions section, kept apart so later steps and reviews can point at one short page. If the two ever differ, PROJECTPLAN.md wins and this file is updated to match.


## Owner decisions (2026-12-17, final)

- D1. Direction D, "Street with a play reel". Artifact https://claude.ai/artifact/NE4kR8RmqjuoGmaLHCsvvP, source design/round-5/directions/D/. Fix before or during build: the three house cards link to /math-hound/ (its sections); add a Home link in the nav; every claim not verified in build 30's code is checked at f6a4d49 or dropped (list below).
- D2. Frame "scene bands" (design-system Option B). Sky and grass section grounds carry ink text only; one yellow Play action per screen with the game's ink edge; hairline screenshot and device frames. The frame's type (Bricolage Grotesque, Figtree) and company voice stay. DESIGN.md's frame rule and tests/components.test.js line 44 change in the same PR (Step 2).
- D3. Remove every "Play on the website" button and every link to timestables.hearthandwit.com from Home and /math-hound/. The App Store badge is the one action. The web app stays at its own address. Privacy and accessibility links on timestables.hearthandwit.com stay, because they are the app's policy pages.
- D4. Ages: one line on the site, "Ages 5 to 10". Each house keeps its own wording on its card: Plus and Minus "Ages 5 to 7" (see the open point below); Times tables "Tables 1 to 12". The store's age band is the owner's separate concern and this plan does not change it. Open point for the owner, not decided here: "as the app shows" is not literally true of the card. The app's own sentence is "For ages 5 to 7." (app.js:1028); "Ages 5 to 7" is a card label that no screen shows. Before the Step 5 PR the owner picks the card's wording: keep "Ages 5 to 7", or use "For ages 5 to 7." "Tables 1 to 12" is the app's tile and button wording (app.js:1321-1324), not a sentence; it is accurate as a card label.

## Defaults (from the draft, not overridden by the owner)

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

## Build on sale

2.1.0 build 30, from f6a4d49, before Fractions. The sale date (2026-12-16, from the owner's notes) is cited from App Store Connect's version status, not from PROGRESS.md: the f6a4d49 PROGRESS.md does not record it. The store description and review notes describe the same three houses; their text is cited from App Store Connect, since neither file is in the f6a4d49 tree. The owner confirms the build in App Store Connect before the Step 5 copy merges.

## Claims to check in code at f6a4d49, or drop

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


- D1, 2026-12-06: sell the clickers on Etsy, with product pages on this site linking to the listings.
- D2, 2026-12-06: products only. No written activity ideas.
- D3, 2026-12-06: "Cornice: 3D Ski Maps", resorts named only in the description, the unofficial line kept.
- D4, 2026-12-06: Math Hound and printable worksheets stay. Flip Wits leaves the company page.
- D7, 2026-12-06: the home page is round 4's I (split doors) on E's quiet studio frame, after four rounds (step 3). The company frame uses Cornice's type and no ink edge or lip; each app's look stays in its own pictures.
