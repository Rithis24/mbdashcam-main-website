import { useState, useEffect, useMemo } from 'react';
import { safeFetchCms, safeFetchCmsWithStatus, urlForImage } from './sanityClient';

export const DEFAULT_HERO_SLIDES = [
  {
    id: 1,
    counter: '01 / 04',
    eyebrow: 'RECORDING EVERY KILOMETRE',
    headlineWhite: 'Every drive,',
    headlineHighlight: 'on record.',
    subheadline:
      'Dash cams, AI driver-monitoring and fleet recorders for cars, bikes, buses and trucks. Designed for visibility across every journey.',
    primaryBtn: { text: 'Explore Products', link: '/products' },
    secondaryBtn: { text: 'Get a Quote', action: 'quote' },
    trustBadge: 'Thoughtful technology for the road ahead',
    image: '/assets/hero/hero-adas-night-road.jpg',
    badge: 'ADAS & FLEET SAFETY'
  },
  {
    id: 2,
    counter: '02 / 04',
    eyebrow: 'INNOVATION ON THE ROAD',
    headlineWhite: 'Safer journeys',
    headlineHighlight: 'for every fleet.',
    subheadline:
      'High-tech vehicle solutions for bus and fleet monitoring, with road and cabin visibility on compatible systems.',
    primaryBtn: { text: 'Explore Products', link: '/products' },
    secondaryBtn: { text: 'Get a Quote', action: 'quote' },
    trustBadge: 'Thoughtful technology for the road ahead',
    image: '/assets/hero/hero-bus-surveillance-highway.jpg',
    badge: 'BUS SURVEILLANCE'
  },
  {
    id: 3,
    counter: '03 / 04',
    eyebrow: '360° VEHICLE TELEMATICS',
    headlineWhite: 'Complete 360°',
    headlineHighlight: 'vehicle vision.',
    subheadline:
      'Multi-channel MDVR systems with GX12 aviation metal screw locks, reversing radar sensors, and key-locked tamper-proof memory bays.',
    primaryBtn: { text: 'Explore 360° Systems', link: '/products' },
    secondaryBtn: { text: 'Get a Quote', action: 'quote' },
    trustBadge: 'Thoughtful technology for the road ahead',
    image: '/assets/hero/hero-360-multichannel-cockpit.jpg',
    badge: '360° MULTI-CHANNEL MDVR'
  },
  {
    id: 4,
    counter: '04 / 04',
    eyebrow: 'DRIVER MONITORING',
    headlineWhite: 'Support the',
    headlineHighlight: 'person at the wheel.',
    subheadline:
      'Driver-monitoring and forward-road awareness solutions for supported vehicle platforms.',
    primaryBtn: { text: 'Explore solutions', link: '/products' },
    secondaryBtn: { text: 'Get a Quote', action: 'quote' },
    trustBadge: 'Thoughtful technology for the road ahead',
    image: '/assets/hero/hero-driver-monitoring-cabin.jpg',
    badge: 'DRIVER MONITORING'
  }
];

export const DEFAULT_HOME_SECTION_ORDER = [
  'heroSliderSection',
  'aboutSection',
  'whyChooseUsSection',
  'reviewsSection',
  'productCategoryGridSection',
  'productShowcaseSection',
  'channelPartnersSection',
  'certificatesSection',
  'videoGallerySection',
  'b2bCtaSection'
];

