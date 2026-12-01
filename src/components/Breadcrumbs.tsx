import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbsProps {
  items: { name: string; path: string }[];
  lightText?: boolean;
}

export function Breadcrumbs({ items, lightText = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm ${
          lightText ? 'text-smoke/90' : 'text-charcoal-muted'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    lightText ? 'text-fluemark' : 'text-fluemark-steel'
                  }`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-medium ${lightText ? 'text-pure' : 'text-charcoal'}`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`transition-colors underline-offset-4 hover:underline ${
                    lightText ? 'hover:text-fluemark' : 'hover:text-fluemark-steel'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
