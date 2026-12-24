# Programme and institution flow — 2026-12-24

Status: implemented; ready for owner review. All edits and evidence remain in react-site/ as explicitly requested. Root workflow documents were read but left unchanged under that restriction.

## Component and functionality changes

- ProgrammeExplorer: native college/faculty accordion containing school/department accordions and compact course rows. All 78 existing records are available without pagination cutting off departments. Existing search, cascading filters, degree tabs, eligibility, curriculum, syllabus and source links remain. Each published course has a direct Apply Now link using the existing portal. Departments without published courses remain subject to the existing empty-search message; no course records were invented.
- CourseAcademicInfo: removed the description/overview tab and content; eligibility is the default. Curriculum and syllabus availability handling remain.
- InstitutionExplorer: official Website then existing Apply Now links with institution-specific accessible labels and aligned responsive action rows. Corrected malformed characters in the search prompt and result separator.
- referenceContent: extracts the original row application URL and attaches the verified official institution website. Original images, names, sample labels and location defaults remain.
- explorer-flow.css: scoped native disclosures, navy/gold hierarchy, compact course rows, focus outlines, and mobile action layouts.

## Files

Modified: src/sections/ProgrammeExplorer.jsx, src/sections/InstitutionExplorer.jsx, src/components/CourseAcademicInfo.jsx, src/utils/referenceContent.js, tests/interior.test.mjs.
Created: src/data/institutionWebsites.js, src/styles/explorer-flow.css, tests/validate-explorer-flow.mjs, validation/explorer-flow/ screenshots and results, this session record.

## Link provenance

Official institutional destinations are listed at https://srmorg.com/ (checked 2026-12-24). The group directory maps the allied-health entry to the main IST website; that mapping is preserved. Existing application links all lead to https://registration.srmtrichy.edu.in/ and are preserved rather than inventing per-institution application endpoints. No applications were submitted or external destination availability guarantees made.

## Checks actually run

- npm.cmd --prefix react-site test: 14/14 pass, including added checks that every institution has an HTTPS website and preserves its source application URL.
- npm.cmd --prefix react-site run build: passes; pre-existing large-chunk warning remains (about 844 kB minified JS).
- node react-site/tests/validate-explorer-flow.mjs: 12 passing combinations across National, International, Trichy and Chennai at 1440, 390 and 320px. Confirms seven faculty accordions, 78 course rows, nested expansion, absence of description paragraphs/Overview tab, course dialog opening, course application URLs, both institution actions, and no document horizontal overflow. Screenshots captured; selected desktop/mobile captures inspected.
- The first sandboxed Chrome attempt timed out at Page.enable; the same check passed outside the sandbox using the existing browser tooling.
- No lint script exists. No dependencies added. No original source changed. No deployment.

## Remaining / next task

Owner review of the revised programme and institution flow. Existing admission sample-content approval, academic document availability and bundle-size review remain pending.
