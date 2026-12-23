import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { COMMON_FAQS, buildFaqSchema } from '../config/seoPages.js';

const EXTENDED_FAQS = [
  ...COMMON_FAQS,
  {
    question: 'Do I need to install any font or keyboard app?',
    answer:
      'No. StylizeText runs completely in your browser and outputs standard Unicode text. You never need to download font files, browser extensions, or third-party keyboard apps.',
  },
  {
    question: 'Why does a game say my nickname contains invalid characters?',
    answer:
      'Some games restrict specific decorative symbols, emojis, or combining Zalgo marks in player IDs. Try simpler styles such as Small Caps, Clean Sans, Bold Serif, or minimal Esports Brackets (`『 Name 』`).',
  },
  {
    question: 'Are my typed texts or favorites stored on your servers?',
    answer:
      'No. Your typed input is transformed in real time and never saved as personal data. Favorite styles you star are stored solely inside your own browser using localStorage.',
  },
  {
    question: 'How does the Popular / Hot badge work?',
    answer:
      'Whenever users copy a style, an anonymous counter increments only that style’s ID (for example, "bold-serif") so we can surface the top 5 most popular styles across the app.',
  },
  {
    question: 'Can I use these stylish fonts for commercial branding or social media clients?',
    answer:
      'Yes. Because Unicode characters are an open global standard, you can freely copy and use them across personal profiles, creator pages, client social bios, and marketing hooks.',
  },
];

export default function FaqPage() {
  const faqSchema = buildFaqSchema(EXTENDED_FAQS);

  return (
    <PageLayout
      path="/faq"
      navLabel="FAQ"
      title="FAQ — Frequently Asked Questions About Fancy Unicode Fonts | StylizeText"
      description="Get clear answers about how StylizeText Unicode fonts work, Instagram & Free Fire compatibility, accessibility, privacy, and copy-paste tips."
      keywords="fancy text faq, unicode fonts questions, instagram font help, zalgo text faq, stylizetext support"
      badge="Help Center"
      h1Start="Frequently Asked"
      h1Accent="Questions"
      subtitle="Everything you need to know about Unicode fancy text, device compatibility, gaming nicknames, privacy, and copying styles."
      extraSchemas={[faqSchema]}
    >
      <div className="space-y-10">
        <FaqAccordion faqs={EXTENDED_FAQS} />

        {/* Still Have Questions CTA */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-[18px] font-semibold text-[#F8FAFC]">
              Still have a question or font suggestion?
            </h2>
            <p className="mt-1 text-[13.5px] text-[#94A3B8]">
              Send us a quick message and we’ll be happy to help.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-shimmer inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-md shadow-[#8B5CF6]/25"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </PageLayout>
  );
}
