import { LocationPageData } from './types';
import { locationsGroup1 } from './locationsGroup1';
import { locationsGroup2 } from './locationsGroup2';

export const allLocationsData: LocationPageData[] = [
  ...locationsGroup1,
  ...locationsGroup2,
];

export const locationSlugsList: string[] = allLocationsData.map((l) => l.slug);

export function getLocationBySlugLocal(slug: string): LocationPageData | undefined {
  return allLocationsData.find((loc) => loc.slug === slug);
}
