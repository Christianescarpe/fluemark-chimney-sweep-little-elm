import { FaqItem, HomePageData, ImageAsset, SeoMetadata } from './types';

export const homePageData: HomePageData = {
  seo: {
    title: 'Chimney Sweep Little Elm TX | Fluemark Chimney Cleaning & Repair',
    description:
      'Professional chimney sweep, chimney cleaning, inspection, and repair services in Little Elm, TX. Keep your fireplace maintained with Fluemark Chimney Sweep. Request a free estimate.',
    canonicalPath: '/',
    keywords: [
      'chimney sweep Little Elm TX',
      'chimney sweep Little Elm',
      'chimney cleaning Little Elm TX',
      'chimney inspection Little Elm TX',
      'chimney repair Little Elm TX',
      'professional chimney sweep near me',
    ],
  },
  hero: {
    badge: 'Serving Little Elm & Neighboring Denton County Communities',
    h1: 'Professional Chimney Sweep Services in Little Elm, TX',
    supportingText:
      'Keep your chimney clean, your fireplace properly maintained, and your home ready for the season with professional chimney sweeping, inspection, and maintenance services in Little Elm, Texas.',
    primaryCta: {
      label: 'Request a Free Estimate',
      href: '/contact-us',
    },
    secondaryCtaLabel: 'Call (469) 916-8671',
    image: {
      src: '/images/hero-home.webp',
      alt: 'Modern Little Elm Texas living room featuring a clean stone and brick fireplace hearth maintained by Fluemark Chimney Sweep',
      width: 1600,
      height: 900,
    },
    highlights: [
      'Dust-Contained HEPA Sweeping',
      'Masonry & Prefabricated Chimneys',
      'Clear Visual Findings & Estimates',
    ],
  },
  introduction: {
    eyebrow: 'Trusted Residential Hearth Care',
    heading: 'Your Local Chimney Sweep Service in Little Elm, TX',
    directSummary:
      'Fluemark Chimney Sweep Little Elm provides thorough residential chimney sweeping, soot and creosote cleaning, interior and exterior inspections, leak diagnostics, cap installations, and masonry repairs across Little Elm and surrounding Denton County neighborhoods.',
    paragraphs: [
      'A residential fireplace brings unmistakable warmth and character to a North Texas home, especially when sudden winter cold fronts sweep south across Lake Lewisville. Yet most of the chimney structure doing the heavy work—carrying smoke, heat, and combustion gases safely out of your living area—remains hidden above the damper and high along your roofline.',
      'Over seasons of wood fires, gusty spring thunderstorms, summer heat, and nesting Texas wildlife, chimneys accumulate combustible creosote, loose carbon soot, windblown debris, and weather wear along crowns and roof flashing. At Fluemark Chimney Sweep Little Elm, we approach every home with careful floor-to-hearth protection, methodical [chimney inspections in Little Elm](/chimney-inspection-little-elm-tx), and straightforward [preventative chimney maintenance](/chimney-maintenance-little-elm-tx) so you can use your [fireplace](/fireplace-cleaning-little-elm-tx) with confidence.',
    ],
    image: {
      src: '/images/technician-about.webp',
      alt: 'Fluemark chimney technician preparing protective hearth drop cloths and HEPA filtration inside a Little Elm TX home',
      width: 1280,
      height: 720,
    },
    keyPoints: [
      'Sealed floor and hearth protection on every appointment',
      'Tailored care for clay-lined brick chimneys, factory-built fireplaces, and wood stoves',
      'Honest, plain-language service recommendations with zero guesswork',
      'Local insight into Denton County storms, expansive clay soils, and lakeside wind exposure',
    ],
  },
  servicesSection: {
    eyebrow: 'Complete Chimney & Hearth Solutions',
    heading: 'Our Chimney Services in Little Elm, TX',
    intro:
      'From seasonal flue sweeping and creosote removal to roofline flashing and masonry repairs, explore our full range of residential chimney services.',
    featuredSlugs: [
      'chimney-sweep-little-elm-tx',
      'chimney-cleaning-little-elm-tx',
      'chimney-inspection-little-elm-tx',
      'chimney-repair-little-elm-tx',
      'fireplace-cleaning-little-elm-tx',
      'chimney-cap-installation-little-elm-tx',
      'chimney-crown-repair-little-elm-tx',
      'chimney-leak-repair-little-elm-tx',
      'chimney-flashing-repair-little-elm-tx',
      'chimney-maintenance-little-elm-tx',
      'wood-stove-cleaning-little-elm-tx',
      'creosote-removal-little-elm-tx',
    ],
    viewAllLabel: 'Explore All Chimney Services',
    viewAllHref: '/our-services',
  },
  whyChoose: {
    eyebrow: 'The Fluemark Standard',
    heading: 'Why Choose Fluemark Chimney Sweep Little Elm?',
    intro:
      'Inviting a service technician into your living room requires trust. Every appointment is built around clean workspaces, clear answers, and dependable craftsmanship.',
    pillars: [
      {
        title: 'Attention to Detail',
        description:
          'We inspect and clean beyond the lower firebox—addressing smoke shelves, angled smoke-chamber ledges, damper tracks, termination screens, and exterior weather seams.',
        iconName: 'SearchCheck',
      },
      {
        title: 'Professional Chimney Maintenance',
        description:
          'From routine soot removal to breathable masonry water repellents and stainless cap installations, we use materials suited for residential longevity.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Customer-Focused Service',
        description:
          'Your home and flooring are treated with care using clean drop cloths and sealed HEPA filtration so soot stays out of your living room.',
        iconName: 'HeartHandshake',
      },
      {
        title: 'Clear Communication',
        description:
          'We explain what we observe in plain, practical language—distinguishing clearly between routine upkeep and repairs that affect draft or weather tightness.',
        iconName: 'MessageSquareText',
      },
      {
        title: 'Convenient Scheduling',
        description:
          'Whether planning ahead in late summer or preparing before an incoming cold front, we coordinate appointment windows respectfully around your household routine.',
        iconName: 'CalendarCheck2',
      },
      {
        title: 'Quality Workmanship',
        description:
          'We avoid shortcuts like smearing roof tar over failing flashing or brushing flues without smoke-shelf extraction, focusing instead on durable results.',
        iconName: 'Hammer',
      },
    ],
  },
  educationalCleaning: {
    eyebrow: 'Homeowner Chimney Education',
    heading: 'Why Professional Chimney Cleaning & Inspection Matter',
    directAnswer:
      'Regular chimney cleaning and visual inspections remove flammable creosote deposits, clear hidden animal nests or leaf blockages that force smoke and carbon monoxide indoors, and catch exterior water leaks before mortar and framing deteriorate.',
    intro:
      'Understanding what happens inside your flue during and between North Texas winters helps protect both your fireplace performance and your home structure.',
    topics: [
      {
        questionHeading: 'Why Does Routine Chimney Cleaning Matter?',
        conciseAnswer:
          'Every wood fire leaves behind carbon soot and acidic fly ash that restrict upward airflow and corrode metal dampers if left uncleaned.',
        detail:
          'Even occasional weekend fires coat rough clay tiles, smoke chambers, and spark-arrestor screens with dark particulates, which is why [homeowner chimney maintenance guidance from CSIA](https://www.csia.org/homeowner-resources) emphasizes keeping flues clean and unobstructed. When spring and summer humidity enters an uncleaned chimney, damp soot produces stale smoky odors and accelerates rust on cast-iron and steel components—issues resolved through [residential chimney cleaning in Little Elm](/chimney-cleaning-little-elm-tx).',
      },
      {
        questionHeading: 'How Does Creosote Accumulate Inside a Flue?',
        conciseAnswer:
          'Creosote forms when warm wood smoke cools as it rises up the chimney, causing unburned tar vapors to condense and harden along the flue liner walls.',
        detail:
          'Exterior brick chimneys built on outside walls cool smoke faster during freezing Texas nights. Combined with damp firewood or restricted air supply, thin Stage 1 soot can build into crunchy Stage 2 flakes or hardened Stage 3 tar glaze—a hazard detailed in [chimney fire prevention resources from CSIA](https://www.csia.org/latest-news/preventing-chimney-fires) and addressed through our [specialized creosote removal services](/creosote-removal-little-elm-tx).',
      },
      {
        questionHeading: 'What Causes Dangerous Chimney Blockages?',
        conciseAnswer:
          'Uncapped or damaged flues frequently collect windblown oak leaves, chimney swift nests, squirrel bedding, or fallen masonry debris above the throat damper.',
        detail:
          'Because these obstructions sit in the dark narrow throat above the firebox, homeowners often have no idea the flue is blocked until lighting a fire sends thick smoke and combustion gases straight back into the living room. Securing the flue top with [stainless steel chimney cap installation](/chimney-cap-installation-little-elm-tx) prevents animals and rain from entering.',
      },
      {
        questionHeading: 'Why Pair Fireplace Maintenance With Regular Inspections?',
        conciseAnswer:
          'Sweeping removes surface residue so technicians can clearly evaluate clay liner joints, firebox panels, chimney crowns, chase covers, and roof flashing.',
        detail:
          'Consistent with [home heating fire safety recommendations from NFPA](https://www.nfpa.org/education-and-research/home-fire-safety/heating), heating equipment and chimneys should be inspected annually. North Texas hailstorms, high winds off Lake Lewisville, and shifting Denton County clay soils stress exterior chimneys even when idle—making timely [chimney repair in Little Elm, TX](/chimney-repair-little-elm-tx) much simpler when wear is caught early.',
      },
    ],
  },
  processSection: {
    eyebrow: 'Simple, Transparent Workflow',
    heading: 'How Our Process Works',
    intro:
      'Getting your chimney cleaned, inspected, or repaired in Little Elm is straightforward from first contact to final walkthrough.',
    steps: [
      {
        number: '01',
        title: 'Contact Fluemark',
        description:
          'Call Fluemark Chimney Sweep Little Elm directly at (469) 916-8671 to connect with our local team about your property location and requested chimney or fireplace service.',
      },
      {
        number: '02',
        title: 'Discuss Your Chimney Service Needs',
        description:
          'Tell us about your fireplace type, any smoke, odor, or leak symptoms you have noticed, and your goals so we can recommend the right visit.',
      },
      {
        number: '03',
        title: 'Schedule Your Appointment',
        description:
          'Choose a convenient residential appointment window that fits your calendar, along with simple prep tips (such as letting ashes cool 24–48 hours beforehand).',
      },
      {
        number: '04',
        title: 'Receive the Requested Chimney Service',
        description:
          'Our technician arrives with clean hearth containment, completes your sweeping, inspection, or repair with care, and reviews clear findings with you.',
      },
    ],
  },
  serviceAreasSection: {
    eyebrow: 'Local Denton County Coverage',
    heading: 'Serving Little Elm, TX & Nearby Communities',
    directAnswer:
      'Fluemark Chimney Sweep Little Elm serves homeowners throughout Little Elm, Texas—from the Lakefront District and Eldorado Parkway neighborhoods to communities along FM 423 and US-380—as well as neighboring Denton County towns.',
    paragraphs: [
      'Living near Lake Lewisville means enjoying scenic North Texas horizons alongside brisk lakeside winds, spring thunderstorm cells, humid summers, and sharp winter cold snaps. Our residential chimney services are tailored specifically to the brick masonry, stone surrounds, and prefabricated chimney chases built across Little Elm and surrounding communities.',
    ],
    ctaLabel: 'View Full Service Area Details',
    ctaHref: '/service-areas',
  },
  faqsSection: {
    eyebrow: 'Common Homeowner Questions',
    heading: 'Frequently Asked Questions About Chimney Service in Little Elm',
    intro:
      'Direct, practical answers to the questions Little Elm homeowners ask most before scheduling chimney sweeping, inspection, or repair.',
    faqs: [
      {
        question: 'How often should a residential chimney be inspected and swept?',
        answer:
          'Industry fire-safety standards recommend having chimneys, fireplaces, and vents inspected once a year, with sweeping performed whenever soot, creosote (especially 1/8 inch or thicker), or debris obstructions are present.',
      },
      {
        question: 'What is the best season to schedule chimney cleaning in Little Elm, TX?',
        answer:
          'Late spring through early fall is ideal. Spring cleaning removes odor-producing winter soot before humid Texas summer heat arrives, while late summer and September appointments beat the rush ahead of November cold fronts.',
      },
      {
        question: 'Will chimney sweeping make my house dusty or smell like soot?',
        answer:
          'No. We protect floors with clean drop cloths, seal the fireplace opening as needed, and run commercial HEPA-filtered soot vacuums continuously during sweeping so dust and ash stay fully contained.',
      },
      {
        question: 'Do you service both brick masonry chimneys and prefabricated metal fireplaces?',
        answer:
          'Yes. Little Elm neighborhoods feature both traditional clay-lined masonry chimneys and factory-built zero-clearance fireplaces inside framed chases, as well as freestanding wood stoves and inserts. We carry appropriate brushes and components for each.',
      },
      {
        question: 'Why does my fireplace smell smoky during hot or humid summer days?',
        answer:
          'Porous soot and creosote left inside the flue absorb summer humidity and release a sharp campfire odor—especially when air conditioning or exhaust fans pull slight downdrafts down the chimney. Cleaning the flue, checking the damper seal, and installing a chimney cap help resolve the odor.',
      },
      {
        question: 'What causes water to drip into my fireplace or stain the ceiling nearby?',
        answer:
          'Water inside the firebox typically enters through a missing chimney cap or rusted prefabricated chase cover collar. Ceiling stains beside the chimney usually stem from separated roofline flashing, a cracked concrete crown, or wind-driven rain soaking through porous brick.',
      },
      {
        question: 'How should I prepare my fireplace before my appointment?',
        answer:
          'Simply refrain from burning your fireplace or wood stove for at least 24 to 48 hours prior to your scheduled visit so all ashes are completely cold, and clear fragile decor within three to four feet in front of the hearth.',
      },
    ],
  },
  finalCta: {
    heading: 'Keep Your Chimney Clean and Your Fireplace Ready',
    supportingText:
      'Schedule seasonal chimney maintenance, book an inspection, or request a straightforward service estimate by calling Fluemark Chimney Sweep Little Elm at (469) 916-8671 today.',
    primaryButtonLabel: 'Call (469) 916-8671',
    secondaryButtonLabel: 'Contact Us',
    secondaryButtonHref: '/contact-us',
  },
};

