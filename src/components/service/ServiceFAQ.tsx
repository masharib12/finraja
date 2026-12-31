import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaqItem } from '../../types/cms.ts';

interface ServiceFAQProps {
  faqs: ServiceFaqItem[];
}

export function ServiceFAQ({ faqs }: ServiceFAQProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <div className="divide-y divide-[var(--svc-border)] border-t border-[var(--svc-border)]">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={`${faq.question}-${idx}`}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-sm font-semibold text-[var(--svc-text-heading)] transition-colors hover:text-[var(--brand-primary)] cursor-pointer sm:text-[15px]"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--brand-primary)] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="pb-4 text-sm leading-relaxed text-[var(--svc-text-muted)]">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
