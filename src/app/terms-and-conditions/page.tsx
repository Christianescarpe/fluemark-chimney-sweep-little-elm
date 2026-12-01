import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getSiteSettings, getTermsPageContent } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [terms, site] = await Promise.all([getTermsPageContent(), getSiteSettings()]);
  return buildPageMetadata(terms.seo, site);
}

export default async function TermsAndConditionsPage() {
  const [terms, site] = await Promise.all([getTermsPageContent(), getSiteSettings()]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms and Conditions', path: '/terms-and-conditions' },
  ];

  const schema = buildWebPageSchema({
    site,
    title: terms.seo.title,
    description: terms.seo.description,
    canonicalPath: '/terms-and-conditions',
    breadcrumbs,
  });

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-charcoal py-14 text-pure sm:py-16">
        <div className="container-fluemark max-w-4xl">
          <h1 className="hero-stagger-1 font-heading text-3xl font-extrabold text-pure sm:text-4xl">
            {terms.h1}
          </h1>
          <p className="hero-stagger-2 mt-2 text-sm text-smoke/85">
            Effective Date: {terms.effectiveDate}
          </p>
        </div>
      </section>

      <section className="bg-pure py-14 sm:py-20">
        <div
          data-stagger="fade-up"
          data-stagger-step="55"
          className="container-fluemark max-w-4xl space-y-8 text-sm leading-relaxed text-charcoal/90 sm:text-base"
        >
          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              By accessing and using the {site.businessName} website, you agree to comply with these
              Terms and Conditions. If you do not agree with any part of these terms, please
              discontinue use of the website.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              2. Informational Content &amp; On-Site Evaluations
            </h2>
            <p className="mt-2.5">
              Educational articles, FAQs, and chimney maintenance descriptions on this website are
              provided for general homeowner information only and do not substitute for an on-site
              visual inspection of your specific fireplace, flue liner, masonry structure, or fuel
              appliance. Actual service recommendations depend on physical conditions observed at
              your property.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              3. Estimates &amp; Appointment Scheduling
            </h2>
            <p className="mt-2.5">
              Service inquiries and appointment times are confirmed directly by phone with our
              scheduling team at {site.phoneDisplay}. Written repair scopes and estimates outline
              specific work, materials, and applicable terms prior to commencement of service. For
              safe indoor sweeping and cleaning, homeowners agree to discontinue burning fires at
              least 24 to 48 hours prior to scheduled arrival so embers and ashes are completely
              cool.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              4. Intellectual Property
            </h2>
            <p className="mt-2.5">
              All website text, branding, layout design, graphics, and original visual assets on
              this site are the property of {site.businessName} or its licensors and may not be
              reproduced, republished, or used commercially without prior written consent.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              5. Limitation of Liability &amp; Governing Law
            </h2>
            <p className="mt-2.5">
              This website is provided on an &ldquo;as-is&rdquo; basis without warranties of
              uninterrupted availability. These Terms and Conditions are governed by the laws of the
              State of Texas, with venue in Denton County, Texas. Questions regarding these terms
              may be directed via our{' '}
              <Link
                href="/contact-us"
                className="font-semibold text-fluemark-steel underline underline-offset-4"
              >
                Contact Us page
              </Link>
              , and details on how inquiry records are handled can be found in our{' '}
              <Link
                href="/privacy-policy"
                className="font-semibold text-fluemark-steel underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
