import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { SITE_NAME, SITE_URL } from '../config/seoPages.js';

const STORAGE_TABLE = [
  {
    key: 'stylizetext_favorites',
    type: 'localStorage',
    purpose: 'Remembers the font style IDs you star in the Favorites tab.',
    retention: 'Until you clear browser data',
  },
  {
    key: 'stylizetext_consent',
    type: 'localStorage',
    purpose: 'Remembers whether you accepted or declined analytics cookies.',
    retention: 'Until you clear browser data',
  },
  {
    key: 'stylizetext_view',
    type: 'localStorage',
    purpose: 'Saves your preferred layout choice (Grid or List view).',
    retention: 'Until you clear browser data',
  },
];

const SECTIONS = [
  {
    title: '1. What Are Cookies & Local Storage?',
    body: [
      'Cookies are tiny text files stored in your browser by websites to remember preferences or session state. Local storage (`localStorage`) is a similar browser feature that keeps simple preferences strictly on your device without automatically sending them back to a server on every request.',
    ],
  },
  {
    title: '2. How StylizeText Uses Browser Storage',
    body: [
      'StylizeText is built to respect your privacy. We do not use advertising cookies or cross-site tracking pixels. We use lightweight browser `localStorage` to remember your favorites, layout view and cookie choice, and, only if you accept, Google Analytics to measure how the site is used.',
    ],
  },
  {
    title: '3. Third-Party Services',
    body: [
      'We load the Inter font family from Google Fonts so the interface looks sharp and consistent. Google may process standard technical request metadata (such as IP address or browser type) in accordance with its own privacy policy. ',
    ],
  },
  {
    title: '4. Analytics (Google Tag Manager & Google Analytics 4)',
    body: [
      'We use Google Tag Manager to load Google Analytics 4. Analytics only starts after you click “Accept analytics” in the cookie banner. If you decline, no analytics cookies are set and analytics storage stays denied (Google Consent Mode).',
      'When accepted, Google Analytics sets cookies such as _ga and _ga_* (up to 2 years) and receives your page views, the font style you copy, approximate location, device and browser details. We do not send the text you type. You can change your choice at any time with “Cookie settings” in the footer, or delete the cookies in your browser.',
    ],
  },
  {
    title: '5. How to Manage or Clear Your Storage',
    body: [
      'You can clear all StylizeText preferences anytime through your browser’s Settings → Privacy & Security → Clear browsing data / Site data. Doing so simply resets your saved favorites and returns the layout to Grid view—no features will break.',
    ],
  },
  {
    title: '6. Policy Updates',
    body: [
      'We may update this Cookie Policy whenever our technical stack or privacy practices evolve. Any changes will be reflected on this page with an updated revision date.',
    ],
  },
];

export default function CookiePolicyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Cookie Policy — ${SITE_NAME}`,
    url: `${SITE_URL}/cookie-policy`,
    description:
      'Learn how StylizeText uses browser localStorage and cookies to save your font favorites and layout preferences and optional, consent-based analytics.',
    dateModified: '2026-12-23',
  };

  return (
    <PageLayout
      path="/cookie-policy"
      navLabel="Cookie Policy"
      title="Cookie Policy — StylizeText"
      description="How StylizeText uses localStorage preferences and, only with your consent, Google Analytics cookies, plus how to manage your choice."
      keywords="stylizetext cookie policy, localstorage policy, browser cookies notice"
      badge="Last Updated: December 23, 2026"
      h1Start="Cookie"
      h1Accent="Policy"
      subtitle="Simple, transparent disclosure of how StylizeText saves your preferences inside your browser."
      extraSchemas={[schema]}
    >
      <div className="space-y-4">
        {SECTIONS.slice(0, 2).map((section) => (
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

        {/* LocalStorage Summary Table */}
        <article className="overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B]/85">
          <div className="border-b border-[#334155] px-6 py-4">
            <h2 className="text-[16px] font-semibold text-[#F8FAFC]">
              Active Browser Storage Keys
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead className="bg-[#0F172A]/70 text-[11.5px] uppercase tracking-wider text-[#94A3B8]">
                <tr>
                  <th className="px-6 py-3 font-semibold">Key</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                  <th className="px-6 py-3 font-semibold">Retention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#334155]/70 text-[#94A3B8]">
                {STORAGE_TABLE.map((row) => (
                  <tr key={row.key}>
                    <td className="px-6 py-3.5 font-mono text-[12px] text-[#A78BFA]">
                      {row.key}
                    </td>
                    <td className="px-4 py-3.5">{row.type}</td>
                    <td className="px-4 py-3.5 text-[#E2E8F0]">{row.purpose}</td>
                    <td className="px-6 py-3.5">{row.retention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {SECTIONS.slice(2).map((section) => (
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
          Need more details? Read our{' '}
          <Link to="/privacy-policy" className="font-semibold text-[#A78BFA] hover:underline">
            Privacy Policy
          </Link>{' '}
          or reach out via{' '}
          <Link to="/contact" className="font-semibold text-[#A78BFA] hover:underline">
            Contact Us
          </Link>
          .
        </div>
      </div>
    </PageLayout>
  );
}
