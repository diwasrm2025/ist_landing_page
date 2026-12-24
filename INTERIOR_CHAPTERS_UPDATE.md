# Interior navigation and three-image reel — 2026-12-24

Status: implemented; ready for visual review. Scope remains entirely inside react-site/ as requested. Root workflow records remain unchanged under this restriction; this document records component inventory, functionality and session status.

## Changes / component inventory

- src/sections/InteriorHero.jsx: wrapped the existing section navigation in a framed chapter panel, with introductory label and numbered link tiles. Original anchors and admission/directory-specific destinations remain. Retained a div with navigation role so the existing broad mobile header nav selectors do not hide the section links.
- src/sections/StudentExperience.jsx: existing headline, guidance and application links on the left; three existing photos (students, culture, library) on the right. Continuous horizontal reel with staggered arch shapes and duplicate imagery hidden from assistive technology. No slide indicators. Pause/resume button, hover/focus pause, and static presentation for reduced motion. Single-column layout below 860px.
- src/styles/interior-chapters.css: new scoped styling for these two components, existing navy/gold tokens, responsive link wrapping, image reel and reduced-motion rules.
- src/main.jsx: imports the new stylesheet after existing refinements.
- tests/validate-interior-chapters.mjs: browser validation using the existing project browser tooling; no new dependencies.
- validation/interior-chapters/: results.json and desktop/mobile screenshots.

## Checks actually run

- npm.cmd --prefix react-site test: all 14 pass.
- npm.cmd --prefix react-site run build: pass; existing large-bundle warning remains, approximately 845 kB JS.
- node react-site/tests/validate-interior-chapters.mjs: 16 passing route/viewport combinations, four interior routes at 1440/860/390/320px. Checks section links exist and remain visible, all targets exist, no document horizontal overflow, three unique gallery images decode, gallery sits right of copy on desktop, animation runs, pause/resume works, reduced motion disables animation, and no recorded runtime exceptions. Selected desktop/mobile screenshots visually inspected. Gallery is used on National/International; directory pages retain their existing section composition.
- No lint script exists. No original files, assets or dependencies changed. No deployment.

## Next task / limitations

Owner visual review of the navigation and image treatment. Existing admission-content review and bundle-size optimization remain pending.
