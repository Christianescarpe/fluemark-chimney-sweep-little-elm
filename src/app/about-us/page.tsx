import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { RichText } from '@/components/RichText';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getAboutPageContent, getSiteSettings } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [about, site] = await Promise.all([getAboutPageContent(), getSiteSettings()]);
  return buildPageMetadata(about.seo, site);
}

export default async function AboutUsPage() {
  const [about, site] = await Promise.all([getAboutPageContent(), getSiteSettings()]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
  ];

  const schema = buildWebPageSchema({
    site,
    title: about.seo.title,
    description: about.seo.description,
    canonicalPath: '/about-us',
    breadcrumbs,
  });

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-charcoal py-14 text-pure sm:py-20">
        <div className="container-fluemark max-w-4xl">
          <h1 className="hero-stagger-1 font-heading text-3xl font-extrabold text-pure sm:text-5xl">
            {about.h1}
          </h1>
          <p className="hero-stagger-2 mt-4 max-w-3xl text-base leading-relaxed text-smoke/95 sm:text-lg">
            {about.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-pure py-16 sm:py-24">
        <div className="container-fluemark grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div data-reveal="fade-left" className="lg:col-span-6">
            <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
              {about.missionHeading}
            </h2>
            <p className="mt-4 rounded-xl border-l-4 border-fluemark bg-fluemark-tint p-4 text-sm font-semibold leading-relaxed text-charcoal sm:text-base">
              <RichText text={about.missionDirectAnswer} />
            </p>
            {about.missionParagraphs.map((p, idx) => (
              <p key={idx} className="mt-4 text-base leading-relaxed text-charcoal/90">
                <RichText text={p} />
              </p>
            ))}
          </div>

          <div data-reveal="fade-right" className="lg:col-span-6">
            <div className="media-zoom-frame overflow-hidden rounded-2xl border border-smoke shadow-elevated">
              <div data-parallax-media className="parallax-media-layer">
                <Image
                  src={about.heroImage.src}
                  alt={about.heroImage.alt}
                  width={about.heroImage.width}
                  height={about.heroImage.height}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-smoke-light py-16 sm:py-24">
        <div className="container-fluemark">
          <h2
            data-reveal="fade-up"
            className="font-heading text-2xl font-bold text-charcoal sm:text-3xl"
          >
            {about.standardsHeading}
          </h2>
          <div
            data-stagger="scale-up"
            data-stagger-step="75"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {about.standards.map((std) => (
              <div key={std.title} className="card-fluemark group p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-fluemark-steel transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-bold text-charcoal">{std.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                      {std.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-pure py-16 sm:py-20">
        <div data-reveal="fade-up" className="container-fluemark max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            {about.localFocusHeading}
          </h2>
          {about.localFocusParagraphs.map((p, idx) => (
            <p key={idx} className="mt-4 text-base leading-relaxed text-charcoal/90">
              <RichText text={p} />
            </p>
          ))}
          <p className="mt-5 text-sm leading-relaxed text-charcoal-muted">
            Have questions before scheduling? Browse our{' '}
            <Link
              href="/frequently-asked-questions"
              className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
            >
              frequently asked chimney questions
            </Link>
            , view our{' '}
            <Link
              href="/service-areas"
              className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
            >
              Little Elm and Denton County service areas
            </Link>
            , or reach us via our{' '}
            <Link
              href="/contact-us"
              className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
            >
              Contact Us page
            </Link>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/our-services" className="btn-primary">
              <span>Explore Our 12 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={site.phoneHref} className="btn-secondary-dark">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{site.callNowLabel}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
