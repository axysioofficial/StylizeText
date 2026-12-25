import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import NotFoundPage from './NotFoundPage.jsx';
import PageLayout from '../components/PageLayout.jsx';
import { getBlogPostBySlug } from '../data/blogPosts.js';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../config/seoPages.js';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    image: [DEFAULT_OG_IMAGE],
    inLanguage: 'en',
    articleSection: post.category,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  };

  return (
    <PageLayout
      path={`/blog/${post.slug}`}
      navLabel={post.category}
      title={post.seoTitle || `${post.title} | ${SITE_NAME}`}
      description={post.excerpt}
      keywords={`${post.category.toLowerCase()} fonts, fancy text guide, unicode fonts, stylizetext blog`}
      badge={`${post.category} Guide`}
      h1Start={post.title}
      subtitle={post.excerpt}
      seoType="article"
      publishedTime={post.publishedAt}
      modifiedTime={post.updatedAt || post.publishedAt}
      extraSchemas={[articleSchema]}
    >
      <article className="space-y-8">
        {/* Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#334155] bg-[#1E293B]/75 px-5 py-3 text-[12.5px] text-[#94A3B8]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#A78BFA]" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#A78BFA]" />
              {post.readTime}
            </span>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 font-semibold text-[#A78BFA] hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Articles
          </Link>
        </div>

        {/* Sample Preview Banner */}
        <div className="flex items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#1E293B] p-8 text-center">
          <span className="fancy-output text-[20px] text-[#E9D5FF] sm:text-[24px]">
            {post.sampleShowcase}
          </span>
        </div>

        {/* Article Sections */}
        <div className="space-y-7">
          {post.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-[#334155] bg-[#1E293B]/70 p-6 sm:p-7"
            >
              <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[#F8FAFC]">
                {section.heading}
              </h2>
              {section.paragraphs && (
                <div className="mt-3 space-y-3 text-[14.5px] leading-relaxed text-[#94A3B8]">
                  {section.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              )}
              {section.bullets && (
                <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#CBD5E1]">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-[#334155]/70 bg-[#0F172A]/70 px-4 py-2.5"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Related Tool CTA */}
        {post.relatedTool && (
          <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[17px] font-semibold text-[#F8FAFC]">
                Ready to generate your own style?
              </h2>
              <p className="mt-1 text-[13.5px] text-[#94A3B8]">
                Open the generator and copy 114 Unicode fonts in one click.
              </p>
            </div>
            <Link
              to={post.relatedTool.path}
              className="btn-shimmer inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-md shadow-[#8B5CF6]/25"
            >
              <span>{post.relatedTool.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        )}
      </article>
    </PageLayout>
  );
}