export interface AboutPageContent {
  seo: SeoMetadata;
  h1: string;
  heroSubtitle: string;
  heroImage: ImageAsset;
  missionHeading: string;
  missionDirectAnswer: string;
  missionParagraphs: string[];
  standardsHeading: string;
  standards: {
    title: string;
    description: string;
  }[];
  localFocusHeading: string;
  localFocusParagraphs: string[];
}

export const aboutPageData: AboutPageContent = {
  seo: {
    title: 'About Us | Fluemark Chimney Sweep Little Elm, TX',
    description:
      'Learn about Fluemark Chimney Sweep Little Elm—dedicated to clean, thorough residential chimney sweeping, inspections, and repairs across Little Elm and Denton County, TX.',
    canonicalPath: '/about-us',
  },
  h1: 'About Fluemark Chimney Sweep Little Elm',
  heroSubtitle:
    'Dedicated to meticulous residential chimney care, spotless indoor containment, and honest communication for homeowners across Little Elm and Denton County, Texas.',
  heroImage: {
    src: '/images/technician-about.webp',
    alt: 'Fluemark chimney technician setting up protective drop cloths in front of a Little Elm residential hearth',
    width: 1280,
    height: 720,
  },
  missionHeading: 'Who Is Fluemark Chimney Sweep Little Elm and How Do We Work?',
  missionDirectAnswer:
    'Fluemark Chimney Sweep Little Elm is a residential chimney maintenance, inspection, cleaning, and repair service focused on helping Little Elm homeowners keep their fireplaces, flues, and exterior chimney structures clean, weather-tight, and properly maintained.',
  missionParagraphs: [
    'Homeowners often put off calling a chimney company because they worry about two things: black soot getting tracked across living-room floors, or confusing technical jargon used to push unnecessary work. Fluemark was built to deliver the exact opposite experience—methodical, dust-contained [chimney sweep services in Little Elm](/chimney-sweep-little-elm-tx) paired with calm, plain-English explanations.',
    'Every chimney system tells a clear physical story when examined carefully. From the condition of the exterior [concrete chimney crown](/chimney-crown-repair-little-elm-tx) and [roofline chimney flashing](/chimney-flashing-repair-little-elm-tx) down through the flue liner, smoke shelf, throat damper, and firebox, we take the time to [inspect thoroughly](/chimney-inspection-little-elm-tx), [clean completely](/chimney-cleaning-little-elm-tx), and show you what is happening with your system.',
  ],
  standardsHeading: 'Core Principles Guiding Every Appointment',
  standards: [
    {
      title: 'Spotless Living-Space Protection',
      description:
        'Before a single rod or brush enters the firebox, we lay clean runners, shield the hearth apron, and run commercial HEPA filtration so soot never escapes into your home.',
    },
    {
      title: 'System-Appropriate Tooling & Materials',
      description:
        'Clay-tile masonry flues, stainless flex liners, air-cooled factory-built pipes, and freestanding wood stoves each require distinct brushes, caps, and repair compounds.',
    },
    {
      title: 'Transparent, No-Pressure Findings',
      description:
        'We distinguish clearly between immediate safety or active leak issues and routine preventative items you can plan over time—never inventing urgency.',
    },
    {
      title: 'Durable Weatherproofing Over Quick Patches',
      description:
        'Whether tuckpointing mortar, resurfacing a crown, or repairing counter-flashing, we use breathable, UV-stable masonry and metal solutions built for North Texas weather.',
    },
  ],
  localFocusHeading: 'Built Around Little Elm & North Texas Homes',
  localFocusParagraphs: [
    'Architecture across Little Elm spans established lakefront cottages and traditional brick two-stories to newer stone-and-brick residences in communities along Eldorado Parkway, FM 423, and the US-380 corridor. Each construction style brings specific chimney realities—from tall exterior brick stacks exposed to Lake Lewisville wind gusts to framed prefabricated chases topped with metal chase pans.',
    'Understanding how Denton County’s expansive clay soils, spring hailstorms, humid summers, and sudden winter freezes affect residential chimneys allows our team to diagnose problems accurately and maintain your fireplace thoughtfully season after season.',
  ],
};

