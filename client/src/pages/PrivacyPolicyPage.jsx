import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { SITE_NAME, SITE_URL } from '../config/seoPages.js';

const SECTIONS = [
  {
    title: '1. Overview',
    body: [
      'Your privacy matters to us. StylizeText is designed as a lightweight, no-account utility that collects only the minimum information needed to run the service and respond when you contact us.',
    ],
  },
  {
    title: '2. Information We Do Not Collect',
    body: [
      'We do not require account registration, passwords, phone numbers, or payment information. The text you type into the font generator is transformed on the fly and is not linked to your identity or saved in a user database.',
    ],
  },
  {
    title: '3. Local Browser Storage (localStorage)',
    body: [
      'StylizeText saves your personal preferences locally inside your own browser using localStorage—specifically your favorite font style IDs (`stylizetext_favorites`) and your preferred layout view (`stylizetext_view`: grid or list). This data never leaves your device and can be cleared anytime from your browser settings.',
    ],
  },
  {
    title: '4. Anonymous Usage Analytics',
    body: [
      'When you copy a style, our API increments a simple anonymous count tied only to the font style ID (for example, `bold-serif`). This powers the Popular / Hot badges across the app and contains no personal data or typed text.',
    ],
  },
  {
    title: '5. Contact Form Submissions',
    body: [
      'If you choose to message us through the Contact Us page, we collect the name, email address, topic, and message you submit solely to review and reply to your inquiry. We do not sell, rent, or trade your contact details with third parties.',
    ],
  },
  {
    title: '6. Cookies & Third-Party Services',
    body: [
      'StylizeText loads the Inter web font from Google Fonts for clean UI typography. With your consent only, we also use Google Tag Manager and Google Analytics 4 to measure page views and which font styles are copied. Analytics data (including IP-derived approximate location, device and browser details) is processed by Google. If you decline in the cookie banner, no analytics cookies are set. You can change your choice any time via “Cookie settings” in the footer. We do not use advertising or behavioral-profiling cookies, and the text you type is never sent to analytics.',
    ],
  },
  {
    title: '7. Data Retention & Your Rights',
    body: [
      'You may request deletion of any contact form submission you sent to us by reaching out through our Contact Us page. Local browser preferences can be removed instantly by clearing site data in your browser.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Privacy Policy — ${SITE_NAME}`,
    url: `${SITE_URL}/privacy-policy`,
    description:
      'Learn how StylizeText protects your privacy, handles localStorage preferences, anonymous style analytics, and contact form messages.',
    dateModified: '2026-12-23',
  };

  return (
    <PageLayout
      path="/privacy-policy"
      navLabel="Privacy Policy"
      title="Privacy Policy — StylizeText"
      description="Understand how StylizeText respects your privacy: no accounts, no selling of data, localStorage favorites, and minimal anonymous copy counts."
      keywords="stylizetext privacy policy, data protection, fancy text generator privacy"
      badge="Last Updated: December 23, 2026"
      h1Start="Privacy"
      h1Accent="Policy"
      subtitle="Transparent details about what data StylizeText uses—and what we never collect."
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
          Have privacy questions or want a contact submission removed? Visit our{' '}
          <Link to="/contact" className="font-semibold text-[#A78BFA] hover:underline">
            Contact Us
          </Link>{' '}
          page or review our{' '}
          <Link to="/terms" className="font-semibold text-[#A78BFA] hover:underline">
            Terms &amp; Conditions
          </Link>
          .
        </div>
      </div>
    </PageLayout>
  );
}
