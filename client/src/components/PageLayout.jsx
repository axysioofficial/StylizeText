import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Breadcrumbs from './Breadcrumbs.jsx';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../config/seoPages.js';

export default function PageLayout({
  path,
  navLabel,
  title,
  description,
  keywords,
  badge,
  h1Start,
  h1Accent,
  subtitle,
  extraSchemas = [],
  children,
}) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const canonicalUrl = `${SITE_URL}${path}`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [path]);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: navLabel,
        item: canonicalUrl,
      },
    ],
  };

  const allSchemas = [breadcrumbSchema, ...extraSchemas];

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-[#0F172A] text-[#F8FAFC]">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords} />}
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />

        {allSchemas.map((schema, idx) => (
          <script key={`${path}-schema-${idx}`} type="application/ld+json">
            {JSON.stringify(schema)}
          </script>
        ))}
      </Helmet>

      <Header
        isPreviewOpen={isPreviewOpen}
        onTogglePreview={() => setIsPreviewOpen((prev) => !prev)}
        showPreviewToggle={false}
      />

      <main className="relative flex-1">
        {/* Ambient Hero Header */}
        <section className="hero-glow relative overflow-hidden border-b border-[#334155]/60">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -top-24 left-[14%] h-64 w-64 rounded-full bg-[#8B5CF6]/18 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="animate-float-slower pointer-events-none absolute -top-10 right-[12%] h-56 w-56 rounded-full bg-[#7C3AED]/15 blur-[90px]"
          />

          <div className="relative mx-auto max-w-4xl px-4 pb-10 pt-10 text-center sm:px-6 sm:pb-12 sm:pt-14">
            <div className="animate-fade-up">
              <Breadcrumbs currentLabel={navLabel} />
            </div>

            {badge && (
              <div
                className="animate-fade-up mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#1E293B]/80 px-3.5 py-1 text-[12px] font-medium text-[#A78BFA] backdrop-blur-sm"
                style={{ animationDelay: '40ms' }}
              >
                <span className="animate-soft-pulse h-2 w-2 rounded-full bg-[#8B5CF6]" />
                <span>{badge}</span>
              </div>
            )}

            <h1
              className="animate-fade-up text-[28px] font-bold leading-[1.2] tracking-[-0.03em] text-[#F8FAFC] sm:text-[38px]"
              style={{ animationDelay: '80ms' }}
            >
              {h1Start}{' '}
              {h1Accent && (
                <span className="animate-gradient-x bg-gradient-to-r from-[#C4B5FD] via-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                  {h1Accent}
                </span>
              )}
            </h1>

            {subtitle && (
              <p
                className="animate-fade-up mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-[#94A3B8] sm:text-[15px]"
                style={{ animationDelay: '130ms' }}
              >
                {subtitle}
              </p>
            )}
          </div>
        </section>

        {/* Page Content */}
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
