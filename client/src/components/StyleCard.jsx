import { Check, Copy, Eye, Flame, Star } from 'lucide-react';

export default function StyleCard({
  styleItem,
  index = 0,
  viewMode = 'grid',
  isCopied,
  isFavorite,
  isPopular,
  isSelectedForPreview,
  showCategoryBadge,
  onCopy,
  onToggleFavorite,
  onPreview,
}) {
  const isGrid = viewMode === 'grid';
  const staggerDelay = Math.min(index, 12) * 28;

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onCopy(styleItem);
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onCopy(styleItem)}
      onKeyDown={handleCardKeyDown}
      onMouseMove={handleMouseMove}
      style={{ animationDelay: `${staggerDelay}ms` }}
      aria-label={`Copy ${styleItem.name} style: ${styleItem.output}`}
      className={`spotlight-card animate-card-in group flex cursor-pointer rounded-2xl border bg-[#1E293B]/90 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
        isGrid
          ? 'flex-col justify-between gap-4 p-4 sm:p-5'
          : 'flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-4'
      } ${
        isCopied
          ? 'border-[#10B981]/80 shadow-[0_0_24px_rgba(16,185,129,0.16)]'
          : isSelectedForPreview
            ? 'border-[#8B5CF6] shadow-[0_0_24px_rgba(139,92,246,0.2)]'
            : 'border-[#334155] hover:border-[#8B5CF6]/80 hover:shadow-[0_12px_32px_rgba(139,92,246,0.14)]'
      }`}
    >
      {/* Content */}
      <div className="relative z-10 min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="text-[12.5px] font-semibold uppercase tracking-wider text-[#94A3B8] transition-colors group-hover:text-[#F8FAFC]">
              {styleItem.name}
            </h3>

            {showCategoryBadge && (
              <span className="rounded-md border border-[#334155] bg-[#0F172A]/80 px-1.5 py-0.5 text-[10px] font-medium text-[#94A3B8]">
                {styleItem.category}
              </span>
            )}

            {isPopular && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#8B5CF6]/20 px-2 py-0.5 text-[10px] font-semibold text-[#A78BFA]">
                <Flame className="h-2.5 w-2.5" />
                Hot
              </span>
            )}
          </div>

          {isGrid && (
            <span className="hidden text-[11px] font-medium text-[#A78BFA] opacity-0 transition-opacity duration-150 group-hover:opacity-100 sm:inline">
              {isCopied ? 'Copied!' : 'Click to copy'}
            </span>
          )}
        </div>

        <p className="fancy-output min-h-[1.6em] py-1 text-[17px] font-normal text-[#F8FAFC] sm:text-[18px]">
          {styleItem.output}
        </p>
      </div>

      {/* Actions */}
      <div
        className={`relative z-10 flex shrink-0 items-center justify-between gap-2 ${
          isGrid
            ? 'border-t border-[#334155]/70 pt-3'
            : 'border-t border-[#334155]/70 pt-3 sm:border-t-0 sm:pt-0'
        }`}
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(styleItem);
            }}
            aria-label={`Preview ${styleItem.name}`}
            title="Preview in mockup"
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
              isSelectedForPreview
                ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/15 text-[#A78BFA]'
                : 'border-transparent text-[#94A3B8] hover:border-[#334155] hover:bg-[#0F172A] hover:text-[#F8FAFC]'
            }`}
          >
            <Eye className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(styleItem.id);
            }}
            aria-label={isFavorite ? `Remove ${styleItem.name} from favorites` : `Save ${styleItem.name} to favorites`}
            title={isFavorite ? 'Remove favorite' : 'Save favorite'}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
              isFavorite
                ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#A78BFA]'
                : 'border-transparent text-[#94A3B8] hover:border-[#334155] hover:bg-[#0F172A] hover:text-[#F8FAFC]'
            }`}
          >
            <Star className={`h-4 w-4 transition-transform duration-150 ${isFavorite ? 'scale-110 fill-current' : 'group-hover:scale-105'}`} />
          </button>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCopy(styleItem);
          }}
          className={`btn-shimmer inline-flex min-w-[92px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E293B] ${
            isCopied
              ? 'bg-[#10B981] text-white shadow-md shadow-[#10B981]/30 focus-visible:ring-[#10B981]'
              : 'bg-[#8B5CF6] text-white shadow-sm shadow-[#8B5CF6]/25 hover:bg-[#7C3AED] focus-visible:ring-[#A78BFA]'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="animate-pop h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
