import { ChevronLeft, ChevronRight } from 'lucide-react';

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];

  if (currentPage > 3) {
    pages.push('ellipsis-left');
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (currentPage < totalPages - 2) {
    pages.push('ellipsis-right');
  }

  pages.push(totalPages);
  return pages;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const pageNumbers = buildPageNumbers(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#334155] bg-[#1E293B]/75 px-4 py-3.5 backdrop-blur-sm sm:flex-row sm:px-5"
    >
      {/* Range Summary */}
      <p className="text-[12.5px] font-medium text-[#94A3B8]">
        Showing{' '}
        <span className="tabular-nums font-semibold text-[#F8FAFC]">
          {startItem}–{endItem}
        </span>{' '}
        of{' '}
        <span className="tabular-nums font-semibold text-[#F8FAFC]">
          {totalItems}
        </span>{' '}
        styles
      </p>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#334155] bg-[#0F172A]/70 px-3 text-[12.5px] font-semibold text-[#F8FAFC] transition-all duration-150 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#334155] disabled:hover:bg-[#0F172A]/70"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {pageNumbers.map((entry) => {
          if (typeof entry === 'string') {
            return (
              <span
                key={entry}
                aria-hidden="true"
                className="flex h-9 w-7 items-center justify-center text-[13px] text-[#64748B]"
              >
                …
              </span>
            );
          }

          const isActive = entry === currentPage;
          return (
            <button
              key={entry}
              type="button"
              onClick={() => onPageChange(entry)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Page ${entry}`}
              className={`flex h-9 min-w-[36px] items-center justify-center rounded-xl px-2.5 tabular-nums text-[13px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                isActive
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md shadow-[#8B5CF6]/30'
                  : 'border border-[#334155] bg-[#0F172A]/70 text-[#94A3B8] hover:border-[#8B5CF6]/70 hover:text-[#F8FAFC]'
              }`}
            >
              {entry}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#334155] bg-[#0F172A]/70 px-3 text-[12.5px] font-semibold text-[#F8FAFC] transition-all duration-150 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#334155] disabled:hover:bg-[#0F172A]/70"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