export const DEFAULT_HOME_SECTIONS = {
  heroSliderSection: {
    disabled: false,
    autoplay: true,
    autoplayInterval: 6,
    pauseOnHover: true,
    showArrows: true,
    showDots: true,
    slides: DEFAULT_HERO_SLIDES
  },
  aboutSection: {
    disabled: false,
    eyebrow: 'ESTABLISHED 2019 • CORPORATE OVERVIEW',
    heading: 'Pioneering Automotive Surveillance & Intelligent Telematics in India',
    paragraph1:
      'MB Automotives India (A Unit of MetroBasket) is a dedicated domestic manufacturer of commercial vehicle black boxes, AI-powered smart dashcams, and fleet telematics solutions operating since 2019.',
    paragraph2:
      'Standard consumer dashcams frequently suffer swollen batteries, melted casing, corrupted memory cards, and disconnected power cables when subjected to prolonged 14-hour duty cycles on Indian highway buses and freight trucks.',
    paragraph3:
      'We engineer our telematics hardware from the component level up: incorporating wide DC 9V–36V dynamic voltage clamping, dual supercapacitors rated to 75°C, threaded aviation metal couplings, and key-locked tamper-proof enclosures.',
    primaryButtonText: 'Read Full Company Profile',
    primaryButtonLink: '/about',
    secondaryButtonText: 'Explore Hardware Range',
    secondaryButtonLink: '/products',
    creedLabel: 'CORPORATE CREED',
    stats: [
      { number: '50,000+', label: 'Highway Hours Tested', dataCount: '50000', dataSuffix: '+' },
      { number: '11,570+', label: 'Commercial Units Equipped', dataCount: '11570', dataSuffix: '+' },
      { number: '2019', label: 'Operating Since' },
      { number: '100%', label: 'BIS & ISO 9001 Tested' }
    ],
    image: '/assets/branding/about-hero-image.png',
    imageAlt: 'MB Automotives Commercial Hardware'
  },
  whyChooseUsSection: {
    disabled: false,
    eyebrow: 'AUTOMOTIVE ENDURANCE SPECIFICATIONS',
    heading: 'Why Fleet Operators Choose MB Automotives',
    subtitle:
      'Built from component-level up to survive the severe physical and electrical realities of Indian commercial road transport.',
    features: [
      {
        enabled: true,
        title: 'Dual Supercapacitors (Up to 75°C)',
        subtitle: '',
        description:
          'Completely replaces volatile lithium batteries. Supercapacitors endure extreme Indian summer windshield solar baking up to 75°C with zero fire hazard, zero battery swelling, and millions of duty cycles.',
        icon: 'Zap'
      },
      {
        enabled: true,
        title: 'DC 9V–36V Dynamic Overvoltage Clamping',
        subtitle: '',
        description:
          'Built-in industrial transient suppression diodes clamp hazardous starter kickback spikes encountered during heavy 24V diesel alternator turnover, preventing electrical motherboard blowouts.',
        icon: 'ShieldCheck'
      },
      {
        enabled: true,
        title: 'AI DMS & ADAS Computer Vision',
        subtitle: '',
        description:
          'On-device neural vision processing tracks eye closure, head-nod drowsiness, and smartphone distractions in pitch-dark cabins, triggering immediate high-decibel spoken voice warnings.',
        icon: 'Activity'
      },
      {
        enabled: true,
        title: 'Threaded GX12 Aviation Metal Couplings',
        subtitle: '',
        description:
          'Screw-locking 4-pin metal connectors eliminate loose USB plugs and signal flickering caused by high-vibration rural transit roads, ensuring tamper-proof, locked video signals.',
        icon: 'Cable'
      },
      {
        enabled: true,
        title: 'Key-Locked Anti-Tamper Enclosures',
        subtitle: '',
        description:
          'Physical key-locked doors cover the SD card bays, SIM card slots, and power harnesses, preventing unauthorized drivers or personnel from ejecting or deleting trip footage.',
        icon: 'Lock'
      },
      {
        enabled: true,
        title: 'High-Speed Indian Server Telematics',
        subtitle: '',
        description:
          '4G cloud video playback, live dispatch streaming, and NavIC/IRNSS satellite positioning hosted securely on domestic high-speed Indian servers for strict data privacy and zero latency.',
        icon: 'Radio'
      }
    ]
  },
  reviewsSection: {
    disabled: false,
    eyebrow: 'VERIFIED COMMERCIAL FLEET EVALUATIONS',
    heading: 'Customer Reviews & Ratings',
    subtitle: '',
    autoplay: true,
    autoplayInterval: 5,
    pauseOnHover: true,
    showArrows: true,
    showDots: true
  },
  productCategoryGridSection: {
    disabled: false,
    eyebrow: 'COMMERCIAL HARDWARE CATALOGUE',
    heading: 'Explore Commercial Hardware Categories',
    subtitle:
      'Select a specialized vehicle category to browse all compatible dashcams, multi-channel MDVRs, sensors, and cables.',
    useCmsCategories: false,
    categories: []
  },
  productShowcaseSection: {
    disabled: false,
    eyebrow: 'FEATURED HARDWARE SPOTLIGHT',
    heading: 'Flagship Technology Showcase',
    subtitle:
      'Explore our top trending commercial hardware, newly launched systems, and upcoming intelligent telematics hubs.',
    displayCount: 3,
    trendingTabLabel: 'Trending Now',
    newLaunchTabLabel: 'New Launch',
    upcomingTabLabel: 'Upcoming Products',
    trendingProducts: [],
    newLaunchProducts: [],
    upcomingProducts: []
  },
  channelPartnersSection: {
    disabled: false,
    eyebrow: '',
    heading: 'TRUSTED OEM INTEGRATIONS & CHANNEL PARTNERS',
    subtitle: '',
    maxDisplayCount: 0
  },
  certificatesSection: {
    disabled: false,
    eyebrow: 'STATUTORY ACCREDITATIONS & REGULATORY RECOGNITION',
    heading: 'Certified Quality & Government Homologation',
    subtitle: '',
    maxDisplayCount: 0
  },
  videoGallerySection: {
    disabled: false,
    eyebrow: 'FIELD TESTING EVIDENCE',
    heading: 'Real-World Road Testing & Video Showcase',
    subtitle:
      'Verified highway performance under monsoon rain, low light, and high vibration on heavy commercial transit routes.',
    archiveEyebrow: 'OFFICIAL MEDIA ARCHIVE',
    archiveHeading: 'Products, People & Field Milestones',
    archiveSubtitle:
      'Explore our 20+ unit hardware line, leadership & engineering team, field installations across India, and video documentation.',
    archiveCtaText: 'Explore Complete Media & Field Vault',
    archiveCtaLink: '/gallery',
    archiveCards: []
  },
  b2bCtaSection: {
    disabled: false,
    eyebrow: 'B2B FLEET PROCUREMENT',
    heading: 'Equip Your Fleet with Verified Automotive Vision',
    subheading:
      'Connect directly with our engineering division for custom wiring harnesses, wholesale dealer pricing, and on-site depot installation support.',
    buttonText: 'Call Fleet Sales',
    secondaryButtonText: 'Download Catalogue (PDF)',
    secondaryButtonUrl: '',
    secondaryDocumentUrl: '',
    formHeading: 'Request Fleet Quotation',
    formSubheading: 'Receive customized corporate quotation within 24 hours.',
    submitButtonText: 'Get Official Quotation',
    fleetSizeOptions: [
      '1 - 5 Vehicles',
      '6 - 20 Vehicles',
      '21 - 50 Vehicles',
      '50 - 200 Vehicles',
      '200+ Vehicles (Enterprise Fleet)'
    ]
  }
};

const PRODUCT_REF_PROJECTION = `{
  _id,
  name,
  "slug": slug.current,
  modelNumber,
  shortDescription,
  fullDescription,
  primaryImage,
  gallery,
  specs,
  features,
  showcaseBadgeText,
  showcaseBadgeColor,
  "category": category->{
    _id,
    title,
    "slug": slug.current
  }
}`;

