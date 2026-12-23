import { Loader2, Sparkles, Type, X } from 'lucide-react';

const QUICK_SAMPLES = ['StylizeText', 'Royal King', 'Pro Gamer', 'Aesthetic'];

export default function StickyInputBar({
  value,
  onChange,
  onClear,
  onGenerate,
  isLoading,
  maxLength = 500,
}) {
  const charCount = value.length;
  const isNearLimit = charCount >= maxLength * 0.9;

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <div className="sticky top-16 z-30 min-h-[116px] border-b border-transparent bg-[#0F172A]/80 py-3 backdrop-blur-xl sm:min-h-[112px] sm:py-3.5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="relative flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3"
        >
          {/* Command-style Glass Input Box */}
          <div className="group relative flex flex-1 items-center rounded-2xl border border-[#334155] bg-[#1E293B]/90 shadow-[0_8px_30px_rgba(0,0,0,0.28)] transition-all duration-200 focus-within:border-[#8B5CF6] focus-within:shadow-[0_0_0_3px_rgba(139,92,246,0.2),0_12px_36px_rgba(124,58,237,0.18)]">
            <Type className="pointer-events-none ml-4 h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-focus-within:text-[#A78BFA]" />

            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              maxLength={maxLength}
              placeholder="Type or paste your text here..."
              aria-label="Enter text to stylize"
              className="w-full bg-transparent px-3 py-3 text-[16px] font-normal text-[#F8FAFC] placeholder-[#94A3B8]/65 focus:outline-none sm:py-3.5 sm:text-[15px]"
            />

            <div className="mr-3 flex shrink-0 items-center gap-2">
              <span
                className={`hidden rounded-lg border border-[#334155]/70 bg-[#0F172A]/60 px-2 py-0.5 tabular-nums text-[11px] font-medium sm:inline ${
                  isNearLimit ? 'text-amber-400' : 'text-[#94A3B8]'
                }`}
              >
                {charCount}/{maxLength}
              </span>

              {value && (
                <button
                  type="button"
                  onClick={onClear}
                  aria-label="Clear input text"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-[#334155] hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Shimmering Purple Gradient Generate Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-shimmer inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(139,92,246,0.35)] transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_12px_32px_rgba(139,92,246,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] active:translate-y-0 active:scale-[0.98] disabled:opacity-80 sm:h-[52px]"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span>{isLoading ? 'Generating...' : 'Generate'}</span>
          </button>
        </form>

        {/* Quick Sample Pills + Mobile Counter */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            <span className="shrink-0 text-[11px] font-medium text-[#64748B]">Try:</span>
            {QUICK_SAMPLES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => onChange(sample)}
                className={`shrink-0 rounded-lg border px-2.5 py-0.5 text-[11.5px] font-medium transition-all duration-150 ${
                  value === sample
                    ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/20 text-[#E9D5FF]'
                    : 'border-[#334155]/70 bg-[#1E293B]/60 text-[#94A3B8] hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC]'
                }`}
              >
                {sample}
              </button>
            ))}
          </div>

          <span
            className={`shrink-0 tabular-nums text-[11px] font-medium sm:hidden ${
              isNearLimit ? 'text-amber-400' : 'text-[#94A3B8]'
            }`}
          >
            {charCount}/{maxLength}
          </span>
        </div>
      </div>
    </div>
  );
}
