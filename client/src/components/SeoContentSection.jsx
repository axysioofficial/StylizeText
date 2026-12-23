import {
  Copy,
  Gamepad2,
  Instagram,
  Keyboard,
  MessageCircle,
  Sparkles,
  Tv,
  Users,
} from 'lucide-react';
import FaqAccordion from './FaqAccordion.jsx';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll.js';

const HOW_TO_STEPS = [
  {
    icon: Keyboard,
    step: '01',
    title: 'Type or Paste Text',
    description:
      'Enter any name, bio, caption, or clan tag in the command bar above—no account or downloads required.',
  },
  {
    icon: Sparkles,
    step: '02',
    title: 'Filter & Preview Live',
    description:
      'Browse Cool, Cursive, Bold, Gaming, Glitch, or Small Caps. Preview any font inside Instagram or gamer mockups.',
  },
  {
    icon: Copy,
    step: '03',
    title: 'One-Click Copy',
    description:
      'Tap anywhere on a card to copy the styled Unicode text instantly and paste it straight into your favorite app.',
  },
];

const PLATFORMS = [
  {
    name: 'Instagram',
    icon: Instagram,
    note: 'Bios, display names, Reels captions & comments',
  },
  {
    name: 'TikTok',
    icon: Tv,
    note: 'Aesthetic profile bios, nicknames & video hooks',
  },
  {
    name: 'Discord',
    icon: Users,
    note: 'Server nicknames, channel titles & custom statuses',
  },
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    note: 'About status, group names & bold chat messages',
  },
  {
    name: 'BGMI / Free Fire',
    icon: Gamepad2,
    note: 'Stylish player tags, clan frames & guild names',
  },
];

function RevealBlock({ children, className = '' }) {
  const { ref, isVisible } = useRevealOnScroll();
  return (
    <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export default function SeoContentSection({ page }) {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 border-t border-[#334155]/60 px-4 py-14 sm:px-6 sm:py-20">
      {/* Intro Bento Highlight */}
      <RevealBlock>
        <section
          aria-labelledby="seo-intro-heading"
          className="relative overflow-hidden rounded-3xl border border-[#334155] bg-gradient-to-br from-[#1E293B]/90 via-[#1E293B]/70 to-[#0F172A] p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#8B5CF6]/15 blur-3xl"
          />
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 text-[11.5px] font-semibold text-[#A78BFA]">
              About This Tool
            </span>
            <h2
              id="seo-intro-heading"
              className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-[24px]"
            >
              {page.introTitle}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#94A3B8]">
              {page.introParagraph}
            </p>
          </div>
        </section>
      </RevealBlock>

      {/* How to Use (3 Connected Steps) */}
      <RevealBlock>
        <section aria-labelledby="how-to-heading">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="how-to-heading"
              className="text-[20px] font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-[24px]"
            >
              How to Use StylizeText
            </h2>
            <p className="text-[13px] text-[#94A3B8]">Three fast steps from plain text to standout typography</p>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-3">
            {/* Subtle connecting gradient line (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/45 to-transparent sm:block"
            />
            {HOW_TO_STEPS.map(({ icon: Icon, step, title, description }) => (
              <article
                key={step}
                className="group relative rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/70 hover:shadow-[0_14px_34px_rgba(139,92,246,0.14)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/25 to-[#7C3AED]/10 text-[#A78BFA] shadow-sm transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-mono text-[12px] font-bold tracking-wider text-[#64748B] transition-colors group-hover:text-[#A78BFA]">
                    {step}
                  </span>
                </div>
                <h3 className="text-[15px] font-semibold text-[#F8FAFC]">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#94A3B8]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </RevealBlock>

      {/* Where You Can Use Bento Grid */}
      <RevealBlock>
        <section aria-labelledby="platforms-heading">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="platforms-heading"
              className="text-[20px] font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-[24px]"
            >
              Where You Can Use These Stylish Fonts
            </h2>
            <p className="text-[13px] text-[#94A3B8]">Universal Unicode support across social &amp; gaming apps</p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {PLATFORMS.map(({ name, icon: Icon, note }) => (
              <article
                key={name}
                className="group rounded-2xl border border-[#334155] bg-[#1E293B]/80 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/70 hover:bg-[#1E293B] hover:shadow-[0_12px_28px_rgba(139,92,246,0.13)]"
              >
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#8B5CF6]/25">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="text-[14px] font-semibold text-[#F8FAFC]">{name}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#94A3B8]">{note}</p>
              </article>
            ))}
          </div>
        </section>
      </RevealBlock>

      {/* FAQ Section */}
      <RevealBlock>
        <section aria-labelledby="faq-heading" className="grid gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 text-[11.5px] font-semibold text-[#A78BFA]">
              FAQ
            </span>
            <h2
              id="faq-heading"
              className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-[24px]"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#94A3B8]">
              Everything you need to know about Unicode fancy text, device compatibility, and copying styles safely.
            </p>
          </div>
          <FaqAccordion faqs={page.faqs} />
        </section>
      </RevealBlock>
    </div>
  );
}