export const PAGE_BY_SLUG_QUERY = `
  *[_type == "page" && slug.current in $slugs] | order(_updatedAt desc)[0] {
    _id,
    title,
    "slug": slug.current,
    isSystemRoute,
    seo {
      metaTitle,
      metaDescription,
      metaKeywords,
      canonicalUrl,
      ogTitle,
      ogDescription,
      ogImage,
      noIndex
    },
    sections[] {
      ...,
      image,
      slides[] {
        ...,
        image,
        foregroundImage
      },
      features[] {
        ...,
        image
      },
      categories[] {
        ...,
        image
      },
      archiveCards[] {
        ...,
        image
      },
      cards[] {
        ...,
        image,
        "documentUrl": coalesce(documentRef->file.asset->url, documentRef->externalUrl)
      },
      "secondaryDocumentUrl": coalesce(secondaryDocument->file.asset->url, secondaryDocument->externalUrl),
      "supportingDocumentUrl": coalesce(supportingDocument->file.asset->url, supportingDocument->externalUrl),
      trendingProducts[]-> ${PRODUCT_REF_PROJECTION},
      newLaunchProducts[]-> ${PRODUCT_REF_PROJECTION},
      upcomingProducts[]-> ${PRODUCT_REF_PROJECTION}
    }
  }
`;

function pickText(value, fallback) {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed !== '' ? trimmed : fallback;
  }
  return fallback;
}

export function normalizeSeoData(rawSeo) {
  if (!rawSeo || typeof rawSeo !== 'object') return null;
  const ogImageUrl = urlForImage(rawSeo.ogImage) || '';
  return {
    metaTitle: (rawSeo.metaTitle || '').trim(),
    metaDescription: (rawSeo.metaDescription || '').trim(),
    metaKeywords: (rawSeo.metaKeywords || '').trim(),
    canonicalUrl: (rawSeo.canonicalUrl || '').trim(),
    ogTitle: (rawSeo.ogTitle || '').trim(),
    ogDescription: (rawSeo.ogDescription || '').trim(),
    ogImageUrl,
    ogImageAlt: (rawSeo.ogImage?.alt || '').trim(),
    noIndex: Boolean(rawSeo.noIndex)
  };
}

/**
 * Normalizes `heroSliderSection` slides with strict field-level fallback
 * so partial CMS edits never clear headlines, links, or images.
 */
export function normalizeHeroSliderSection(cmsSection, fallbackSection = DEFAULT_HOME_SECTIONS.heroSliderSection) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }

  const parsedInterval = Number(cmsSection.autoplayInterval);
  const autoplayInterval =
    Number.isFinite(parsedInterval) && parsedInterval > 0
      ? Math.min(20, Math.max(2, Math.round(parsedInterval)))
      : fallbackSection.autoplayInterval || 6;

  const rawSlides = Array.isArray(cmsSection.slides) ? cmsSection.slides : [];
  const activeRawSlides = rawSlides.filter((s) => s && typeof s === 'object' && s.enabled !== false);
  if (rawSlides.length === 0) {
    return {
      ...fallbackSection,
      disabled: cmsSection.disabled === true,
      autoplay: typeof cmsSection.autoplay === 'boolean' ? cmsSection.autoplay : fallbackSection.autoplay !== false,
      autoplayInterval,
      pauseOnHover:
        typeof cmsSection.pauseOnHover === 'boolean'
          ? cmsSection.pauseOnHover
          : fallbackSection.pauseOnHover !== false,
      showArrows:
        typeof cmsSection.showArrows === 'boolean' ? cmsSection.showArrows : fallbackSection.showArrows !== false,
      showDots: typeof cmsSection.showDots === 'boolean' ? cmsSection.showDots : fallbackSection.showDots !== false
    };
  }

  const total = activeRawSlides.length;
  const normalizedSlides = activeRawSlides
    .map((slide, idx) => {
      const base = DEFAULT_HERO_SLIDES[idx] || DEFAULT_HERO_SLIDES[0];
      const resolvedImg = urlForImage(slide.image);
      const resolvedForegroundImg = urlForImage(slide.foregroundImage);
      const formattedCounter = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      const secondaryLink = typeof slide.secondaryButtonLink === 'string' ? slide.secondaryButtonLink.trim() : '';

      return {
        id: slide._key || base.id || idx + 1,
        counter: pickText(slide.counter, idx < DEFAULT_HERO_SLIDES.length ? base.counter : formattedCounter),
        eyebrow: pickText(slide.eyebrow, base.eyebrow),
        headlineWhite: pickText(slide.headlineWhite, base.headlineWhite),
        headlineHighlight: pickText(slide.headlineHighlight, base.headlineHighlight),
        subheadline: pickText(slide.subheadline, base.subheadline),
        primaryBtn: {
          text: pickText(slide.primaryButtonText, base.primaryBtn.text),
          link: pickText(slide.primaryButtonLink, base.primaryBtn.link)
        },
        secondaryBtn: {
          text: pickText(slide.secondaryButtonText, base.secondaryBtn.text),
          action: secondaryLink ? '' : base.secondaryBtn?.action || 'quote',
          link: secondaryLink || base.secondaryBtn?.link || ''
        },
        trustBadge: pickText(slide.trustBadge, base.trustBadge),
        image: resolvedImg || base.image,
        imageAlt: pickText(slide.image?.alt, `${pickText(slide.headlineWhite, base.headlineWhite)} ${pickText(slide.headlineHighlight, base.headlineHighlight)}`),
        foregroundImage: resolvedForegroundImg || '',
        foregroundImageAlt: pickText(slide.foregroundImage?.alt, ''),
        badge: pickText(slide.statusBadge, base.badge)
      };
    })
    .filter(Boolean);

  return {
    disabled: cmsSection.disabled === true,
    autoplay: typeof cmsSection.autoplay === 'boolean' ? cmsSection.autoplay : fallbackSection.autoplay !== false,
    autoplayInterval,
    pauseOnHover:
      typeof cmsSection.pauseOnHover === 'boolean'
        ? cmsSection.pauseOnHover
        : fallbackSection.pauseOnHover !== false,
    showArrows:
      typeof cmsSection.showArrows === 'boolean' ? cmsSection.showArrows : fallbackSection.showArrows !== false,
    showDots: typeof cmsSection.showDots === 'boolean' ? cmsSection.showDots : fallbackSection.showDots !== false,
    slides: normalizedSlides.length > 0 ? normalizedSlides : []
  };
}

