# UI/UX transformation implementation plan

Scope: all five React routes and 404; changes only in react-site/. Existing original HTML/CSS/assets remain references. No new dependencies, fabricated admission information or official document URLs.

1. Audit routes, source-driven sections, shared components, asset references and existing animations. Record baseline hashes and screenshots.
2. Introduce shared typography/spacing/motion tokens using the current Inter and IBM Plex Sans families and navy/gold palette.
3. Distribute reusable hero layouts: Home/Trichy cinematic, National/Chennai split, International editorial. Preserve source content and existing destinations, add decorative outlined text and reduced-motion-aware reveals.
4. Move section navigation outside short hero containers so it can remain sticky through the page. Add scroll-position active state, keyboard-friendly links and mobile horizontal scrolling. National introduction uses the requested heading and supporting text; preserve National Admissions identity.
5. Rework document readiness into source-based categories, checkboxes, progress, a downloadable local text checklist and admissions-document contact link. Improve advantage, programme, application, destination, institution, map, Home and closing section treatments without removing interactions.
6. Audit unused files and duplicate assets across static and runtime/source-driven references before deleting verified dead items. Keep original image copies and source CSS required by preservation tests.
7. Run unit tests/build, all-route responsive browser checks, navigation/accordion/application/checklist/modal/map tests, reduced/normal motion, local HTTP health check and screenshot review. Record results and limitations here in the React folder.

Status: implementation and verification complete; ready for owner visual/content review. See UI_TRANSFORMATION_REPORT.md and validation/premium/ for the component inventory, cleanup and checks.
