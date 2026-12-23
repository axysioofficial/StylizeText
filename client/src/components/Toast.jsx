import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-toast-in"
    >
      <div className="flex items-center gap-2 rounded-full border border-[#10B981]/50 bg-[#0F172A]/95 px-4 py-2.5 text-[13px] font-semibold text-[#F8FAFC] shadow-[0_10px_32px_rgba(16,185,129,0.28)] backdrop-blur-md">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] text-white">
          <CheckCircle2 className="animate-pop h-3.5 w-3.5" strokeWidth={2.6} />
        </span>
        <span className="whitespace-nowrap">{message}</span>
      </div>
    </div>
  );
}
