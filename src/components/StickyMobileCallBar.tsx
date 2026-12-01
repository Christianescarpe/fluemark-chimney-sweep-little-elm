import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { SiteSettings } from '@/cms/types';

interface StickyMobileCallBarProps {
  site: SiteSettings;
}

export function StickyMobileCallBar({ site }: StickyMobileCallBarProps) {
  return (
    <div
      role="region"
      aria-label="Quick Mobile Contact Actions"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-smoke bg-charcoal/95 p-2.5 shadow-elevated backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        <a
          href={site.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-fluemark px-3 py-3 font-heading text-sm font-bold text-pure shadow-sm transition-colors hover:bg-fluemark-steel"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{site.phoneDisplay}</span>
        </a>
        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-pure/40 bg-charcoal-light px-3 py-3 font-heading text-sm font-semibold text-pure transition-colors hover:border-pure"
        >
          <MapPin className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
          <span>Contact &amp; Map</span>
        </Link>
      </div>
    </div>
  );
}
