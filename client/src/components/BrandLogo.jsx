import { useId } from 'react';

export default function BrandLogo({ size = 38, showWordmark = true, textSize = 'text-[17px]' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `st-bg-${uid}`;
  const glowId = `st-glow-${uid}`;
  const borderId = `st-border-${uid}`;
  const mainId = `st-main-${uid}`;
  const orbitId = `st-orbit-${uid}`;
  const sheenId = `st-sheen-${uid}`;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_14px_rgba(139,92,246,0.34)] transition-transform duration-200 group-hover:scale-105"
      >
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="52%" stopColor="#131C31" />
            <stop offset="100%" stopColor="#090E1A" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.5" />
            <stop offset="58%" stopColor="#7C3AED" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#090E1A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={borderId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#475569" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id={mainId} x1="72" y1="16" x2="26" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5F3FF" />
            <stop offset="28%" stopColor="#C4B5FD" />
            <stop offset="62%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id={orbitId} x1="16" y1="50" x2="84" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id={sheenId} x1="36" y1="22" x2="64" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#E9D5FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Rounded Badge */}
        <rect x="3" y="3" width="94" height="94" rx="24" fill={`url(#${bgId})`} />
        <rect x="3" y="3" width="94" height="94" rx="24" fill={`url(#${glowId})`} />
        <rect
          x="3.8"
          y="3.8"
          width="92.4"
          height="92.4"
          rx="23.2"
          stroke={`url(#${borderId})`}
          strokeWidth="1.6"
        />

        {/* Subtle Inner Ornamental Frame */}
        <rect
          x="10"
          y="10"
          width="80"
          height="80"
          rx="18"
          stroke="#A78BFA"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Smooth Tilted Flourish Ring (no star) */}
        <ellipse
          cx="50"
          cy="50"
          rx="34"
          ry="18"
          transform="rotate(-24 50 50)"
          stroke={`url(#${orbitId})`}
          strokeWidth="1.7"
        />

        {/* Ornate Variable-Width Calligraphy S Monogram */}
        <path
          fill={`url(#${mainId})`}
          d="M66.5 28.5
             C66.5 32.8 63.3 35.6 59.8 35.6
             C56.9 35.6 55.2 33.6 55.2 31.1
             C55.2 28.9 56.6 27.2 58.3 26.6
             C55.8 24.4 52.4 23.2 48.2 23.2
             C41.8 23.2 38.4 26.7 38.4 31.2
             C38.4 36.6 43.2 39.2 52.6 42.5
             C64.2 46.6 70.6 51.8 70.6 61.8
             C70.6 73.1 61.2 80.5 47.6 80.5
             C37.2 80.5 29.8 75.8 29.8 68.5
             C29.8 63.8 33.2 60.6 37.1 60.6
             C40.4 60.6 42.5 62.9 42.5 65.8
             C42.5 68.4 40.9 70.3 38.8 70.9
             C41.1 73.4 44.8 74.9 49.0 74.9
             C55.8 74.9 59.9 70.9 59.9 65.4
             C59.9 59.4 54.9 56.2 44.8 52.6
             C34.2 48.9 28.6 43.7 28.6 34.4
             C28.6 24.2 37.4 17.5 50.0 17.5
             C59.4 17.5 66.5 21.8 66.5 28.5 Z"
        />

        {/* Delicate Silk Sheen */}
        <path
          d="M35.4 31.8 C34.8 39.2 40.6 43.8 51.6 47.7 C61.2 51.1 66.2 55.2 66.0 62.2"
          stroke={`url(#${sheenId})`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span className={`${textSize} font-bold tracking-[-0.025em] text-[#F8FAFC]`}>
          Stylize
          <span className="bg-gradient-to-r from-[#C4B5FD] to-[#8B5CF6] bg-clip-text text-transparent">
            Text
          </span>
        </span>
      )}
    </span>
  );
}
