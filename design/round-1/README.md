# Redesign, step 3, round 1

The two directions for the home page (PROJECTPLAN.md, step 3), as published to https://claude.ai/artifact/FBXcHgpHvGXDtjKF4M6TYL. Only for choosing: nothing here ships, and the live site never loads it.

- `App.tsx`, `proto.css`: the prototype. It uses the site's `tokens.css` and `components.css` and the art in `art/math-hound/`.
- `vite.config.ts`, `inline.cjs`, `shots.cjs`: the build (every asset inlined, then one HTML file) and the headless screenshots.
- `a-desktop.jpg`, `a-phone.jpg`, `b-desktop.jpg`, `b-phone.jpg`: the tops of both directions at 1280 and 390 wide. The dark band at the top of the phone pictures is the prototype's own control bar.

To rebuild: make a project with web-artifacts-builder's `init-artifact.sh`, copy these files into it (`App.tsx` and `proto.css` into `src/`, with `tokens.css`, `components.css`, the fonts, and the pictures into `src/` and `src/assets/` as `App.tsx` imports them), then `./node_modules/.bin/vite build && node inline.cjs`. The skill's own bundle script fails under pnpm 12.
