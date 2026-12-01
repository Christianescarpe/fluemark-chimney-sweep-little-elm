import {
  aboutPageData,
  contactPageData,
  faqHubPageData,
  homePageData,
  privacyPageData,
  serviceAreasPageData,
  servicesHubPageData,
  termsPageData,
} from '@/cms/pagesData';
import { allLocationsData, getLocationBySlugLocal } from '@/cms/locationsData';
import { allServicesData, getServiceBySlugLocal } from '@/cms/servicesData';
import { defaultSiteSettings } from '@/cms/siteConfig';
import { HomePageData, LocationPageData, ServicePageData, SiteSettings } from '@/cms/types';

const WP_API_BASE = (process.env.WORDPRESS_API_URL || '').replace(/\/$/, '');

async function fetchFromWordPress<T>(endpoint: string, fallback: T): Promise<T> {
  if (!WP_API_BASE) {
    return fallback;
  }

  try {
    const res = await fetch(`${WP_API_BASE}/wp-json/fluemark/v1/${endpoint}`, {
      next: { revalidate: 300, tags: ['wordpress-cms', `wp-${endpoint}`] },
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return fallback;
    }

    const data = (await res.json()) as Partial<T>;
    if (!data || typeof data !== 'object') {
      return fallback;
    }

    return { ...fallback, ...data };
  } catch {
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchFromWordPress<SiteSettings>('settings', defaultSiteSettings);
}

export async function getHomePageContent(): Promise<HomePageData> {
  return fetchFromWordPress<HomePageData>('pages/home', homePageData);
}

export async function getAllServices(): Promise<ServicePageData[]> {
  if (!WP_API_BASE) {
    return allServicesData;
  }

  try {
    const res = await fetch(`${WP_API_BASE}/wp-json/fluemark/v1/services`, {
      next: { revalidate: 300, tags: ['wordpress-cms', 'wp-services'] },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return allServicesData;
    const remoteServices = (await res.json()) as ServicePageData[];
    if (!Array.isArray(remoteServices) || remoteServices.length === 0) {
      return allServicesData;
    }
    return remoteServices;
  } catch {
    return allServicesData;
  }
}

export async function getServiceBySlug(slug: string): Promise<ServicePageData | undefined> {
  const local = getServiceBySlugLocal(slug);
  if (!WP_API_BASE) {
    return local;
  }
  if (!local) {
    const all = await getAllServices();
    return all.find((s) => s.slug === slug);
  }
  return fetchFromWordPress<ServicePageData>(`services/${slug}`, local);
}

export async function getAllLocations(): Promise<LocationPageData[]> {
  if (!WP_API_BASE) {
    return allLocationsData;
  }

  try {
    const res = await fetch(`${WP_API_BASE}/wp-json/fluemark/v1/locations`, {
      next: { revalidate: 300, tags: ['wordpress-cms', 'wp-locations'] },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return allLocationsData;
    const remoteLocations = (await res.json()) as LocationPageData[];
    if (!Array.isArray(remoteLocations) || remoteLocations.length === 0) {
      return allLocationsData;
    }
    return remoteLocations;
  } catch {
    return allLocationsData;
  }
}

export async function getLocationBySlug(slug: string): Promise<LocationPageData | undefined> {
  const local = getLocationBySlugLocal(slug);
  if (!WP_API_BASE) {
    return local;
  }
  if (!local) {
    const all = await getAllLocations();
    return all.find((l) => l.slug === slug);
  }
  return fetchFromWordPress<LocationPageData>(`locations/${slug}`, local);
}

export async function getAboutPageContent() {
  return fetchFromWordPress('pages/about-us', aboutPageData);
}

export async function getServicesHubContent() {
  return fetchFromWordPress('pages/our-services', servicesHubPageData);
}

export async function getServiceAreasContent() {
  return fetchFromWordPress('pages/service-areas', serviceAreasPageData);
}

export async function getFaqHubContent() {
  return fetchFromWordPress('pages/frequently-asked-questions', faqHubPageData);
}

export async function getContactPageContent() {
  return fetchFromWordPress('pages/contact-us', contactPageData);
}

export async function getPrivacyPageContent() {
  return fetchFromWordPress('pages/privacy-policy', privacyPageData);
}

export async function getTermsPageContent() {
  return fetchFromWordPress('pages/terms-and-conditions', termsPageData);
}
