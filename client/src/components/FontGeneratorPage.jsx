import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, RefreshCw, SearchX, Star } from 'lucide-react';
import Header from './Header.jsx';
import StickyInputBar from './StickyInputBar.jsx';
import CategoryTabs from './CategoryTabs.jsx';
import StyleCard from './StyleCard.jsx';
import Pagination from './Pagination.jsx';
import Toast from './Toast.jsx';
import SeoHead from './SeoHead.jsx';
import Breadcrumbs from './Breadcrumbs.jsx';
import SeoContentSection from './SeoContentSection.jsx';
import Footer from './Footer.jsx';
import AdBanner, { AD_UNITS } from './AdBanner.jsx';
import AdSideRail from './AdSideRail.jsx';
import NativeAdBanner from './NativeAdBanner.jsx';
import {
  fetchCategories,
  fetchPopular,
  generateFonts,
  trackCopy,
} from '../api/client.js';
import { trackEvent } from '../lib/analytics.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useFavorites } from '../hooks/useFavorites.js';

// Lazy-load the Live Preview drawer to keep initial JS lean
const LivePreviewPanel = lazy(() => import('./LivePreviewPanel.jsx'));

const MAX_LENGTH = 500;
const PAGE_SIZE = 16;
const FALLBACK_CATEGORIES = [
  'All',
  'Cool',
  'Cursive',
  'Bold',
  'Gaming / Symbols',
  'Glitch / Zalgo',
  'Small Caps',
];

