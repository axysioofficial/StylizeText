// Thin wrapper around the GTM dataLayer. All tags (GA4 etc.) are configured inside GTM.
export const ANALYTICS_ENABLED = Boolean(import.meta.env.VITE_GTM_ID);
export const CONSENT_KEY = 'stylizetext_consent';
export const OPEN_CONSENT_EVENT = 'stylizetext:open-consent';

function push(payload) {
  if (!ANALYTICS_ENABLED || typeof window === 'undefined') return;
  (window.dataLayer = window.dataLayer || []).push(payload);
}

// Consent commands must be pushed as an `arguments` object, exactly like gtag().
function gtag() {
  if (!ANALYTICS_ENABLED || typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function trackEvent(event, params = {}) {
  push({ event, ...params });
}

// SPA route changes: GTM trigger = Custom Event "virtual_page_view".
export function trackPageView(pagePath) {
  push({
    event: 'virtual_page_view',
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function getStoredConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function saveConsent(granted) {
  try {
    localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
  } catch {
    // Ignore storage errors
  }
  gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
}
