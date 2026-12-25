// Post-build step: renders every route to static HTML (with correct <title>, meta,
// canonical and JSON-LD), writes a real 404.html and generates sitemap.xml.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const { render, getAllRoutes, SITE_URL } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);

const siteUrl = SITE_URL;
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

// The template carries a default title/description for dev; Helmet output replaces them.
const baseTemplate = template
  .replace(/<title>[\s\S]*?<\/title>\s*/, '')
  .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/, '');

async function build(url) {
  const { html, head } = await render(url);
  return baseTemplate
    .replace('<!--app-head-->', () => head)
    .replace('<!--app-html-->', () => html);
}

const routes = getAllRoutes();
const warnings = [];

for (const route of routes) {
  const page = await build(route.path);
  const outFile =
    route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path, 'index.html');
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, page);

  const title = /<title[^>]*>([\s\S]*?)<\/title>/.exec(page)?.[1] ?? '';
  const desc = /<meta[^>]*name="description"[^>]*content="([^"]*)"/.exec(page)?.[1] ?? '';
  if (!title) warnings.push(`${route.path}: missing <title>`);
  if (title.length > 65) warnings.push(`${route.path}: title ${title.length} chars`);
  if (!desc) warnings.push(`${route.path}: missing description`);
  if (desc.length > 165) warnings.push(`${route.path}: description ${desc.length} chars`);
  if (!/<h1[\s>]/.test(page)) warnings.push(`${route.path}: no <h1> in prerendered HTML`);
}

// Real 404 page (noindex). Static hosts serve /404.html for unknown URLs.
await fs.writeFile(path.join(dist, '404.html'), await build('/__not-found__'));

const urls = routes
  .map(
    (r) => `  <url>
    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n');
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
await fs.writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
);

await fs.rm(serverDir, { recursive: true, force: true });

console.log(`Prerendered ${routes.length} routes + 404.html + sitemap.xml`);
if (warnings.length) console.warn('SEO warnings:\n  - ' + warnings.join('\n  - '));
