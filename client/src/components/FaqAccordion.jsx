import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-btn-${index}`;

        return (
          <div
            key={faq.question}
            className={`overflow-hidden rounded-2xl border bg-[#1E293B]/85 backdrop-blur-sm transition-all duration-200 ${
              isOpen
                ? 'border-[#8B5CF6]/70 shadow-[0_8px_28px_rgba(139,92,246,0.12)]'
                : 'border-[#334155] hover:border-[#8B5CF6]/45'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14px] font-semibold text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B5CF6]"
              >
                <span>{faq.question}</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                    isOpen
                      ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-[#A78BFA]'
                      : 'border-[#334155] bg-[#0F172A]/60 text-[#94A3B8]'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>
            </h3>

            {/* Smooth CSS Grid Row Collapse */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[#334155]/60 px-5 pb-4 pt-3 text-[13.5px] leading-relaxed text-[#94A3B8]">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
