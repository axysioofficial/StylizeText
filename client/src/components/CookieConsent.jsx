import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ANALYTICS_ENABLED,
  OPEN_CONSENT_EVENT,
  getStoredConsent,
  saveConsent,
} from '../lib/analytics.js';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  // Client-only (after mount) so prerendered HTML and hydration stay identical.
  useEffect(() => {
    if (!ANALYTICS_ENABLED) return undefined;
    if (getStoredConsent() === null) setVisible(true);
    const open = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  if (!visible) return null;

  const choose = (granted) => {
    saveConsent(granted);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border border-[#334155] bg-[#1E293B]/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-5"
    >
      <p className="text-[13px] leading-relaxed text-[#CBD5E1]">
        We use Google Analytics to understand which fonts and pages are useful. It only runs if you
        accept. Your favorites and settings stay on your device either way.{' '}
        <Link to="/cookie-policy" className="font-semibold text-[#A78BFA] hover:text-[#F8FAFC]">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-xl border border-[#334155] px-4 py-2 text-[13px] font-semibold text-[#CBD5E1] hover:bg-[#334155]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-4 py-2 text-[13px] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
        >
          Accept analytics
        </button>
      </div>
    </div>
  );
}
