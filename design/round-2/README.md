# Redesign, step 3, round 2 (phone first)

The second round of home page directions (PROJECTPLAN.md, step 3, "Round 2"), published to the same artifact as round 1: https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL. Only for choosing: nothing here ships, and the live site never loads it.

- `App.tsx`, `proto.css`: the prototype, written for a phone first. It uses the site's `tokens.css` and `components.css` and the art in `art/math-hound/`.
- `shots.cjs`: measures the round 2 gates at 320 and 390 wide (a 664 px tall window, the prototype's bar hidden) and takes the screenshots. The build files are the same as round 1's (`../round-1/vite.config.ts`, `../round-1/inline.cjs`).
- `C-phone.jpg`, `D-phone.jpg`: the whole page in the 390 by 844 phone frame. `C-desktop.jpg`, `D-desktop.jpg`: the whole page at 1280 wide.

To rebuild, follow `../round-1/README.md` with these two source files in place of round 1's.
