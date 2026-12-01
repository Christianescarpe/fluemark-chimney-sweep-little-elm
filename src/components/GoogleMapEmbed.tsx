import { ExternalLink, MapPin } from 'lucide-react';

interface GoogleMapEmbedProps {
  embedUrl: string;
  externalUrl: string;
  businessName: string;
  heightClass?: string;
}

export function GoogleMapEmbed({
  embedUrl,
  externalUrl,
  businessName,
  heightClass = 'h-[360px] sm:h-[420px]',
}: GoogleMapEmbedProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-smoke bg-pure shadow-elevated">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-smoke bg-fluemark-tint px-5 py-3.5">
        <div className="flex items-center gap-2 font-heading text-sm font-bold text-charcoal">
          <MapPin className="h-4 w-4 shrink-0 text-fluemark-steel" aria-hidden="true" />
          <span>{businessName} — Service Area Map</span>
        </div>
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-fluemark-steel transition-colors hover:text-charcoal"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
      <div className={`relative w-full bg-smoke-light ${heightClass}`}>
        <iframe
          src={embedUrl}
          title={`${businessName} Google Maps Location`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
