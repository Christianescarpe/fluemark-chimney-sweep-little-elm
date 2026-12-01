import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Wrench,
} from 'lucide-react';
import { LocationPageData, ServicePageData, SiteSettings } from '@/cms/types';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FaqAccordion } from '@/components/FaqAccordion';
import { GoogleMapEmbed } from '@/components/GoogleMapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { RichText } from '@/components/RichText';

interface LocationPageTemplateProps {
  location: LocationPageData;
  site: SiteSettings;
  allServices: ServicePageData[];
  allLocations: LocationPageData[];
  schema: Record<string, unknown>;
}

export function LocationPageTemplate({
  location,
  site,
  allServices,
  allLocations,
  schema,
}: LocationPageTemplateProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: `Chimney Sweep ${location.cityName}`, path: `/${location.slug}` },
  ];

  const cityMapEmbedUrl = `https://www.google.com/maps?q=${location.mapQueryCoords}&z=12&output=embed`;

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-charcoal py-14 text-pure sm:py-20">
        <div className="container-fluemark grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-7">
            <Breadcrumbs items={breadcrumbs} lightText />
            <div className="inline-flex items-center gap-2 rounded-full border border-fluemark/40 bg-charcoal-light px-3.5 py-1 text-xs font-semibold text-fluemark">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {location.cityName} • {location.countyName}
              </span>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-pure sm:text-4xl lg:text-5xl">
              {location.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-smoke/95 sm:text-lg">
              {location.heroSubtitle}
            </p>
            <p className="mt-3 text-xs font-medium text-fluemark">{location.distanceNote}</p>

            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a href={site.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call for Free Estimate: {site.phoneDisplay}</span>
              </a>
              <Link href="/our-services" className="btn-secondary-light">
                <span>Browse All 12 Services</span>
                <ArrowRight className="h-4 w-4 text-fluemark" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-pure/15 bg-charcoal-light shadow-elevated">
              <Image
                src={location.heroImage.src}
                alt={location.heroImage.alt}
                width={location.heroImage.width}
                height={location.heroImage.height}
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[16/9] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Local Dispatch Sidebar */}
      <section className="bg-pure py-14 sm:py-20">
        <div className="container-fluemark grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7 xl:col-span-8">
            {/* Introduction */}
            <div className="space-y-4">
              {location.introduction.map((para, idx) => (
                <p key={idx} className="text-base leading-relaxed text-charcoal/90 sm:text-lg">
                  <RichText text={para} />
                </p>
              ))}
            </div>

            {/* Question-Led Local Overview (GEO Block) */}
            <div className="rounded-2xl border border-smoke bg-fluemark-tint/55 p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                {location.localOverviewHeading}
              </h2>
              <p className="mt-4 rounded-xl border-l-4 border-fluemark bg-pure p-4 text-sm font-semibold leading-relaxed text-charcoal shadow-sm sm:text-base">
                <RichText text={location.localOverviewDirectAnswer} />
              </p>
              {location.localOverviewParagraphs.map((para, idx) => (
                <p key={idx} className="mt-4 text-base leading-relaxed text-charcoal/90">
                  <RichText text={para} />
                </p>
              ))}
            </div>

            {/* In-Body Editorial Photo Feature */}
            <figure className="overflow-hidden rounded-2xl border border-smoke bg-pure shadow-elevated">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                <Image
                  src={location.featurePhoto.src}
                  alt={location.featurePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-charcoal/90 px-3.5 py-1.5 font-heading text-xs font-bold text-pure backdrop-blur-sm">
                  <Camera className="h-3.5 w-3.5 text-fluemark" aria-hidden="true" />
                  <span>{location.featurePhoto.badge}</span>
                </div>
              </div>
              <figcaption className="border-t border-smoke bg-fluemark-tint/60 px-6 py-4 text-sm leading-relaxed text-charcoal">
                {location.featurePhoto.caption}
              </figcaption>
            </figure>

            {/* Local Chimney Challenges */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                {location.localChallengesHeading}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {location.localChallenges.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-smoke bg-smoke-light/65 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-fluemark-steel"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-heading text-base font-bold text-charcoal">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chimney Services Available in [City] (Visual Service Cards) */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fluemark-steel">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>On-Site Residential Services</span>
              </div>
              <h2 className="mt-1.5 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                Chimney &amp; Fireplace Services Available in {location.cityName}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {location.featuredServices.map((fs) => {
                  const svc = allServices.find((s) => s.slug === fs.serviceSlug);
                  if (!svc) return null;
                  return (
                    <article key={fs.serviceSlug} className="card-fluemark flex flex-col overflow-hidden">
                      <Link
                        href={`/${svc.slug}`}
                        className="relative block aspect-[16/9] w-full overflow-hidden bg-charcoal"
                      >
                        <Image
                          src={svc.heroImage.src}
                          alt={svc.heroImage.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="font-heading text-lg font-bold text-charcoal">
                            <Link
                              href={`/${svc.slug}`}
                              className="transition-colors hover:text-fluemark-steel"
                            >
                              {svc.shortTitle}
                            </Link>
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                            {fs.localNote}
                          </p>
                        </div>
                        <Link
                          href={`/${svc.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fluemark-steel hover:text-charcoal"
                        >
                          <span>Explore {svc.shortTitle}</span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Neighborhoods & Corridors Served */}
            <div className="rounded-2xl bg-charcoal p-6 text-pure sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-pure sm:text-3xl">
                {location.neighborhoodsHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-smoke/90">
                {location.neighborhoodsIntro}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {location.neighborhoods.map((nb) => (
                  <li
                    key={nb}
                    className="flex items-center gap-2.5 rounded-xl border border-pure/12 bg-charcoal-light px-4 py-2.5 text-sm font-medium text-pure"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                    <span>{nb}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nearby Service Areas Internal Links */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-charcoal">
                Nearby Denton &amp; Collin County Communities We Also Serve
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {location.nearbyLocationSlugs.map((nearSlug) => {
                  const nearLoc = allLocations.find((l) => l.slug === nearSlug);
                  if (!nearLoc) return null;
                  return (
                    <Link
                      key={nearSlug}
                      href={`/${nearLoc.slug}`}
                      className="card-fluemark flex flex-col justify-between p-5"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 font-heading text-base font-bold text-charcoal">
                          <MapPin className="h-4 w-4 text-fluemark-steel" aria-hidden="true" />
                          <span>{nearLoc.cityName}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                          {nearLoc.distanceNote}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 font-heading text-xs font-bold text-fluemark-steel">
                        <span>Chimney Sweep {nearLoc.cityName}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-charcoal-muted">
                Based in Little Elm, TX — view our primary{' '}
                <Link
                  href="/chimney-sweep-little-elm-tx"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  Chimney Sweep Little Elm, TX
                </Link>{' '}
                page, learn more{' '}
                <Link
                  href="/about-us"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  about our residential chimney team
                </Link>
                , or see our{' '}
                <Link
                  href="/contact-us"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  Little Elm contact and dispatch map
                </Link>
                .
              </p>
            </div>

            {/* City-Specific FAQs */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                Frequently Asked Questions — {location.cityName} Chimney Care
              </h2>
              <div className="mt-6">
                <FaqAccordion items={location.faqs} />
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Call Card & Local Map */}
          <aside className="space-y-6 lg:sticky lg:top-32 lg:col-span-5 xl:col-span-4">
            <div className="rounded-2xl bg-charcoal p-6 text-pure shadow-elevated sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-charcoal-light px-3 py-1 text-xs font-semibold text-fluemark">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{site.businessHours}</span>
              </div>
              <h2 className="mt-4 font-heading text-2xl font-bold text-pure">
                Book Chimney Service in {location.cityName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-smoke/90">
                Call Fluemark Chimney Sweep Little Elm directly to discuss your {location.cityName}{' '}
                property and schedule a convenient appointment window.
              </p>

              <a href={site.phoneHref} className="btn-primary mt-6 w-full text-base">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{site.phoneDisplay}</span>
              </a>

              <div className="mt-6 border-t border-pure/12 pt-5">
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-fluemark">
                  Why {location.cityName} Homeowners Call Fluemark
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-smoke/90">
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fluemark"
                      aria-hidden="true"
                    />
                    <span>Sealed HEPA dust containment on every visit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fluemark"
                      aria-hidden="true"
                    />
                    <span>Masonry, zero-clearance prefab &amp; wood stove care</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fluemark"
                      aria-hidden="true"
                    />
                    <span>Fast dispatch from neighboring Little Elm, TX</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 border-t border-pure/12 pt-4">
                <a
                  href={site.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-fluemark transition-colors hover:text-pure"
                >
                  <span>View Fluemark Official Google Listing</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <GoogleMapEmbed
              embedUrl={cityMapEmbedUrl}
              externalUrl={site.mapExternalUrl}
              businessName={`${location.cityName} Service Area`}
              heightClass="h-[260px]"
            />
          </aside>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-fluemark-tint py-14 sm:py-16">
        <div className="container-fluemark">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-smoke bg-pure p-8 shadow-card lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-extrabold text-charcoal sm:text-3xl">
                {location.ctaHeading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-charcoal/85">{location.ctaText}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={site.phoneHref} className="btn-primary whitespace-nowrap">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{site.callNowLabel}</span>
              </a>
              <Link href="/contact-us" className="btn-secondary-dark whitespace-nowrap">
                <span>Contact &amp; Map</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
