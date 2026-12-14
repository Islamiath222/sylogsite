// Static prerendering: renders every public route to dist/<route>/index.html so search engines
// receive complete HTML, then the client hydrates. Also writes sitemap.xml and robots.txt.
import { build } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrOut = path.join(root, 'dist-ssr');
const siteUrl = (process.env.VITE_SITE_URL || 'https://sylogengineering.com').replace(/\/$/, '');
const allowIndexing = process.env.VITE_ALLOW_INDEXING === 'true';

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: 'dist-ssr', emptyOutDir: true, rollupOptions: { output: { format: 'esm' } } },
  ssr: { noExternal: ['react-icons', 'react-helmet-async', 'framer-motion'] },
});

const mod = await import(pathToFileURL(path.join(ssrOut, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const routes = mod.getRoutes();

const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

const page = (url) => {
  const { html, helmet } = mod.render(url);
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map((h) => h.toString()).join('\n    ');
  return template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
};

for (const url of routes) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url.slice(1), 'index.html');
  write(file, page(url));
}
// 404 page (Vercel serves /404.html with a real 404 status for unknown URLs)
write(path.join(dist, '404.html'), page('/this-page-does-not-exist'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .map((u) => `  <url>\n    <loc>${siteUrl}${u === '/' ? '/' : u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n')}\n</urlset>\n`;
write(path.join(dist, 'sitemap.xml'), sitemap);
write(
  path.join(dist, 'robots.txt'),
  allowIndexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    : `# Indexing is disabled until launch approval. Set VITE_ALLOW_INDEXING=true to enable.\nUser-agent: *\nDisallow: /\n`
);

fs.rmSync(ssrOut, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes + 404, sitemap.xml, robots.txt (indexing ${allowIndexing ? 'ENABLED' : 'blocked'})`);
