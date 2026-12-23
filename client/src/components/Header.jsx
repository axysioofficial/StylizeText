import { Eye } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';
import ScrollProgressBar from './ScrollProgressBar.jsx';

const QUICK_NAV = [
  { to: '/', label: 'All' },
  { to: '/instagram-fonts', label: 'Instagram' },
  { to: '/gaming-names', label: 'Gaming' },
  { to: '/cursive-text-generator', label: 'Cursive' },
  { to: '/glitch-text-generator', label: 'Glitch' },
];

export default function Header({ isPreviewOpen, onTogglePreview, showPreviewToggle = true }) {
  const location = useLocation();

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-[#334155]/75 bg-[#0F172A]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <Link
            to="/"
            aria-label="StylizeText Home"
            className="group shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <BrandLogo size={36} textSize="text-[17px]" />
          </Link>

          {/* Center Pro Navigation Pills (Desktop) */}
          <nav
            aria-label="Quick generators"
            className="hidden items-center gap-1 rounded-2xl border border-[#334155]/80 bg-[#1E293B]/65 p-1 md:flex"
          >
            {QUICK_NAV.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-xl px-3 py-1.5 text-[12.5px] font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#8B5CF6]/20 text-[#F8FAFC] shadow-inner shadow-[#8B5CF6]/20'
                      : 'text-[#94A3B8] hover:bg-[#334155]/45 hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Live Preview Switch (shown on generator pages) */}
          {showPreviewToggle ? (
            <button
              type="button"
              role="switch"
              aria-checked={isPreviewOpen}
              onClick={onTogglePreview}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 text-[13px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                isPreviewOpen
                  ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#F8FAFC] shadow-sm shadow-[#8B5CF6]/25'
                  : 'border-[#334155] bg-[#1E293B]/80 text-[#F8FAFC] hover:border-[#8B5CF6]'
              }`}
            >
              <Eye
                className={`h-4 w-4 transition-colors ${
                  isPreviewOpen ? 'text-[#A78BFA]' : 'text-[#94A3B8]'
                }`}
              />
              <span className="hidden sm:inline">Live Preview</span>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors duration-200 ${
                  isPreviewOpen ? 'bg-[#8B5CF6]' : 'bg-[#334155]'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform duration-200 ${
                    isPreviewOpen ? 'translate-x-3.5' : 'translate-x-0.5'
                  }`}
                />
              </span>
            </button>
          ) : (
            <Link
              to="/"
              className="btn-shimmer inline-flex shrink-0 items-center rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-sm shadow-[#8B5CF6]/25 transition-all hover:shadow-[#8B5CF6]/40"
            >
              Open Generator
            </Link>
          )}
        </div>
      </header>
      <ScrollProgressBar />
    </>
  );
}
