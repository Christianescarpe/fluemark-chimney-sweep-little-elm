import type { MetadataRoute } from 'next';
import { allLocationsData } from '@/cms/locationsData';
import { defaultSiteSettings } from '@/cms/siteConfig';
import { allServicesData } from '@/cms/servicesData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = defaultSiteSettings.siteUrl;
  const lastModified = new Date('2026-12-01');

  const mainRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/our-services`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about-us`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/service-areas`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    {
      url: `${baseUrl}/frequently-asked-questions`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    { url: `${baseUrl}/contact-us`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = allServicesData.map((service) => ({
    url: `${baseUrl}/${service.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const locationRoutes: MetadataRoute.Sitemap = allLocationsData.map((loc) => ({
    url: `${baseUrl}/${loc.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...mainRoutes, ...serviceRoutes, ...locationRoutes];
}
