import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { SITE_NAME, SITE_URL } from '../config/seoPages.js';

const SECTIONS = [
  {
    title: '1. General Information Only',
    body: [
      'The content, tools, guides, and Unicode text styles provided on StylizeText are offered for general informational, creative, and entertainment purposes only. While we strive for accuracy and high rendering quality across devices, we make no warranties regarding completeness, reliability, or suitability for any specific purpose.',
    ],
  },
  {
    title: '2. Third-Party Platforms & Trademarks',
    body: [
      'StylizeText is an independent web utility and is not affiliated with, endorsed by, sponsored by, or officially connected to Instagram (Meta), TikTok, Discord, WhatsApp, Garena Free Fire, Krafton (BGMI/PUBG), X/Twitter, or LinkedIn.',
      'All product names, logos, and trademarks mentioned on this website belong to their respective owners and are referenced strictly to describe compatibility.',
    ],
  },
  {
    title: '3. Device & Font Rendering Differences',
    body: [
      'Generated styles rely on the global Unicode Standard. How each character or decorative symbol displays depends entirely on the fonts installed on the viewer’s device, operating system, browser, and target platform. Some older devices or strict game username filters may display fallback boxes or reject certain symbols.',
    ],
  },
  {
    title: '4. Accessibility Notice',
    body: [
      'Styled Unicode characters (such as Mathematical Bold, Script, or Zalgo combining marks) may be read differently by assistive screen readers. We recommend using fancy text thoughtfully for short names, bios, headings, and gaming tags rather than lengthy paragraphs or essential instructions.',
    ],
  },
  {
    title: '5. User Responsibility',
    body: [
      'You are solely responsible for how you use text generated with StylizeText, including ensuring compliance with the community guidelines and terms of service of any platform where you paste it.',
    ],
  },
  {
    title: '6. External Links',
    body: [
      'Our blog posts or informational pages may occasionally reference external resources for convenience. We do not control or assume responsibility for the content, privacy practices, or availability of third-party websites.',
    ],
  },
];

export default function DisclaimerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Disclaimer — ${SITE_NAME}`,
    url: `${SITE_URL}/disclaimer`,
    description:
      'Read the StylizeText disclaimer covering third-party trademarks, Unicode device rendering differences, accessibility notes, and user responsibility.',
    dateModified: '2026-12-23',
  };

  return (
    <PageLayout
      path="/disclaimer"
      navLabel="Disclaimer"
      title="Disclaimer — StylizeText"
      description="Important disclaimers for StylizeText including non-affiliation with third-party platforms, Unicode rendering notes, accessibility guidance, and acceptable use."
      keywords="stylizetext disclaimer, unicode font disclaimer, third party trademark notice"
      badge="Last Updated: December 23, 2026"
      h1Start="Site"
      h1Accent="Disclaimer"
      subtitle="Helpful clarifications regarding platform compatibility, third-party trademarks, and Unicode rendering."
      extraSchemas={[schema]}
    >
      <div className="space-y-4">
        {SECTIONS.map((section) => (
          <article
            key={section.title}
            className="rounded-2xl border border-[#334155] bg-[#1E293B]/80 p-6 transition-colors hover:border-[#8B5CF6]/45"
          >
            <h2 className="text-[16px] font-semibold text-[#F8FAFC]">{section.title}</h2>
            <div className="mt-2.5 space-y-2.5 text-[14px] leading-relaxed text-[#94A3B8]">
              {section.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}

        <div className="rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 p-5 text-[13.5px] text-[#94A3B8]">
          Please also review our{' '}
          <Link to="/terms" className="font-semibold text-[#A78BFA] hover:underline">
            Terms &amp; Conditions
          </Link>
          ,{' '}
          <Link to="/privacy-policy" className="font-semibold text-[#A78BFA] hover:underline">
            Privacy Policy
          </Link>
          , and{' '}
          <Link to="/cookie-policy" className="font-semibold text-[#A78BFA] hover:underline">
            Cookie Policy
          </Link>
          .
        </div>
      </div>
    </PageLayout>
  );
}
