import { useState, useEffect } from 'react';
import { safeFetchCms, urlForImage } from './sanityClient';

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

export const DEFAULT_HOME_SECTIONS = {
  heroSliderSection: {
    disabled: false,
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
    stats: [
      { number: '50,000+', label: 'Highway Hours Tested', dataCount: '50000', dataSuffix: '+' },
      { number: '11,570+', label: 'Commercial Units Equipped', dataCount: '11570', dataSuffix: '+' },
      { number: '2019', label: 'Operating Since' },
      { number: '100%', label: 'BIS & ISO 9001 Tested' }
    ],
    image: '/assets/branding/about-hero-image.png'
  },
  whyChooseUsSection: {
    disabled: false,
    eyebrow: 'AUTOMOTIVE ENDURANCE SPECIFICATIONS',
    heading: 'Why Fleet Operators Choose MB Automotives',
    subtitle:
      'Built from component-level up to survive the severe physical and electrical realities of Indian commercial road transport.',
    features: [
      {
        title: 'Dual Supercapacitors (Up to 75°C)',
        subtitle: '',
        description:
          'Completely replaces volatile lithium batteries. Supercapacitors endure extreme Indian summer windshield solar baking up to 75°C with zero fire hazard, zero battery swelling, and millions of duty cycles.',
        icon: 'Zap'
      },
      {
        title: 'DC 9V–36V Dynamic Overvoltage Clamping',
        subtitle: '',
        description:
          'Built-in industrial transient suppression diodes clamp hazardous starter kickback spikes encountered during heavy 24V diesel alternator turnover, preventing electrical motherboard blowouts.',
        icon: 'ShieldCheck'
      },
      {
        title: 'AI DMS & ADAS Computer Vision',
        subtitle: '',
        description:
          'On-device neural vision processing tracks eye closure, head-nod drowsiness, and smartphone distractions in pitch-dark cabins, triggering immediate high-decibel spoken voice warnings.',
        icon: 'Activity'
      },
      {
        title: 'Threaded GX12 Aviation Metal Couplings',
        subtitle: '',
        description:
          'Screw-locking 4-pin metal connectors eliminate loose USB plugs and signal flickering caused by high-vibration rural transit roads, ensuring tamper-proof, locked video signals.',
        icon: 'Cable'
      },
      {
        title: 'Key-Locked Anti-Tamper Enclosures',
        subtitle: '',
        description:
          'Physical key-locked doors cover the SD card bays, SIM card slots, and power harnesses, preventing unauthorized drivers or personnel from ejecting or deleting trip footage.',
        icon: 'Lock'
      },
      {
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
      'Select a specialized vehicle category to browse all compatible dashcams, multi-channel MDVRs, sensors, and cables.'
  },
  productShowcaseSection: {
    disabled: false,
    eyebrow: 'FEATURED HARDWARE SPOTLIGHT',
    heading: 'Flagship Technology Showcase',
    subtitle:
      'Explore our top trending commercial hardware, newly launched systems, and upcoming intelligent telematics hubs.'
  },
  channelPartnersSection: {
    disabled: false,
    eyebrow: '',
    heading: 'TRUSTED OEM INTEGRATIONS & CHANNEL PARTNERS'
  },
  certificatesSection: {
    disabled: false,
    eyebrow: 'STATUTORY ACCREDITATIONS & REGULATORY RECOGNITION',
    heading: 'Certified Quality & Government Homologation'
  },
  videoGallerySection: {
    disabled: false,
    eyebrow: 'FIELD TESTING EVIDENCE',
    heading: 'Real-World Road Testing & Video Showcase',
    subtitle:
      'Verified highway performance under monsoon rain, low light, and high vibration on heavy commercial transit routes.'
  },
  b2bCtaSection: {
    disabled: false,
    eyebrow: 'B2B FLEET PROCUREMENT',
    heading: 'Equip Your Fleet with Verified Automotive Vision',
    subheading:
      'Connect directly with our engineering division for custom wiring harnesses, wholesale dealer pricing, and on-site depot installation support.',
    buttonText: 'Call Fleet Sales',
    secondaryButtonText: 'Download Catalogue (PDF)'
  }
};

export const PAGE_BY_SLUG_QUERY = `
  *[_type == "page" && slug.current in $slugs] | order(_updatedAt desc)[0] {
    _id,
    title,
    "slug": slug.current,
    isSystemRoute,
    seo,
    sections[] {
      ...,
      slides[] {
        ...,
        image
      },
      image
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

/**
 * Normalizes `heroSliderSection` slides with strict field-level fallback
 * so partial CMS edits never clear headlines, links, or images.
 */
export function normalizeHeroSliderSection(cmsSection, fallbackSection = DEFAULT_HOME_SECTIONS.heroSliderSection) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }

  const rawSlides = Array.isArray(cmsSection.slides) ? cmsSection.slides : [];
  if (rawSlides.length === 0) {
    return {
      ...fallbackSection,
      disabled: cmsSection.disabled === true
    };
  }

  const total = rawSlides.length;
  const normalizedSlides = rawSlides
    .map((slide, idx) => {
      if (!slide || typeof slide !== 'object') return null;
      const base = DEFAULT_HERO_SLIDES[idx] || DEFAULT_HERO_SLIDES[0];
      const resolvedImg = urlForImage(slide.image);
      const formattedCounter = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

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
          action: base.secondaryBtn?.action || 'quote',
          link: base.secondaryBtn?.link
        },
        trustBadge: pickText(slide.trustBadge, base.trustBadge),
        image: resolvedImg || base.image,
        badge: pickText(slide.statusBadge, base.badge)
      };
    })
    .filter(Boolean);

  return {
    disabled: cmsSection.disabled === true,
    slides: normalizedSlides.length > 0 ? normalizedSlides : fallbackSection.slides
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

  const finalStats =
    mergedStats.length > 0 ? mergedStats : fallbackSection.stats;

  return {
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    paragraph1: pickText(cmsSection.paragraph1, fallbackSection.paragraph1),
    paragraph2: pickText(cmsSection.paragraph2, fallbackSection.paragraph2),
    paragraph3: fallbackSection.paragraph3,
    stats: finalStats,
    image: urlForImage(cmsSection.image) || fallbackSection.image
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
          .map((feat, idx) => {
            const baseFeat = fallbackSection.features[idx] || {};
            const title = pickText(feat?.title, baseFeat.title || '');
            const description = pickText(feat?.description, baseFeat.description || '');
            if (!title && !description) return null;
            return {
              title,
              subtitle: pickText(feat?.subtitle, baseFeat.subtitle || ''),
              description,
              icon: pickText(feat?.icon, baseFeat.icon || 'ShieldCheck')
            };
          })
          .filter(Boolean)
      : fallbackSection.features;

  const finalFeatures =
    mergedFeatures.length > 0 ? mergedFeatures : fallbackSection.features;

  return {
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subtitle: fallbackSection.subtitle,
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
  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    eyebrow: pickText(cmsSection.eyebrow, fallbackSection.eyebrow),
    heading: pickText(cmsSection.heading, fallbackSection.heading)
  };
}

export function normalizeB2bCtaSection(cmsSection, fallbackSection = DEFAULT_HOME_SECTIONS.b2bCtaSection) {
  if (!cmsSection || typeof cmsSection !== 'object') {
    return fallbackSection;
  }
  return {
    ...fallbackSection,
    disabled: cmsSection.disabled === true,
    heading: pickText(cmsSection.heading, fallbackSection.heading),
    subheading: pickText(cmsSection.subheading, fallbackSection.subheading),
    buttonText: pickText(cmsSection.buttonText, fallbackSection.buttonText),
    secondaryButtonText: pickText(cmsSection.secondaryButtonText, fallbackSection.secondaryButtonText)
  };
}

/**
 * Normalizes a Sanity `page` document and merges all supported sections with
 * verified homepage defaults at field level.
 */
export function normalizeHomePageContent(pageDoc, fallbackSections = DEFAULT_HOME_SECTIONS) {
  if (!pageDoc || typeof pageDoc !== 'object') {
    return {
      sections: fallbackSections,
      seo: null,
      cmsActive: false
    };
  }

  const rawSections = Array.isArray(pageDoc.sections) ? pageDoc.sections : [];
  const byType = new Map();
  rawSections.forEach((sec) => {
    if (sec?._type && !byType.has(sec._type)) {
      byType.set(sec._type, sec);
    }
  });

  const sections = {
    heroSliderSection: normalizeHeroSliderSection(byType.get('heroSliderSection'), fallbackSections.heroSliderSection),
    aboutSection: normalizeAboutSection(byType.get('aboutSection'), fallbackSections.aboutSection),
    whyChooseUsSection: normalizeWhyChooseUsSection(byType.get('whyChooseUsSection'), fallbackSections.whyChooseUsSection),
    reviewsSection: normalizeReviewsSection(byType.get('reviewsSection'), fallbackSections.reviewsSection),
    productCategoryGridSection: normalizeBasicSection(
      byType.get('productCategoryGridSection'),
      fallbackSections.productCategoryGridSection
    ),
    productShowcaseSection: normalizeBasicSection(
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
    videoGallerySection: normalizeBasicSection(
      byType.get('videoGallerySection'),
      fallbackSections.videoGallerySection
    ),
    b2bCtaSection: normalizeB2bCtaSection(byType.get('b2bCtaSection'), fallbackSections.b2bCtaSection)
  };

  return {
    sections,
    seo: pageDoc.seo || null,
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

if (typeof window !== 'undefined') {
  window.addEventListener('mb-preview-changed', clearHomePageCache);
}

function getFallbackHomeSnapshot() {
  return {
    sections: DEFAULT_HOME_SECTIONS,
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
    const pageDoc = await safeFetchCms(PAGE_BY_SLUG_QUERY, { slugs: ['home', '/'] }, null, {
      resource: 'homePage'
    });
    const snapshot = normalizeHomePageContent(pageDoc, DEFAULT_HOME_SECTIONS);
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
