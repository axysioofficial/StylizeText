import { ArrowRight, CheckCircle2, Code2, Copy, Eye, Keyboard, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { SITE_URL } from '../config/seoPages.js';

const STEPS = [
  {
    number: '01',
    icon: Keyboard,
    title: 'Type or Paste Plain Text',
    description:
      'Enter any name, Instagram bio, caption, quote, or Free Fire/BGMI gamer tag (up to 500 characters) inside the sticky command bar.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Unicode Character Mapping Runs Live',
    description:
      'StylizeText maps each ASCII letter and digit to curated Unicode mathematical, script, fraktur, small caps, or symbol code points in real time (150ms debounced).',
  },
  {
    number: '03',
    icon: Eye,
    title: 'Filter, Search & Preview Live',
    description:
      'Switch between 6 categories, search by style name, toggle Grid or List view, and open Live Preview to see your font inside realistic Instagram or gaming profile cards.',
  },
  {
    number: '04',
    icon: Copy,
    title: 'One-Click Copy & Paste Anywhere',
    description:
      'Click anywhere on a font card to copy the styled output straight to your clipboard. Paste directly into bios, usernames, comments, Discord, or WhatsApp.',
  },
];

const EXAMPLES = [
  { label: 'Plain Input', sample: 'StylizeText' },
  { label: 'Bold Serif', sample: '𝐒𝐭𝐲𝐥𝐢𝐳𝐞𝐓𝐞𝐱𝐭' },
  { label: 'Cursive Script', sample: '𝒮𝓉𝓎𝓁𝒾𝓏ℯ𝒯ℯ𝓍𝓉' },
  { label: 'Bold Fraktur', sample: '𝕾𝖙𝖞𝖑𝖎𝖟𝖊𝕿𝖊𝖝𝖙' },
  { label: 'Small Caps', sample: 'sᴛʏʟɪᴢᴇᴛᴇxᴛ' },
  { label: 'Gaming Wings', sample: '꧁༒☬ ƧᴛʏʟɪᴢᴇŦᴇxᴛ ☬༒꧂' },
];

export default function HowItWorksPage() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Generate and Copy Fancy Unicode Fonts with StylizeText',
    description:
      'Step-by-step guide to transforming plain text into stylish Unicode fonts for Instagram, gaming names, Discord, and WhatsApp.',
    totalTime: 'PT1M',
    step: STEPS.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${SITE_URL}/how-it-works#step-${step.number}`,
    })),
  };

  return (
    <PageLayout
      path="/how-it-works"
      navLabel="How It Works"
      title="How It Works — How Unicode Fancy Text Generators Work | StylizeText"
      description="Discover how StylizeText converts plain text into 110+ stylish copy-paste Unicode fonts in 4 simple steps—and why they work on Instagram, Discord, Free Fire, and BGMI."
      keywords="how fancy text generator works, how unicode fonts work, copy paste fonts guide, stylizetext tutorial"
      badge="Step-by-Step Guide"
      h1Start="How"
      h1Accent="StylizeText Works"
      subtitle="Understand how plain letters transform into copy-paste Unicode styles that keep their look across social apps and games."
      extraSchemas={[howToSchema]}
    >
      <div className="space-y-12">
        {/* 4 Steps */}
        <section className="space-y-4">
          {STEPS.map(({ number, icon: Icon, title, description }) => (
            <article
              key={number}
              id={`step-${number}`}
              className="group flex flex-col gap-4 rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-6 transition-all duration-200 hover:border-[#8B5CF6]/70 sm:flex-row sm:items-start sm:gap-5"
            >
              <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-center sm:gap-1.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#A78BFA] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#64748B] group-hover:text-[#A78BFA]">
                  STEP {number}
                </span>
              </div>
              <div>
                <h2 className="text-[17px] font-semibold text-[#F8FAFC]">{title}</h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#94A3B8]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </section>

        {/* Live Examples Comparison */}
        <section className="rounded-3xl border border-[#334155] bg-gradient-to-br from-[#1E293B]/90 to-[#0F172A] p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-[#A78BFA]" />
            <h2 className="text-[20px] font-semibold text-[#F8FAFC]">
              Unicode Transformation Examples
            </h2>
          </div>
          <p className="mb-5 text-[14px] leading-relaxed text-[#94A3B8]">
            These are not image files or custom CSS fonts—they are real characters defined by the global <strong className="text-[#F8FAFC]">Unicode Standard</strong>:
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {EXAMPLES.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 rounded-xl border border-[#334155] bg-[#0F172A]/80 px-4 py-3"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {item.label}
                </span>
                <span className="fancy-output text-[17px] text-[#F8FAFC]">{item.sample}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Best Practices */}
        <section className="rounded-2xl border border-[#334155] bg-[#1E293B]/75 p-6 sm:p-7">
          <h2 className="mb-4 text-[18px] font-semibold text-[#F8FAFC]">
            Quick Tips for Best Results
          </h2>
          <ul className="space-y-2.5 text-[14px] text-[#94A3B8]">
            {[
              'Use Bold, Cursive, or Small Caps for Instagram bios and captions so they remain easy to read.',
              'Keep Free Fire, BGMI, and Discord nicknames short when adding wings or crown symbols.',
              'Avoid heavy Zalgo glitch text in long paragraphs where chat apps may clip stacked marks.',
              'Star your favorite styles so they stay saved locally inside the Favorites tab.',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="text-center">
          <Link
            to="/"
            className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-[#8B5CF6]/25"
          >
            <span>Try the Generator Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
