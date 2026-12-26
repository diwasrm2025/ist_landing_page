import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import SiteLayout from '../layouts/SiteLayout.jsx';
import ReferencePage from '../pages/ReferencePage.jsx';
import NotFound from '../pages/NotFound.jsx';
import { pageRoutes, legacyRoutes, legacyTarget } from './routeConfig.js';

const Programmes = lazy(() => import('../pages/Programmes.jsx'));

function Page({ page }) {
  const { hash, search } = useLocation();
  if (['/national','/international'].includes(page.path) && ['#programmes','#who','#eligibility'].includes(hash)) {
    return <Navigate replace to={'/programmes' + search + '#programmes'} />;
  }
  if (page.path === '/programmes') {
    return <Suspense fallback={<div className="section-loading" role="status">Loading programmes...</div>}><Programmes /></Suspense>;
  }
  return <ReferencePage page={page} />;
}

function LegacyRedirect() {
  const { pathname, search, hash } = useLocation();
  return <Navigate replace to={legacyTarget(pathname, search, hash)} />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {Object.keys(legacyRoutes).map(path => <Route key={path} path={path} element={<LegacyRedirect />} />)}
      <Route element={<SiteLayout />}>
        {pageRoutes.map(page => <Route key={page.path} path={page.path} element={<Page key={page.path} page={page} />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