/**
 * Normalizes `aboutSection` with strict field-level merging.
 */
export function normalizeAboutSection(cmsSection, fallbackSection = DEFAULT_HOME_SECTIONS.aboutSection) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }

  const cmsStats = Array.isArray(cmsSection.stats) ? cmsSection.stats : [];
  const mergedStats =
    cmsStats.length > 0
      ? cmsStats
          .map((stat, idx) => {
            const baseStat = fallbackSection.stats[idx] || {};
            const number = pickText(stat?.number, baseStat.number || '');
            const label = pickText(stat?.label, baseStat.label || '');
            if (!number && !label) return null;
            return {
              ...baseStat,
              number,
              label,
              dataCount: number === baseStat.number ? baseStat.dataCount : undefined,
              dataSuffix: number === baseStat.number ? baseStat.dataSuffix : undefined
            };
          })
          .filter(Boolean)
      : fallbackSection.stats;

  const finalStats = mergedStats.length > 0 ? mergedStats : fallbackSection.stats;

  return {
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    paragraph1: pickText(cmsSection.paragraph1, fallbackSection.paragraph1),
    paragraph2: pickText(cmsSection.paragraph2, fallbackSection.paragraph2),
    paragraph3: pickText(cmsSection.paragraph3, fallbackSection.paragraph3),
    primaryButtonText: pickText(cmsSection.primaryButtonText, fallbackSection.primaryButtonText),
    primaryButtonLink: pickText(cmsSection.primaryButtonLink, fallbackSection.primaryButtonLink),
    secondaryButtonText: pickText(cmsSection.secondaryButtonText, fallbackSection.secondaryButtonText),
    secondaryButtonLink: pickText(cmsSection.secondaryButtonLink, fallbackSection.secondaryButtonLink),
    creedLabel: pickText(cmsSection.creedLabel, fallbackSection.creedLabel),
    stats: finalStats,
    image: urlForImage(cmsSection.image) || fallbackSection.image,
    imageAlt: pickText(cmsSection.image?.alt, fallbackSection.imageAlt)
  };
}

/**
 * Normalizes `whyChooseUsSection` with strict field-level merging.
 */
export function normalizeWhyChooseUsSection(
  cmsSection,
  fallbackSection = DEFAULT_HOME_SECTIONS.whyChooseUsSection
) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }

  const cmsFeatures = Array.isArray(cmsSection.features) ? cmsSection.features : [];
  const mergedFeatures =
    cmsFeatures.length > 0
      ? cmsFeatures
          .filter((feat) => feat && feat.enabled !== false)
          .map((feat, idx) => {
            const baseFeat = fallbackSection.features[idx] || {};
            const title = pickText(feat?.title, baseFeat.title || '');
            const description = pickText(feat?.description, baseFeat.description || '');
            if (!title && !description) return null;
            return {
              enabled: true,
              title,
              subtitle: pickText(feat?.subtitle, baseFeat.subtitle || ''),
              description,
              icon: pickText(feat?.icon, baseFeat.icon || 'ShieldCheck'),
              image: urlForImage(feat?.image) || '',
              imageAlt: pickText(feat?.image?.alt, title)
            };
          })
          .filter(Boolean)
      : fallbackSection.features;

  const finalFeatures = mergedFeatures.length > 0 ? mergedFeatures : fallbackSection.features;

  return {
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subtitle: pickText(cmsSection.subtitle, fallbackSection.subtitle),
    features: finalFeatures
  };
}

export function normalizeReviewsSection(cmsSection, fallbackSection = DEFAULT_HOME_SECTIONS.reviewsSection) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }

  const parsedInterval = Number(cmsSection.autoplayInterval);
  const autoplayInterval =
    Number.isFinite(parsedInterval) && parsedInterval > 0
      ? Math.min(30, Math.max(2, Math.round(parsedInterval)))
      : fallbackSection.autoplayInterval || 5;

  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subtitle: pickText(cmsSection.subtitle, fallbackSection.subtitle || ''),
    autoplay: typeof cmsSection.autoplay === 'boolean' ? cmsSection.autoplay : fallbackSection.autoplay !== false,
    autoplayInterval,
    pauseOnHover:
      typeof cmsSection.pauseOnHover === 'boolean' ? cmsSection.pauseOnHover : fallbackSection.pauseOnHover !== false,
    showArrows:
      typeof cmsSection.showArrows === 'boolean' ? cmsSection.showArrows : fallbackSection.showArrows !== false,
    showDots:
      typeof cmsSection.showDots === 'boolean' ? cmsSection.showDots : fallbackSection.showDots !== false
  };
}

function normalizeBasicSection(cmsSection, fallbackSection) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }
  const parsedCount = Number(cmsSection.maxDisplayCount);
  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subtitle: pickText(cmsSection.subtitle, fallbackSection.subtitle || ''),
    maxDisplayCount: Number.isFinite(parsedCount) && parsedCount > 0 ? Math.round(parsedCount) : fallbackSection.maxDisplayCount || 0
  };
}

export function normalizeCategoryGridSection(
  cmsSection,
  fallbackSection = DEFAULT_HOME_SECTIONS.productCategoryGridSection
) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }
  const rawCategories = Array.isArray(cmsSection.categories) ? cmsSection.categories : [];
  const categories = rawCategories
    .filter((c) => c && c.enabled !== false && (c.title || c.link))
    .map((c, idx) => ({
      id: c._key || `cat-${idx + 1}`,
      title: (c.title || '').trim(),
      description: (c.description || '').trim(),
      link: (c.link || '/products').trim(),
      actionLabel: (c.actionLabel || 'Browse Category').trim(),
      icon: (c.icon || 'Video').trim(),
      image: urlForImage(c.image) || '',
      imageAlt: (c.image?.alt || c.title || '').trim()
    }));

  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subtitle: pickText(cmsSection.subtitle, fallbackSection.subtitle),
    useCmsCategories: Boolean(cmsSection.useCmsCategories),
    categories
  };
}

