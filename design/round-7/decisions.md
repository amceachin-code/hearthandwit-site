# Round 7: Home becomes the studio's page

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
- The "Try it for ten minutes" link. It is still on `/math-hound/`.
- Direct links to the worksheet maker's division and color-by-number pages, and to Math Hound's accessibility page. The maker links its own pages, and `/math-hound/` and `/support/` link the accessibility page.
