import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import { getPrivacyPageContent, getSiteSettings } from '@/lib/wordpress';

export async function generateMetadata(): Promise<Metadata> {
  const [privacy, site] = await Promise.all([getPrivacyPageContent(), getSiteSettings()]);
  return buildPageMetadata(privacy.seo, site);
}

export default async function PrivacyPolicyPage() {
  const [privacy, site] = await Promise.all([getPrivacyPageContent(), getSiteSettings()]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ];

  const schema = buildWebPageSchema({
    site,
    title: privacy.seo.title,
    description: privacy.seo.description,
    canonicalPath: '/privacy-policy',
    breadcrumbs,
  });

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-charcoal py-14 text-pure sm:py-16">
        <div className="container-fluemark max-w-4xl">
          <h1 className="hero-stagger-1 font-heading text-3xl font-extrabold text-pure sm:text-4xl">
            {privacy.h1}
          </h1>
          <p className="hero-stagger-2 mt-2 text-sm text-smoke/85">
            Effective Date: {privacy.effectiveDate}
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
              1. Overview
            </h2>
            <p className="mt-2.5">
              {site.businessName} (&ldquo;Fluemark,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or
              &ldquo;us&rdquo;) respects your privacy and is committed to protecting personal
              information submitted through our website. This Privacy Policy explains what
              information we collect when you browse our website or request a chimney service
              estimate, how we use that information, and the choices available to you.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              2. Information We Collect
            </h2>
            <p className="mt-2.5">
              When you call us to request an estimate or schedule an on-site appointment, we note
              the service details you voluntarily share—such as your name, telephone number,
              property address, and requested chimney or fireplace service—solely to coordinate your
              service visit. Our web hosting servers also record standard technical request logs
              (such as browser user-agent, referring page, and IP address) for security and uptime
              reliability, and pages displaying embedded Google Maps load map tiles directly from
              Google under Google&rsquo;s privacy terms.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              3. How We Use Your Information
            </h2>
            <p className="mt-2.5">We use the information collected solely to:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Respond to your chimney sweep, inspection, cleaning, or repair inquiry;</li>
              <li>Prepare service estimates and coordinate on-site residential appointments;</li>
              <li>Communicate appointment reminders or follow-up care documentation; and</li>
              <li>Maintain website security, prevent automated spam, and improve usability.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              4. Information Sharing &amp; Third Parties
            </h2>
            <p className="mt-2.5">
              We do not sell, rent, or trade your personal contact details to third-party
              marketers. Inquiry data may be processed through trusted operational providers (such
              as website hosting, email delivery, or customer scheduling tools) strictly on our
              behalf and under confidentiality obligations, or when required to comply with
              applicable law.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              5. Cookies &amp; Analytics
            </h2>
            <p className="mt-2.5">
              Our website may use essential functional cookies and privacy-conscious performance
              measurement tools to understand aggregate page traffic and Core Web Vitals. You can
              manage or disable cookies at any time through your web browser settings.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
              6. Your Privacy Choices &amp; Contact
            </h2>
            <p className="mt-2.5">
              You may request access to, correction of, or deletion of personal inquiry details you
              have submitted to {site.businessName} by reaching out through our{' '}
              <Link
                href="/contact-us"
                className="font-semibold text-fluemark-steel underline underline-offset-4"
              >
                Contact Us page
              </Link>
              . Please also review our{' '}
              <Link
                href="/terms-and-conditions"
                className="font-semibold text-fluemark-steel underline underline-offset-4"
              >
                Terms and Conditions
              </Link>{' '}
              for website and residential scheduling policies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