export const servicesHubPageData = {
  seo: {
    title: 'Our Chimney Services in Little Elm, TX | Fluemark Chimney Sweep',
    description:
      'Explore all 12 residential chimney and fireplace services offered by Fluemark Chimney Sweep Little Elm: sweeping, cleaning, inspections, caps, crowns, flashing, and leak repair.',
    canonicalPath: '/our-services',
  },
  h1: 'Residential Chimney & Fireplace Services in Little Elm, TX',
  heroSubtitle:
    'Comprehensive interior flue care, hearth cleaning, preventative inspections, wildlife caps, and exterior masonry & leak repairs tailored for Little Elm homes.',
  introHeading: 'Which Chimney Service Does Your Home Need?',
  introDirectAnswer:
    'Routine annual care typically starts with a chimney sweep and visual inspection to clear soot and verify liner readiness, while moisture stains, missing caps, crumbling mortar, or smoky odors call for targeted leak, cap, crown, flashing, or creosote services.',
  introParagraphs: [
    'Browse our twelve dedicated residential services below—or review our [frequently asked chimney questions](/frequently-asked-questions) and [Little Elm contact details](/contact-us)—to learn what each appointment includes, common warning signs to watch for around your home, and how Fluemark approaches every job with clean containment and lasting workmanship.',
  ],
};

