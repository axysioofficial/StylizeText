import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { SITE_NAME, SITE_URL } from '../config/seoPages.js';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: [
      'By accessing or using StylizeText ("the Service"), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using the website.',
    ],
  },
  {
    title: '2. Free Use of Generated Unicode Text',
    body: [
      'StylizeText converts plain input text into standard Unicode characters. You are free to copy, share, and use the generated text for both personal and commercial purposes—including social media bios, captions, usernames, and gaming tags—at no cost.',
      'We do not claim ownership over the text you type or the styled Unicode strings you generate.',
    ],
  },
  {
    title: '3. Acceptable Use',
    body: [
      'You agree not to misuse the Service by sending automated abusive traffic, attempting to disrupt server availability, submitting malicious payloads, or using generated text for harassment, spam, or unlawful purposes.',
    ],
  },
  {
    title: '4. Third-Party Platform Compatibility',
    body: [
      'Display and acceptance of Unicode symbols are controlled independently by third-party platforms such as Instagram, TikTok, Discord, WhatsApp, Free Fire, and BGMI. StylizeText cannot guarantee that every platform or device will accept or identically render every decorative symbol or Zalgo effect.',
    ],
  },
  {
    title: '5. Intellectual Property',
    body: [
      'The StylizeText brand name, custom logo, website design, user interface, and source code remain the property of StylizeText and are protected by applicable intellectual property laws.',
    ],
  },
  {
    title: '6. Disclaimer & Limitation of Liability',
    body: [
      'The Service is provided on an "as is" and "as available" basis without warranties of any kind. To the maximum extent permitted by law, StylizeText shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the website or reliance on generated text.',
    ],
  },
  {
    title: '7. Updates to These Terms',
    body: [
      'We may revise these Terms and Conditions periodically to reflect new features or legal requirements. Continued use of StylizeText after updates are posted constitutes acceptance of the revised terms.',
    ],
  },
];

export default function TermsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Terms and Conditions — ${SITE_NAME}`,
    url: `${SITE_URL}/terms`,
    description:
      'Read the Terms and Conditions governing your use of StylizeText, our free Unicode fancy text generator.',
    dateModified: '2026-12-23',
  };

  return (
    <PageLayout
      path="/terms"
      navLabel="Terms & Conditions"
      title="Terms and Conditions — StylizeText"
      description="Review the Terms and Conditions for using StylizeText, including free usage rights, acceptable use, platform compatibility, and liability disclaimers."
      keywords="stylizetext terms, terms and conditions, fancy text generator terms of use"
      badge="Last Updated: December 23, 2026"
      h1Start="Terms &"
      h1Accent="Conditions"
      subtitle="Clear, plain-language guidelines for using StylizeText responsibly and freely."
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
          Questions about these terms? Reach out via our{' '}
          <Link to="/contact" className="font-semibold text-[#A78BFA] hover:underline">
            Contact Us
          </Link>{' '}
          page or read our{' '}
          <Link to="/privacy-policy" className="font-semibold text-[#A78BFA] hover:underline">
            Privacy Policy
          </Link>
          .
        </div>
      </div>
    </PageLayout>
  );
}
