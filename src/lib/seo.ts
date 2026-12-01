import type { Metadata } from 'next';
import {
  FaqItem,
  LocationPageData,
  SeoMetadata,
  ServicePageData,
  SiteSettings,
} from '@/cms/types';

export function buildPageMetadata(seo: SeoMetadata, site: SiteSettings): Metadata {
  const canonicalUrl =
    seo.canonicalPath === '/' ? site.siteUrl : `${site.siteUrl}${seo.canonicalPath}`;
  const ogImageUrl = seo.ogImage
    ? seo.ogImage.startsWith('http')
      ? seo.ogImage
      : `${site.siteUrl}${seo.ogImage}`
    : `${site.siteUrl}/images/og-fluemark-little-elm.webp`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    verification: {
      google: 'FTkTJm_E-sPXQ1Br_Ige8vRkC3exMlLa9y4yz9_Ot9U',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: seo.ogTitle || seo.title,
      description: seo.ogDescription || seo.description,
      url: canonicalUrl,
      siteName: site.businessName,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${site.businessName} — ${seo.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.ogTitle || seo.title,
      description: seo.ogDescription || seo.description,
      images: [ogImageUrl],
    },
  };
}

export function buildCoreBusinessGraph(site: SiteSettings) {
  const businessId = `${site.siteUrl}/#localbusiness`;
  const orgId = `${site.siteUrl}/#organization`;
  const websiteId = `${site.siteUrl}/#website`;

  const areaServed = [
    {
      '@type': 'City',
      name: 'Little Elm',
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Denton County, Texas',
      },
    },
    ...site.nearbyCommunities
      .filter((c) => !c.name.startsWith('Little Elm'))
      .map((c) => ({
        '@type': 'Place',
        name: c.name,
      })),
  ];

  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': orgId,
    name: site.businessName,
    url: site.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${site.siteUrl}${site.logoLight.src}`,
      width: site.logoLight.width,
      height: site.logoLight.height,
    },
  };

  const localBusinessNode: Record<string, unknown> = {
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': businessId,
    parentOrganization: { '@id': orgId },
    name: site.businessName,
    url: site.siteUrl,
    image: `${site.siteUrl}/images/hero-home.webp`,
    logo: `${site.siteUrl}${site.logoLight.src}`,
    description: site.footerAbout,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.primaryCity,
      addressRegion: site.stateAbbr,
      addressCountry: site.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.1896905,
      longitude: -96.929719,
    },
    hasMap: site.mapExternalUrl,
    sameAs: [site.mapExternalUrl],
    areaServed,
    knowsAbout: [
      'Chimney Sweep',
      'Chimney Cleaning',
      'Chimney Inspection',
      'Chimney Repair',
      'Fireplace Cleaning',
      'Chimney Cap Installation',
      'Chimney Crown Repair',
      'Chimney Leak Repair',
      'Chimney Flashing Repair',
      'Chimney Maintenance',
      'Wood Stove Cleaning',
      'Creosote Removal',
    ],
  };

  // Never emit placeholder phone numbers or emails into structured data
  if (site.isPhoneVerified) {
    organizationNode.telephone = site.phoneE164;
    localBusinessNode.telephone = site.phoneE164;
  }
  if (site.isEmailVerified) {
    organizationNode.email = site.emailDisplay;
    localBusinessNode.email = site.emailDisplay;
  }

  const websiteNode = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: site.siteUrl,
    name: site.businessName,
    publisher: { '@id': orgId },
    inLanguage: 'en-US',
  };

  return {
    organizationNode,
    localBusinessNode,
    websiteNode,
    businessId,
    orgId,
    websiteId,
  };
}

export function buildWebPageSchema({
  site,
  title,
  description,
  canonicalPath,
  breadcrumbs,
  service,
  location,
  faqs,
}: {
  site: SiteSettings;
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs?: { name: string; path: string }[];
  service?: ServicePageData;
  location?: LocationPageData;
  faqs?: FaqItem[];
}) {
  const { organizationNode, localBusinessNode, websiteNode, businessId, websiteId } =
    buildCoreBusinessGraph(site);
  const pageUrl = canonicalPath === '/' ? site.siteUrl : `${site.siteUrl}${canonicalPath}`;
  const webPageId = `${pageUrl}#webpage`;

  const graph: Record<string, unknown>[] = [
    organizationNode,
    localBusinessNode,
    websiteNode,
    {
      '@type': 'WebPage',
      '@id': webPageId,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { '@id': websiteId },
      about: { '@id': businessId },
      inLanguage: 'en-US',
      ...(breadcrumbs && breadcrumbs.length > 0
        ? { breadcrumb: { '@id': `${pageUrl}#breadcrumb` } }
        : {}),
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.path === '/' ? site.siteUrl : `${site.siteUrl}${crumb.path}`,
      })),
    });
  }

  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: service.serviceName,
      serviceType: service.schemaServiceType,
      description: service.seo.description,
      url: pageUrl,
      image: `${site.siteUrl}${service.heroImage.src}`,
      provider: { '@id': businessId },
      areaServed: {
        '@type': 'City',
        name: 'Little Elm',
        containedInPlace: {
          '@type': 'State',
          name: 'Texas',
        },
      },
    });
  }

  if (location) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#local-service`,
      name: `Chimney Sweep & Fireplace Services in ${location.cityName}`,
      serviceType: 'Chimney Sweep, Cleaning, Inspection & Repair',
      description: location.seo.description,
      url: pageUrl,
      image: `${site.siteUrl}${location.heroImage.src}`,
      provider: { '@id': businessId },
      areaServed: {
        '@type': 'City',
        name: location.cityName.replace(/,\s*TX$/i, ''),
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: `${location.countyName}, Texas`,
        },
      },
    });
  }

  // Per Google Search Central guidelines (Aug 2023+), FAQPage rich results are restricted
  // to authoritative government and healthcare domains. Enable only if explicitly opted in.
  if (faqs && faqs.length > 0 && process.env.NEXT_PUBLIC_ENABLE_FAQ_SCHEMA === 'true') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
