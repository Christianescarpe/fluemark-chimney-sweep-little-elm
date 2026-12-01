import React from 'react';
import Link from 'next/link';

interface RichTextProps {
  text: string;
  linkClassName?: string;
}

const MARKDOWN_LINK_REGEX = /\[([^\]]+)\]\(([^)]+)\)/g;

/**
 * Parses inline markdown-style links [anchor text](url) inside CMS text strings:
 * - Internal paths (/...) render via Next.js <Link> for client-side navigation.
 * - External URLs (https://...) render via standard <a> with target="_blank" and
 *   rel="noopener noreferrer" (no automatic nofollow on editorial authority links).
 */
export function RichText({
  text,
  linkClassName = 'font-semibold text-fluemark-steel underline decoration-fluemark/60 underline-offset-4 transition-colors hover:text-charcoal hover:decoration-charcoal',
}: RichTextProps) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  MARKDOWN_LINK_REGEX.lastIndex = 0;
  while ((match = MARKDOWN_LINK_REGEX.exec(text)) !== null) {
    const [fullMatch, label, rawHref] = match;
    const matchStart = match.index;

    if (matchStart > lastIndex) {
      parts.push(text.slice(lastIndex, matchStart));
    }

    const href = rawHref.trim();
    if (href.startsWith('/')) {
      parts.push(
        <Link key={`${href}-${matchStart}`} href={href} className={linkClassName}>
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a
          key={`${href}-${matchStart}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {label}
        </a>
      );
    }

    lastIndex = matchStart + fullMatch.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}
