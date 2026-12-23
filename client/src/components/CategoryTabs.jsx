import { LayoutGrid, List, Search, Sparkles, Star, X } from 'lucide-react';

export default function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
  favoritesCount,
  recommendedLabel,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
}) {
  return (
    <nav aria-label="Font style categories and tools" className="mx-auto max-w-6xl px-4 pb-2 pt-3 sm:px-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Scrollable Category Pills */}
        <div
          role="tablist"
          aria-label="Filter font styles by category"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
        >
          {recommendedLabel && (
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'Recommended'}
              onClick={() => onSelect('Recommended')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                activeCategory === 'Recommended'
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md shadow-[#8B5CF6]/30'
                  : 'border border-[#334155] bg-[#1E293B]/80 text-[#94A3B8] hover:border-[#8B5CF6]/70 hover:text-[#F8FAFC]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{recommendedLabel}</span>
            </button>
          )}

          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelect(category)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md shadow-[#8B5CF6]/30'
                    : 'border border-[#334155] bg-[#1E293B]/80 text-[#94A3B8] hover:border-[#8B5CF6]/70 hover:text-[#F8FAFC]'
                }`}
              >
                {category}
              </button>
            );
          })}

          {/* Favorites Tab */}
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'Favorites'}
            onClick={() => onSelect('Favorites')}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
              activeCategory === 'Favorites'
                ? 'bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md shadow-[#8B5CF6]/30'
                : 'border border-[#334155] bg-[#1E293B]/80 text-[#94A3B8] hover:border-[#8B5CF6]/70 hover:text-[#F8FAFC]'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                activeCategory === 'Favorites'
                  ? 'fill-current'
                  : favoritesCount > 0
                    ? 'fill-[#A78BFA] text-[#A78BFA]'
                    : ''
              }`}
            />
            <span>Favorites</span>
            {favoritesCount > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                  activeCategory === 'Favorites'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#0F172A] text-[#A78BFA]'
                }`}
              >
                {favoritesCount}
              </span>
            )}
          </button>
        </div>

        {/* Right Utility Controls: Search Style + Grid/List View Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="relative flex-1 sm:w-44 sm:flex-none">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter styles..."
              aria-label="Filter font styles by name"
              className="h-8 w-full rounded-xl border border-[#334155] bg-[#1E293B]/80 pl-8 pr-7 text-[12.5px] text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:border-[#8B5CF6] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear style filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Toggle layout view"
            className="hidden items-center rounded-xl border border-[#334155] bg-[#1E293B]/80 p-0.5 sm:inline-flex"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Grid view"
              title="Grid view"
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#8B5CF6] text-white shadow-sm'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
              title="List view"
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#8B5CF6] text-white shadow-sm'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
