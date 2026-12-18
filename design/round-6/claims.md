# Round 6, Step 1: Fractions facts and claims from build 35

Source build: Math Hound 2.2.0, build 35, times-tables-games commit fcc4d8d3 (submitted for App Review 2026-12-17). Files read: `app.js` and `fractions.js` at that commit, and the owner-approved store text in `ios/store/2.2/` (PR #388). Line numbers are build 35's `app.js` unless a file is named. No claim below is from memory.

Rule for Steps 5 to 7: a sentence goes on a page only if it appears in the "Use" column or is a reading of one. Anything marked **Drop** or **Do not claim** stays off the site.

## 1. What Fractions is in build 35

| Fact | Source |
|---|---|
| A fourth house on Leo's street, named "Fractions", with the note "Equal parts" and 3/4 on its roof. It stands last, after the three houses. | `app.js:977-985`, `:7517` (`FRACTIONS_HOUSE`); `fractions.js:369` (`WORDS.house`, `houseNote`) |
| For about grades 3 and 4. | Store description, "FRACTIONS, ABOUT GRADES 3 AND 4" (`ios/store/2.2/description.txt`) |
| Six levels: 1 Halves and fourths, 2 Eighths, 3 Thirds and sixths, 4 All the parts (grade 3); 5 Fifths and tenths, 6 Twelfths (grade 4). A child starts at the level reached; a grown-up can choose another level for a round, and that moves nothing stored. | `fractions.js:56-62`; `app.js:7678` and `:7689` ("Each game starts at the level the child has reached. To play another level, choose it here.") |
| Six games. Grade 3 (all levels): **Street line**, **Share it**, **Line up**, **Same spot**. Grade 4 (from level 5): **Half way**, **Put together**. | `fractions.js:75-82` (`ALL_GAMES`) |
| A round is eight questions, with a Check and a Next, and no clock. A miss comes back three to five questions later, in another picture. | `app.js:7500-7501` ("Four games, each a round of eight ... and no clock"); `fractions.js:86` (`FRACTIONS_COUNT = 8`); `app.js:7734` |
| What a child does in each game (the sign's own words): Street line, "Put Leo at 3 fourths of the way to the park"; Share it, "Share the treat with 4 dogs. Cut it into equal parts", then "Color 3 fourths of the treat", and a second kind, "Which treat gives every dog the same?"; Line up, "Line them up, least to most"; Same spot, "Leo is at 1 half. Put the ball at the same spot"; Half way, "Is each one less than, the same as, or more than 1 half?" then "Tap the sign that goes between them"; Put together, "Make 3 fourths from 1 fourth pieces" and "3 fourths is built. Cut it a new way." | `fractions.js:446` (`askLine`) |
| A miss is plain, never red: a line says why the right answer is right, and the picture shows it. A right answer says "Yes!" and why. | `app.js:7830`; `fractions.js:462` (`rightLine`), `:487` (`halfNote`) |
| Pictures show the parts while a fraction is new. | Store description (owner-approved); not re-derived from code |
| Fractions' own record is kept on the device only, and **Clear progress on this device clears it** (`localStorage.removeItem(FR.RECORD_KEY)` in `clearAll`). This confirms plan assumption A3. | `app.js:16466` (`clearAll`, inside `clearProgressBox` at `:16440`) |
| In Fractions a fact becomes "Known" after three right in a row and is never "Fast". The chart screen in build 35 does not show Fractions. | `fractions.js:669`; `app.js` chart code has no Fractions reference |
| Leo is named on the sign in Street line and Same spot ("Put Leo at ...", "Leo is at ..."), using the dog's name, "Leo" by default. | `fractions.js:446` (`askLine(item, step, dog = "Leo")`) |

## 2. Pull together (new in 2.2.0, Plus and Minus)

| Fact | Source |
|---|---|
| Two children on one team, Blue and Yellow, take turns on one set of keys, ten questions each. Every turn pulls the rope one step; the 20th pull takes the park's dogs into the puddle. | `app.js:2624-2632` |
| Answers are number tiles at levels 5 and 10 and four choices at 20, the same keys as Play. A miss lights the answer and waits, with no timer. | `app.js:2627-2634` |
| It is in the app only. The website has no such game. | `app.js:2607-2610` |
| Store wording: "Pull together: two children on one team take turns pulling a rope against the park's dogs." | `ios/store/2.2/whats-new.txt` |

## 3. Candidate sentences for Steps 5 to 7

Kid-facing lines must stay at reading grade 3 or under (`tests/kid-lines.json`). The grade-3 check runs in Step 5; each sentence here is a starting point.

| Page | Candidate sentence | Support |
|---|---|---|
| Home, hero | "Plus and minus, times tables, division and fractions." | Four houses on Leo home (`app.js:977`); store subtitle "Times tables and fractions" |
| Home, card | **Fractions.** "Share and compare equal parts." **Grades 3 and 4.** "New in version 2.2." Links `/math-hound/#fractions`. | Games above; store grade line; owner's Q1 A and Q3 |
| Math Hound, What a child does | "Fractions: place a fraction on a number line, share a treat into equal parts, put fractions in order, and find fractions in the same spot. In grade 4, find the halfway point and put pieces together or take them apart." | Store description, near word for word, and `askLine` |
| Math Hound, same entry | "Rounds are eight questions. There is no clock." | `app.js:7500`, `fractions.js:86` |
| Math Hound, same entry | "Pictures show the parts while a fraction is new." | Store description |
| Math Hound, Plus and Minus entry (Q2) | "Pull together is for two children on one team. They take turns pulling a rope against the park's dogs." | Store whats-new and `app.js:2624` |
| Math Hound, grown-ups | "A grown-up can choose a level for a round." | `app.js:7678` |
| Support, How do I start over? | "It clears everything the app has kept, in all four houses at once: Plus and Minus, Times tables, Division and Fractions. It also clears the dog's walks, the diplomas, and the settings." | `clearAll` removes the Fractions record (A3 confirmed) |
| Home and Math Hound, version line | "New in version 2.2." (owner's Q1 A; removed by a one-line PR on release day) | Store version 2.2.0 |

## 4. Do not claim, and Drop

- **Do not extend "Misses are never red ... The game shows the right answer instead, and in Practice the child types it in" to Fractions.** In Fractions a miss is plain and a line says why; there is no typing. The sentence stays about times tables, division and Plus and Minus. If Step 6 wants one line for all houses, use: "A wrong answer is never shown in red." (true of Fractions, `app.js:7830`).
- **Do not say Leo walks in Fractions.** Walks are a Times tables, Division and Plus and Minus feature; Fractions has a street picture and a ball, no walk.
- **Do not call the chart a Fractions chart.** "A chart of every fact ... Fast, Known, Still learning or Not tried" is the times-table chart; build 35's chart screen does not show Fractions, and Fractions never reaches "Fast". Leave that block as it is, and name the facts it covers if the word "every" is changed ("every times-table fact").
- **Do not claim a Fractions diploma.** Diplomas are times-table and division only.
- **Do not claim a clock-free whole app.** The Speed test, the diplomas, Balloon pop's faster speeds and Tag Shuffle's timed turn use a clock (store description). The site's "no clock" words in Step 6 are about Fractions only.
- **Do not name the house's 3/4 roof or its colour as a claim**; it is a picture, not a promise.

## 5. Findings to pass on

1. **The app's own Grown-ups sentence lags.** `app.js:3961` still says Clear progress clears "Plus and Minus, Times tables and Division, the dog's walks, the diplomas, and the settings", with no Fractions, though `clearAll` removes the Fractions record. The site will say four houses (true in code), but an app user reading the app's sentence sees three. Suggest an issue in times-tables-games for the next build; not this round's work.
2. **"New in version 2.2" before release.** A family on 2.1 reading it learns which version has Fractions, which is true. It does not say it is available now, so it does not mislead; the one-line removal on release day (Step 8) keeps it from going stale.
3. **Store age line.** "About grades 3 and 4" is the store's word; the card says "Grades 3 and 4" (Q3). The hero's "Ages 5 to 10" holds: Plus and Minus is about ages 5 to 7 and grade 4 children are about nine to ten.
