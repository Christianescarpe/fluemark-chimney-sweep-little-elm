import { SiteSettings } from './types';

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://www.fluemarkchimneylittleelm.com')
).replace(/\/$/, '');
const rawPhoneDisplay = (process.env.NEXT_PUBLIC_BUSINESS_PHONE || '(469) 916-8671').trim();
const rawPhoneHref = (process.env.NEXT_PUBLIC_BUSINESS_PHONE_HREF || 'tel:+14699168671').trim();
const rawPhoneE164 = (process.env.NEXT_PUBLIC_BUSINESS_PHONE_E164 || '+14699168671').trim();
const rawEmail = (process.env.NEXT_PUBLIC_BUSINESS_EMAIL || '').trim();

export const defaultSiteSettings: SiteSettings = {
  businessName: 'Fluemark Chimney Sweep Little Elm',
  legalName: 'Fluemark Chimney Sweep Little Elm',
  shortName: 'Fluemark Chimney Sweep',
  tagline: 'Professional Chimney Sweeping, Cleaning, Inspection & Repair in Little Elm, TX',
  primaryCity: 'Little Elm',
  county: 'Denton County',
  state: 'Texas',
  stateAbbr: 'TX',
  country: 'US',
  siteUrl: rawSiteUrl,
  phoneDisplay: rawPhoneDisplay,
  phoneHref: rawPhoneHref,
  phoneE164: rawPhoneE164,
  isPhoneVerified: true,
  emailDisplay: rawEmail,
  emailHref: rawEmail ? `mailto:${rawEmail}` : '',
  isEmailVerified: Boolean(rawEmail),
  mapEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAP_EMBED_URL ||
    'https://www.google.com/maps?q=33.1896905,-96.929719&z=12&output=embed',
  mapExternalUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAP_URL || 'https://maps.app.goo.gl/UJGyDe8ix8swLjnS7',
  serviceAreaSummary:
    'Serving Little Elm, TX and neighboring Denton County & Lake Lewisville communities (On-Site Residential Appointments)',
  businessHours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || 'Monday – Saturday: Call to Schedule',
  logoLight: {
    src: process.env.NEXT_PUBLIC_LOGO_LIGHT_PATH || '/images/fluemark-logo.webp',
    alt: 'Fluemark Chimney Sweep Little Elm Official Logo',
    width: 520,
    height: 494,
  },
  logoDark: {
    src: process.env.NEXT_PUBLIC_LOGO_DARK_PATH || '/images/fluemark-logo.webp',
    alt: 'Fluemark Chimney Sweep Little Elm Official Logo',
    width: 520,
    height: 494,
  },
  primaryCtaLabel: 'Request a Free Estimate',
  callNowLabel: 'Call (469) 916-8671',
  nearbyCommunities: [
    {
      name: 'Little Elm, TX (Primary Base)',
      slug: 'chimney-sweep-little-elm-tx',
      note: 'Primary service community including Lakefront District, Eldorado Estates, Sunset Pointe, Frisco Hills, Union Park, Valencia on the Lake, and Paloma Creek.',
    },
    {
      name: 'Frisco, TX',
      slug: 'chimney-sweep-frisco-tx',
      note: 'Masonry and prefabricated fireplace maintenance across West Frisco, Phillips Creek Ranch, and Eldorado Parkway corridors.',
    },
    {
      name: 'The Colony, TX',
      slug: 'chimney-sweep-the-colony-tx',
      note: 'Residential chimney cleaning, wind-rated cap replacement, and leak repair near Lake Lewisville and The Tribute.',
    },
    {
      name: 'Prosper, TX',
      slug: 'chimney-sweep-prosper-tx',
      note: 'Seasonal chimney inspections, multi-flue caps, flashing care, and patio hearth sweeping along US-380 and Frontier Pkwy.',
    },
    {
      name: 'Aubrey, TX',
      slug: 'chimney-sweep-aubrey-tx',
      note: 'Wood-burning fireplace sweeping, freestanding wood stove cleaning, and creosote removal across Silverado and FM 2931.',
    },
    {
      name: 'Oak Point, TX',
      slug: 'chimney-sweep-oak-point-tx',
      note: 'Peninsula and Wildridge chimney waterproofing, squirrel-proof stainless caps, and annual flue sweeping.',
    },
    {
      name: 'Cross Roads, TX',
      slug: 'chimney-sweep-cross-roads-tx',
      note: 'Wooded lot chimney sweeping, wood insert liner cleaning, and crown protection along US-380 and FM 720.',
    },
    {
      name: 'Lakewood Village, TX',
      slug: 'chimney-sweep-lakewood-village-tx',
      note: 'Custom lakeside chimney care, high-wind stainless caps, and storm flashing sealing across the bridge corridor.',
    },
    {
      name: 'Savannah, TX',
      slug: 'chimney-sweep-savannah-tx',
      note: 'Master-planned brick and stone hearth cleaning, chase-cover upgrades, and annual inspections along US-380.',
    },
    {
      name: 'Denton, TX',
      slug: 'chimney-sweep-denton-tx',
      note: 'Historic and modern brick chimney tuckpointing, video clay-liner scans, and annual sweeping across Denton.',
    },
    {
      name: 'Corinth, TX',
      slug: 'chimney-sweep-corinth-tx',
      note: 'Established residential chimney sweeping, crown restoration, and leak repairs across Corinth and Lake Cities.',
    },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    {
      label: 'Services',
      href: '/our-services',
      children: [
        {
          label: 'Chimney Sweep',
          href: '/chimney-sweep-little-elm-tx',
          shortDesc: 'Complete flue sweeping and draft clearance',
        },
        {
          label: 'Chimney Cleaning',
          href: '/chimney-cleaning-little-elm-tx',
          shortDesc: 'Dust-contained soot and residue cleaning',
        },
        {
          label: 'Chimney Inspection',
          href: '/chimney-inspection-little-elm-tx',
          shortDesc: 'Visual & camera evaluations of flues and masonry',
        },
        {
          label: 'Chimney Repair',
          href: '/chimney-repair-little-elm-tx',
          shortDesc: 'Masonry tuckpointing, liner & structural repairs',
        },
        {
          label: 'Fireplace Cleaning',
          href: '/fireplace-cleaning-little-elm-tx',
          shortDesc: 'Firebox, smoke chamber, damper & hearth detailing',
        },
        {
          label: 'Chimney Cap Installation',
          href: '/chimney-cap-installation-little-elm-tx',
          shortDesc: 'Rain, wind & wildlife barrier caps',
        },
        {
          label: 'Chimney Crown Repair',
          href: '/chimney-crown-repair-little-elm-tx',
          shortDesc: 'Crown resurfacing, sealing & rebuilds',
        },
        {
          label: 'Chimney Leak Repair',
          href: '/chimney-leak-repair-little-elm-tx',
          shortDesc: 'Moisture diagnostics & breathable waterproofing',
        },
        {
          label: 'Chimney Flashing Repair',
          href: '/chimney-flashing-repair-little-elm-tx',
          shortDesc: 'Step & counter-flashing roofline weatherproofing',
        },
        {
          label: 'Chimney Maintenance',
          href: '/chimney-maintenance-little-elm-tx',
          shortDesc: 'Seasonal preventative chimney & hearth upkeep',
        },
        {
          label: 'Wood Stove Cleaning',
          href: '/wood-stove-cleaning-little-elm-tx',
          shortDesc: 'Stovepipe, baffle & firebox residue removal',
        },
        {
          label: 'Creosote Removal',
          href: '/creosote-removal-little-elm-tx',
          shortDesc: 'Targeted stage 1, 2 & glazed deposit removal',
        },
      ],
    },
    {
      label: 'Service Areas',
      href: '/service-areas',
      children: [
        {
          label: 'Little Elm, TX (Primary)',
          href: '/chimney-sweep-little-elm-tx',
          shortDesc: 'Lakefront District, Sunset Pointe & Eldorado Pkwy',
        },
        {
          label: 'Frisco, TX',
          href: '/chimney-sweep-frisco-tx',
          shortDesc: 'West Frisco, Phillips Creek Ranch & FM 423',
        },
        {
          label: 'The Colony, TX',
          href: '/chimney-sweep-the-colony-tx',
          shortDesc: 'The Tribute, Stewart Peninsula & Austin Ranch',
        },
        {
          label: 'Prosper, TX',
          href: '/chimney-sweep-prosper-tx',
          shortDesc: 'Windsong Ranch, Star Trail & Whitley Place',
        },
        {
          label: 'Aubrey, TX',
          href: '/chimney-sweep-aubrey-tx',
          shortDesc: 'Silverado, Paloma Creek North & Acreage Homes',
        },
        {
          label: 'Oak Point, TX',
          href: '/chimney-sweep-oak-point-tx',
          shortDesc: 'Wildridge, Crescent Oaks & Lake Peninsula',
        },
        {
          label: 'Cross Roads, TX',
          href: '/chimney-sweep-cross-roads-tx',
          shortDesc: 'Oak Shores, Woodland Hills & US-380',
        },
        {
          label: 'Lakewood Village, TX',
          href: '/chimney-sweep-lakewood-village-tx',
          shortDesc: 'Shoreside, Highridge & Waterfront Estates',
        },
        {
          label: 'Savannah, TX',
          href: '/chimney-sweep-savannah-tx',
          shortDesc: 'Savannah, ArrowBrooke & Union Park',
        },
        {
          label: 'Denton, TX',
          href: '/chimney-sweep-denton-tx',
          shortDesc: 'Southridge, Robson Ranch & Unicorn Lake',
        },
        {
          label: 'Corinth, TX',
          href: '/chimney-sweep-corinth-tx',
          shortDesc: 'Oakmont, Lake Sharon & Lake Cities',
        },
      ],
    },
    { label: 'FAQs', href: '/frequently-asked-questions' },
    { label: 'Contact Us', href: '/contact-us' },
  ],
  footerAbout:
    'Fluemark Chimney Sweep Little Elm provides residential chimney sweeping, soot and creosote cleaning, visual and camera chimney inspections, leak diagnostics, cap installation, and masonry repairs across Little Elm and Denton County, Texas.',
  copyrightNotice: `© ${new Date().getFullYear()} Fluemark Chimney Sweep Little Elm. All rights reserved.`,
};
