import { useMemo } from 'react';

export const AD_UNITS = {
  banner468x60: {
    key: '9afb3fe8a5b30e87489c95d380432e4b',
    src: 'https://bicea.org/22/9afb3fe8a5b30e87489c95d380432e4b',
    width: 468,
    height: 60,
    title: 'Advertisement 468x60',
  },
  rect300x250: {
    key: '48a3ac24d25c15fd697377d9f5fa677c',
    src: 'https://bicea.org/22/48a3ac24d25c15fd697377d9f5fa677c',
    width: 300,
    height: 250,
    title: 'Advertisement 300x250',
  },
  sky160x300: {
    key: '2efdd1eddbbf295fac275f257b3ab58d',
    src: 'https://bicea.org/22/2efdd1eddbbf295fac275f257b3ab58d',
    width: 160,
    height: 300,
    title: 'Advertisement 160x300',
  },
  sky160x600: {
    key: '2c87563a9afdf9bc97171072b782d89e',
    src: 'https://bicea.org/22/2c87563a9afdf9bc97171072b782d89e',
    width: 160,
    height: 600,
    title: 'Advertisement 160x600',
  },
};

/**
 * Renders an `atOptions` ad unit inside an isolated srcDoc iframe so multiple
 * ad slots can live side-by-side in a React SPA without overwriting the global
 * `window.atOptions` object or causing Cumulative Layout Shift (CLS).
 */
export default function AdBanner({ unit, className = '', showLabel = true }) {
  const srcDoc = useMemo(() => {
    if (!unit) return '';
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${unit.key}',
        'format' : 'iframe',
        'height' : ${unit.height},
        'width' : ${unit.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${unit.src}"></script>
  </body>
</html>`;
  }, [unit]);

  if (!unit) return null;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {showLabel && (
        <span className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
          Advertisement
        </span>
      )}
      <div
        className="max-w-full overflow-hidden rounded-xl border border-[#334155]/70 bg-[#1E293B]/55"
        style={{ width: unit.width, height: unit.height }}
      >
        <iframe
          title={unit.title}
          srcDoc={srcDoc}
          width={unit.width}
          height={unit.height}
          scrolling="no"
          loading="lazy"
          style={{ border: 0, display: 'block', width: unit.width, height: unit.height }}
        />
      </div>
    </div>
  );
}