export const serviceAreasPageData = {
  seo: {
    title: 'Service Areas | Little Elm & Denton County Chimney Sweep | Fluemark',
    description:
      'Fluemark Chimney Sweep serves Little Elm, TX and neighboring Denton County & Lake Lewisville communities including Frisco, The Colony, Prosper, Aubrey, and Oak Point.',
    canonicalPath: '/service-areas',
  },
  h1: 'Chimney Sweep Service Areas: Little Elm, TX & Nearby Communities',
  heroSubtitle:
    'On-site residential chimney sweeping, cleaning, inspections, cap installations, and masonry repairs throughout Little Elm and surrounding Denton County neighborhoods.',
  primaryAreaHeading: 'Where Does Fluemark Provide On-Site Residential Chimney Services?',
  primaryAreaDirectAnswer:
    'Fluemark Chimney Sweep Little Elm operates as a dedicated on-site residential service provider centered in Little Elm, Texas, serving homeowners across Denton County and communities bordering Lake Lewisville.',
  primaryAreaParagraphs: [
    'Because every chimney sweep, inspection, and masonry repair takes place directly at your residence, our mobile service setup brings full HEPA vacuum containment, digital inspection optics, sweeping rods, stainless caps, and masonry repair materials straight to your driveway.',
    'Within Little Elm, we serve neighborhoods across the entire peninsula and surrounding corridors—including the Lakefront District, Sunset Pointe, Eldorado Estates, Frisco Hills, Frisco Ranch, Valencia on the Lake, Union Park, Paloma Creek, Spiritas Ranch, and Lakeview communities.',
  ],
  climateHeading: 'Why Local Lake Lewisville & Denton County Conditions Matter for Chimneys',
  climatePoints: [
    {
      title: 'High Winds Across Open Lake Fetches',
      description:
        'Homes near Lake Lewisville and open North Texas corridors face 45–60 mph thunderstorm gusts that test chimney cap anchors, lift poorly secured flashing, and cause fireplace downdrafts.',
    },
    {
      title: 'Spring Squall Lines & Hail Events',
      description:
        'Severe Denton County spring weather dents lightweight builder-grade chimney caps, cracks aged mortar crowns, and drives horizontal rain into porous exterior brick.',
    },
    {
      title: 'Expansive Clay Soil Movement',
      description:
        'Seasonal wetting and summer drying of North Texas clay soils create subtle movement between house framing and heavy exterior brick chimneys, stressing roofline counter-flashing.',
    },
    {
      title: 'Lakeside Greenbelt Wildlife Activity',
      description:
        'Wooded creek corridors and shoreline habitats bring squirrels, raccoons, and migratory chimney swifts searching for uncapped residential flues every spring.',
    },
  ],
};

