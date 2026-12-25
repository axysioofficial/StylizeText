import { SEO_PAGE_LIST } from './seoPages.js';
import { BLOG_POSTS } from '../data/blogPosts.js';

// Single source of truth for every indexable URL. Used by the build-time
// prerenderer (static HTML per route) and the sitemap generator.
const CONTENT_LASTMOD = '2026-12-25';
const LEGAL_LASTMOD = '2026-12-23';

const INFO_ROUTES = [
  { path: '/how-it-works', changefreq: 'monthly', priority: '0.7', lastmod: CONTENT_LASTMOD },
  { path: '/faq', changefreq: 'monthly', priority: '0.7', lastmod: CONTENT_LASTMOD },
  { path: '/about', changefreq: 'monthly', priority: '0.6', lastmod: CONTENT_LASTMOD },
  { path: '/contact', changefreq: 'monthly', priority: '0.6', lastmod: LEGAL_LASTMOD },
  { path: '/blog', changefreq: 'weekly', priority: '0.8', lastmod: CONTENT_LASTMOD },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4', lastmod: LEGAL_LASTMOD },
  { path: '/terms', changefreq: 'yearly', priority: '0.4', lastmod: LEGAL_LASTMOD },
  { path: '/disclaimer', changefreq: 'yearly', priority: '0.4', lastmod: LEGAL_LASTMOD },
  { path: '/cookie-policy', changefreq: 'yearly', priority: '0.4', lastmod: LEGAL_LASTMOD },
];

const TOOL_PRIORITY = { '/': '1.0', '/instagram-fonts': '0.9', '/gaming-names': '0.9' };

export function getAllRoutes() {
  const tools = SEO_PAGE_LIST.map((page) => ({
    path: page.path,
    changefreq: page.path === '/' || TOOL_PRIORITY[page.path] ? 'weekly' : 'monthly',
    priority: TOOL_PRIORITY[page.path] || '0.8',
    lastmod: CONTENT_LASTMOD,
  }));

  const posts = BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: post.updatedAt || post.publishedAt,
  }));

  return [...tools, ...INFO_ROUTES, ...posts];
}