export function normalizeProductShowcaseSection(
  cmsSection,
  fallbackSection = DEFAULT_HOME_SECTIONS.productShowcaseSection
) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }
  const parsedCount = Number(cmsSection.displayCount);
  const displayCount =
    Number.isFinite(parsedCount) && parsedCount > 0
      ? Math.min(12, Math.max(1, Math.round(parsedCount)))
      : fallbackSection.displayCount || 3;

  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subtitle: pickText(cmsSection.subtitle, fallbackSection.subtitle),
    displayCount,
    trendingTabLabel: pickText(cmsSection.trendingTabLabel, fallbackSection.trendingTabLabel),
    newLaunchTabLabel: pickText(cmsSection.newLaunchTabLabel, fallbackSection.newLaunchTabLabel),
    upcomingTabLabel: pickText(cmsSection.upcomingTabLabel, fallbackSection.upcomingTabLabel),
    trendingProducts: Array.isArray(cmsSection.trendingProducts) ? cmsSection.trendingProducts.filter(Boolean) : [],
    newLaunchProducts: Array.isArray(cmsSection.newLaunchProducts) ? cmsSection.newLaunchProducts.filter(Boolean) : [],
    upcomingProducts: Array.isArray(cmsSection.upcomingProducts) ? cmsSection.upcomingProducts.filter(Boolean) : []
  };
}

export function normalizeVideoGallerySection(
  cmsSection,
  fallbackSection = DEFAULT_HOME_SECTIONS.videoGallerySection
) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }
  const rawArchive = Array.isArray(cmsSection.archiveCards) ? cmsSection.archiveCards : [];
  const archiveCards = rawArchive
    .filter((card) => card && card.enabled !== false && (card.title || card.link))
    .map((card, idx) => ({
      id: card._key || `archive-${idx + 1}`,
      badge: (card.badge || '').trim(),
      title: (card.title || '').trim(),
      description: (card.description || '').trim(),
      buttonText: (card.buttonText || 'Open Gallery').trim(),
      link: (card.link || '/gallery').trim(),
      isVideoHub: Boolean(card.isVideoHub),
      image: urlForImage(card.image) || '',
      imageAlt: (card.image?.alt || card.title || '').trim()
    }));

  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subtitle: pickText(cmsSection.subtitle, fallbackSection.subtitle),
    archiveEyebrow: pickText(cmsSection.archiveEyebrow, fallbackSection.archiveEyebrow),
    archiveHeading: pickText(cmsSection.archiveHeading, fallbackSection.archiveHeading),
    archiveSubtitle: pickText(cmsSection.archiveSubtitle, fallbackSection.archiveSubtitle),
    archiveCtaText: pickText(cmsSection.archiveCtaText, fallbackSection.archiveCtaText),
    archiveCtaLink: pickText(cmsSection.archiveCtaLink, fallbackSection.archiveCtaLink),
    archiveCards
  };
}

export function normalizeB2bCtaSection(cmsSection, fallbackSection = DEFAULT_HOME_SECTIONS.b2bCtaSection) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }
  const customOptions = Array.isArray(cmsSection.fleetSizeOptions)
    ? cmsSection.fleetSizeOptions.map((o) => (typeof o === 'string' ? o.trim() : '')).filter(Boolean)
    : [];

  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subheading: pickText(cmsSection.subheading, fallbackSection.subheading),
    buttonText: pickText(cmsSection.buttonText, fallbackSection.buttonText),
    secondaryButtonText: pickText(cmsSection.secondaryButtonText, fallbackSection.secondaryButtonText),
    secondaryButtonUrl: pickText(cmsSection.secondaryButtonUrl, fallbackSection.secondaryButtonUrl),
    secondaryDocumentUrl: pickText(cmsSection.secondaryDocumentUrl, fallbackSection.secondaryDocumentUrl),
    formHeading: pickText(cmsSection.formHeading, fallbackSection.formHeading),
    formSubheading: pickText(cmsSection.formSubheading, fallbackSection.formSubheading),
    submitButtonText: pickText(cmsSection.submitButtonText, fallbackSection.submitButtonText),
    fleetSizeOptions: customOptions.length > 0 ? customOptions : fallbackSection.fleetSizeOptions
  };
}

/**
 * Normalizes a Sanity `page` document and merges all supported sections with
 * verified homepage defaults while honoring Sanity section order.
 */
export function normalizeHomePageContent(pageDoc, fallbackSections = DEFAULT_HOME_SECTIONS) {
  if (!pageDoc || typeof pageDoc !== 'object') {
    return {
      sections: fallbackSections,
      orderedSectionKeys: DEFAULT_HOME_SECTION_ORDER,
      seo: null,
      cmsActive: false
    };
  }

  const rawSections = Array.isArray(pageDoc.sections) ? pageDoc.sections : [];
  const byType = new Map();
  const cmsOrder = [];

  rawSections.forEach((sec) => {
    if (!sec?._type) return;
    if (!byType.has(sec._type)) {
      byType.set(sec._type, sec);
      if (DEFAULT_HOME_SECTION_ORDER.includes(sec._type)) {
        cmsOrder.push(sec._type);
      }
    }
  });

  const orderedSectionKeys = [
    ...cmsOrder,
    ...DEFAULT_HOME_SECTION_ORDER.filter((key) => !cmsOrder.includes(key))
  ];

  const sections = {
    heroSliderSection: normalizeHeroSliderSection(byType.get('heroSliderSection'), fallbackSections.heroSliderSection),
    aboutSection: normalizeAboutSection(byType.get('aboutSection'), fallbackSections.aboutSection),
    whyChooseUsSection: normalizeWhyChooseUsSection(
      byType.get('whyChooseUsSection'),
      fallbackSections.whyChooseUsSection
    ),
    reviewsSection: normalizeReviewsSection(byType.get('reviewsSection'), fallbackSections.reviewsSection),
    productCategoryGridSection: normalizeCategoryGridSection(
      byType.get('productCategoryGridSection'),
      fallbackSections.productCategoryGridSection
    ),
    productShowcaseSection: normalizeProductShowcaseSection(
      byType.get('productShowcaseSection'),
      fallbackSections.productShowcaseSection
    ),
    channelPartnersSection: normalizeBasicSection(
      byType.get('channelPartnersSection'),
      fallbackSections.channelPartnersSection
    ),
    certificatesSection: normalizeBasicSection(
      byType.get('certificatesSection'),
      fallbackSections.certificatesSection
    ),
    videoGallerySection: normalizeVideoGallerySection(
      byType.get('videoGallerySection'),
      fallbackSections.videoGallerySection
    ),
    b2bCtaSection: normalizeB2bCtaSection(byType.get('b2bCtaSection'), fallbackSections.b2bCtaSection)
  };

  return {
    sections,
    orderedSectionKeys,
    seo: normalizeSeoData(pageDoc.seo),
    cmsActive: true
  };
}