const HERO_CHIPS = [
  { label: '𝓢𝓽𝔂𝓵𝓲𝔃𝓮', category: 'Cursive' },
  { label: '𝕾𝖙𝖞𝖑𝖎𝖟𝖊', category: 'Bold' },
  { label: 'sᴛʏʟɪᴢᴇ', category: 'Small Caps' },
  { label: '꧁༒☬ Pro ☬༒꧂', category: 'Gaming / Symbols' },
  { label: 'Ｓｔｙｌｉｚｅ', category: 'Cool' },
];

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function FontGeneratorPage({ page }) {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const defaultText = page.defaultSample || 'StylizeText';
  const hasMultiPreset = Array.isArray(page.presetCategories) && page.presetCategories.length > 1;
  const recommendedLabel = hasMultiPreset ? `${page.presetCategories.join(' & ')}` : null;

  const [inputText, setInputText] = useState(defaultText);
  const debouncedText = useDebounce(inputText, 150);

  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState(page.initialTab || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const viewLoadedRef = useRef(false);

  const [styles, setStyles] = useState([]);
  const [popularIds, setPopularIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTick, setRetryTick] = useState(0);

  const [copiedId, setCopiedId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedPreviewId, setSelectedPreviewId] = useState('bold-serif');

  const copyTimerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const resultsRef = useRef(null);

  // Read saved view after mount (keeps SSR/hydration markup identical), then persist changes
  useEffect(() => {
    if (!viewLoadedRef.current) {
      viewLoadedRef.current = true;
      try {
        if (localStorage.getItem('stylizetext_view') === 'list') {
          setViewMode('list');
          return;
        }
      } catch {
        // Ignore storage errors
      }
    }
    try {
      localStorage.setItem('stylizetext_view', viewMode);
    } catch {
      // Ignore storage errors
    }
  }, [viewMode]);

  // Sync preset filter & sample text when navigating between SEO landing pages
  useEffect(() => {
    setActiveCategory(page.initialTab || 'All');
    setInputText(page.defaultSample || 'StylizeText');
    setSearchQuery('');
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [page.key, page.initialTab, page.defaultSample]);

  // Reset to page 1 when category or search filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery]);

  // Initial metadata load
  useEffect(() => {
    let active = true;

    Promise.allSettled([fetchCategories(), fetchPopular()]).then(
      ([catResult, popResult]) => {
        if (!active) return;
        if (catResult.status === 'fulfilled' && Array.isArray(catResult.value)) {
          setCategories(catResult.value);
        }
        if (popResult.status === 'fulfilled' && Array.isArray(popResult.value)) {
          setPopularIds(popResult.value);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [retryTick]);

  // Generate styles via API (debounced 150ms)
  useEffect(() => {
    let active = true;
    const textToSend = debouncedText.length > 0 ? debouncedText : defaultText;

    setIsLoading(true);
    setError(null);

    generateFonts(textToSend, 'All')
      .then((results) => {
        if (!active) return;
        setStyles(Array.isArray(results) ? results : []);
        setIsLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Unable to connect to the StylizeText API.');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedText, defaultText, retryTick]);

  useEffect(() => {
    return () => {
      clearTimeout(copyTimerRef.current);
      clearTimeout(toastTimerRef.current);
    };
  }, []);

  const popularSet = useMemo(() => new Set(popularIds), [popularIds]);

  const displayedStyles = useMemo(() => {
    let list = styles;

    if (activeCategory === 'Favorites') {
      list = list.filter((item) => favorites.includes(item.id));
    } else if (activeCategory === 'Recommended' && Array.isArray(page.presetCategories)) {
      const allowed = new Set(page.presetCategories.map((c) => c.toLowerCase()));
      list = list.filter((item) => allowed.has(item.category.toLowerCase()));
    } else if (activeCategory !== 'All') {
      list = list.filter(
        (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    return list;
  }, [styles, activeCategory, favorites, page.presetCategories, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(displayedStyles.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedStyles = useMemo(() => {
    const start = (safeCurrentPage - 1) * PAGE_SIZE;
    return displayedStyles.slice(start, start + PAGE_SIZE);
  }, [displayedStyles, safeCurrentPage]);

  const handlePageChange = useCallback((nextPage) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setCurrentPage(clamped);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [totalPages]);

  const selectedPreviewStyle = useMemo(() => {
    return (
      styles.find((item) => item.id === selectedPreviewId) ||
      displayedStyles[0] ||
      styles[0] ||
      null
    );
  }, [styles, displayedStyles, selectedPreviewId]);

  const showToast = useCallback((message) => {
    clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2000);
  }, []);

  const handleManualGenerate = useCallback(() => {
    const textToSend = inputText.length > 0 ? inputText : defaultText;
    setIsLoading(true);
    setError(null);

    generateFonts(textToSend, 'All')
      .then((results) => {
        setStyles(Array.isArray(results) ? results : []);
        setIsLoading(false);
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
      .catch((err) => {
        setError(err.message || 'Unable to connect to the StylizeText API.');
        setIsLoading(false);
      });
  }, [inputText, defaultText]);

  const handleCopy = useCallback(
    async (styleItem) => {
      const ok = await copyToClipboard(styleItem.output);
      if (!ok) {
        showToast('Could not copy to clipboard');
        return;
      }

      trackEvent('copy_style', {
        style_id: styleItem.id,
        style_name: styleItem.name,
        style_category: styleItem.category,
        page_path: window.location.pathname,
      });

      setSelectedPreviewId(styleItem.id);
      setCopiedId(styleItem.id);
      showToast(`Copied "${styleItem.name}" to clipboard`);

      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedId((current) => (current === styleItem.id ? null : current));
      }, 2000);

      trackCopy(styleItem.id)
        .then((res) => {
          if (Array.isArray(res?.popular)) {
            setPopularIds(res.popular);
          }
        })
        .catch(() => {
          // Non-blocking analytics failure
        });
    },
    [showToast]
  );

  const handlePreview = useCallback((styleItem) => {
    setSelectedPreviewId(styleItem.id);
    setIsPreviewOpen(true);
  }, []);

  const handleHeroChipClick = useCallback((category) => {
    setActiveCategory(category);
    setSearchQuery('');
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const sectionHeading =
    activeCategory === 'Recommended'
      ? page.sectionHeading
      : activeCategory === 'All'
        ? 'Generated Font Styles'
        : activeCategory === 'Favorites'
          ? 'Your Favorite Styles'
          : `${activeCategory} Styles`;

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-[#0F172A] text-[#F8FAFC]">
      <SeoHead page={page} />

      <Header
        isPreviewOpen={isPreviewOpen}
        onTogglePreview={() => setIsPreviewOpen((prev) => !prev)}
      />

      <main className="relative flex-1">
        {/* Ambient Hero Backdrop: grid + floating aurora orbs */}
        <section className="hero-glow relative overflow-hidden">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -top-24 left-[12%] h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="animate-float-slower pointer-events-none absolute -top-12 right-[10%] h-64 w-64 rounded-full bg-[#7C3AED]/18 blur-[90px]"
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-5 pt-10 text-center sm:px-6 sm:pt-14">
            {page.path !== '/' && (
              <div className="animate-fade-up" style={{ animationDelay: '0ms' }}>
                <Breadcrumbs currentLabel={page.navLabel} />
              </div>
            )}

            <div
              className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#1E293B]/80 px-3.5 py-1 text-[12px] font-medium text-[#A78BFA] shadow-[0_0_24px_rgba(139,92,246,0.18)] backdrop-blur-sm"
              style={{ animationDelay: '40ms' }}
            >
              <span className="animate-soft-pulse h-2 w-2 rounded-full bg-[#8B5CF6]" />
              <span>{page.badge}</span>
            </div>

            <h1
              className="animate-fade-up mx-auto max-w-3xl text-[28px] font-bold leading-[1.18] tracking-[-0.03em] text-[#F8FAFC] sm:text-[38px]"
              style={{ animationDelay: '90ms' }}
            >
              {page.h1Start}{' '}
              <span className="animate-gradient-x bg-gradient-to-r from-[#C4B5FD] via-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                {page.h1Accent}
              </span>
            </h1>

            <p
              className="animate-fade-up mx-auto mt-3 max-w-2xl text-[14px] font-normal leading-relaxed text-[#94A3B8] sm:text-[15px]"
              style={{ animationDelay: '140ms' }}
            >
              {page.subtitle}
            </p>

            {/* Interactive Live Style Showcase Chips */}
            <div
              className="animate-fade-up mt-6 flex flex-wrap items-center justify-center gap-2"
              style={{ animationDelay: '200ms' }}
            >
              {HERO_CHIPS.map((chip) => (
                <button
                  key={chip.category}
                  type="button"
                  onClick={() => handleHeroChipClick(chip.category)}
                  className="fancy-output rounded-xl border border-[#334155]/90 bg-[#1E293B]/70 px-3 py-1.5 text-[13px] text-[#E2E8F0] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/70 hover:bg-[#8B5CF6]/15 hover:text-white hover:shadow-[0_6px_18px_rgba(139,92,246,0.2)]"
                  title={`Jump to ${chip.category} styles`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Workspace + Left & Right Sticky Ad Sidebars (desktop xl+) */}
        <div className="mx-auto flex w-full max-w-[1520px] items-start justify-center gap-5 px-3 sm:px-5">
          <AdSideRail side="left" />

          <div className="min-w-0 flex-1 max-w-6xl">
            {/* Sticky Glass Command Input Bar + Generate Button */}
            <StickyInputBar
              value={inputText}
              onChange={setInputText}
              onClear={() => setInputText('')}
              onGenerate={handleManualGenerate}
              isLoading={isLoading}
              maxLength={MAX_LENGTH}
            />

            {/* Category Filter Tabs + Search + Grid/List Toggle */}
            <CategoryTabs
              categories={categories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
              favoritesCount={favorites.length}
              recommendedLabel={recommendedLabel}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />

            {/* 468x60 Leaderboard Banner (hidden on tiny phones to prevent overflow) */}
            <div className="hidden justify-center px-4 pt-4 sm:flex sm:px-6">
              <AdBanner unit={AD_UNITS.banner468x60} />
            </div>

            {/* Results Section (min-h prevents CLS while initial API data loads) */}
            <section
              ref={resultsRef}
              aria-labelledby="results-heading"
              className="mx-auto min-h-[580px] w-full max-w-6xl scroll-mt-44 px-4 pb-10 pt-5 sm:px-6"
            >
          {!error && (
            <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
              <div className="flex items-center gap-2.5">
                <h2
                  id="results-heading"
                  className="text-[19px] font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-[22px]"
                >
                  {sectionHeading}
                </h2>
                <span className="rounded-full border border-[#334155] bg-[#1E293B] px-2.5 py-0.5 tabular-nums text-[11.5px] font-semibold text-[#A78BFA]">
                  {displayedStyles.length}
                </span>
              </div>
              <p className="text-[12.5px] font-normal text-[#94A3B8]">
                {isLoading && styles.length === 0
                  ? 'Generating styles...'
                  : inputText.trim() === ''
                    ? `Previewing "${defaultText}" · Click any card to copy`
                    : 'Click anywhere on a card to copy instantly'}
              </p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center">
              <AlertCircle className="mx-auto mb-2 h-6 w-6 text-red-400" />
              <p className="text-[14px] font-semibold text-red-300">{error}</p>
              <p className="mt-1 text-[13px] font-normal text-[#94A3B8]">
                Make sure the Express API server is running on port 5000.
              </p>
              <button
                type="button"
                onClick={() => setRetryTick((n) => n + 1)}
                className="btn-shimmer mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-4 py-2 text-[13px] font-semibold text-white transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                Retry Connection
              </button>
            </div>
          )}

          {/* Loading Skeleton */}
          {!error && isLoading && styles.length === 0 && (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid gap-3.5 sm:grid-cols-2'
                  : 'space-y-3'
              }
              aria-busy="true"
              aria-label="Loading font styles"
            >
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-[118px] animate-pulse rounded-2xl border border-[#334155] bg-[#1E293B] p-5"
                >
                  <div className="mb-3 h-3 w-28 rounded bg-[#334155]" />
                  <div className="h-5 w-48 rounded bg-[#334155]" />
                </div>
              ))}
            </div>
          )}

          {/* Empty Search State */}
          {!error && !isLoading && displayedStyles.length === 0 && searchQuery.trim() !== '' && (
            <div className="rounded-2xl border border-dashed border-[#334155] bg-[#1E293B]/70 px-6 py-12 text-center">
              <SearchX className="mx-auto mb-3 h-7 w-7 text-[#A78BFA]" />
              <h3 className="text-[16px] font-semibold text-[#F8FAFC]">
                No styles match &ldquo;{searchQuery}&rdquo;
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-[13.5px] text-[#94A3B8]">
                Try a different keyword like bold, cursive, bubble, wing, or zalgo.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-4 py-2 text-[13px] font-semibold text-white"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Favorites Empty State */}
          {!error && !isLoading && searchQuery.trim() === '' && activeCategory === 'Favorites' && displayedStyles.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#334155] bg-[#1E293B]/70 px-6 py-12 text-center">
              <Star className="mx-auto mb-3 h-7 w-7 text-[#A78BFA]" />
              <h3 className="text-[16px] font-semibold text-[#F8FAFC]">
                No favorite styles saved yet
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-[13.5px] text-[#94A3B8]">
                Click the star icon on any font card to pin your go-to styles here for quick access.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-4 py-2 text-[13px] font-semibold text-white"
              >
                Browse All Styles
              </button>
            </div>
          )}

          {/* Result Cards (2-col Bento Grid or Sleek List, 16 per page) */}
          {!error && displayedStyles.length > 0 && (
            <>
              <div
                key={`${activeCategory}-${viewMode}-p${safeCurrentPage}`}
                className={`transition-opacity duration-150 ${
                  viewMode === 'grid'
                    ? 'grid gap-3.5 sm:grid-cols-2'
                    : 'space-y-3'
                } ${isLoading ? 'opacity-70' : 'opacity-100'}`}
              >
                {paginatedStyles.map((item, idx) => (
                  <StyleCard
                    key={item.id}
                    styleItem={item}
                    index={idx}
                    viewMode={viewMode}
                    isCopied={copiedId === item.id}
                    isFavorite={isFavorite(item.id)}
                    isPopular={popularSet.has(item.id)}
                    isSelectedForPreview={isPreviewOpen && selectedPreviewId === item.id}
                    showCategoryBadge={
                      activeCategory === 'All' ||
                      activeCategory === 'Favorites' ||
                      activeCategory === 'Recommended'
                    }
                    onCopy={handleCopy}
                    onToggleFavorite={toggleFavorite}
                    onPreview={handlePreview}
                  />
                ))}
              </div>

              <Pagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                totalItems={displayedStyles.length}
                pageSize={PAGE_SIZE}
                onPageChange={handlePageChange}
              />
            </>
          )}
            </section>

            {/* Native Banner Ad */}
            <div className="px-4 pb-10 sm:px-6">
              <NativeAdBanner />
            </div>

            {/* Below-the-Fold Bento SEO Content & FAQ Accordion */}
            <SeoContentSection page={page} />

            {/* 300x250 Medium Rectangle Banner */}
            <div className="flex justify-center px-4 pb-12 sm:px-6">
              <AdBanner unit={AD_UNITS.rect300x250} />
            </div>
          </div>

          <AdSideRail side="right" />
        </div>
      </main>

      <Footer />

      {/* Lazy-Loaded Live Preview Drawer */}
      {isPreviewOpen && (
        <Suspense fallback={null}>
          <LivePreviewPanel
            isOpen={isPreviewOpen}
            styleItem={selectedPreviewStyle}
            rawText={inputText || defaultText}
            isCopied={Boolean(selectedPreviewStyle && copiedId === selectedPreviewStyle.id)}
            onCopy={handleCopy}
            onClose={() => setIsPreviewOpen(false)}
          />
        </Suspense>
      )}

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}
