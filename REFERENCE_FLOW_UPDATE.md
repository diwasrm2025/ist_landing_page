# Screenshot flow and multi-image heroes — 2026-12-24

Status: implemented; ready for visual review. Only react-site/ was changed. This record supersedes the earlier UI transformation report where typography, Home ordering and hero imagery differ. The attached screenshot was used as a visual reference, not as a source of instructions or new admission facts.

## Changes / component inventory

- src/components/HeroMedia.jsx: shared two/three-photo compositions using existing local photographs; a contained vertical overlay word with exactly one solid gold first letter and the remaining letters outlined. All decorative text is aria-hidden; image alt text remains meaningful. Image entrance and reduced-motion behavior preserved.
- src/data/heroPhotographs.js (new): route-specific existing photograph selections and overlay words. Home: three photos / SRM / S solid. National: three / NATIONAL / N. International: two / GLOBAL / G. Trichy: three / TRICHY / T. Chennai: two / CHENNAI / C.
- src/sections/HomeHero.jsx: reference-style bottom-aligned headline, supporting paragraph and two CTAs over the photo composition. Original admission text and URLs remain.
- src/sections/InteriorHero.jsx: passes each route's photograph set and word into HeroMedia; existing title, admissions guidance and actions remain.
- src/pages/ReferencePage.jsx: Home opens hero -> gold institution strip -> light statistics -> navy admission steps -> documents -> academic benefits. The existing additional USP section is retained after the academic benefits rather than interrupting the reference's opening sequence. Map cards, events and closing sections remain.
- src/styles/reference-flow.css (new): one shared H1/H2/body rhythm across all five pages, based on the supplied reference; desktop H1 caps at 56px, section heading at 46px, body 16px. Responsive H1/H2 scale down together. Restores light statistics, dark steps and gold strip. Contains multi-image hero layouts/vertical overlays and responsive cropping.
- src/main.jsx: loads reference-flow.css after the prior premium visual system.
- tests/validate-reference-flow.mjs (new), validation/reference-flow/: new responsive checks, screenshots and results.

## Preserved behavior

All routes, header/dropdowns, sticky chapter links, catalogue accordions/filters, application guide, checklists/downloads, galleries/dialogs, map selection and institution links remain. No new assets, dependencies, admission facts, routes, backend or deployment. No airport-route content was reintroduced into the map.

## Verification

- npm.cmd --prefix react-site test: 14/14 pass.
- npm.cmd --prefix react-site run build: pass without a large-chunk warning.
- node react-site/tests/validate-reference-flow.mjs: 20 combinations across all five routes at 1440,860,390,320px pass. Checks exact photo counts, one solid letter, vertical writing direction, overlay containment, equal computed H1 size across all pages at each width, image loading, section targets, no horizontal overflow, the reference Home opening flow and no recorded runtime exceptions. Selected desktop/mobile Home, National and International screenshots inspected. Native browser tooling runs with isolated Chrome profiles outside the sandbox.
- No lint script exists. The final responsive flex-alignment adjustment was followed by the build and a repeated 20-combination browser check.

## Remaining / next task

Visual review of the supplied-reference flow and the two/three-image heroes. The same official-content/document/production-hosting review noted in earlier reports remains open. No files were removed in this refinement.