export function normalizePageBanner(sec, fallback = {}) {
  if (!sec || typeof sec !== 'object') return { ...fallback, disabled: false };
  return {
    disabled: sec.disabled === true,
    eyebrow: pickText(sec.eyebrow, fallback.eyebrow || ''),
    heading: pickText(sec.heading, fallback.heading || ''),
    subtitle: pickText(sec.subtitle, fallback.subtitle || ''),
    searchPlaceholder: pickText(sec.searchPlaceholder, fallback.searchPlaceholder || '')
  };
}

export function normalizeStatsBand(sec, fallback = []) {
  if (!sec || typeof sec !== 'object') return { disabled: false, items: fallback };
  const rawItems = Array.isArray(sec.items) ? sec.items : [];
  const items =
    rawItems.length > 0
      ? rawItems
          .filter((item) => item && (item.title || item.subtitle))
          .map((item, idx) => ({
            ...(fallback[idx] || {}),
            title: (item.title || '').trim(),
            subtitle: (item.subtitle || '').trim(),
            icon: (item.icon || fallback[idx]?.icon || 'Award').trim(),
            dataCount: (item.dataCount || '').trim(),
            dataSuffix: (item.dataSuffix || '').trim()
          }))
      : fallback;
  return {
    disabled: sec.disabled === true,
    items
  };
}

export function normalizePillarsGrid(sec, fallback = {}) {
  if (!sec || typeof sec !== 'object') return { ...fallback, disabled: false };
  const rawCards = Array.isArray(sec.cards) ? sec.cards : [];
  const cards =
    rawCards.length > 0
      ? rawCards
          .filter((card) => card && card.enabled !== false && (card.title || card.description))
          .map((card, idx) => ({
            id: card._key || `card-${idx + 1}`,
            badge: (card.badge || '').trim(),
            title: (card.title || '').trim(),
            description: (card.description || '').trim(),
            highlightLeft: (card.highlightLeft || '').trim(),
            highlightRight: (card.highlightRight || '').trim(),
            icon: (card.icon || 'ShieldCheck').trim(),
            image: urlForImage(card.image) || '',
            imageAlt: (card.image?.alt || card.title || '').trim(),
            buttonText: (card.buttonText || '').trim(),
            linkUrl: (card.linkUrl || '').trim(),
            documentUrl: (card.documentUrl || '').trim()
          }))
      : fallback.cards || [];

  return {
    disabled: sec.disabled === true,
    sectionKey: (sec.sectionKey || fallback.sectionKey || '').trim(),
    eyebrow: pickText(sec.eyebrow, fallback.eyebrow || ''),
    heading: pickText(sec.heading, fallback.heading || ''),
    subtitle: pickText(sec.subtitle, fallback.subtitle || ''),
    cards
  };
}

export function normalizeCtaBanner(sec, fallback = {}) {
  if (!sec || typeof sec !== 'object') return { ...fallback, disabled: false };
  const rawBullets = Array.isArray(sec.bullets)
    ? sec.bullets.map((b) => (typeof b === 'string' ? b.trim() : '')).filter(Boolean)
    : [];
  return {
    disabled: sec.disabled === true,
    badge: pickText(sec.badge, fallback.badge || ''),
    eyebrow: pickText(sec.eyebrow, fallback.eyebrow || ''),
    heading: pickText(sec.heading, fallback.heading || ''),
    subtitle: pickText(sec.subtitle, fallback.subtitle || ''),
    bullets: rawBullets.length > 0 ? rawBullets : (fallback.bullets || []),
    sideTitle: pickText(sec.sideTitle, fallback.sideTitle || ''),
    sideDescription: pickText(sec.sideDescription, fallback.sideDescription || ''),
    primaryButtonText: pickText(sec.primaryButtonText, fallback.primaryButtonText || ''),
    primaryButtonLink: pickText(sec.primaryButtonLink, fallback.primaryButtonLink || ''),
    secondaryButtonText: pickText(sec.secondaryButtonText, fallback.secondaryButtonText || ''),
    secondaryButtonLink: pickText(sec.secondaryButtonLink, fallback.secondaryButtonLink || '')
  };
}

