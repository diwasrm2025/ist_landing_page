# Institution-specific Apply Now links — 2026-12-24

Status: implemented and verified. Only react-site/ changed. This supersedes earlier shared-data documentation that described one application URL for every institution.

Each of the 15 institution records in src/data/institutions.json now explicitly contains applyNowLink. Map cards, directory cards, campus-gallery actions and enlargement-dialog actions read that record key directly. The root applyNowLink remains the general site/IST registration portal; it no longer overrides institution-specific values.

## Mapping from the supplied URLs

| Institution | applyNowLink |
| --- | --- |
| SRM Nightingale Higher Secondary School | https://srmnightingaleschool.edu.in/admission/ |
| SRM TRP Engineering College | https://apply.trp.srmtrichy.edu.in/ |
| SRM Trichy Arts and Science College | https://apply.asc.srmtrichy.edu.in/ |
| SRM Trichy College of Nursing | https://apply.nc.srmtrichy.edu.in/ |
| Trichy SRM Medical College Hospital and Research Centre | https://apply.mchrc.srmtrichy.edu.in/ |
| Medical College - Allied Health Sciences entry | https://apply.mchrc.srmtrichy.edu.in/ |
| IST / Hotel Management and entries without a new institution-specific destination | https://registration.srmtrichy.edu.in/ |

The medical portal is also assigned to the Medical College's Allied Health Sciences entry. No additional third-party URLs were invented or externally submitted to. Website links, names, location entries, photos and general registration actions remain unchanged.

## Files changed / created

Modified: src/data/institutions.json; src/utils/institutions.js; src/utils/referenceContent.js; src/components/IndiaMap.jsx; src/sections/InstitutionExplorer.jsx; src/sections/CampusGallery.jsx; tests/institutions.test.mjs; tests/validate-shared-institutions.mjs; tests/validate-shared-interactions.mjs; README.md.

Created: tests/validate-institution-links.mjs; validation/institution-links/results.json; INSTITUTION_LINKS_UPDATE.md.

The archive-only institutionsFromSection helper now extracts the original source button URL for source-preservation tests. Active views use the shared JSON, with applyNowLink per record. The existing applyUrl adapter alias also reflects the record key for compatibility.

## Checks actually run

- npm.cmd --prefix react-site test: 18/18 pass, including explicit per-record URL mapping, all key presence, source-data preservation and grouped-city counts.
- npm.cmd --prefix react-site run build: passes; existing approximately 578 kB entry-bundle warning remains.
- node react-site/tests/validate-institution-links.mjs: passes on all five routes. Verifies 7 Trichy / 8 Chennai map actions; all 15 directory location entries on both directory routes; every city-gallery action; first/last gallery dialogs; and the unchanged general header registration URL. No recorded runtime exceptions. Only href values were checked; external portals were not opened or submitted to.
- Current shared-data browser validators were updated to expect each record's URL instead of one global institution URL; those broad layout/motion suites were not rerun for this link-only change.
- No lint script exists. No layout/asset/dependency change or deployment.

Next: review the mapped destinations and supply any remaining institution-specific portals when available; those records currently retain the supplied general registration URL.
