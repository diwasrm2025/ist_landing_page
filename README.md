# SRM admissions React website

All five routes are implemented. Home uses one cinematic image; every inner page uses the same single-image split hero. Home benefits, the three independent experience cards and text-only map institutions use the current visual system. See HOMEPAGE_REVAMP_UPDATE.md for current components, cleanup and verification. Content-owner review and production hosting configuration remain pending.

From this directory, with Node 22.12+:

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

On Windows PowerShell, use `npm.cmd` if `npm.ps1` is blocked by execution policy.

React, React DOM, React Router and the owner-requested Swiper are the runtime dependencies; Vite and its official React plugin are development dependencies. No form backend, CSS framework, animation library or global state package is added.

`src/styles/reference.css` is a byte-for-byte copy of the original CSS. `shell.css` contains the accessible skip link, routing scaffold and institution disclosure additions. The original 1080px/860px/560px breakpoints and reduced-motion rules are preserved. `public/img/` holds exact copies of all 35 original raster images. The touch icon and favicon use the same image in `shared/brand`. Missing `theme.css` is not requested; 46 missing illustration paths are registered in `src/data/assetReview.json` for explicit decorative SVG fallbacks during page migration. No claim is made about the absent theme's appearance.

## Routing and hosting

Routes: `/`, `/programmes`, `/national`, `/international`, `/trichy`, `/chennai`, plus an unknown-route view. Legacy `index.html`, `programmes.html`, `national.html`, `international.html`, `trichy.html` and `chennai.html` paths replace the URL client-side while retaining query/hash. Internal links navigate in the same tab without reloading; external portal links retain a new tab. Each route/history navigation starts at top; existing hash targets take precedence, including targets that appear after lazy section modules load. Home section hashes and inner-page chapter links target implemented sections. Institution academic-field links use a discipline query parameter.

Publish the entire `dist` directory. The Vite build emits a directory index for each page and the legacy HTML entry files. Enable directory indexes so a direct visit or refresh at `/national` serves `/national/index.html`. On a host without directory indexes, rewrite the five inner page paths to the root index while serving static assets normally. Preserve query strings and avoid redirecting extensionless URLs to legacy HTML paths.

For subdirectory hosting, set `APP_BASE_PATH=/admissions/` at build time. Set the same value when running dev/preview for that prefixed build. This configures Vite assets and BrowserRouter together; the host fallback must use the same prefix. Root `/` is the current default. Do not deploy until the actual host/base path is confirmed.

## Remaining work

Programme search/filtering, curriculum views, institution search/field filters, destination/campus galleries, FAQ categories, checklists and maps are implemented. Official academic handbooks, durations, eligibility, samples/policy claims and current fees need content-owner confirmation. Enquiry fields/delivery remain a separate pending requirement; no inactive mailto form handler was copied.

Browser evidence and the implementation log live in the repository's `workflow/` directory. Browser test tooling uses Node's built-in WebSocket/CDP support and the installed Chrome executable, without a test-library dependency.

## Inner-page redesign

`src/styles/interior.css` applies to the four inner pages, their navigation variant, dialogs and closing CTA; it does not match Home elements. Modular components are under `src/sections/`, with local data extraction in `src/utils/referenceContent.js`. Seven authentic destination photos are managed locally in `public/img/destinations/`; provenance and credits are in `workflow/destination-asset-sources.json`. There are no new dependencies.

Run `node workflow/tools/validate-interior.mjs` from the repository root after a production build for the browser suite. It uses installed Chrome and checks seven widths, controls, keyboard behavior, links, no broken images/overflow, reduced motion and Home stylesheet isolation. Evidence is in `workflow/interior-validation/`. There is no lint script. The current production build reports a large JavaScript chunk; splitting it is a remaining performance improvement.

## Latest visual refinement

