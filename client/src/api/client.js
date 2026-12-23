const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://stylizetext.onrender.com').replace(/\/+$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      if (data?.error) message = data.error;
    } catch {
      // Ignore JSON parse failure
    }
    throw new Error(message);
  }

  return response.json();
}

export function fetchCategories() {
  return request('/api/categories');
}

export function generateFonts(text, category = 'All') {
  return request('/api/generate', {
    method: 'POST',
    body: JSON.stringify({ text, category }),
  });
}

export function trackCopy(styleId) {
  return request('/api/analytics/copy', {
    method: 'POST',
    body: JSON.stringify({ styleId }),
  });
}

export function fetchPopular() {
  return request('/api/popular');
}

export function submitContactForm(payload) {
  return request('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
