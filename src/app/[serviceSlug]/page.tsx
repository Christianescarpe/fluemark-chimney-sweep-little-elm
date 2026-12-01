import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { locationSlugsList } from '@/cms/locationsData';
import { serviceSlugsList } from '@/cms/servicesData';
import { FaqAccordion } from '@/components/FaqAccordion';
import { GoogleMapEmbed } from '@/components/GoogleMapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { LocationPageTemplate } from '@/components/LocationPageTemplate';
import { RichText } from '@/components/RichText';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import {
  getAllLocations,
  getAllServices,
  getLocationBySlug,
  getServiceBySlug,
  getSiteSettings,
} from '@/lib/wordpress';

export const dynamicParams = false;

export async function generateStaticParams() {
  return [...serviceSlugsList, ...locationSlugsList].map((serviceSlug) => ({ serviceSlug }));
}

interface ServicePageProps {
  params: Promise<{ serviceSlug: string }>;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { serviceSlug } = await params;
  const [service, location, site] = await Promise.all([
    getServiceBySlug(serviceSlug),
    getLocationBySlug(serviceSlug),
    getSiteSettings(),
  ]);

  if (service) {
    return buildPageMetadata(
      {
        ...service.seo,
        ogImage: service.heroImage.src,
      },
      site
    );
  }

  if (location) {
    return buildPageMetadata(
      {
        ...location.seo,
        ogImage: location.heroImage.src,
      },
      site
    );
  }

  return { title: 'Page Not Found' };
}

