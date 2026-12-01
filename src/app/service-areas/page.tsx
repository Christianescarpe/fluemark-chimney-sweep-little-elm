import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CloudRain, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { GoogleMapEmbed } from '@/components/GoogleMapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getAllServices, getServiceAreasContent, getSiteSettings } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [areas, site] = await Promise.all([getServiceAreasContent(), getSiteSettings()]);
  return buildPageMetadata(areas.seo, site);
}

export default async function ServiceAreasPage() {
  const [areas, site, allServices] = await Promise.all([
    getServiceAreasContent(),
    getSiteSettings(),
    getAllServices(),
  ]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
  ];

  const schema = buildWebPageSchema({
    site,
    title: areas.seo.title,
    description: areas.seo.description,
    canonicalPath: '/service-areas',
    breadcrumbs,
  });

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-charcoal py-14 text-pure sm:py-20">
        <div className="container-fluemark max-w-4xl">
          <Breadcrumbs items={breadcrumbs} lightText />
          <h1 className="font-heading text-3xl font-extrabold text-pure sm:text-5xl">{areas.h1}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-smoke/95 sm:text-lg">
            {areas.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-pure py-16 sm:py-20">
        <div className="container-fluemark">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                {areas.primaryAreaHeading}
              </h2>
              <p className="mt-4 rounded-xl border-l-4 border-fluemark bg-fluemark-tint p-4 text-sm font-semibold leading-relaxed text-charcoal sm:text-base">
                {areas.primaryAreaDirectAnswer}
              </p>
              {areas.primaryAreaParagraphs.map((p, idx) => (
                <p key={idx} className="mt-4 text-base leading-relaxed text-charcoal/90">
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6">
              <GoogleMapEmbed
                embedUrl={site.mapEmbedUrl}
                externalUrl={site.mapExternalUrl}
                businessName={site.businessName}
                heightClass="h-[340px] sm:h-[380px]"
              />
            </div>
          </div>

          <h2 className="mt-14 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            Little Elm &amp; Neighboring Communities We Serve
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.nearbyCommunities.map((comm) => (
              <Link
                key={comm.name}
                href={comm.slug ? `/${comm.slug}` : '/contact-us'}
                className="card-fluemark group flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 shrink-0 text-fluemark-steel" aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-charcoal group-hover:text-fluemark-steel">
                      {comm.name}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/85">{comm.note}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 border-t border-smoke/70 pt-3.5 font-heading text-xs font-bold text-fluemark-steel group-hover:text-charcoal">
                  <span>View Local Chimney Services</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-smoke-light py-16 sm:py-20">
        <div className="container-fluemark">
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            {areas.climateHeading}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {areas.climatePoints.map((pt) => (
              <div key={pt.title} className="rounded-2xl border border-smoke bg-pure p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <CloudRain
                    className="mt-0.5 h-5 w-5 shrink-0 text-fluemark-steel"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-bold text-charcoal">{pt.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                      {pt.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-smoke bg-pure p-7">
            <h3 className="font-heading text-xl font-bold text-charcoal">
              On-Site Services Available Across All Listed Communities
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {allServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.slug}`}
                  className="inline-flex items-center justify-between rounded-xl border border-smoke/80 bg-fluemark-tint/45 px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-fluemark hover:bg-fluemark-tint"
                >
                  <span>{s.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-fluemark-steel" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-14 text-pure sm:py-16">
        <div className="container-fluemark flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-pure sm:text-3xl">
              Book an On-Site Chimney Visit in Little Elm or Denton County
            </h2>
            <p className="mt-2 text-base text-smoke/90">
              Reach out with your neighborhood and service request to arrange a convenient
              appointment window.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{site.callNowLabel}</span>
            </a>
            <Link href="/contact-us" className="btn-secondary-light">
              <span>Contact &amp; Map</span>
              <ArrowRight className="h-4 w-4 text-fluemark" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
