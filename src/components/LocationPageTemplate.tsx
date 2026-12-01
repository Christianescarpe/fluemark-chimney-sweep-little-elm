import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Hammer,
  HeartHandshake,
  MapPin,
  MessageSquareText,
  Phone,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import { LocationPageData, ServicePageData, SiteSettings } from '@/cms/types';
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
  const cityMapEmbedUrl = `https://www.google.com/maps?q=${location.mapQueryCoords}&z=12&output=embed`;
  const shortCity = location.cityName.replace(/,\s*TX$/i, '');

  const whyChoosePillars = [
    {
      title: 'Attention to Detail',
      description: `Every ${shortCity} appointment covers smoke shelves, angled smoke-chamber ledges, damper tracks, termination screens, and exterior weather seams.`,
      Icon: SearchCheck,
    },
    {
      title: 'Dust-Contained HEPA Sweeping',
      description: `Clean drop cloths and sealed commercial HEPA filtration keep soot and ash completely out of your ${shortCity} living room.`,
      Icon: ShieldCheck,
    },
    {
      title: 'Customer-Focused Service',
      description: `Respectful floor-to-hearth protection, punctual arrival windows, and tidy workspaces tailored to ${location.cityName} residences.`,
      Icon: HeartHandshake,
    },
    {
      title: 'Clear Visual Communication',
      description:
        'Plain-language findings that separate routine seasonal upkeep from active roofline leaks or liner safety repairs.',
      Icon: MessageSquareText,
    },
    {
      title: 'Prompt Local Dispatch',
      description: `${location.distanceNote}—making residential scheduling fast and convenient ahead of North Texas cold fronts.`,
      Icon: CalendarCheck2,
    },
    {
      title: 'Durable Weatherproofing',
      description:
        'Stainless steel caps, recessed counter-flashing, and breathable siloxane treatments engineered for Denton and Collin County storms.',
      Icon: Hammer,
    },
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Contact Fluemark',
      description: `Call Fluemark Chimney Sweep directly at ${site.phoneDisplay} to connect with our local team about your ${location.cityName} property.`,
    },
    {
      number: '02',
      title: 'Discuss Your Chimney Needs',
      description:
        'Share your fireplace or stove type, any smoke, odor, or leak symptoms noticed, and what service you have in mind.',
    },
    {
      number: '03',
      title: 'Schedule Your Appointment',
      description: `Select a convenient on-site ${shortCity} appointment window along with simple prep tips (such as letting ashes cool 24–48 hours beforehand).`,
    },
    {
      number: '04',
      title: 'Receive Clean, Thorough Service',
      description:
        'Our technician arrives with full hearth containment, completes your sweeping, inspection, or repair with care, and reviews clear findings with you.',
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* Section 2: Full-Bleed Hero Section (Matching Homepage Hero Design) */}
      <section className="relative overflow-hidden bg-charcoal text-pure">
        <div className="absolute inset-0 overflow-hidden">
          <div data-parallax-hero className="parallax-hero-layer absolute inset-0">
            <Image
              src={location.heroImage.src}
              alt={location.heroImage.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-35"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-fluemark-steel/55"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-charcoal/70 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="container-fluemark relative z-10 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <div className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-fluemark/45 bg-charcoal-light/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-smoke backdrop-blur-sm sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-fluemark" aria-hidden="true" />
              <span>
                {location.cityName} • {location.countyName} ({location.distanceNote})
              </span>
            </div>

            <h1 className="hero-stagger-2 mt-6 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-pure sm:text-5xl lg:text-6xl">
              {location.h1}
            </h1>

            <p className="hero-stagger-3 mt-6 max-w-2xl text-base leading-relaxed text-smoke/95 sm:text-lg">
              {location.heroSubtitle}
            </p>

            <div className="hero-stagger-4 mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a href={site.phoneHref} className="btn-primary text-base">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Request a Free Estimate</span>
              </a>
              <Link href="/contact-us" className="btn-secondary-light text-base">
                <span>Contact &amp; Service Map</span>
                <ArrowRight className="h-4 w-4 text-fluemark" aria-hidden="true" />
              </Link>
            </div>

            <ul className="hero-stagger-5 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-pure/15 pt-6 text-sm text-smoke">
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                <span>Dust-Contained HEPA Sweeping</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                <span>Masonry, Prefab &amp; Wood Stoves</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                <span>Fast Dispatch to {shortCity}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Two-Column Introduction (Matching Homepage Introduction Design) */}
      <section className="bg-pure py-16 sm:py-24">
        <div className="container-fluemark grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div data-reveal="fade-left" className="lg:col-span-6">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              Local Residential Hearth Care in {location.cityName}
            </p>
            <h2 className="mt-2.5 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              {location.localOverviewHeading}
            </h2>
            <p className="mt-4 rounded-xl border-l-4 border-fluemark bg-fluemark-tint p-4 text-sm font-medium leading-relaxed text-charcoal sm:text-base">
              <RichText text={location.localOverviewDirectAnswer} />
            </p>

            {location.introduction.map((para, i) => (
              <p key={`intro-${i}`} className="mt-4 text-base leading-relaxed text-charcoal/90">
                <RichText text={para} />
              </p>
            ))}

            {location.localOverviewParagraphs.map((para, i) => (
              <p key={`ov-${i}`} className="mt-4 text-base leading-relaxed text-charcoal/90">
                <RichText text={para} />
              </p>
            ))}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/about-us" className="btn-secondary-dark !px-5 !py-2.5 text-sm">
                About Fluemark Chimney Sweep
              </Link>
              <Link
                href="/chimney-sweep-little-elm-tx"
                className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-fluemark-steel underline-offset-4 hover:underline"
              >
                <span>Primary Little Elm, TX Chimney Sweep Hub</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div data-reveal="fade-right" className="lg:col-span-6">
            <figure className="media-zoom-frame overflow-hidden rounded-2xl border border-smoke bg-smoke-light shadow-elevated">
              <div className="overflow-hidden">
                <div data-parallax-media className="parallax-media-layer">
                  <Image
                    src={location.featurePhoto.src}
                    alt={location.featurePhoto.alt}
                    width={location.featurePhoto.width}
                    height={location.featurePhoto.height}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
              <figcaption className="relative z-10 border-t border-smoke bg-pure px-6 py-4 text-sm leading-relaxed text-charcoal/90">
                <span className="mr-2 inline-block rounded-md bg-fluemark-tint px-2.5 py-0.5 font-heading text-xs font-bold text-fluemark-steel">
                  {location.featurePhoto.badge}
                </span>
                {location.featurePhoto.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Section 4: Our Services 3-Column Card Grid (Matching Homepage Services Section) */}
      <section className="bg-smoke-light py-16 sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              Complete Chimney &amp; Hearth Solutions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              Chimney &amp; Fireplace Services in {location.cityName}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              From dust-contained flue sweeping and creosote removal to stainless chimney caps and
              roofline flashing repairs, explore our core residential services dispatched directly
              to {location.cityName}.
            </p>
          </div>

          <div
            data-stagger="scale-up"
            data-stagger-step="75"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {location.featuredServices.map((fs) => {
              const service = allServices.find((s) => s.slug === fs.serviceSlug);
              if (!service) return null;
              return (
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
                        {service.shortTitle}
                      </Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/85">
                      {fs.localNote}
                    </p>
                    <div className="mt-5 border-t border-smoke/70 pt-4">
                      <Link
                        href={`/${service.slug}`}
                        className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fluemark-steel transition-colors hover:text-charcoal"
                      >
                        <span>Explore {service.shortTitle} Details</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div data-reveal="fade-up" className="mt-10 text-center">
            <Link href="/our-services" className="btn-secondary-dark text-sm">
              <span>Explore All 12 Chimney Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Fluemark? 6-Card Pillar Grid (Matching Homepage Section 5) */}
      <section className="bg-pure py-16 sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              The Fluemark Standard
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              Why {shortCity} Homeowners Choose Fluemark Chimney Sweep
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Every residential visit in {location.cityName} is built around clean living-room
              containment, clear communication, and durable materials suited for North Texas
              weather.
            </p>
          </div>

          <div
            data-stagger="fade-up"
            data-stagger-step="65"
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {whyChoosePillars.map(({ title, description, Icon }) => (
              <div key={title} className="pillar-card">
                <div className="pillar-icon">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-charcoal">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/85">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Local Chimney Challenges Educational Section (Matching Homepage Section 6) */}
      <section className="bg-fluemark-tint py-16 sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              Local {location.countyName} Chimney Insight
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              {location.localChallengesHeading}
            </h2>
            <p className="mt-4 rounded-xl border border-fluemark/45 bg-pure p-5 text-base font-medium leading-relaxed text-charcoal shadow-sm">
              Homeowners across {location.cityName} contend with sharp North Texas winter cold
              fronts, spring hail and wind squalls, expansive clay soils, and active neighborhood
              wildlife—each placing distinct wear on residential flues, caps, crowns, and flashing.
            </p>
          </div>

          <div
            data-stagger="fade-up"
            data-stagger-step="90"
            className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {location.localChallenges.map((challenge) => (
              <div
                key={challenge.title}
                className="rounded-2xl border border-smoke bg-pure p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-fluemark/65 hover:shadow-elevated"
              >
                <h3 className="font-heading text-xl font-bold text-charcoal">{challenge.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>

          <div data-reveal="fade-in" className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold">
            <Link
              href="/chimney-inspection-little-elm-tx"
              className="group inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-fluemark-steel"
            >
              <span>Learn about interior camera &amp; rooftop chimney inspections</span>
              <ArrowRight
                className="h-4 w-4 text-fluemark-steel transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/chimney-maintenance-little-elm-tx"
              className="group inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-fluemark-steel"
            >
              <span>Explore seasonal preventative chimney maintenance</span>
              <ArrowRight
                className="h-4 w-4 text-fluemark-steel transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: How Our Process Works 4-Step Dark Section (Matching Homepage Section 7) */}
      <section className="bg-charcoal py-16 text-pure sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark">
              Simple, Transparent Workflow
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-pure sm:text-4xl">
              How Our Process Works in {location.cityName}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-smoke/90">
              Booking residential chimney sweeping, inspection, or repair in {shortCity} is
              straightforward from your first call to final walkthrough.
            </p>
          </div>

          <div
            data-stagger="scale-up"
            data-stagger-step="85"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {processSteps.map((step) => (
              <div key={step.number} className="step-card">
                <span className="step-badge">{step.number}</span>
                <h3 className="mt-5 font-heading text-lg font-bold text-pure">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-smoke/85">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Neighborhoods, Nearby Areas & Google Map (Matching Homepage Section 8) */}
      <section className="bg-pure py-16 sm:py-24">
        <div className="container-fluemark">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div data-reveal="fade-left" className="lg:col-span-5">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
                Local Neighborhood Coverage
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
                {location.neighborhoodsHeading}
              </h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-charcoal">
                {location.neighborhoodsIntro}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-charcoal-muted">
                Dispatched directly from neighboring Little Elm, TX ({location.distanceNote}). View
                our{' '}
                <Link
                  href="/service-areas"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  full Denton &amp; Collin County service area directory
                </Link>{' '}
                or visit our{' '}
                <Link
                  href="/contact-us"
                  className="font-semibold text-fluemark-steel underline underline-offset-4 hover:text-charcoal"
                >
                  Contact Us page
                </Link>{' '}
                for scheduling hours.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={site.phoneHref} className="btn-primary text-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{site.callNowLabel}</span>
                </a>
                <Link href="/service-areas" className="btn-secondary-dark text-sm">
                  <span>All Service Areas</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Nearby Location Cross-Links */}
              <div className="mt-8 border-t border-smoke pt-6">
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-fluemark-steel">
                  Nearby Communities Also Served
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href="/chimney-sweep-little-elm-tx"
                    className="inline-flex items-center gap-1.5 rounded-full border border-smoke bg-smoke-light px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-fluemark hover:bg-fluemark-tint hover:text-fluemark-steel"
                  >
                    <MapPin className="h-3 w-3 text-fluemark-steel" aria-hidden="true" />
                    <span>Little Elm, TX</span>
                  </Link>
                  {location.nearbyLocationSlugs.map((nearSlug) => {
                    const nearLoc = allLocations.find((l) => l.slug === nearSlug);
                    if (!nearLoc) return null;
                    return (
                      <Link
                        key={nearSlug}
                        href={`/${nearLoc.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-smoke bg-smoke-light px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-fluemark hover:bg-fluemark-tint hover:text-fluemark-steel"
                      >
                        <MapPin className="h-3 w-3 text-fluemark-steel" aria-hidden="true" />
                        <span>{nearLoc.cityName}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              data-stagger="fade-right"
              data-stagger-step="55"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
            >
              {location.neighborhoods.map((nb) => (
                <div
                  key={nb}
                  className="group rounded-2xl border border-smoke bg-smoke-light/65 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-fluemark/65 hover:bg-pure hover:shadow-card"
                >
                  <div className="flex items-center gap-2">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-fluemark-steel transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-base font-bold text-charcoal">{nb}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal/80">
                    On-site residential chimney sweeping, inspection &amp; repair in {shortCity}.
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal="zoom-in" className="mt-12">
            <GoogleMapEmbed
              embedUrl={cityMapEmbedUrl}
              externalUrl={site.mapExternalUrl}
              businessName={`${site.businessName} — ${location.cityName} Service Area`}
              heightClass="h-[340px] sm:h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* Section 9: Frequently Asked Questions (Matching Homepage Section 9) */}
      <section className="bg-smoke-light py-16 sm:py-24">
        <div className="container-fluemark max-w-4xl">
          <div data-reveal="fade-up" className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              Common {shortCity} Homeowner Questions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              Frequently Asked Questions — {location.cityName} Chimney Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Direct, practical answers to common questions {location.cityName} homeowners ask
              before scheduling chimney sweeping, inspection, or repair.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={location.faqs} />
          </div>

          <div data-reveal="fade-in" className="mt-8 text-center">
            <Link
              href="/frequently-asked-questions"
              className="group inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fluemark-steel transition-colors hover:text-charcoal"
            >
              <span>View All Chimney &amp; Fireplace FAQs</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 10: Final CTA Gradient Card (Matching Homepage Section 10) */}
      <section className="bg-charcoal py-16 text-pure sm:py-20">
        <div className="container-fluemark">
          <div
            data-reveal="zoom-in"
            className="rounded-3xl border border-fluemark/35 bg-gradient-to-br from-charcoal-light via-charcoal to-fluemark-steel/40 p-8 text-center shadow-elevated transition-colors duration-500 hover:border-fluemark/65 sm:p-14"
          >
            <h2 className="mx-auto max-w-2xl font-heading text-3xl font-extrabold text-pure sm:text-4xl">
              {location.ctaHeading}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-smoke/95 sm:text-lg">
              {location.ctaText}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={site.phoneHref} className="btn-primary w-full sm:w-auto">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{site.callNowLabel}</span>
              </a>
              <Link href="/contact-us" className="btn-secondary-light w-full sm:w-auto">
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