export const faqHubPageData: {
  seo: SeoMetadata;
  h1: string;
  heroSubtitle: string;
  categories: {
    categoryTitle: string;
    categorySummary: string;
    items: FaqItem[];
  }[];
} = {
  seo: {
    title: 'Chimney Sweep & Fireplace FAQs | Fluemark Little Elm, TX',
    description:
      'Clear answers to common homeowner questions about chimney sweeping, creosote stages, inspections, leaky chimneys, caps, and fireplace care in Little Elm, TX.',
    canonicalPath: '/frequently-asked-questions',
  },
  h1: 'Frequently Asked Questions About Chimney Care in Little Elm, TX',
  heroSubtitle:
    'Straightforward, factual answers covering chimney sweeping intervals, indoor cleanliness, creosote safety, roofline leaks, wildlife caps, and North Texas fireplace upkeep.',
  categories: [
    {
      categoryTitle: 'Sweeping, Cleaning & Creosote Safety',
      categorySummary: 'How often to clean your chimney, how indoor dust is prevented, and how creosote forms.',
      items: [
        {
          question: 'How often should I get my chimney swept in Little Elm, TX?',
          answer:
            'In line with [annual heating safety recommendations from NFPA](https://www.nfpa.org/education-and-research/home-fire-safety/heating), residential chimneys and vents should be [inspected once a year](/chimney-inspection-little-elm-tx), with [professional chimney sweeping](/chimney-sweep-little-elm-tx) performed whenever soot or creosote reaches 1/8 inch on flue walls, or whenever leaves, cobwebs, or animal nests obstruct draft.',
        },
        {
          question: 'Will chimney sweeping get black soot on my carpet or furniture?',
          answer:
            'No. Fluemark places clean canvas drop cloths over floors and hearth extensions, isolates the fireplace opening, and operates sealed HEPA-filtered soot vacuums throughout brushing and ash removal.',
        },
        {
          question: 'What is creosote and why is it hazardous inside a chimney?',
          answer:
            'Creosote is a condensed, carbon-and-tar residue left behind when wood smoke cools inside the flue. As explained in [chimney fire prevention guidance from CSIA](https://www.csia.org/latest-news/preventing-chimney-fires), thick flaky (Stage 2) or shiny hardened (Stage 3) deposits can ignite from rising sparks—making timely [creosote removal in Little Elm](/creosote-removal-little-elm-tx) critical.',
        },
        {
          question: 'Do store-bought creosote logs eliminate the need for professional sweeping?',
          answer:
            'No. Chemical creosote logs may help dry thin tar coatings slightly, but loosened flakes still fall onto the smoke shelf and damper or remain clinging to smoke-chamber walls until mechanically brushed and vacuumed out.',
        },
        {
          question: 'What kind of firewood burns cleanest in North Texas fireplaces?',
          answer:
            'Well-seasoned local hardwoods such as post oak, red oak, and pecan that have been split and air-dried for 6 to 12 months (under 20% internal moisture) burn hotter and deposit significantly less sticky creosote than green wood or resinous pine.',
        },
      ],
    },
    {
      categoryTitle: 'Chimney Inspections & Fireplace Types',
      categorySummary: 'What technicians check during an evaluation across masonry, prefabricated, and gas hearths.',
      items: [
        {
          question: 'What is checked during a residential chimney inspection?',
          answer:
            'We evaluate accessible interior areas—firebox brick or refractory panels, damper operation, smoke chamber walls, and full flue liner integrity—alongside exterior weather components including the chimney cap, concrete crown or metal chase cover, brick mortar, and roof flashing.',
        },
        {
          question: 'Do vented gas log fireplaces still need chimney inspections and cleaning?',
          answer:
            'Yes. Although gas burns cleaner than wood, misaligned gas logs can produce heavy black carbon soot, and blocked flues carry exhaust risks highlighted in [consumer carbon monoxide safety guidance from CPSC](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center). Periodic [fireplace cleaning](/fireplace-cleaning-little-elm-tx) and flue checks keep vents clear.',
        },
        {
          question: 'Can you service prefabricated fireplaces with siding or brick veneer chases?',
          answer:
            'Yes. Many Little Elm homes feature factory-built zero-clearance fireplaces housed inside framed chases. We clean the metal flue with poly brushes, inspect interior refractory panels, and service or replace rusted metal chase covers and termination caps.',
        },
        {
          question: 'Should homebuyers get a dedicated chimney inspection before closing?',
          answer:
            'Yes. Standard whole-home inspections typically do not examine upper interior flue liners or smoke chambers. A dedicated chimney inspection identifies hidden liner cracks, rusted chase pans, or unsafe firebox wear before purchase.',
        },
      ],
    },
    {
      categoryTitle: 'Chimney Leaks, Caps, Crowns & Flashing',
      categorySummary: 'Preventing rainwater damage, ceiling stains, brick spalling, and animal entry.',
      items: [
        {
          question: 'Why is water leaking near my fireplace only during windy storms?',
          answer:
            'Wind-driven North Texas thunderstorms push sheets of rain horizontally against vertical brick faces, porous mortar joints, storm collars, and lifted counter-flashing seams that light vertical drizzle may miss completely.',
        },
        {
          question: 'Why shouldn’t standard paint or deck sealer be used on brick chimneys?',
          answer:
            'Film-forming paints and non-breathable sealers trap internal moisture vapor inside brick and mortar. When trapped moisture heats up or freezes, it pops the face right off the brick (spalling). Always use breathable vapor-permeable siloxane masonry water repellents.',
        },
        {
          question: 'How does a chimney cap stop animals and roof sparks?',
          answer:
            'A stainless-steel chimney cap combines a solid sloped rain hood with heavy-gauge wire mesh around the sides—blocking birds, squirrels, and raccoons from entering while catching larger glowing embers before they reach roof shingles.',
        },
        {
          question: 'What is the difference between chimney flashing repair and roofing tar?',
          answer:
            'Roofing tar is a temporary surface patch that dries out and splits under Texas summer sun. Proper chimney flashing weaves metal step flashing under shingles and tucks metal counter-flashing into cut brick mortar joints for durable mechanical drainage.',
        },
      ],
    },
    {
      categoryTitle: 'Scheduling & Appointment Preparation',
      categorySummary: 'How to prepare your living room and what to expect on appointment day.',
      items: [
        {
          question: 'How do I prepare my home before the chimney technician arrives?',
          answer:
            'Stop using your fireplace or wood stove at least 24 to 48 hours beforehand so ashes cool completely, move breakable mantel or floor decor a few feet back from the hearth opening, and keep pets secured comfortably away from entry doors.',
        },
        {
          question: 'How long does an average appointment take?',
          answer:
            'Standard chimney sweeping and inspection visits typically take 45 to 75 minutes. Exterior masonry tuckpointing, crown resurfacing, flashing repairs, or heavy Stage 3 creosote treatments vary based on project scope, which we outline clearly beforehand.',
        },
      ],
    },
  ],
};

