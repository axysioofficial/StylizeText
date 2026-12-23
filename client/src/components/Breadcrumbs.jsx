import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Breadcrumbs({ currentLabel }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 flex justify-center">
      <ol className="inline-flex items-center gap-1.5 text-[12px] text-[#94A3B8]">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 rounded transition-colors hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 text-[#64748B]" />
        </li>
        <li aria-current="page" className="font-medium text-[#A78BFA]">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