export function normalizeWarrantyPolicy(sec, fallback = {}) {
  if (!sec || typeof sec !== 'object') return { ...fallback, disabled: false };
  const coverageTerms = Array.isArray(sec.coverageTerms)
    ? sec.coverageTerms.map((t) => (typeof t === 'string' ? t.trim() : '')).filter(Boolean)
    : [];
  const instructions = Array.isArray(sec.instructions)
    ? sec.instructions.map((t) => (typeof t === 'string' ? t.trim() : '')).filter(Boolean)
    : [];
  return {
    disabled: sec.disabled === true,
    registerTabLabel: pickText(sec.registerTabLabel, fallback.registerTabLabel || 'Register Product Warranty'),
    checkTabLabel: pickText(sec.checkTabLabel, fallback.checkTabLabel || 'Check Registration Status'),
    policyHeading: pickText(sec.policyHeading, fallback.policyHeading || 'Warranty Terms & Verification Guidelines'),
    policyDescription: pickText(sec.policyDescription, fallback.policyDescription || ''),
    coverageTerms: coverageTerms.length > 0 ? coverageTerms : (fallback.coverageTerms || []),
    instructions: instructions.length > 0 ? instructions : (fallback.instructions || []),
    supportingDocumentUrl: pickText(sec.supportingDocumentUrl, fallback.supportingDocumentUrl || ''),
    supportingDocLabel: pickText(sec.supportingDocLabel, fallback.supportingDocLabel || ''),
    lookupNotice: pickText(sec.lookupNotice, fallback.lookupNotice || '')
  };
}

export function normalizeContactSection(sec, fallback = {}) {
  if (!sec || typeof sec !== 'object') return { ...fallback, disabled: false };
  const subjectOptions = Array.isArray(sec.subjectOptions)
    ? sec.subjectOptions.map((o) => (typeof o === 'string' ? o.trim() : '')).filter(Boolean)
    : [];
  return {
    disabled: sec.disabled === true,
    formEyebrow: pickText(sec.formEyebrow, fallback.formEyebrow || 'SEND US A MESSAGE'),
    formHeading: pickText(sec.formHeading, fallback.formHeading || 'Commercial & Fleet Inquiry'),
    formSubtitle: pickText(sec.formSubtitle, fallback.formSubtitle || ''),
    submitButtonText: pickText(sec.submitButtonText, fallback.submitButtonText || 'Send Commercial Inquiry'),
    successTitle: pickText(sec.successTitle, fallback.successTitle || 'Inquiry Received Successfully'),
    successMessage: pickText(sec.successMessage, fallback.successMessage || ''),
    infoCardTitle: pickText(sec.infoCardTitle, fallback.infoCardTitle || 'Facility Addresses & Telephones'),
    subjectOptions: subjectOptions.length > 0 ? subjectOptions : (fallback.subjectOptions || [])
  };
}

/**
 * Normalizes any inner Sanity `page` document cleanly into structured helpers
 * so every inner page renders editable banners, stats, grids, CTAs, and SEO metadata.
 */
export function normalizeGenericPageContent(pageDoc) {
  if (!pageDoc || typeof pageDoc !== 'object') {
    return {
      title: '',
      slug: '',
      seo: null,
      sections: [],
      banner: null,
      statsBands: [],
      pillarsGrids: [],
      pillarsByKey: {},
      aboutSection: null,
      whyChooseUsSection: null,
      ctaBanners: [],
      b2bCtaSection: null,
      warrantyPolicy: null,
      contactSection: null,
      applicationsSection: null,
      downloadsSection: null,
      faqSection: null,
      partnersSection: null,
      certificatesSection: null,
      videoGallerySection: null,
      cmsActive: false
    };
  }

  const rawSections = Array.isArray(pageDoc.sections) ? pageDoc.sections : [];
  const firstByType = new Map();
  const bannerRaw = rawSections.find((s) => s?._type === 'pageBannerSection');
  const statsBands = [];
  const pillarsGrids = [];
  const pillarsByKey = {};
  const ctaBanners = [];

  rawSections.forEach((sec) => {
    if (!sec?._type) return;
    if (!firstByType.has(sec._type)) firstByType.set(sec._type, sec);
    if (sec._type === 'statsBandSection') {
      statsBands.push(normalizeStatsBand(sec));
    } else if (sec._type === 'pillarsGridSection') {
      const normalized = normalizePillarsGrid(sec);
      pillarsGrids.push(normalized);
      if (normalized.sectionKey) {
        pillarsByKey[normalized.sectionKey.toLowerCase()] = normalized;
      }
    } else if (sec._type === 'ctaBannerSection') {
      ctaBanners.push(normalizeCtaBanner(sec));
    }
  });

  return {
    title: (pageDoc.title || '').trim(),
    slug: (pageDoc.slug || '').trim(),
    seo: normalizeSeoData(pageDoc.seo),
    sections: rawSections,
    banner: bannerRaw ? normalizePageBanner(bannerRaw) : null,
    statsBands,
    pillarsGrids,
    pillarsByKey,
    aboutSection: firstByType.has('aboutSection') ? normalizeAboutSection(firstByType.get('aboutSection')) : null,
    whyChooseUsSection: firstByType.has('whyChooseUsSection')
      ? normalizeWhyChooseUsSection(firstByType.get('whyChooseUsSection'))
      : null,
    ctaBanners,
    b2bCtaSection: firstByType.has('b2bCtaSection') ? normalizeB2bCtaSection(firstByType.get('b2bCtaSection')) : null,
    warrantyPolicy: firstByType.has('warrantyPolicySection')
      ? normalizeWarrantyPolicy(firstByType.get('warrantyPolicySection'))
      : null,
    contactSection: firstByType.has('contactSection')
      ? normalizeContactSection(firstByType.get('contactSection'))
      : null,
    applicationsSection: firstByType.has('applicationsSection')
      ? normalizeBasicSection(firstByType.get('applicationsSection'), {})
      : null,
    downloadsSection: firstByType.has('downloadsSection')
      ? normalizeBasicSection(firstByType.get('downloadsSection'), {})
      : null,
    faqSection: firstByType.has('faqSection') ? normalizeBasicSection(firstByType.get('faqSection'), {}) : null,
    partnersSection: firstByType.has('channelPartnersSection')
      ? normalizeBasicSection(firstByType.get('channelPartnersSection'), {})
      : null,
    certificatesSection: firstByType.has('certificatesSection')
      ? normalizeBasicSection(firstByType.get('certificatesSection'), {})
      : null,
    videoGallerySection: firstByType.has('videoGallerySection')
      ? normalizeVideoGallerySection(firstByType.get('videoGallerySection'), {})
      : null,
    cmsActive: true
  };
}