The owner subsequently requested one common header across all pages, with an Admissions disclosure containing National, International and Programmes. `refinements.css` supplies aligned section headings, centered closing CTAs, alternating backgrounds and photo panels. CampusGallery now uses actual Swiper React with A11y/Keyboard, touch/arrow controls and no scrollbar. StudentExperience adds genuine SRM student/culture imagery. Sources and checks are documented in workflow/ALIGNMENT_REFINEMENT.md. Run the alignment and refinement-details browser tools after building. The previous unchanged-Home-header constraint is superseded by this request.

## Official IST course catalogue

Course discovery now uses the 78 visible IST course/specialization entries in src/data/istCatalogue.json, grouped by faculty/college, school and division. The wider institution directory is unchanged. Official durations/eligibility replace the old sample course data. Curriculum/syllabus files and academic-year versions are not present in the official programme records; views identify that limitation and provide course-specific enquiry actions. Refresh with node workflow/tools/sync-ist-catalogue.mjs from the repository root. See workflow/IST_COURSE_CATALOGUE.md for provenance, clinical-text discrepancy, file mapping and validation.

The application guide has an eight-second auto-change timer with pause and interaction/motion/visibility safeguards. The International hero uses licensed Trichy Airport photography with visible attribution. There are no new dependencies.

## Current visual system

`design-tokens.css` defines shared font, spacing, surface and motion tokens. `premium.css` applies the website-wide system after the legacy/base and section styles. Existing source CSS is retained byte-for-byte as reference. Catalogue, eligibility, map and Swiper gallery modules load separately so Home does not load the course catalogue or gallery code. National and International offer a local, downloadable text readiness checklist; this is not an official admissions form.

Run `node react-site/tests/validate-premium-layout.mjs` and `node react-site/tests/validate-premium-interactions.mjs` from the repository root for the current browser validation (Chrome must be available). The scripts write evidence under `react-site/validation/premium/`. There is no lint script.

Latest refinement: see INSTITUTION_LINKS_UPDATE.md for institution-specific applyNowLink values and the supplied school/Trichy application portals. SHARED_INSTITUTIONS_UPDATE.md covers the layout and shared institution-data structure.

Current browser checks: `node react-site/tests/validate-homepage-revamp.mjs` and `node react-site/tests/validate-revamp-interactions.mjs` from the repository root. Evidence is under `react-site/validation/homepage-revamp/`; earlier browser scripts/reports document superseded designs.

## Common institution data

Edit `src/data/institutions.json` for institution `name`, `websiteLink`, assets/notes and location grouping. Set `applyNowLink` on each institution record for its application destination. The root `applyNowLink` is the general registration portal only. Active institution directories, maps, the institution strip and all city campus galleries use this data through `src/utils/institutions.js`. The archived reference-page JSON remains an unchanged migration reference.

Current checks: `node react-site/tests/validate-shared-institutions.mjs` and `node react-site/tests/validate-shared-interactions.mjs` from the repository root. Evidence: `react-site/validation/shared-institutions/`. Earlier browser scripts describe superseded designs.

Institution Apply Now buttons read each record?s `applyNowLink` directly in `src/data/institutions.json`. Validate rendered destinations with `node react-site/tests/validate-institution-links.mjs`.

## Image library

Use paths relative to `public/img/`. Keep photos used by more than one section in a single shared location.

| Folder | Use |
| --- | --- |
| shared/brand | Logos, emblem and browser icons |
| shared/students | Home hero and closing banner, application steps, student experience and documents |
| shared/travel | Airport and railway photos used in travel and other sections |
| shared/landmarks | Trichy hero and destination gallery |
| shared/campuses | Medical campus previews used across the directory, gallery and field selector |
| building and logos | Shared institution records |
| admissions/how-to-apply | Application-only images |
| admissions/destinations | Gallery-only landmarks |
| chennai/hero | Chennai hero |
| international/advantages | International applicant feature |
| originals/destinations | Earlier versions kept for reference |
