import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>
  );
  return { html, helmet: helmetContext.helmet };
}

import { services } from './data/services.js';
import { markets } from './data/markets.js';
import { articles } from './data/articles.js';
import { isExperiencePublished, isInsightsPublished } from './data/site.js';

export function getRoutes() {
  const r = ['/', '/about', '/services', ...services.map((s) => `/services/${s.slug}`), '/markets', ...markets.map((m) => `/markets/${m.slug}`), '/technology', '/contact'];
  if (isExperiencePublished()) r.push('/experience');
  if (isInsightsPublished()) r.push('/insights', ...articles.filter((a) => a.published).map((a) => `/insights/${a.slug}`));
  return r;
}
