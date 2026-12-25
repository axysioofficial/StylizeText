import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Injects Google Tag Manager (with Consent Mode v2 defaults) into index.html.
// Does nothing unless VITE_GTM_ID is set, so local/dev builds stay tracking-free.
function gtmPlugin(gtmId) {
  const valid = /^GTM-[A-Z0-9]{4,}$/.test(gtmId || '');

  const headScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
var c='denied';try{if(localStorage.getItem('stylizetext_consent')==='granted')c='granted'}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c,wait_for_update:500});
gtag('set','ads_data_redaction',true);
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`;

  return {
    name: 'stylizetext-gtm',
    transformIndexHtml() {
      if (!valid) return [];
      return [
        { tag: 'script', injectTo: 'head-prepend', children: headScript },
        {
          tag: 'noscript',
          injectTo: 'body-prepend',
          children: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
        },
      ];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), gtmPlugin(env.VITE_GTM_ID)],
    server: {
      port: 5173,
      open: false,
    },
    // The SSR bundle (used only for build-time prerendering) must include react-helmet-async,
    // which is CommonJS and cannot be imported with named exports by Node's ESM loader.
    ssr: {
      noExternal: ['react-helmet-async'],
    },
  };
});
