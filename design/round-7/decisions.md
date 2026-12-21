# Round 7: Home becomes the studio's page, and Math Hound's page becomes its street

The owner's decisions, 2026-12-21. The picked design is in `places/` as it was shown, except that its links now start at the site's root and its fonts are the site's own (it had loaded Google Fonts), so it opens at `/design/round-7/places/`; the live page is `index.html` with `home.css`.

## Decisions

- **Home is about the studio.** It becomes the page of a small, mindful app studio, and less about the Math Hound game. Math Hound keeps its own page.
- **Two things, as equals.** Home shows only the two that are live: Math Hound, a math app, and the printable worksheets, a worksheet maker.
- **More to come, unnamed.** The words balance what is on offer now with the idea of a studio with more to come. Nothing unreleased is named or hinted at.
- **Cornice stays out.** The owner: "It's too different."
- **The design is "3, Places at the table"**, picked from several kitchen table options, with its words.

## The drawn sheets changed after the pick

The picked design drew two color-by-number sheets, a house and a boat. The live worksheet maker's color-by-number page prints only a jack-o'-lantern, so those two were not true. The sheets are now a times table and a division sheet. The words still say it makes color-by-number sheets, because it does.

Building them turned up a second fault: the design's division sheet set each problem on one line ("42 ÷ 6 ="), and the maker prints division only stacked over a rule or as long division. The drawn sheets now copy the maker's own layouts and its default titles, "Multiplication: 4s" (one line) and "Dividing by 6" (stacked). Checked against the live pages and the `multiplication-worksheet` repository on 2026-12-21. `tests/home.test.js` holds both.

## Kept from the site instead of the design

- The header, nav and footer are the site's own, the same on every page. The design drew its own: smaller links with an ember underline, and a shorter footer line. On a phone Home's four links do share one row, as drawn.
- Home's links are 48 px tall, the shared header and footer links included. Its footer links are the design's darker ember, 7 to 1 on the footer.

## Off Home with this change

- The four house cards, the two clips, the trust list and the grown-ups list. `/math-hound/` says all of it, with one difference: its clips are the iPad recordings. The two iPhone clips (`video/walk-iphone.mp4`, `video/home-iphone.mp4`) now play on no page.
- Direct links to the worksheet maker's division and color-by-number pages, and to Math Hound's accessibility page. The maker links its own pages, and `/math-hound/` and `/support/` link the accessibility page.

## Three lines added to Home (2026-12-21)

The owner took all three:

- **"You buy it once."** on Math Hound's place, because the worksheets beside it are called free. The words are the App Store description's; the app is paid up front and sells nothing inside.
- **"Try it for ten minutes"** is back, a plain link under the App Store badge.
- **"There's nothing to sign up for, and nothing you type is sent anywhere."** on the worksheets' place, so the promise about data plainly covers them too. The worksheet maker's `tests/privacy.test.js` bans every way of sending, and its privacy page says the same.

## The Math Hound page

- **The example street is the Math Hound page.** The owner tried an example of it on their phone, 2026-12-21: "the test math hound site is better. We can use that for math hound." Its houses stood open then; that changed later the same day (below). DESIGN.md, "The Math Hound page's street", describes it.
- **The example's Home stays parked.** Its walk down a rotating street "really struggles on a phone", so it is kept as a spec in development and none of it is on the site.
- **Changed as it came over.** "New in version 2.2." went, since 2.2 is in the App Store. The footer's address and links match Home's. The park path starts at the kerb, and the green hillside is a shadow, so in Safari 15 a link to a house no longer scrolls the houses out of sight.
- **Off the page with this change:** the app's street picture and the four house cards. The opening line keeps "for ages 5 to 10" (D4), which the example had dropped.

### The houses are shut, with one set of words (2026-12-21)

The owner asked: "is there a way to skip the door opening feature, and combine and simplify the language that's on the outside and inside of the doors and houses?"

- **No opening doors.** Each house is the app's own drawing with its door shut. The rooms, the chalkboards and the swinging front walls are gone, with their 14 drawings, and nothing on the page moves.
- **One sign a house.** Its name and one line:
  - Plus and Minus: "Add and take away up to 20. Ages 5 to 7."
  - Times tables: "Learn tables 1 to 12. About grades 2 to 5."
  - Division: "Use times tables to divide. About grades 2 to 5."
  - Fractions: "Equal parts, number lines and more. Grades 3 and 4."
- **Off the page with the longer words:** the list of Fractions games, and that a Fractions round is eight questions, shows the parts in pictures and has levels a grown-up can choose. `design/round-6/claims.md` still backs them if they are wanted again.
- **Five wording changes the owner took the same day.** The yellow button says "See the four houses", and the line under "What a child does" says what each house is for, since the houses are pictures and do nothing when pressed. Division and Times tables have grades ("About grades 2 to 5", from the App Store text). The park gate no longer says the other games are on the walk: they are games of Times tables and Division. Pull together is back, on the gate. The gate's words were then cut from seven sentences to four, as the owner asked. The Diplomas note says what is timed and what has no clock.
- **One free look.** The four "Try it for ten minutes" links on the houses are gone. The hero keeps its one.
- **Four in a row** on a laptop, two on an upright iPad, one on a phone.
