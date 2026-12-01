export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ServiceGalleryImage extends ImageAsset {
  badge: string;
  caption: string;
}

export interface CtaButton {
  label: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  keywords?: string[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    shortDesc?: string;
  }[];
}

export interface SiteSettings {
  businessName: string;
  legalName: string;
  shortName: string;
  tagline: string;
  primaryCity: string;
  county: string;
  state: string;
  stateAbbr: string;
  country: string;
  siteUrl: string;
  phoneDisplay: string;
  /** Valid tel: URI */
  phoneHref: string;
  phoneE164: string;
  isPhoneVerified: boolean;
  /** Verified email address if configured */
  emailDisplay: string;
  emailHref: string;
  isEmailVerified: boolean;
  mapEmbedUrl: string;
  mapExternalUrl: string;
  serviceAreaSummary: string;
  businessHours: string;
  logoLight: ImageAsset;
  logoDark: ImageAsset;
  primaryCtaLabel: string;
  callNowLabel: string;
  nearbyCommunities: {
    name: string;
    slug?: string;
    note: string;
  }[];
  navigation: NavItem[];
  footerAbout: string;
  copyrightNotice: string;
}

export interface ServiceProblem {
  title: string;
  description: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ServiceContentSection {
  /** Question-based H2 heading for GEO / AI answer clarity */
  heading: string;
  /** Concise direct answer immediately below the H2 (2–3 sentences) */
  directAnswer: string;
  /** Expanded paragraphs providing residential & technical depth */
  paragraphs: string[];
  subheadings?: {
    heading: string;
    content: string;
  }[];
}

export interface ServicePageData {
  slug: string;
  serviceName: string;
  shortTitle: string;
  h1: string;
  cardSummary: string;
  heroSubtitle: string;
  heroImage: ImageAsset;
  /** Dedicated in-body editorial photographs with captions */
  galleryImages: ServiceGalleryImage[];
  /** Unique introductory narrative */
  introduction: string[];
  /** Detailed GEO-friendly question-led explanation */
  detailedExplanation: ServiceContentSection;
  /** Common chimney issues related to this specific service */
  commonProblemsHeading: string;
  commonProblemsIntro: string;
  commonProblems: ServiceProblem[];
  /** Benefits of scheduling professional service */
  benefitsHeading: string;
  benefitsIntro: string;
  benefits: ServiceBenefit[];
  /** Step-by-step service process */
  processHeading: string;
  processIntro: string;
  processSteps: ServiceProcessStep[];
  /** Why Little Elm & Denton County homeowners should consider this service */
  localConsiderationHeading: string;
  localConsiderationDirectAnswer: string;
  localConsiderationParagraphs: string[];
  /** Contextual internal links to related services */
  relatedServiceSlugs: {
    slug: string;
    anchorText: string;
    reason: string;
  }[];
  /** At least 4 unique service-specific FAQs */
  faqs: FaqItem[];
  /** Service-specific CTA block */
  ctaHeading: string;
  ctaText: string;
  seo: SeoMetadata;
  schemaServiceType: string;
}

export interface LocationPageData {
  slug: string;
  cityName: string;
  countyName: string;
  distanceNote: string;
  h1: string;
  heroSubtitle: string;
  heroImage: ImageAsset;
  featurePhoto: ServiceGalleryImage;
  introduction: string[];
  localOverviewHeading: string;
  localOverviewDirectAnswer: string;
  localOverviewParagraphs: string[];
  localChallengesHeading: string;
  localChallenges: {
    title: string;
    description: string;
  }[];
  neighborhoodsHeading: string;
  neighborhoodsIntro: string;
  neighborhoods: string[];
  featuredServices: {
    serviceSlug: string;
    localNote: string;
  }[];
  nearbyLocationSlugs: string[];
  faqs: FaqItem[];
  ctaHeading: string;
  ctaText: string;
  mapQueryCoords: string;
  seo: SeoMetadata;
}

export interface HomePageData {
  seo: SeoMetadata;
  hero: {
    badge: string;
    h1: string;
    supportingText: string;
    primaryCta: CtaButton;
    secondaryCtaLabel: string;
    image: ImageAsset;
    highlights: string[];
  };
  introduction: {
    eyebrow: string;
    heading: string;
    directSummary: string;
    paragraphs: string[];
    image: ImageAsset;
    keyPoints: string[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    featuredSlugs: string[];
    viewAllLabel: string;
    viewAllHref: string;
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    intro: string;
    pillars: {
      title: string;
      description: string;
      iconName: string;
    }[];
  };
  educationalCleaning: {
    eyebrow: string;
    heading: string;
    directAnswer: string;
    intro: string;
    topics: {
      questionHeading: string;
      conciseAnswer: string;
      detail: string;
    }[];
  };
  processSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  serviceAreasSection: {
    eyebrow: string;
    heading: string;
    directAnswer: string;
    paragraphs: string[];
    ctaLabel: string;
    ctaHref: string;
  };
  faqsSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    faqs: FaqItem[];
  };
  finalCta: {
    heading: string;
    supportingText: string;
    primaryButtonLabel: string;
    secondaryButtonLabel: string;
    secondaryButtonHref: string;
  };
}
