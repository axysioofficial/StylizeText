import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { BLOG_POSTS } from '../data/blogPosts.js';
import { SITE_NAME, SITE_URL } from '../config/seoPages.js';

const CATEGORIES = ['All', 'Instagram', 'Gaming', 'Guides'];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE_NAME} Blog`,
    url: `${SITE_URL}/blog`,
    description:
      'Guides, tips, and tutorials on Instagram bio fonts, stylish gaming names for Free Fire & BGMI, and Unicode typography.',
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      url: `${SITE_URL}/blog/${post.slug}`,
    })),
  };

  return (
    <PageLayout
      path="/blog"
      navLabel="Blog"
      title="Blog — Fancy Fonts, Instagram Bio & Gaming Name Guides | StylizeText"
      description="Read practical guides on the best Instagram bio fonts, stylish Free Fire & BGMI gaming names, and how Unicode fancy text works."
      keywords="stylizetext blog, instagram bio font tips, gaming name guide, unicode typography blog"
      badge="Guides & Tutorials"
      h1Start="StylizeText"
      h1Accent="Blog"
      subtitle="Actionable guides on Unicode typography, standout Instagram bios, gaming nickname ideas, and copy-paste tips."
      extraSchemas={[blogSchema]}
    >
      <div className="space-y-8">
        {/* Category Filter Pills */}
        <div role="tablist" aria-label="Filter blog posts" className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md shadow-[#8B5CF6]/25'
                    : 'border border-[#334155] bg-[#1E293B] text-[#94A3B8] hover:border-[#8B5CF6] hover:text-[#F8FAFC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/70 hover:shadow-[0_14px_34px_rgba(139,92,246,0.14)]"
            >
              <div>
                {/* Preview Banner */}
                <div className="mb-4 flex h-24 items-center justify-center rounded-xl border border-[#334155]/80 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] px-3 text-center">
                  <span className="fancy-output text-[15px] text-[#E9D5FF]">
                    {post.sampleShowcase}
                  </span>
                </div>

                <div className="mb-2.5 flex items-center gap-2 text-[11.5px] text-[#94A3B8]">
                  <span className="rounded-md bg-[#8B5CF6]/20 px-2 py-0.5 font-semibold text-[#A78BFA]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-[16px] font-semibold leading-snug text-[#F8FAFC] transition-colors group-hover:text-[#C4B5FD]">
                  <Link to={`/blog/${post.slug}`} className="focus:outline-none">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2 text-[13px] leading-relaxed text-[#94A3B8]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#334155]/70 pt-3.5 text-[12px]">
                <span className="inline-flex items-center gap-1 text-[#64748B]">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.publishedAt}
                </span>

                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#A78BFA] transition-colors hover:text-[#F8FAFC]"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
