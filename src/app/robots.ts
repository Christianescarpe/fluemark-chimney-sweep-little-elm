import type { MetadataRoute } from 'next';
import { defaultSiteSettings } from '@/cms/siteConfig';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${defaultSiteSettings.siteUrl}/sitemap.xml`,
    host: defaultSiteSettings.siteUrl,
  };
}
