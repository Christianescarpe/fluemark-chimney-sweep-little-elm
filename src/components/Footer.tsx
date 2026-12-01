import Link from 'next/link';
import { Clock, ExternalLink, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { allLocationsData } from '@/cms/locationsData';
import { SiteSettings } from '@/cms/types';

interface FooterProps {
  site: SiteSettings;
}

const footerPrimaryServices = [
  { label: 'Chimney Sweep', href: '/chimney-sweep-little-elm-tx' },
  { label: 'Chimney Cleaning', href: '/chimney-cleaning-little-elm-tx' },
  { label: 'Chimney Inspection', href: '/chimney-inspection-little-elm-tx' },
  { label: 'Chimney Repair', href: '/chimney-repair-little-elm-tx' },
  { label: 'Fireplace Cleaning', href: '/fireplace-cleaning-little-elm-tx' },
  { label: 'Chimney Cap Installation', href: '/chimney-cap-installation-little-elm-tx' },
  { label: 'Chimney Maintenance', href: '/chimney-maintenance-little-elm-tx' },
  { label: 'Creosote Removal', href: '/creosote-removal-little-elm-tx' },
  { label: 'Chimney Crown Repair', href: '/chimney-crown-repair-little-elm-tx' },
  { label: 'Chimney Leak Repair', href: '/chimney-leak-repair-little-elm-tx' },
  { label: 'Chimney Flashing Repair', href: '/chimney-flashing-repair-little-elm-tx' },
  { label: 'Wood Stove Cleaning', href: '/wood-stove-cleaning-little-elm-tx' },
];

export function Footer({ site }: FooterProps) {
  return (
    <footer className="border-t border-charcoal-light bg-charcoal pb-24 pt-16 text-pure md:pb-12">
      <div className="container-fluemark">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Official Unaltered Brand Logo & NAP */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-pure p-3 shadow-md transition-transform hover:scale-[1.01]"
              aria-label={`${site.businessName} — Home`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.logoDark.src}
                alt={site.logoDark.alt}
                width={site.logoDark.width}
                height={site.logoDark.height}
                className="h-28 w-auto"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-smoke/90">{site.footerAbout}</p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                <span className="text-smoke">{site.serviceAreaSummary}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                <a
                  href={site.phoneHref}
                  className="font-heading text-base font-bold text-pure transition-colors hover:text-fluemark"
                >
                  {site.phoneDisplay}
                </a>
              </div>
              {site.isEmailVerified && site.emailDisplay && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                  <a
                    href={site.emailHref}
                    className="text-smoke transition-colors hover:text-fluemark"
                  >
                    {site.emailDisplay}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                <span className="text-smoke">{site.businessHours}</span>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <ExternalLink className="h-4 w-4 shrink-0 text-fluemark" aria-hidden="true" />
                <a
                  href={site.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-fluemark transition-colors hover:text-pure"
                >
                  View Fluemark on Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div className="lg:col-span-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-fluemark">
              Our Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-2">
              {footerPrimaryServices.map((svc) => (
                <li key={svc.href}>
                  <Link
                    href={svc.href}
                    className="text-smoke/90 transition-colors hover:text-fluemark"
                  >
                    {svc.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-1">
              <Link
                href="/our-services"
                className="inline-flex items-center gap-1 text-xs font-semibold text-fluemark transition-colors hover:text-pure"
              >
                <span>View All Chimney Services</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-fluemark">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-smoke/90 transition-colors hover:text-fluemark">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="text-smoke/90 transition-colors hover:text-fluemark"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/our-services"
                  className="text-smoke/90 transition-colors hover:text-fluemark"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-1 font-semibold text-fluemark transition-colors hover:text-pure"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-fluemark">
              Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/frequently-asked-questions"
                  className="text-smoke/90 transition-colors hover:text-fluemark"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-smoke/90 transition-colors hover:text-fluemark"
                >
                  Service Areas
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-smoke/90 transition-colors hover:text-fluemark"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-smoke/90 transition-colors hover:text-fluemark"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas Directory Row */}
        <div className="border-t border-pure/10 py-7">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="font-heading font-bold uppercase tracking-wider text-fluemark">
              Areas We Serve:
            </span>
            <Link
              href="/chimney-sweep-little-elm-tx"
              className="font-medium text-pure transition-colors hover:text-fluemark"
            >
              Little Elm, TX
            </Link>
            {allLocationsData.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className="text-smoke/85 transition-colors hover:text-fluemark"
              >
                {loc.cityName}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-pure/10 pt-8 text-xs text-smoke/80 sm:flex-row sm:items-center">
          <p>{site.copyrightNotice}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-fluemark">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-fluemark">
              Terms and Conditions
            </Link>
            <a href="/sitemap.xml" className="transition-colors hover:text-fluemark">
              XML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
