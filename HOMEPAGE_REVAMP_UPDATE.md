# Homepage revamp and shared heroes — 2026-12-24

Status: implemented and verified; ready for visual review. Only react-site/ changed. This record supersedes REFERENCE_FLOW_UPDATE.md and earlier reports for hero imagery, student-experience presentation, Home benefits, map cards and International eligibility guidance. Original source files and root workflow records remain unchanged under the user's React-only scope.

## Result / component inventory

- HomeHero / HeroMedia: exactly one prominent image in Home's cinematic banner. Existing heading, current catalogue-derived course/faculty summary, application/institution destinations and local asset remain. No collage/photo grid remains in any hero. Home's hero height is bounded on desktop and adapts on mobile.
- InteriorHero: all four inner routes use one shared split hero class/markup, image dimensions, typography, caption/overlay, breadcrumb placement, spacing and entrance animation. Only page content/photo and optional introductory/arrival content vary. Existing image attribution remains. Decorative vertical words with a solid first letter are retained as a consistent treatment.
- HomeBenefits: redesigned “Why apply to SRM Trichy” as three numbered, icon-led cards with a featured navy card, consistent spacing, aligned application actions, keyboard outlines and subtle hover elevation. Uses all three exact source titles/descriptions/portal URLs; no new accreditation, partnership or admission facts.
- StudentExperience: replaces the old scrolling image collage with exactly three independent image cards. Each has its own photograph, heading, brief navigation guidance and real section link. Three equal-height columns on desktop, two columns on tablet with the final card centered, and one column on mobile. Existing heading, introduction and programme/application actions remain. No old reel, duplicate photo groups, continuous reel timer or pause control remains.
- IndiaMap: larger map stage, wider left column, and equal 780px map/panel heights above 860px. Mobile stacks naturally with a 510px map stage. Each institution card contains only its existing name plus Website and Apply Now. Photographs and per-card location labels are removed; the city context remains in the panel heading. Both actions are equal-width 44px-high buttons with arrows, readable type, focus/hover feedback, and protection against large map SVG styles. Existing city selection, zoom, keyboard pins and institution destinations remain. No airport route content is shown in this section.
- International “Eligibility & Qualification Guidance”: removed from the active section dispatch, including its obsolete section ID/style and International component branch. International application step 3 points to course eligibility in #programmes. Programme/course eligibility dialogs and academic records remain; National's separate Who Can Apply section is preserved to respect the instruction not to remove other eligibility information. Source archives remain read-only references.
- Motion: common hero photo zoom/reveal, staggered copy/CTA entrances, existing scroll observers, staggered independent-card photo reveals, card/image/link hover feedback, dropdown/drawer entrance animation and reduced-motion disabling. No animation library/dependency added.

## Files added

- src/data/heroWords.js: retained per-page decorative words, replacing obsolete multi-photo configuration.
- src/styles/experience-cards.css: independent cards, desktop/tablet/mobile layouts, image hover and focus styles.
- src/styles/homepage-revamp.css: shared single-image heroes, balanced map/list layout, institution actions and motion rules.
- tests/validate-homepage-revamp.mjs: all-route layout/content checks and screenshots.
- tests/validate-revamp-interactions.mjs: functional/keyboard/motion regression checks.
- validation/homepage-revamp/: JSON reports and desktop/mobile screenshots.
- HOMEPAGE_REVAMP_UPDATE.md: current component, functionality, task and verification record.

## Files modified

src/components/HeroMedia.jsx; src/components/IndiaMap.jsx; src/sections/HomeHero.jsx; src/sections/InteriorHero.jsx; src/sections/HomeBenefits.jsx; src/sections/StudentExperience.jsx; src/sections/ProgrammeEligibility.jsx; src/sections/HowToApply.jsx; src/pages/ReferencePage.jsx; src/pages/InteriorContent.jsx; src/main.jsx; src/styles/home-benefits.css; src/styles/map-institutions.css; src/styles/reference-flow.css; src/styles/premium.css; src/styles/refinements.css; src/styles/interior.css; README.md.

The working tree also contains existing TravelSection and Home catalogue-summary integration; these were retained. No original HTML/CSS/JS, data catalogue records, image assets, package dependencies, API/backend or production configuration were removed or changed by this refinement.

## Removed code/files

- src/data/heroPhotographs.js: obsolete multi-image hero configuration, replaced by heroWords.js.
- src/styles/interior-chapters.css: obsolete continuous experience-collage styling, replaced by independent-card styles.
- Old hero photo-grid/editorial/split-variant rules, duplicate experience-reel rules, obsolete Home benefits presentation, map photo sizing and International-only #eligibility styling.
- International eligibility-guidance rendering/branch and its obsolete action destination. The still-used National eligibility component, styles and course information remain.
- No image files removed. A duplicate HomeBenefits import encountered during integration was corrected before verification.

## Checks actually run

- npm.cmd --prefix react-site test: 15/15 pass, including the existing Home-benefits source-content test and original asset/CSS preservation checks.
- npm.cmd --prefix react-site run build: passes. The existing eager Home catalogue-count integration places the catalogue in the main bundle; Vite reports a roughly 572 kB minified entry chunk warning. No dependency added and the warning is not suppressed.
- node react-site/tests/validate-homepage-revamp.mjs: 25 passing combinations, all five routes at 1440/1080/860/390/320px. Checks exactly one hero image, shared inner layout/image height, one H1, three independent cards with correct responsive columns/equal desktop heights, preserved benefits and portal links, no map-card images, uniform button dimensions, equal desktop map/panel heights with a wider map, city/zoom/Enter-pin interaction, International guidance removal, retained course eligibility dialogs, local image decoding, valid section anchors and no document horizontal overflow. No recorded runtime exceptions.
- node react-site/tests/validate-revamp-interactions.mjs: passes at 1440/390px for National/International; course dialog Tab/Escape/focus, all six application steps and action targets, document progress, destination/Swiper dialogs, map city selection, Home benefits focus, mobile menu, hero/card/dropdown animations, visible-only 8-second application autoplay/pause and live reduced-motion changes. No recorded runtime exceptions.
- Source search: no active references to the removed multi-photo hero grid, old experience reel or “Eligibility & Qualification Guidance” title remain.
- Selected desktop/mobile screenshots of the benefits, map, three independent cards and standardized heroes were visually inspected.
- No lint script exists; no lint success claimed. No deployment or external application submissions.

## Known limits / next task

Owner visual review is next. Existing source-content confirmation and official academic document availability remain pending. The main-bundle warning remains as described above; dynamic course/faculty summary integration was preserved. Production hosting/HTTP fallback and cross-browser acceptance remain separate release tasks.
