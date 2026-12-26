import { defineConfig } from 'vite';
import catalogue from './src/data/istCatalogue.json' with { type: 'json' };
import react from '@vitejs/plugin-react';
import { pageRoutes, legacyRoutes } from './src/routes/routeConfig.js';

// Static hosts can serve a directory index on refresh without a catch-all rewrite.
function staticEntries() {
  return {
    name: 'static-route-entries',
    enforce: 'post',
    generateBundle(_, bundle) {
      const source = bundle['index.html'].source;
      const paths = pageRoutes.slice(1).map(({ path }) => path + '/index.html');
      for (const path of [...paths, ...Object.keys(legacyRoutes)]) {
        if (path !== '/index.html') {
          this.emitFile({ type: 'asset', fileName: path.slice(1), source });
        }
      }
    },
  };
}

export default defineConfig({
  // Keep the full course catalogue in the lazy programmes route.
  define: {
    __IST_COURSES__: String(catalogue.programmes.length),
    __IST_FACULTIES__: String(catalogue.faculties.length),
  },
  plugins: [react(), staticEntries()],
  base: process.env.APP_BASE_PATH || '/',
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
});
