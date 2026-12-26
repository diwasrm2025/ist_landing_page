import { Outlet, useLocation } from 'react-router';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import BootLoader from '../components/BootLoader.jsx';
import SiteLink from '../components/SiteLink.jsx';
import { site } from '../data/site.js';
import { useScrollProgress } from '../hooks/useScrollProgress.js';
import RouteEffects from '../routes/RouteEffects.jsx';
import ApplicationCTA from '../sections/ApplicationCTA.jsx';
import InteriorCTA from '../sections/InteriorCTA.jsx';
import {usePageVisibilityMotion} from '../hooks/usePageVisibilityMotion.js';

export default function SiteLayout() {
  usePageVisibilityMotion();
  const { solid, progress } = useScrollProgress();
  const pathname = useLocation().pathname.replace(/\/$/, '') || '/';
  const interior=['/national','/international','/trichy','/chennai','/programmes'].includes(pathname);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div id="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <BootLoader />
      <Header solid={solid} />
      <main id="main-content" tabIndex="-1"><Outlet />{interior?<InteriorCTA path={pathname}/>:<ApplicationCTA />}</main>
      <Footer />
      <SiteLink className="float" to={site.portal}>Apply Now</SiteLink>
      <RouteEffects />
    </>
  );
}
