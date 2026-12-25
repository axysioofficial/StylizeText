import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';

// Renders a URL to static HTML + <head> tags. Used only by scripts/prerender.mjs.
export function render(url) {
  const helmetContext = {};
  return new Promise((resolve, reject) => {
    const { pipe } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>,
      {
        onAllReady() {
          const stream = new PassThrough();
          let html = '';
          stream.on('data', (chunk) => (html += chunk));
          stream.on('end', () => {
            const { helmet } = helmetContext;
            const head = ['title', 'meta', 'link', 'script']
              .map((key) => helmet[key].toString())
              .join('\n    ');
            resolve({ html, head });
          });
          pipe(stream);
        },
        onShellError: reject,
        onError: reject,
      }
    );
  });
}

export { getAllRoutes } from './config/siteRoutes.js';
export { SITE_URL } from './config/seoPages.js';
