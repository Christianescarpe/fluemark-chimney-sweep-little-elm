import { ServicePageData } from './types';
import { servicesGroup1 } from './servicesGroup1';
import { servicesGroup2 } from './servicesGroup2';
import { servicesGroup3 } from './servicesGroup3';

export const allServicesData: ServicePageData[] = [
  ...servicesGroup1,
  ...servicesGroup2,
  ...servicesGroup3,
];

export const serviceSlugsList: string[] = allServicesData.map((s) => s.slug);

export function getServiceBySlugLocal(slug: string): ServicePageData | undefined {
  return allServicesData.find((service) => service.slug === slug);
}
