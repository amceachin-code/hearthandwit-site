# Round 5 critique: kids and brand lens

Lens: a 7-year-old looking over a shoulder, plus the brand. Does it feel like the game, modern, joyful, distinct from generic edtech, and true to Leo and the 2.1 street? Method: design-critique framework (first impression, usability, hierarchy, consistency, accessibility), applied to the desktop and phone screenshots and the canvas boards. Screenshots reviewed: A-desktop, A-phone, mh-desktop, mh-phone, B-desktop, B-phone, C-desktop, C-phone, C-math-hound-desktop, C-math-hound-phone, canvas/street-at-golden-hour, canvas/kids-invitation, canvas/parents-table, video/README.md. The live artifact URLs were not opened in this pass.

## Direction A: Step into the street

| Area | Finding | Severity | Recommendation |
|---|---|---|---|
| First impression | The street hero on a sky band reads as the game at once. "Pick a house to start." is the game's own words. Leo sits on the sidewalk. A kid recognizes it. | Strength | Keep the street as the Home hero. |
| Usability | One yellow Play action, then four house cards, then a video row. The path is clear from hero to play. | Strength | Keep the order. |
| Usability | Fractions appears as a line of text, not a card. The fourth house looks like an afterthought. | Moderate | Make a Fractions card, or add a fractions picture to art/math-hound/. |
| Hierarchy | The video row sits below the house cards and is large. Good for grown-ups, but a kid's eye lands on the stills first. | Minor | Keep the row large; put the stills first in the reading order. |
| Video | Only walk-ipad exists. Other frames are blank. Posters are store screenshots. | Blocking for launch | Record the rest of the clips (see the video README gaps) or cut the row to what exists. |
| Consistency | The Math Hound page keeps the sign board on the street and the three house sections. It is the same family as Home. | Strength | Keep it. |
| Accessibility | Container queries fall back to one column on Safari 15 (iPad Air 2). Readable but unverified. The skip link renders unstyled because a.css does not load style.css. | Moderate | Test on a real iPad Air 2 and iPad Safari; fix the skip link before the real pages. |
| Claims | The hero says the app covers fractions. Confirm against the app's own copy. | Must check | Owner check before launch. |
| Brand | Reads as quiet studio with Math Hound's look only in its own pictures. This matches DESIGN.md. Adult trust is clear. | Strength | Keep. |

Lens score: 8 of 10. Most complete kid path. The main gap is the missing video and the Fractions card.

## Direction B: Parent-trust first, scene accents

| Area | Finding | Severity | Recommendation |
|---|---|---|---|
| First impression | The headline "Math you can play, with a dog named Leo" leads. The clip sits beside it. It works for a parent but says less to a child than the street does. | Moderate | Lead with the street art for kids; put the parent line in the sub-block. |
| Usability | One yellow "Pick a house to start" action. Clear. | Strength | Keep. |
| Hierarchy | The grown-up "why it works" block is four cards before the kid content. Adult-first order for a kids' product. | Moderate | Move the kid path above the grown-up block. |
| Video | Clips are store-screenshot posters. Not encoded. No balloons clip. | Blocking | As for A. |
| Delivery | The artifact is an overview only. The full Home and /math-hound/ pages at both sizes are not in it. Only the desktop screenshot was reviewed; the phone was not fixed. | Process | Re-render the full pages before a decision. |
| Consistency | The phone bottom has the App Store badge twice (top and beside the Play button). Fine, but the second badge sits in the hero. | Minor | Keep one badge per block. |
| Brand | Calm and credible. Less joyful. Less of the 2.1 look shows. | Moderate | Add a scene accent from the street art to the kid row. |

Lens score: 6 of 10. Strongest parent copy, weakest kid pull.

## Direction C: Play reel

| Area | Finding | Severity | Recommendation |
|---|---|---|---|
| First impression | The yellow reel cards are the most joyful, most game-like frames of the three. The yellow with the game's own title screens (Help Leo get to the park, Solve a crossword) pulls a kid in. | Strength | Keep the reel idea. |
| Hierarchy | The reel is the page. Kid action is strong. Parent facts come after as compact cards. | Strength | Keep. |
| Usability | At 1280 the five clips leave one orphan card in the second row. | Moderate | Add a sixth clip, or set the grid to a width that fills. |
| Video | Reel uses posters from iPad store screenshots; four clips missing files. | Blocking | As for A. |
| Phone | The bottom dock is position fixed. It appears mid-page in the capture, a capture artifact, but a fixed bar on iPad Safari can cover content. | Moderate | Test on iPad Safari before using it. |
| Canvas | The Claude Design artifact is empty. Its artboards were never filled. | Process | Fill it or drop it from the review. |
| Brand | Math Hound pages keep the sign board and the yellow kid action. Distinct from generic edtech. | Strength | Keep. |
| Support and 404 | Not built. | Gap | Build them in the A or B frame. |

Lens score: 7 of 10. Most joyful. Least finished.

## Canvas hero boards

| Board | Finding | Severity | Recommendation |
|---|---|---|---|
| street-at-golden-hour | A clean 2.1 street with Leo, sky, hills and trees, and the "Math Hound" title in Fredoka. True to the game and good hero art. | Strength | Use as the Home or Math Hound hero backdrop. |
| kids-invitation | "Pick a house to start." in big Fredoka with Leo at the bottom on the green. Strongest kid line. The sun is a little generic. | Strength | Use as a kid-facing poster or the hero headline style. |
| parents-table | The file is a Math Hound street with a title, not a parents layout. It does not match its own .md brief. | Defect | Re-render the correct parent table, or correct the .md. |
| og-math-hound | Not reviewed in this pass. | Gap | Review before share. |

## Cross-cutting findings

1. Claims check (must be literal). Several lines need the owner's or the app's copy: "covers fractions" (A hero); "Shell Beach and Snowy Hill" (B); "a certificate to print on the website" (A, B, C); "works offline once it has loaded" (A, B, C). Each should be checked against the 2.1 app before launch.
2. Dog name. The seeded device shows Ruby, not Leo. The site says Leo, and the street art says Leo. Settle the name before any caption is written.
3. Video rule. Every clip is under 11 s; native pause controls are present; nothing autoplays. This matches WCAG 2.2.2 for the moving content that does run. Keep this rule in the build.
4. Kids' app rules. No third-party embeds, no analytics, no ads. Self-hosted MP4 and WebM with posters. Holds in all three.
5. Larger Text and Safari 15. Container queries fall back to one column on iPadOS 15. Test a real iPad Air 2 before the public launch.
6. Contrast. The new text pairs are not computed. Run the contrast script before PRs.

## Priority recommendations

1. Take A as the base frame: street hero, pick-a-house path, video row, grown-ups band. It is the most complete and kid-led.
2. Record the missing iPad clips (dash, tug, balloons, map, and an iPhone walk) before the PR push. Without them the video promise is blank.
3. Graft C's yellow reel treatment and B's grown-up trust wording into A.

## Recommendation and graft

Adopt A's structure and fill its gaps (the Fractions card, the missing videos, the skip link). Graft from C: the bolder yellow reel frames and the sixth-clip fix. Graft from B: the parent copy ("No ads, no streaks", "Misses are never red") as short lines, moved after the kid path. From the canvas: the kids-invitation headline style for the Home hero sign, and the golden-hour street as the backdrop. Fix the parents-table defect first.
