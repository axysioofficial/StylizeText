import { Router } from 'express';

const router = Router();

const SITE_URL = (process.env.SITE_URL || 'https://stylizetext.com').replace(/\/+$/, '');

const SITEMAP_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/instagram-fonts', changefreq: 'weekly', priority: '0.9' },
  { path: '/gaming-names', changefreq: 'weekly', priority: '0.9' },
  { path: '/cursive-text-generator', changefreq: 'monthly', priority: '0.8' },
  { path: '/glitch-text-generator', changefreq: 'monthly', priority: '0.8' },
  { path: '/bold-text-generator', changefreq: 'monthly', priority: '0.8' },
  { path: '/small-caps-generator', changefreq: 'monthly', priority: '0.8' },
  { path: '/how-it-works', changefreq: 'monthly', priority: '0.7' },
  { path: '/faq', changefreq: 'monthly', priority: '0.7' },
  { path: '/about', changefreq: 'monthly', priority: '0.6' },
  { path: '/contact', changefreq: 'monthly', priority: '0.6' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms', changefreq: 'yearly', priority: '0.4' },
  { path: '/disclaimer', changefreq: 'yearly', priority: '0.4' },
  { path: '/cookie-policy', changefreq: 'yearly', priority: '0.4' },
  { path: '/blog', changefreq: 'weekly', priority: '0.8' },
  { path: '/blog/best-instagram-bio-fonts-2026', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/stylish-free-fire-bgmi-names-guide', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/how-unicode-fancy-text-works', changefreq: 'monthly', priority: '0.7' },
];

router.get('/sitemap.xml', (_req, res) => {
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = SITEMAP_ROUTES.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(xml);
});

router.get('/robots.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.status(200).send(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
});

export default router;
