# Redesign, step 3, round 3 (for the whole family)

The third round of home page options (PROJECTPLAN.md, step 3, "Round 3"), published to the same artifact as rounds 1 and 2: https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL. Only for choosing: nothing here ships, and the live site never loads it.

- `App.tsx`, `proto.css`: the prototype. Three options, E (quiet studio), F (a room for each), G (field guide), on one markup; `proto.css` changes the font, edge, and lip tokens per option.
- `shots.cjs`: measures the phone gates at 320 and 390 wide and takes the screenshots.
- `E-phone.jpg`, `F-phone.jpg`, `G-phone.jpg`: the whole page in the 390 by 844 phone frame. `*-desktop.jpg`: the whole page at 1280 wide.

E and F use Cornice's fonts, Bricolage Grotesque 700 and Figtree 400, 600 and 700 (both SIL Open Font License), copied from mammoth-3d's web build into the prototype's `src/assets/fonts/`. G uses the system's serif, so it downloads no font for headings.

To rebuild, follow `../round-1/README.md` with these source files and the fonts above in place.