const pagePromiseCache = new Map();
const pageSnapshotCache = new Map();
const CACHE_TTL_MS = 10000;

export function clearHomePageCache() {
  pageSnapshotCache.clear();
  pagePromiseCache.clear();
}

export const clearPageCache = clearHomePageCache;

if (typeof window !== 'undefined') {
  window.addEventListener('mb-preview-changed', clearHomePageCache);
}

function getFallbackHomeSnapshot() {
  return {
    sections: DEFAULT_HOME_SECTIONS,
    orderedSectionKeys: DEFAULT_HOME_SECTION_ORDER,
    seo: null,
    cmsActive: false
  };
}

/**
 * Fetches published `page` content from Sanity for a given slug (defaults to "home")
 * and merges safely with verified local fallback sections.
 */
export async function fetchHomePageContentFromCms({ forceRefresh = false } = {}) {
  const cacheKey = 'home';
  const now = Date.now();
  const cached = pageSnapshotCache.get(cacheKey);
  if (!forceRefresh && cached && now - cached.cachedAtMs < CACHE_TTL_MS) {
    return cached.snapshot;
  }

  const inFlight = pagePromiseCache.get(cacheKey);
  if (!forceRefresh && inFlight) {
    return inFlight;
  }

  const promise = (async () => {
    const res = await safeFetchCmsWithStatus(PAGE_BY_SLUG_QUERY, { slugs: ['home', '/'] }, null, {
      resource: 'homePage'
    });
    const snapshot = res.ok && res.data
      ? normalizeHomePageContent(res.data, DEFAULT_HOME_SECTIONS)
      : getFallbackHomeSnapshot();
    pageSnapshotCache.set(cacheKey, { snapshot, cachedAtMs: Date.now() });
    pagePromiseCache.delete(cacheKey);
    return snapshot;
  })().catch(() => {
    pagePromiseCache.delete(cacheKey);
    return getFallbackHomeSnapshot();
  });

  pagePromiseCache.set(cacheKey, promise);
  return promise;
}

/**
 * Universal inner-page CMS fetcher by slug list (e.g. ['about', '/about']).
 */
export async function fetchPageContentFromCms(slugOrSlugs, { forceRefresh = false } = {}) {
  const slugs = Array.isArray(slugOrSlugs)
    ? slugOrSlugs.map((s) => String(s || '').trim()).filter(Boolean)
    : [String(slugOrSlugs || '').trim()].filter(Boolean);
  if (slugs.length === 0) return normalizeGenericPageContent(null);

  const cacheKey = `page:${slugs.join('|')}`;
  const now = Date.now();
  const cached = pageSnapshotCache.get(cacheKey);
  if (!forceRefresh && cached && now - cached.cachedAtMs < CACHE_TTL_MS) {
    return cached.snapshot;
  }

  const inFlight = pagePromiseCache.get(cacheKey);
  if (!forceRefresh && inFlight) {
    return inFlight;
  }

  const promise = (async () => {
    const res = await safeFetchCmsWithStatus(PAGE_BY_SLUG_QUERY, { slugs }, null, {
      resource: 'pageBySlug'
    });
    const snapshot = normalizeGenericPageContent(res.ok ? res.data : null);
    pageSnapshotCache.set(cacheKey, { snapshot, cachedAtMs: Date.now() });
    pagePromiseCache.delete(cacheKey);
    return snapshot;
  })().catch(() => {
    pagePromiseCache.delete(cacheKey);
    return normalizeGenericPageContent(null);
  });

  pagePromiseCache.set(cacheKey, promise);
  return promise;
}

/**
 * React hook returning instant fallback homepage sections + Hero slides,
 * updating cleanly with published Sanity `page` (`home`) content when available.
 */
export function useHomePageContent() {
  const cached = pageSnapshotCache.get('home')?.snapshot;
  const [state, setState] = useState(() => ({
    ...(cached || getFallbackHomeSnapshot()),
    loading: !cached
  }));

  useEffect(() => {
    let active = true;
    const load = (forceRefresh = false) => {
      fetchHomePageContentFromCms({ forceRefresh }).then((snapshot) => {
        if (!active) return;
        setState({
          ...snapshot,
          loading: false
        });
      });
    };

    load(false);

    const handlePreviewChange = () => {
      clearHomePageCache();
      load(true);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mb-preview-changed', handlePreviewChange);
    }

    return () => {
      active = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('mb-preview-changed', handlePreviewChange);
      }
    };
  }, []);

  return state;
}

/**
 * React hook for any inner page managed via Sanity `page` documents.
 */
export function usePageContent(slugOrSlugs) {
  const slugsKey = Array.isArray(slugOrSlugs)
    ? slugOrSlugs.map((s) => String(s || '').trim()).filter(Boolean).join('|')
    : String(slugOrSlugs || '').trim();

  const slugs = useMemo(() => (slugsKey ? slugsKey.split('|') : []), [slugsKey]);
  const cacheKey = `page:${slugsKey}`;
  const cached = pageSnapshotCache.get(cacheKey)?.snapshot;

  const [state, setState] = useState(() => ({
    ...(cached || normalizeGenericPageContent(null)),
    loading: !cached
  }));

  useEffect(() => {
    if (slugs.length === 0) return undefined;
    let active = true;
    const load = (forceRefresh = false) => {
      fetchPageContentFromCms(slugs, { forceRefresh }).then((snapshot) => {
        if (!active) return;
        setState({
          ...snapshot,
          loading: false
        });
      });
    };

    load(false);

    const handlePreviewChange = () => {
      clearHomePageCache();
      load(true);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mb-preview-changed', handlePreviewChange);
    }

    return () => {
      active = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('mb-preview-changed', handlePreviewChange);
      }
    };
  }, [slugs]);

  return state;
}
