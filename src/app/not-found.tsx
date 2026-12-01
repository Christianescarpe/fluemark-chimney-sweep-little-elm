import Link from 'next/link';
import { ArrowLeft, Compass, Wrench } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-fluemark-tint py-20 sm:py-28">
      <div className="container-fluemark max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-charcoal text-fluemark">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="font-heading text-sm font-bold uppercase tracking-wider text-fluemark-steel">
          Error 404 — Page Not Found
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-charcoal sm:text-4xl">
          We Could Not Find That Page
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
          The URL you visited may have moved or no longer exists. Explore our Little Elm chimney
          services below or return to the homepage.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Link href="/" className="btn-primary w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
          <Link href="/our-services" className="btn-secondary-dark w-full sm:w-auto">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>Browse Chimney Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
