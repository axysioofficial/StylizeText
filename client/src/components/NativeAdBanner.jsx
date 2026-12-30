import { useEffect, useRef } from 'react';

const NATIVE_SCRIPT_SRC = 'https://bicea.org/21/b2b8d70013724313c938b0e5ca7d03ee';
const NATIVE_CONTAINER_ID = 'container-b2b8d70013724313c938b0e5ca7d03ee';

export default function NativeAdBanner({ className = '' }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Avoid injecting duplicate scripts during React StrictMode double mounts
    const existingScript = document.querySelector(`script[src="${NATIVE_SCRIPT_SRC}"]`);
    if (existingScript) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = NATIVE_SCRIPT_SRC;
    host.appendChild(script);
  }, []);

  return (
    <div
      ref={hostRef}
      className={`mx-auto w-full rounded-2xl border border-[#334155]/70 bg-[#1E293B]/55 px-4 py-4 ${className}`}
    >
      <div className="mb-2 text-center">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
          Sponsored
        </span>
      </div>
      <div id={NATIVE_CONTAINER_ID} className="min-h-[90px] w-full" />
    </div>
  );
}
