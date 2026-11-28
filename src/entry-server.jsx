import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { SEO_PAGES } from './config/seo-pages.js';
import { DURATIONS } from './config/site.js';
import { LEGAL } from './pages/LegalPage.jsx';
import { metadata, structuredData } from './lib/seo.js';

export const routes = ['/', '/preise', '/testen', '/ratgeber', ...SEO_PAGES.map(p => p.path), ...DURATIONS.map(p => `/plan/${p.slug}`), ...Object.keys(LEGAL)];
export function render(path) {
  const meta = metadata(path);
  if (LEGAL[path]) meta.title = `${LEGAL[path].title} – IPTV Nova`;
  if (!routes.includes(path)) meta.title = 'Seite nicht gefunden – IPTV Nova';
  return { html: renderToString(<App initialPath={path} />), meta, schema: structuredData(path) };
}
