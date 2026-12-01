import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { StickyMobileCallBar } from '@/components/StickyMobileCallBar';
import { getSiteSettings } from '@/lib/wordpress';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-outfit',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-plus-jakarta',
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return {
    metadataBase: new URL(site.siteUrl),
    title: {
      default: 'Chimney Sweep Little Elm TX | Fluemark Chimney Cleaning & Repair',
      template: '%s',
    },
    description: site.tagline,
    applicationName: site.businessName,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSiteSettings();

  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-charcoal focus:px-4 focus:py-2.5 focus:font-heading focus:text-sm focus:font-bold focus:text-pure"
        >
          Skip to main content
        </a>
        <Header site={site} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer site={site} />
        <StickyMobileCallBar site={site} />
      </body>
    </html>
  );
}
