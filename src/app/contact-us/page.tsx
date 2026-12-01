import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { GoogleMapEmbed } from '@/components/GoogleMapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getContactPageContent, getSiteSettings } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [contact, site] = await Promise.all([getContactPageContent(), getSiteSettings()]);
  return buildPageMetadata(contact.seo, site);
}

export default async function ContactUsPage() {
  const [contact, site] = await Promise.all([getContactPageContent(), getSiteSettings()]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  const schema = buildWebPageSchema({
    site,
    title: contact.seo.title,
    description: contact.seo.description,
    canonicalPath: '/contact-us',
    breadcrumbs,
  });

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-charcoal py-14 text-pure sm:py-20">
        <div className="container-fluemark max-w-4xl">
          <Breadcrumbs items={breadcrumbs} lightText />
          <h1 className="font-heading text-3xl font-extrabold text-pure sm:text-5xl">
            {contact.h1}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-smoke/95 sm:text-lg">
            {contact.heroSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <a href={site.phoneHref} className="btn-primary text-base">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{site.callNowLabel}</span>
            </a>
            <a
              href={site.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-light text-base"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4 text-fluemark" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-fluemark-tint/60 py-16 sm:py-24">
        <div className="container-fluemark grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Phone Scheduling & Preparation Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-smoke bg-pure p-7 shadow-elevated">
              <h2 className="font-heading text-2xl font-bold text-charcoal">
                Call for a Free Estimate or Appointment
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                Speak directly with Fluemark Chimney Sweep Little Elm to discuss your chimney,
                fireplace, or masonry service needs.
              </p>

              <a
                href={site.phoneHref}
                className="btn-primary mt-6 w-full text-lg font-bold"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>{site.phoneDisplay}</span>
              </a>

              <div className="mt-7 space-y-5 border-t border-smoke pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fluemark-tint text-fluemark-steel">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                      Direct Telephone
                    </div>
                    <a
                      href={site.phoneHref}
                      className="mt-0.5 inline-block font-heading text-lg font-extrabold text-charcoal hover:text-fluemark-steel"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fluemark-tint text-fluemark-steel">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                      Primary Service Area
                    </div>
                    <p className="mt-0.5 text-sm leading-relaxed text-charcoal">
                      {site.serviceAreaSummary}
                    </p>
                    <a
                      href={site.mapExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-fluemark-steel hover:text-charcoal"
                    >
                      <span>View Google Maps Listing</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fluemark-tint text-fluemark-steel">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                      Scheduling Hours
                    </div>
                    <p className="mt-0.5 text-sm text-charcoal">{site.businessHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-charcoal p-7 text-pure">
              <h3 className="font-heading text-lg font-bold text-pure">
                Helpful Details to Share When You Call
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-smoke/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                  <span>Whether your fireplace burns wood, vented gas logs, or uses a wood stove</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                  <span>Whether the exterior chimney is brick masonry or a siding-wrapped chase</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                  <span>Any symptoms noticed (smoke backup, damp odors, ceiling stain, missing cap)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                  <span>Preferred days of the week for your on-site Little Elm appointment</span>
                </li>
              </ul>
              <div className="mt-6 border-t border-pure/15 pt-4">
                <Link
                  href="/our-services"
                  className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fluemark hover:text-pure"
                >
                  <span>Browse All 12 Chimney Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Google Maps Embed & Local Coverage */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-charcoal sm:text-3xl">
                {contact.formHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                {contact.formSubtitle}
              </p>
            </div>

            <GoogleMapEmbed
              embedUrl={site.mapEmbedUrl}
              externalUrl={site.mapExternalUrl}
              businessName={site.businessName}
              heightClass="h-[440px] sm:h-[520px]"
            />

            <div className="rounded-2xl border border-smoke bg-pure p-6 shadow-card">
              <h3 className="font-heading text-lg font-bold text-charcoal">
                Communities Served Around Little Elm
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {site.nearbyCommunities.map((c) => (
                  <Link
                    key={c.name}
                    href={c.slug ? `/${c.slug}` : '/service-areas'}
                    className="inline-flex items-center gap-1.5 rounded-full border border-smoke bg-smoke-light px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-fluemark hover:bg-fluemark-tint hover:text-fluemark-steel"
                  >
                    <MapPin className="h-3 w-3 text-fluemark-steel" aria-hidden="true" />
                    <span>{c.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
