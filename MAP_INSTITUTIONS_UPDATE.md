# Find us in India institution cards — 2026-12-24

Status: implemented; ready for visual review. Changes restricted to react-site/ per owner instruction. This session record supplies component/functionality and task status without modifying root workflow documents.

## Files and behavior

- Modified src/components/IndiaMap.jsx: replaces the travel-information panel with institution cards on the right of the map. Uses existing institution names, images, official websites and original application URLs extracted from the existing directory. Shows Trichy immediately (7 entries); Chennai shows Ramapuram and West Mambalam (8 source entries). Each card displays location, photograph, name, Website and Apply Now. City buttons and map pins update the selected list. Existing zoom and keyboard pin interactions remain.
- Created src/styles/map-institutions.css: compact translucent cards, gold city selection, independently scrollable keyboard-focusable list, scoped small action icons, mobile stack and focus outlines.
- Created tests/validate-map-institutions.mjs and validation/map-institutions/results.json plus desktop/mobile screenshots.
- Removed all airport, rail and airport-directions content from this map component. International airport hero and arrival content outside this section remain unchanged.
- A shared component applies this change to Home, National and International. Directory pages and original HTML source remain unchanged.

## Checks actually run

- npm.cmd --prefix react-site test: 14/14 pass.
- npm.cmd --prefix react-site run build: passes; existing approximately 845 kB JS bundle warning remains.
- node react-site/tests/validate-map-institutions.mjs: 9 passing combinations on Home, National and International at 1440,390,320px. Checks 7/8 institution counts, city switching, map zoom, Enter-key pin selection, both card actions, compact card height, image decoding, right-side placement on desktop, no airport text/direction links, no horizontal overflow, and no recorded runtime exceptions. Desktop screenshot inspected after fixing map SVG size inheritance on card action icons. The test explicitly loads offscreen lazy images before decoding to avoid waiting indefinitely on unrequested images.
- No lint script exists. No new assets/dependencies, external submissions or deployment.

## Known limitations / next task

Existing source content includes the Prime Hospital entry in two Chennai locations; location-specific cards are preserved without inventing or merging records. Existing admission-content confirmation and bundle-size review remain pending. Next: owner visual review of the map cards.
