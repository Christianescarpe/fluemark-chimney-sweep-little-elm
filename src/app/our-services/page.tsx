import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { RichText } from '@/components/RichText';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getAllServices, getServicesHubContent, getSiteSettings } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [hub, site] = await Promise.all([getServicesHubContent(), getSiteSettings()]);
  return buildPageMetadata(hub.seo, site);
}

export default async function OurServicesPage() {
  const [hub, site, allServices] = await Promise.all([
    getServicesHubContent(),
    getSiteSettings(),
    getAllServices(),
  ]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our Services', path: '/our-services' },
  ];

  const schema = buildWebPageSchema({
    site,
    title: hub.seo.title,
    description: hub.seo.description,
    canonicalPath: '/our-services',
    breadcrumbs,
  });

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-charcoal py-14 text-pure sm:py-20">
        <div className="container-fluemark max-w-4xl">
          <h1 className="hero-stagger-1 font-heading text-3xl font-extrabold text-pure sm:text-5xl">
            {hub.h1}
          </h1>
          <p className="hero-stagger-2 mt-4 max-w-3xl text-base leading-relaxed text-smoke/95 sm:text-lg">
            {hub.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-pure py-14 sm:py-20">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="max-w-3xl">
            <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
              {hub.introHeading}
            </h2>
            <p className="mt-3 rounded-xl border-l-4 border-fluemark bg-fluemark-tint p-4 text-sm font-medium leading-relaxed text-charcoal sm:text-base">
              <RichText text={hub.introDirectAnswer} />
            </p>
            {hub.introParagraphs.map((p, i) => (
              <p key={i} className="mt-3 text-base leading-relaxed text-charcoal/85">
                <RichText text={p} />
              </p>
            ))}
          </div>

          <div
            data-stagger="scale-up"
            data-stagger-step="65"
            className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {allServices.map((service) => (
              <article
                key={service.slug}
                className="card-fluemark group flex flex-col overflow-hidden"
              >
                <Link
                  href={`/${service.slug}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-charcoal"
                >
                  <Image
                    src={service.heroImage.src}
                    alt={service.heroImage.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-bold text-charcoal">
                    <Link
                      href={`/${service.slug}`}
                      className="transition-colors hover:text-fluemark-steel"
                    >
                      {service.serviceName}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/85">
                    {service.cardSummary}
                  </p>
                  <div className="mt-5 border-t border-smoke/70 pt-4">
                    <Link
                      href={`/${service.slug}`}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fluemark-steel transition-colors hover:text-charcoal"
                    >
                      <span>View {service.shortTitle} Details</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fluemark-tint py-14 sm:py-16">
        <div
          data-reveal="zoom-in"
          className="container-fluemark flex flex-col items-start justify-between gap-6 rounded-3xl border border-smoke bg-pure p-8 shadow-card transition-all duration-300 hover:border-fluemark/65 hover:shadow-elevated sm:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-charcoal sm:text-3xl">
              Not Sure Which Chimney Service You Need?
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-charcoal/85">
              Describe what you are experiencing—smoky draft, damp odors, missing cap, or annual
              cleaning—and our Little Elm team will point you to the right appointment.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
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
