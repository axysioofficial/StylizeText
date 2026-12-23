import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import FontGeneratorPage from './components/FontGeneratorPage.jsx';
import { SEO_PAGES } from './config/seoPages.js';

// Lazy-load secondary SEO landing routes & informational/legal pages
const LandingPageRoute = lazy(() => import('./pages/LandingPageRoute.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage.jsx'));
const FaqPage = lazy(() => import('./pages/FaqPage.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage.jsx'));
const DisclaimerPage = lazy(() => import('./pages/DisclaimerPage.jsx'));
const CookiePolicyPage = lazy(() => import('./pages/CookiePolicyPage.jsx'));
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx'));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F172A] px-4 text-[14px] text-[#94A3B8]">
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Primary Homepage (eagerly loaded for best LCP) */}
      <Route path="/" element={<FontGeneratorPage page={SEO_PAGES.home} />} />

      {/* Programmatic SEO Generator Landing Pages */}
      <Route
        path="/instagram-fonts"
        element={
          <Suspense fallback={<RouteFallback />}>
            <LandingPageRoute pageKey="instagram" />
          </Suspense>
        }
      />
      <Route
        path="/gaming-names"
        element={
          <Suspense fallback={<RouteFallback />}>
            <LandingPageRoute pageKey="gaming" />
          </Suspense>
        }
      />
      <Route
        path="/cursive-text-generator"
        element={
          <Suspense fallback={<RouteFallback />}>
            <LandingPageRoute pageKey="cursive" />
          </Suspense>
        }
      />
      <Route
        path="/glitch-text-generator"
        element={
          <Suspense fallback={<RouteFallback />}>
            <LandingPageRoute pageKey="glitch" />
          </Suspense>
        }
      />
      <Route
        path="/bold-text-generator"
        element={
          <Suspense fallback={<RouteFallback />}>
            <LandingPageRoute pageKey="bold" />
          </Suspense>
        }
      />
      <Route
        path="/small-caps-generator"
        element={
          <Suspense fallback={<RouteFallback />}>
            <LandingPageRoute pageKey="smallCaps" />
          </Suspense>
        }
      />

      {/* Informational & Legal Pages */}
      <Route
        path="/about"
        element={
          <Suspense fallback={<RouteFallback />}>
            <AboutPage />
          </Suspense>
        }
      />
      <Route
        path="/contact"
        element={
          <Suspense fallback={<RouteFallback />}>
            <ContactPage />
          </Suspense>
        }
      />
      <Route
        path="/how-it-works"
        element={
          <Suspense fallback={<RouteFallback />}>
            <HowItWorksPage />
          </Suspense>
        }
      />
      <Route
        path="/faq"
        element={
          <Suspense fallback={<RouteFallback />}>
            <FaqPage />
          </Suspense>
        }
      />
      <Route
        path="/terms"
        element={
          <Suspense fallback={<RouteFallback />}>
            <TermsPage />
          </Suspense>
        }
      />
      <Route
        path="/privacy-policy"
        element={
          <Suspense fallback={<RouteFallback />}>
            <PrivacyPolicyPage />
          </Suspense>
        }
      />
      <Route
        path="/disclaimer"
        element={
          <Suspense fallback={<RouteFallback />}>
            <DisclaimerPage />
          </Suspense>
        }
      />
      <Route
        path="/cookie-policy"
        element={
          <Suspense fallback={<RouteFallback />}>
            <CookiePolicyPage />
          </Suspense>
        }
      />
      <Route
        path="/blog"
        element={
          <Suspense fallback={<RouteFallback />}>
            <BlogPage />
          </Suspense>
        }
      />
      <Route
        path="/blog/:slug"
        element={
          <Suspense fallback={<RouteFallback />}>
            <BlogPostPage />
          </Suspense>
        }
      />

      {/* Fallback unknown routes to homepage */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
