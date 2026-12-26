export const pageRoutes = [
  { path: '/', title: 'Home', documentTitle: 'SRM IST Trichy Admissions' },
  { path: '/programmes', title: 'Programmes' },
  { path: '/national', title: 'National Admissions' },
  { path: '/international', title: 'International Admissions' },
  { path: '/trichy', title: 'Tiruchirappalli Institutions', initialLocation: 'trichy' },
  { path: '/chennai', title: 'Chennai Institutions', initialLocation: 'ramapuram' },
];

export const legacyRoutes = {
  '/programmes.html': '/programmes',
  '/index.html': '/', '/national.html': '/national', '/international.html': '/international',
  '/trichy.html': '/trichy', '/chennai.html': '/chennai',
};

export function legacyTarget(pathname, search = '', hash = '') {
  return legacyRoutes[pathname] ? legacyRoutes[pathname] + search + hash : null;
}