export const contactPageData = {
  seo: {
    title: 'Contact Us | Call (469) 916-8671 for a Chimney Estimate in Little Elm, TX',
    description:
      'Call Fluemark Chimney Sweep Little Elm at (469) 916-8671 to schedule chimney sweeping, cleaning, inspection, or repair in Little Elm and Denton County, TX.',
    canonicalPath: '/contact-us',
  },
  h1: 'Contact Fluemark Chimney Sweep Little Elm',
  heroSubtitle:
    'Call (469) 916-8671 to request a free service estimate, ask a question about your fireplace or flue, or schedule an on-site residential appointment in Little Elm and Denton County.',
  formHeading: 'Little Elm & Denton County Service Area Map',
  formSubtitle:
    'View our verified Google Maps service area below or call (469) 916-8671 directly for convenient residential appointment scheduling.',
};

export const privacyPageData = {
  seo: {
    title: 'Privacy Policy | Fluemark Chimney Sweep Little Elm',
    description:
      'Read the Privacy Policy for Fluemark Chimney Sweep Little Elm detailing how phone inquiries, appointment records, and website analytics are handled.',
    canonicalPath: '/privacy-policy',
  },
  h1: 'Privacy Policy',
  effectiveDate: 'November 30, 2026',
};

export const termsPageData = {
  seo: {
    title: 'Terms and Conditions | Fluemark Chimney Sweep Little Elm',
    description:
      'Review the website Terms and Conditions for Fluemark Chimney Sweep Little Elm covering website usage, service estimates, and residential scheduling.',
    canonicalPath: '/terms-and-conditions',
  },
  h1: 'Terms and Conditions',
  effectiveDate: 'November 30, 2026',
};
