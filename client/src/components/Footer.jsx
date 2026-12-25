import { Link } from 'react-router-dom';
import { SEO_PAGE_LIST } from '../config/seoPages.js';
import BrandLogo from './BrandLogo.jsx';
import { ANALYTICS_ENABLED, OPEN_CONSENT_EVENT } from '../lib/analytics.js';

const RESOURCE_LINKS = [
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About Us' },
];

const LEGAL_LINKS = [
  { to: '/contact', label: 'Contact Us' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/cookie-policy', label: 'Cookie Policy' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#334155]/70 bg-[#090E1A] text-[#94A3B8]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_0.8fr_0.8fr]">
          {/* Brand Summary */}
          <div className="max-w-xs">
            <Link
              to="/"
              aria-label="StylizeText Home"
              className="group inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <BrandLogo size={34} textSize="text-[15.5px]" />
            </Link>
            <p className="mt-3 text-[13px] leading-relaxed text-[#94A3B8]">
              Free Unicode fancy text generator for Instagram bios, Free Fire &amp; BGMI names, Discord, and WhatsApp.
            </p>
          </div>

          {/* Font Generator Tools */}
          <nav aria-label="Font generator tools">
            <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Font Tools
            </h3>
            <ul className="space-y-2">
              {SEO_PAGE_LIST.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.path}
                    className="rounded text-[13px] text-[#94A3B8] transition-colors hover:text-[#A78BFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                  >
                    {item.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources">
            <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Resources
            </h3>
            <ul className="space-y-2">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="rounded text-[13px] text-[#94A3B8] transition-colors hover:text-[#A78BFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company & Legal */}
          <nav aria-label="Company and legal">
            <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2">
              {LEGAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="rounded text-[13px] text-[#94A3B8] transition-colors hover:text-[#A78BFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-[#334155]/50 pt-5 text-center text-[12px] text-[#64748B] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} StylizeText. Free Unicode Font Generator.</p>
          <div className="mt-1 flex items-center justify-center gap-4 sm:mt-0">
            {ANALYTICS_ENABLED && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
                className="underline-offset-2 hover:text-[#F8FAFC] hover:underline"
              >
                Cookie settings
              </button>
            )}
            <p>Crafted with React, Vite, Express &amp; Unicode.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
