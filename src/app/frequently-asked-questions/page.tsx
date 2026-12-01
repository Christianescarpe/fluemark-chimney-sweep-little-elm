import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getFaqHubContent, getSiteSettings } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [faqHub, site] = await Promise.all([getFaqHubContent(), getSiteSettings()]);
  return buildPageMetadata(faqHub.seo, site);
}

export default async function FrequentlyAskedQuestionsPage() {
  const [faqHub, site] = await Promise.all([getFaqHubContent(), getSiteSettings()]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Frequently Asked Questions', path: '/frequently-asked-questions' },
  ];

  const flattenedFaqs = faqHub.categories.flatMap((c) => c.items);

  const schema = buildWebPageSchema({
    site,
    title: faqHub.seo.title,
    description: faqHub.seo.description,
    canonicalPath: '/frequently-asked-questions',
    breadcrumbs,
    faqs: flattenedFaqs,
  });

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-charcoal py-14 text-pure sm:py-20">
        <div className="container-fluemark max-w-4xl">
          <h1 className="hero-stagger-1 font-heading text-3xl font-extrabold text-pure sm:text-5xl">
            {faqHub.h1}
          </h1>
          <p className="hero-stagger-2 mt-4 max-w-3xl text-base leading-relaxed text-smoke/95 sm:text-lg">
            {faqHub.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-pure py-16 sm:py-20">
        <div className="container-fluemark max-w-4xl space-y-14">
          {faqHub.categories.map((category) => (
            <div key={category.categoryTitle}>
              <div data-reveal="fade-up" className="mb-6 border-b border-smoke pb-4">
                <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                  {category.categoryTitle}
                </h2>
                <p className="mt-1.5 text-sm text-charcoal-muted">{category.categorySummary}</p>
              </div>
              <FaqAccordion items={category.items} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-fluemark-tint py-14 sm:py-16">
        <div
          data-reveal="zoom-in"
          className="container-fluemark max-w-4xl rounded-3xl border border-smoke bg-pure p-8 text-center shadow-card transition-all duration-300 hover:border-fluemark/65 hover:shadow-elevated sm:p-12"
        >
          <h2 className="font-heading text-2xl font-extrabold text-charcoal sm:text-3xl">
            Have a Question Specific to Your Fireplace or Chimney?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-charcoal/85">
            Reach out to Fluemark Chimney Sweep Little Elm for clear, practical answers and
            convenient residential scheduling.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{site.callNowLabel}</span>
            </a>
            <Link href="/contact-us" className="btn-secondary-dark">
              <span>Contact &amp; Service Map</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
