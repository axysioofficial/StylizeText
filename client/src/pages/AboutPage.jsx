import { ArrowRight, Globe2, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { SITE_NAME, SITE_URL } from '../config/seoPages.js';

const PILLARS = [
  {
    icon: Zap,
    title: 'Instant & Frictionless',
    description:
      'No account creation, no captchas, no app installs. Type your words and copy 110+ styled Unicode variations in milliseconds.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy First',
    description:
      'Your favorites stay locally in your own browser. We only record anonymous copy counts to highlight the most popular styles.',
  },
  {
    icon: Globe2,
    title: 'Works Everywhere',
    description:
      'Every style is built on standard Unicode characters—compatible with Instagram, TikTok, Discord, WhatsApp, Free Fire, and BGMI.',
  },
  {
    icon: Sparkles,
    title: 'Crafted Typography',
    description:
      'We handle tricky legacy Unicode symbol exceptions accurately so cursive, fraktur, double-struck, and italic letters render cleanly.',
  },
];

const STATS = [
  { value: '114', label: 'Unicode Styles' },
  { value: '6', label: 'Font Categories' },
  { value: '100%', label: 'Free Forever' },
  { value: '0', label: 'Sign-Ups Needed' },
];

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About ${SITE_NAME}`,
    url: `${SITE_URL}/about`,
    description:
      'Learn about StylizeText, our mission to make clean, fast Unicode fancy text generation free and accessible for creators and gamers worldwide.',
    mainEntity: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
    },
  };

  return (
    <PageLayout
      path="/about"
      navLabel="About Us"
      title="About Us — Free Fancy Unicode Text Generator | StylizeText"
      description="Learn about StylizeText, our mission, and why creators, gamers, and everyday users rely on our fast, free Unicode font generator with 110+ styles."
      keywords="about stylizetext, fancy text generator team, unicode font tool, stylish text mission"
      badge="Our Story"
      h1Start="About"
      h1Accent="StylizeText"
      subtitle="A fast, clutter-free Unicode text utility built for creators, gamers, and anyone who wants their words to stand out online."
      extraSchemas={[aboutSchema]}
    >
      <div className="space-y-12">
        {/* Stats Bar */}
        <section aria-label="Platform highlights" className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-5 text-center transition-colors hover:border-[#8B5CF6]/60"
            >
              <div className="bg-gradient-to-r from-[#C4B5FD] to-[#8B5CF6] bg-clip-text text-[26px] font-bold tracking-tight text-transparent">
                {stat.value}
              </div>
              <div className="mt-1 text-[12px] font-medium text-[#94A3B8]">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Story Card */}
        <section className="rounded-3xl border border-[#334155] bg-gradient-to-br from-[#1E293B]/90 to-[#0F172A] p-7 sm:p-9">
          <h2 className="text-[20px] font-semibold text-[#F8FAFC] sm:text-[22px]">
            Why We Built StylizeText
          </h2>
          <div className="mt-3 space-y-3 text-[14px] leading-relaxed text-[#94A3B8]">
            <p>
              Most fancy text websites are slow, overloaded with distracting popups, and output broken or inconsistent Unicode characters—especially for letters like <code className="rounded bg-[#0F172A] px-1.5 py-0.5 text-[#A78BFA]">B, E, H, R, e, g, o</code> in cursive or gothic styles.
            </p>
            <p>
              We created <strong className="text-[#F8FAFC]">StylizeText</strong> to feel like a modern developer utility: dark, calm, blazing fast, and visually accurate. Type once, preview inside realistic Instagram or gaming profile mockups, favorite the styles you love, and copy with a single click.
            </p>
          </div>
        </section>

        {/* Pillars Grid */}
        <section>
          <h2 className="mb-5 text-[20px] font-semibold text-[#F8FAFC] sm:text-[22px]">
            What Makes StylizeText Different
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="group rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/70"
              >
                <span className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA] transition-transform duration-200 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-[15px] font-semibold text-[#F8FAFC]">{title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#94A3B8]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-[18px] font-semibold text-[#F8FAFC]">
              Ready to try 110+ stylish fonts?
            </h2>
            <p className="mt-1 text-[13.5px] text-[#94A3B8]">
              Generate copy-paste Unicode styles for bios, captions, and gamer tags.
            </p>
          </div>
          <Link
            to="/"
            className="btn-shimmer inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-md shadow-[#8B5CF6]/25"
          >
            <span>Start Generating</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </PageLayout>
  );
}
