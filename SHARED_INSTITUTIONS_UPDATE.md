# Shared institutions, matched maps and adaptive layout — 2026-12-24

Status: implemented and verified; ready for visual review. All changes are inside react-site/. This record supersedes earlier reports where programme descriptions, standalone eligibility guidance, gallery subsets, map sizing or city layouts differ. Original root source and assets remain unchanged; workflow/task/component/testing status is recorded here under the user's React-only restriction.

## Delivered changes

- The actual map SVG now has the same desktop height as the full institution panel on Home, National and International. The zoom control is positioned over the map and does not reduce its height. This fixes the older inner-page 460px SVG rule that previously overrode container sizing. At 1440px, both SVG and panel measure 748.796875px; at 3840px both are 900px. Mobile/tablet maps stack above the panel at suitable heights.
- Removed the National “Who Can Apply?” section, its lazy component and exclusive styling. International eligibility guidance remains absent. Internal applicant/application links now lead to #programmes. Old #who/#eligibility admission deep links are handled as aliases for #programmes without adding empty wrappers or restoring removed sections.
- Programme rows contain only the course title, Course details and Apply Now. Overview paragraphs, duration/level metadata and their unused presentation are removed from rows. Search, cascading filters, nested college/department accordions and official course information in the details dialog remain.
- Added one shared institution JSON for location-specific names, websites, photos, logos, source notes and one common application URL. The map, institution directories, full city galleries, Home institution strip and directory feature imagery now use this data. General application actions and legacy-rendered registration links use the same common URL.
- “Getting to campus” now has separate airplane, train and road symbols; numbered, aligned cards; readable source guidance; and location-search links. Placeholder academic illustrations are removed from this section. No airport route directions are added to the India map.
- Trichy and Chennai use the same directory feature composition, card treatment and responsive layout while preserving their own text, institutions and starting locations.
- “A Closer Look at Campus” uses every institution entry for its city: seven Trichy entries and eight Chennai location entries. The gallery count, slide labels, photographs, institution titles, Website and Apply Now actions all derive from the JSON. Photo enlargement/Swiper/keyboard controls remain. Fixed an inherited slide flex-basis rule that created excess space under campus photos.
- Added layout scaling through 3840px: wider content containers, scaled typography, more gallery/directory columns and consistent image dimensions. Existing 1080/860/560px breakpoints are retained. Motion uses existing reveal observers and CSS; touch devices avoid desktop hover movement. The institution strip has an explicit pause/resume control, honors reduced motion and pauses when focused. Page visibility pauses relevant CSS motion; the existing application timer retains its own visible-only safeguards.

## Edit institution values in one place

`src/data/institutions.json` has these primary keys:

- `applyNowLink`: `https://registration.srmtrichy.edu.in/`, shared by every institution and general application action.
- `locations`: `id`, `label`, `city`.
- `institutions`: stable `id`, `locationId`, `name`, `websiteLink`, `image`, `logo`, `note`.
- `websiteSource`: retained provenance for the existing official website mapping.

`src/utils/institutions.js` derives grouped locations, city galleries, common action URLs and name lookup from this file. Application URLs are not duplicated per institution. Fifteen location-specific source entries remain 6 Ramapuram / 7 Trichy / 2 West Mambalam; the Prime Hospital record appears in both original Chennai locations. This preserves source scope instead of silently merging entries or inventing additional institutions. Source notes marked Sample remain marked for existing content review.

## Files added

- src/data/institutions.json
- src/utils/institutions.js
- src/sections/InstitutionStrip.jsx
- src/hooks/usePageVisibilityMotion.js
- src/styles/adaptive-layout.css
- tests/institutions.test.mjs
- tests/validate-shared-institutions.mjs
- tests/validate-shared-interactions.mjs
- validation/shared-institutions/ JSON results and desktop/mobile PNGs
- SHARED_INSTITUTIONS_UPDATE.md

## Files modified

src/components/IndiaMap.jsx; src/sections/InstitutionExplorer.jsx; src/sections/CampusGallery.jsx; src/sections/TravelSection.jsx; src/sections/ApplicantAdvantages.jsx; src/sections/ProgrammeExplorer.jsx; src/sections/HomeBenefits.jsx; src/sections/HowToApply.jsx; src/sections/AdmissionPlanning.jsx; src/pages/ReferencePage.jsx; src/pages/InteriorContent.jsx; src/routes/RouteEffects.jsx; src/layouts/SiteLayout.jsx; src/data/site.js; src/data/interiorDesign.js; src/utils/referenceContent.js; src/main.jsx; src/styles/interior.css; src/styles/premium.css; src/styles/refinements.css; src/styles/ist-catalogue.css; README.md.

## Files / code removed

- src/data/institutionWebsites.js: separate mapping replaced by the common JSON.
- src/sections/ProgrammeEligibility.jsx: standalone Who section, selector state and exclusive presentation removed.
- Obsolete Who-section links and course-description/eligibility-panel styles.
- Limited hardcoded campus-gallery arrays and fixed “04” counters.
- Placeholder travel illustration import/rendering.
- Separate Trichy-only feature styling, replaced by the shared directory modifier.

No image assets, configuration, dependencies or original source files were deleted. Existing institutions, contact values, official academic record data and application destinations are preserved.

## Verification actually run

- `npm.cmd --prefix react-site test`: 17/17 pass. New tests verify shared JSON record IDs, source names/assets/notes, all location/city counts and the common registration URL. Existing original-asset/CSS byte-preservation checks still pass.
- `npm.cmd --prefix react-site run build`: pass. Vite still reports the existing large-entry-chunk warning (about 577 kB minified); the current Home catalogue summary remains integrated and no warning was hidden.
- `node react-site/tests/validate-shared-institutions.mjs`: 40 passing combinations, all five routes at 320/390/860/1080/1440/1920/2560/3840px. Checks one H1/hero image, no document overflow, no broken images or missing section anchors, no Who section or programme-row descriptions/metadata, exact actual SVG/panel heights on desktop, all JSON-driven city gallery records/application links, no excess photo/action gap, matching Chennai/Trichy feature geometry, and three real travel icons without placeholder illustrations. No recorded runtime exceptions.
- `node react-site/tests/validate-shared-interactions.mjs`: pass. Covers course dialog focus/Tab/Escape, all application step actions, document progress, destination/Swiper dialogs, map cities, all gallery slides through the final entry, common gallery application links, compatibility for removed #who deep links, Home benefits keyboard focus, mobile navigation, hero/card/menu reveals, application autoplay/pause, institution-strip pause, page-visibility CSS pause and live reduced-motion changes.
- Selected desktop/mobile screenshots were visually reviewed for the map, travel cards, programme area, complete campus gallery and shared Trichy layout.
- The first 3840px PNG capture timed out in the browser tool. The final suite passes the 3840px layout checks without taking giant screenshots; desktop/mobile screenshots are retained. No claim of a successful full-resolution wall-display screenshot is made.
- No lint script exists. No new dependencies, external submissions or deployment.

## Remaining / next task

Owner visual review is next, including the shared JSON editing flow. Existing source sample-content verification, authoritative academic documents, large-bundle optimization and production host/base-path/fallback decisions remain pending. Existing source-photo resolution limits remain; photographs were reused without replacement or invented campus imagery.
