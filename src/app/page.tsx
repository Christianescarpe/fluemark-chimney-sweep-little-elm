import type { Metadata } from 'next';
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
import { FaqAccordion } from '@/components/FaqAccordion';
import { GoogleMapEmbed } from '@/components/GoogleMapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { RichText } from '@/components/RichText';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getAllServices, getHomePageContent, getSiteSettings } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [home, site] = await Promise.all([getHomePageContent(), getSiteSettings()]);
  return buildPageMetadata(home.seo, site);
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  SearchCheck,
  ShieldCheck,
  HeartHandshake,
  MessageSquareText,
  CalendarCheck2,
  Hammer,
};

export default async function HomePage() {
  const [home, site, allServices] = await Promise.all([
    getHomePageContent(),
    getSiteSettings(),
    getAllServices(),
  ]);

  const featuredServices = home.servicesSection.featuredSlugs
    .map((slug) => allServices.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const schema = buildWebPageSchema({
    site,
    title: home.seo.title,
    description: home.seo.description,
    canonicalPath: '/',
    faqs: home.faqsSection.faqs,
  });

  return (
    <>
      <JsonLd data={schema} />

      {/* Section 2: Hero Section */}
      <section className="relative overflow-hidden bg-charcoal text-pure">
        <div className="absolute inset-0 overflow-hidden">
          <div data-parallax-hero className="parallax-hero-layer absolute inset-0">
            <Image
              src={home.hero.image.src}
              alt={home.hero.image.alt}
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
              <span>{home.hero.badge}</span>
            </div>

            <h1 className="hero-stagger-2 mt-6 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-pure sm:text-5xl lg:text-6xl">
              {home.hero.h1}
            </h1>

            <p className="hero-stagger-3 mt-6 max-w-2xl text-base leading-relaxed text-smoke/95 sm:text-lg">
              {home.hero.supportingText}
            </p>

            <div className="hero-stagger-4 mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a href={site.phoneHref} className="btn-primary text-base">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{home.hero.primaryCta.label}</span>
              </a>
              <Link href={home.hero.primaryCta.href} className="btn-secondary-light text-base">
                <span>Contact &amp; Service Map</span>
                <ArrowRight className="h-4 w-4 text-fluemark" aria-hidden="true" />
              </Link>
            </div>

            <ul className="hero-stagger-5 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-pure/15 pt-6 text-sm text-smoke">
              {home.hero.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Introduction */}
      <section className="bg-pure py-16 sm:py-24">
        <div className="container-fluemark grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div data-reveal="fade-left" className="lg:col-span-6">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              {home.introduction.eyebrow}
            </p>
            <h2 className="mt-2.5 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              {home.introduction.heading}
            </h2>
            <p className="mt-4 rounded-xl border-l-4 border-fluemark bg-fluemark-tint p-4 text-sm font-medium leading-relaxed text-charcoal sm:text-base">
              <RichText text={home.introduction.directSummary} />
            </p>
            {home.introduction.paragraphs.map((para, i) => (
              <p key={i} className="mt-4 text-base leading-relaxed text-charcoal/90">
                <RichText text={para} />
              </p>
            ))}

            <ul className="mt-6 space-y-2.5">
              {home.introduction.keyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-charcoal">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-fluemark-steel"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/about-us" className="btn-secondary-dark !px-5 !py-2.5 text-sm">
                About Fluemark Chimney Sweep
              </Link>
              <Link
                href="/chimney-inspection-little-elm-tx"
                className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-fluemark-steel underline-offset-4 hover:underline"
              >
                <span>Schedule a chimney inspection in Little Elm</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div data-reveal="fade-right" className="lg:col-span-6">
            <div className="media-zoom-frame overflow-hidden rounded-2xl border border-smoke bg-smoke-light shadow-elevated">
              <div data-parallax-media className="parallax-media-layer">
                <Image
                  src={home.introduction.image.src}
                  alt={home.introduction.image.alt}
                  width={home.introduction.image.width}
                  height={home.introduction.image.height}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Services */}
      <section className="bg-smoke-light py-16 sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              {home.servicesSection.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              {home.servicesSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              {home.servicesSection.intro}
            </p>
          </div>

          <div
            data-stagger="scale-up"
            data-stagger-step="75"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {featuredServices.map((service) => (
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
                    {service.cardSummary}
                  </p>
                  <div className="mt-5 border-t border-smoke/70 pt-4">
                    <Link
                      href={`/${service.slug}`}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fluemark-steel transition-colors hover:text-charcoal"
                    >
                      <span>{service.shortTitle} in Little Elm, TX</span>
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

          <div data-reveal="fade-up" className="mt-10 text-center">
            <Link href={home.servicesSection.viewAllHref} className="btn-secondary-dark text-sm">
              <span>{home.servicesSection.viewAllLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Fluemark? */}
      <section className="bg-pure py-16 sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              {home.whyChoose.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              {home.whyChoose.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              {home.whyChoose.intro}
            </p>
          </div>

          <div
            data-stagger="fade-up"
            data-stagger-step="65"
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {home.whyChoose.pillars.map((pillar) => {
              const IconComponent = iconMap[pillar.iconName] || ShieldCheck;
              return (
                <div key={pillar.title} className="pillar-card">
                  <div className="pillar-icon">
                    <IconComponent className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/85">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Professional Chimney Cleaning (Educational GEO Section) */}
      <section className="bg-fluemark-tint py-16 sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              {home.educationalCleaning.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              {home.educationalCleaning.heading}
            </h2>
            <p className="mt-4 rounded-xl border border-fluemark/45 bg-pure p-5 text-base font-medium leading-relaxed text-charcoal shadow-sm">
              {home.educationalCleaning.directAnswer}
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              {home.educationalCleaning.intro}
            </p>
          </div>

          <div
            data-stagger="fade-up"
            data-stagger-step="90"
            className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {home.educationalCleaning.topics.map((topic) => (
              <div
                key={topic.questionHeading}
                className="rounded-2xl border border-smoke bg-pure p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-fluemark/65 hover:shadow-elevated"
              >
                <h3 className="font-heading text-xl font-bold text-charcoal">
                  {topic.questionHeading}
                </h3>
                <p className="mt-2.5 font-medium text-fluemark-steel">
                  <RichText text={topic.conciseAnswer} />
                </p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                  <RichText text={topic.detail} />
                </p>
              </div>
            ))}
          </div>

          <div data-reveal="fade-in" className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold">
            <Link
              href="/chimney-cleaning-little-elm-tx"
              className="group inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-fluemark-steel"
            >
              <span>Read about residential chimney cleaning</span>
              <ArrowRight
                className="h-4 w-4 text-fluemark-steel transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/creosote-removal-little-elm-tx"
              className="group inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-fluemark-steel"
            >
              <span>Explore Stage 1–3 creosote removal</span>
              <ArrowRight
                className="h-4 w-4 text-fluemark-steel transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: How Our Process Works */}
      <section className="bg-charcoal py-16 text-pure sm:py-24">
        <div className="container-fluemark">
          <div data-reveal="fade-up" className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark">
              {home.processSection.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-pure sm:text-4xl">
              {home.processSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-smoke/90">
              {home.processSection.intro}
            </p>
          </div>

          <div
            data-stagger="scale-up"
            data-stagger-step="85"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {home.processSection.steps.map((step) => (
              <div key={step.number} className="step-card">
                <span className="step-badge">{step.number}</span>
                <h3 className="mt-5 font-heading text-lg font-bold text-pure">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-smoke/85">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Service Areas */}
      <section className="bg-pure py-16 sm:py-24">
        <div className="container-fluemark">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div data-reveal="fade-left" className="lg:col-span-5">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
                {home.serviceAreasSection.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
                {home.serviceAreasSection.heading}
              </h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-charcoal">
                {home.serviceAreasSection.directAnswer}
              </p>
              {home.serviceAreasSection.paragraphs.map((p, idx) => (
                <p key={idx} className="mt-3.5 text-sm leading-relaxed text-charcoal-muted">
                  {p}
                </p>
              ))}
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={site.phoneHref} className="btn-primary text-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{site.callNowLabel}</span>
                </a>
                <Link href={home.serviceAreasSection.ctaHref} className="btn-secondary-dark text-sm">
                  <span>{home.serviceAreasSection.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              data-stagger="fade-right"
              data-stagger-step="55"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
            >
              {site.nearbyCommunities.map((community) => (
                <Link
                  key={community.name}
                  href={community.slug ? `/${community.slug}` : '/service-areas'}
                  className="group rounded-2xl border border-smoke bg-smoke-light/65 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-fluemark hover:bg-pure hover:shadow-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-fluemark-steel transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-base font-bold text-charcoal transition-colors group-hover:text-fluemark-steel">
                        {community.name}
                      </h3>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-fluemark-steel transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/85">{community.note}</p>
                </Link>
              ))}
            </div>
          </div>

          <div data-reveal="zoom-in" className="mt-12">
            <GoogleMapEmbed
              embedUrl={site.mapEmbedUrl}
              externalUrl={site.mapExternalUrl}
              businessName={site.businessName}
              heightClass="h-[340px] sm:h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* Section 9: Frequently Asked Questions */}
      <section className="bg-smoke-light py-16 sm:py-24">
        <div className="container-fluemark max-w-4xl">
          <div data-reveal="fade-up" className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-fluemark-steel">
              {home.faqsSection.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              {home.faqsSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              {home.faqsSection.intro}
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={home.faqsSection.faqs} />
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

      {/* Section 10: Final CTA */}
      <section className="bg-charcoal py-16 text-pure sm:py-20">
        <div className="container-fluemark">
          <div
            data-reveal="zoom-in"
            className="rounded-3xl border border-fluemark/35 bg-gradient-to-br from-charcoal-light via-charcoal to-fluemark-steel/40 p-8 text-center shadow-elevated transition-colors duration-500 hover:border-fluemark/65 sm:p-14"
          >
            <h2 className="mx-auto max-w-2xl font-heading text-3xl font-extrabold text-pure sm:text-4xl">
              {home.finalCta.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-smoke/95 sm:text-lg">
              {home.finalCta.supportingText}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={site.phoneHref} className="btn-primary w-full sm:w-auto">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{home.finalCta.primaryButtonLabel}</span>
              </a>
              <Link
                href={home.finalCta.secondaryButtonHref}
                className="btn-secondary-light w-full sm:w-auto"
              >
                <span>{home.finalCta.secondaryButtonLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
