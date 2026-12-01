import { ChevronDown } from 'lucide-react';
import { FaqItem } from '@/cms/types';
import { RichText } from '@/components/RichText';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div data-stagger="fade-up" data-stagger-step="55" className="space-y-3.5">
      {items.map((faq, idx) => (
        <details
          key={faq.question}
          open={idx === 0}
          className="group rounded-2xl border border-smoke bg-pure transition-all duration-300 hover:border-fluemark/60 hover:shadow-sm open:border-fluemark/70 open:shadow-card"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-semibold text-charcoal sm:text-lg">
            <span>{faq.question}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fluemark-tint text-fluemark-steel transition-transform duration-200 group-open:rotate-180 group-open:bg-fluemark group-open:text-pure">
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-smoke/60 px-6 pb-5 pt-4 text-sm leading-relaxed text-charcoal/90 sm:text-base">
            <RichText text={faq.answer} />
          </div>
        </details>
      ))}
    </div>
  );
}
