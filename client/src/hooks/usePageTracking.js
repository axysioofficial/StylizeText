import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ANALYTICS_ENABLED, trackPageView } from '../lib/analytics.js';

// Sends one virtual_page_view per route (including the first load).
export function usePageTracking() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!ANALYTICS_ENABLED) return undefined;
    // Wait for react-helmet to update document.title before reading it.
    const timer = setTimeout(() => trackPageView(pathname), 200);
    return () => clearTimeout(timer);
  }, [pathname]);
}
