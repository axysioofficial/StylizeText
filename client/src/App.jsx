import { Route, Routes } from 'react-router-dom';
import FontGeneratorPage from './components/FontGeneratorPage.jsx';
import { SEO_PAGES } from './config/seoPages.js';
import LandingPageRoute from './pages/LandingPageRoute.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import HowItWorksPage from './pages/HowItWorksPage.jsx';
import FaqPage from './pages/FaqPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import DisclaimerPage from './pages/DisclaimerPage.jsx';
import CookiePolicyPage from './pages/CookiePolicyPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogPostPage from './pages/BlogPostPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import { usePageTracking } from './hooks/usePageTracking.js';

// Pages are imported statically (they are small) so the prerendered HTML hydrates cleanly
// without route-level Suspense boundaries. Only the Live Preview drawer stays lazy.
export default function App() {
  usePageTracking();

  return (
    <>
    <Routes>
      <Route path="/" element={<FontGeneratorPage page={SEO_PAGES.home} />} />

      {/* Programmatic SEO generator landing pages */}
      <Route path="/instagram-fonts" element={<LandingPageRoute pageKey="instagram" />} />
      <Route path="/gaming-names" element={<LandingPageRoute pageKey="gaming" />} />
      <Route path="/cursive-text-generator" element={<LandingPageRoute pageKey="cursive" />} />
      <Route path="/glitch-text-generator" element={<LandingPageRoute pageKey="glitch" />} />
      <Route path="/bold-text-generator" element={<LandingPageRoute pageKey="bold" />} />
      <Route path="/small-caps-generator" element={<LandingPageRoute pageKey="smallCaps" />} />

      {/* Informational & legal pages */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/disclaimer" element={<DisclaimerPage />} />
      <Route path="/cookie-policy" element={<CookiePolicyPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />

      {/* Real 404 (noindex) instead of redirecting to the homepage */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <CookieConsent />
    </>
  );
}