export default async function IndividualServicePage({ params }: ServicePageProps) {
  const { serviceSlug } = await params;
  const [service, location, site, allServices, allLocations] = await Promise.all([
    getServiceBySlug(serviceSlug),
    getLocationBySlug(serviceSlug),
    getSiteSettings(),
    getAllServices(),
    getAllLocations(),
  ]);

  if (location && !service) {
    const locationBreadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas' },
      { name: `Chimney Sweep ${location.cityName}`, path: `/${location.slug}` },
    ];
    const locationSchema = buildWebPageSchema({
      site,
      title: location.seo.title,
      description: location.seo.description,
      canonicalPath: `/${location.slug}`,
      breadcrumbs: locationBreadcrumbs,
      location,
      faqs: location.faqs,
    });

    return (
      <LocationPageTemplate
        location={location}
        site={site}
        allServices={allServices}
        allLocations={allLocations}
        schema={locationSchema}
      />
    );
  }

  if (!service) {
    notFound();
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/our-services' },
    { name: service.serviceName, path: `/${service.slug}` },
  ];

  const schema = buildWebPageSchema({
    site,
    title: service.seo.title,
    description: service.seo.description,
    canonicalPath: `/${service.slug}`,
    breadcrumbs,
    service,
    faqs: service.faqs,
  });

  const primaryInlinePhoto = service.galleryImages?.[0];
  const secondaryInlinePhoto = service.galleryImages?.[1];

  return (
    <>
      <JsonLd data={schema} />

      {/* 1 & 2: Service Hero with SEO H1 & Dedicated Professional Hero Image */}
      <section className="relative overflow-hidden bg-charcoal py-14 text-pure sm:py-20">
        <div className="container-fluemark grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-fluemark/40 bg-charcoal-light px-3.5 py-1 text-xs font-semibold text-fluemark">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Little Elm &amp; Denton County, TX</span>
            </div>
            <h1 className="hero-stagger-2 mt-4 font-heading text-3xl font-extrabold leading-tight text-pure sm:text-4xl lg:text-5xl">
              {service.h1}
            </h1>
            <p className="hero-stagger-3 mt-4 max-w-2xl text-base leading-relaxed text-smoke/95 sm:text-lg">
              {service.heroSubtitle}
            </p>
            <div className="hero-stagger-4 mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a href={site.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call for Free Estimate: {site.phoneDisplay}</span>
              </a>
              <Link href="/contact-us" className="btn-secondary-light">
                <span>Contact &amp; Map</span>
                <ArrowRight className="h-4 w-4 text-fluemark" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hero-media-enter lg:col-span-5">
            <div className="media-zoom-frame overflow-hidden rounded-2xl border border-pure/15 bg-charcoal-light shadow-elevated">
              <div data-parallax-media className="parallax-media-layer">
                <Image
                  src={service.heroImage.src}
                  alt={service.heroImage.alt}
                  width={service.heroImage.width}
                  height={service.heroImage.height}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="aspect-[16/9] h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Direct Estimate & Map Sidebar */}
      <section className="bg-pure py-14 sm:py-20">
        <div className="container-fluemark grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7 xl:col-span-8">
            {/* 3: Unique Introduction */}
            <div data-reveal="fade-up" className="space-y-4">
              {service.introduction.map((para, idx) => (
                <p key={idx} className="text-base leading-relaxed text-charcoal/90 sm:text-lg">
                  <RichText text={para} />
                </p>
              ))}
            </div>

            {/* 4: Detailed Service Explanation (Question-Led H2 + Direct Answer + Subheadings) */}
            <div
              data-reveal="fade-up"
              className="rounded-2xl border border-smoke bg-fluemark-tint/55 p-6 sm:p-8"
            >
              <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                {service.detailedExplanation.heading}
              </h2>
              <p className="mt-4 rounded-xl border-l-4 border-fluemark bg-pure p-4 text-sm font-semibold leading-relaxed text-charcoal shadow-sm sm:text-base">
                <RichText text={service.detailedExplanation.directAnswer} />
              </p>
              {service.detailedExplanation.paragraphs.map((para, idx) => (
                <p key={idx} className="mt-4 text-base leading-relaxed text-charcoal/90">
                  <RichText text={para} />
                </p>
              ))}

              {service.detailedExplanation.subheadings && (
                <div
                  data-stagger="scale-up"
                  data-stagger-step="70"
                  className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {service.detailedExplanation.subheadings.map((sub) => (
                    <div
                      key={sub.heading}
                      className="rounded-xl border border-smoke bg-pure p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-fluemark/65 hover:shadow-card"
                    >
                      <h3 className="font-heading text-base font-bold text-charcoal">
                        {sub.heading}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                        <RichText text={sub.content} />
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* In-Body Editorial Photo Feature #1 */}
            {primaryInlinePhoto && (
              <figure
                data-reveal="zoom-in"
                className="media-zoom-frame overflow-hidden rounded-2xl border border-smoke bg-pure shadow-elevated"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                  <div data-parallax-media className="parallax-media-layer absolute inset-0">
                    <Image
                      src={primaryInlinePhoto.src}
                      alt={primaryInlinePhoto.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-charcoal/90 px-3.5 py-1.5 font-heading text-xs font-bold text-pure backdrop-blur-sm">
                    <Camera className="h-3.5 w-3.5 text-fluemark" aria-hidden="true" />
                    <span>{primaryInlinePhoto.badge}</span>
                  </div>
                </div>
                <figcaption className="relative z-10 border-t border-smoke bg-fluemark-tint/60 px-6 py-4 text-sm leading-relaxed text-charcoal">
                  {primaryInlinePhoto.caption}
                </figcaption>
              </figure>
            )}

            {/* 5: Common Chimney Problems Related to the Service */}
            <div>
              <div data-reveal="fade-up">
                <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                  {service.commonProblemsHeading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  {service.commonProblemsIntro}
                </p>
              </div>
              <div
                data-stagger="fade-up"
                data-stagger-step="70"
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {service.commonProblems.map((problem) => (
                  <div
                    key={problem.title}
                    className="group rounded-2xl border border-smoke bg-smoke-light/65 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-fluemark/65 hover:bg-pure hover:shadow-card"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-fluemark-steel transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-heading text-base font-bold text-charcoal">
                          {problem.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                          {problem.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6: Benefits of Professional Service */}
            <div>
              <div data-reveal="fade-up">
                <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                  {service.benefitsHeading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  {service.benefitsIntro}
                </p>
              </div>
              <div
                data-stagger="scale-up"
                data-stagger-step="70"
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {service.benefits.map((benefit) => (
                  <div key={benefit.title} className="card-fluemark group p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-fluemark-steel transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-heading text-base font-bold text-charcoal">
                          {benefit.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7: Explanation of the Service Process */}
            <div data-reveal="fade-up" className="rounded-2xl bg-charcoal p-6 text-pure sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fluemark">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>Step-by-Step Execution</span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold text-pure sm:text-3xl">
                {service.processHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-smoke/90">{service.processIntro}</p>
              <div
                data-stagger="fade-up"
                data-stagger-step="75"
                className="mt-6 space-y-4"
              >
                {service.processSteps.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="group flex items-start gap-4 rounded-xl border border-pure/10 bg-charcoal-light p-4 transition-all duration-300 hover:border-fluemark/50 hover:bg-charcoal-light/90"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-fluemark font-heading text-sm font-extrabold text-pure transition-transform duration-300 group-hover:scale-110">
                      0{step.stepNumber}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-pure">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-smoke/85">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* In-Body Editorial Photo Feature #2 */}
            {secondaryInlinePhoto && (
              <figure
                data-reveal="zoom-in"
                className="media-zoom-frame overflow-hidden rounded-2xl border border-smoke bg-pure shadow-elevated"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                  <div data-parallax-media className="parallax-media-layer absolute inset-0">
                    <Image
                      src={secondaryInlinePhoto.src}
                      alt={secondaryInlinePhoto.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-charcoal/90 px-3.5 py-1.5 font-heading text-xs font-bold text-pure backdrop-blur-sm">
                    <Camera className="h-3.5 w-3.5 text-fluemark" aria-hidden="true" />
                    <span>{secondaryInlinePhoto.badge}</span>
                  </div>
                </div>
                <figcaption className="relative z-10 border-t border-smoke bg-smoke-light px-6 py-4 text-sm leading-relaxed text-charcoal">
                  {secondaryInlinePhoto.caption}
                </figcaption>
              </figure>
            )}

            {/* 8: Why Homeowners in Little Elm Should Consider the Service */}
            <div
              data-reveal="fade-up"
              className="rounded-2xl border border-smoke bg-smoke-light/70 p-6 sm:p-8"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fluemark-steel">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Local Denton County Insight</span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                {service.localConsiderationHeading}
              </h2>
              <p className="mt-3 font-medium leading-relaxed text-charcoal">
                <RichText text={service.localConsiderationDirectAnswer} />
              </p>
              {service.localConsiderationParagraphs.map((para, idx) => (
                <p key={idx} className="mt-3.5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                  <RichText text={para} />
                </p>
              ))}
              <p className="mt-4 text-sm text-charcoal-muted">
                Ready to discuss your home’s chimney? Visit our{' '}
                <Link
                  href="/contact-us"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  Little Elm contact and service map page
                </Link>
                , review common homeowner questions on our{' '}
                <Link
                  href="/frequently-asked-questions"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  chimney care FAQ page
                </Link>
                , or explore our{' '}
                <Link
                  href="/service-areas"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  Denton County service area coverage
                </Link>
                .
              </p>
            </div>

            {/* 9: Related Services With Visual Photo Cards & Contextual Internal Links */}
            <div>
              <h2 data-reveal="fade-up" className="font-heading text-2xl font-bold text-charcoal">
                Related Chimney &amp; Fireplace Services
              </h2>
              <div
                data-stagger="scale-up"
                data-stagger-step="75"
                className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {service.relatedServiceSlugs.map((rel) => {
                  const relService = allServices.find((s) => s.slug === rel.slug);
                  return (
                    <div
                      key={rel.slug}
                      className="card-fluemark group flex flex-col overflow-hidden"
                    >
                      {relService && (
                        <Link
                          href={`/${rel.slug}`}
                          className="relative block aspect-[16/10] w-full overflow-hidden bg-charcoal"
                        >
                          <Image
                            src={relService.heroImage.src}
                            alt={relService.heroImage.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 22vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                          />
                        </Link>
                      )}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <p className="text-xs leading-relaxed text-charcoal-muted">{rel.reason}</p>
                        <Link
                          href={`/${rel.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fluemark-steel transition-colors hover:text-charcoal"
                        >
                          <span className="capitalize">{rel.anchorText}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 10: Service-Specific FAQs (4+ Unique Questions) */}
            <div>
              <h2
                data-reveal="fade-up"
                className="font-heading text-2xl font-bold text-charcoal sm:text-3xl"
              >
                Frequently Asked Questions About {service.shortTitle}
              </h2>
              <div className="mt-6">
                <FaqAccordion items={service.faqs} />
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Direct Call Estimate & Google Map Card */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
            <div
              data-reveal="fade-right"
              className="rounded-2xl bg-charcoal p-6 text-pure shadow-elevated sm:p-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-charcoal-light px-3 py-1 text-xs font-semibold text-fluemark">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{site.businessHours}</span>
              </div>
              <h2 className="mt-4 font-heading text-2xl font-bold text-pure">
                Call for a Free {service.shortTitle} Estimate
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-smoke/90">
                Speak directly with our Little Elm team to discuss your fireplace or chimney needs
                and arrange a convenient residential appointment window.
              </p>

              <a href={site.phoneHref} className="btn-primary mt-6 w-full text-base">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{site.phoneDisplay}</span>
              </a>

              <div className="mt-6 border-t border-pure/12 pt-5">
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-fluemark">
                  Helpful Details When You Call
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-smoke/90">
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fluemark"
                      aria-hidden="true"
                    />
                    <span>Neighborhood in Little Elm or Denton County</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fluemark"
                      aria-hidden="true"
                    />
                    <span>Wood-burning hearth, vented gas logs, or wood stove</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fluemark"
                      aria-hidden="true"
                    />
                    <span>Any smoke, odor, cap, or storm-leak symptoms noticed</span>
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
                  <span>View Fluemark on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div data-reveal="zoom-in">
              <GoogleMapEmbed
                embedUrl={site.mapEmbedUrl}
                externalUrl={site.mapExternalUrl}
                businessName={site.businessName}
                heightClass="h-[260px]"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* 11: Strong Bottom Contact CTA */}
      <section className="bg-fluemark-tint py-14 sm:py-16">
        <div className="container-fluemark">
          <div
            data-reveal="zoom-in"
            className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-smoke bg-pure p-8 shadow-card transition-all duration-300 hover:border-fluemark/65 hover:shadow-elevated lg:flex-row lg:items-center lg:p-12"
          >
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-extrabold text-charcoal sm:text-3xl">
                {service.ctaHeading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-charcoal/85">{service.ctaText}</p>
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
