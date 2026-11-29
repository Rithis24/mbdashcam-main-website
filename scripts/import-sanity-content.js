import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@sanity/client';
import { createServer } from 'vite';

import siteConfig from '../src/data/siteConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PRODUCTS_JSON_PATH = path.join(ROOT_DIR, 'src', 'data', 'products.json');

const MANAGED_DOCUMENT_TYPES = [
  'productCategory',
  'product',
  'siteSettings',
  'testimonial',
  'channelPartner',
  'certificate',
  'downloadItem',
  'videoRecord',
  'faqItem',
  'photoGalleryItem',
  'corporateEvent',
  'page'
];

function loadEnvLocal() {
  const envPath = path.join(ROOT_DIR, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf8').replace(/^\uFEFF/, '');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function validateSanityToken(token, envVarName) {
  if (!token) return { valid: true };
  const invalidCodes = [...token]
    .map((c) => c.charCodeAt(0))
    .filter((code) => code < 33 || code > 126);

  if (invalidCodes.length > 0) {
    return {
      valid: false,
      reason: `${envVarName} contains invalid control/non-printable character(s) (byte code(s): ${[...new Set(invalidCodes)].join(', ')}, length=${token.length}). Re-save the token cleanly without Ctrl+V artifacts or whitespace.`
    };
  }

  if (token.length < 16) {
    return {
      valid: false,
      reason: `${envVarName} is unexpectedly short (length=${token.length}). Please verify the full Sanity API token was saved in .env.local.`
    };
  }

  return { valid: true };
}

function slugifyId(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function resolvePublicAssetPath(publicUrlPath) {
  if (!publicUrlPath || typeof publicUrlPath !== 'string' || !publicUrlPath.startsWith('/')) {
    return null;
  }
  const cleanRel = publicUrlPath.replace(/^\/+/, '');
  const fullPath = path.join(PUBLIC_DIR, cleanRel);
  return fs.existsSync(fullPath) ? fullPath : null;
}

function computeFileSha1(filePath) {
  const hash = crypto.createHash('sha1');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

async function loadSourceDefaults() {
  const vite = await createServer({
    root: ROOT_DIR,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom'
  });
  try {
    const [catalogMod, siteMod, mediaMod, pageMod, galleryMod] = await Promise.all([
      vite.ssrLoadModule('/src/cms/catalogService.js'),
      vite.ssrLoadModule('/src/cms/siteContentService.js'),
      vite.ssrLoadModule('/src/cms/mediaSupportService.js'),
      vite.ssrLoadModule('/src/cms/pageContentService.js'),
      vite.ssrLoadModule('/src/cms/galleryService.js')
    ]);
    return {
      DEFAULT_CATEGORY_FILTERS: catalogMod.DEFAULT_CATEGORY_FILTERS,
      DEFAULT_ACCREDITATION_CERTIFICATES: siteMod.DEFAULT_ACCREDITATION_CERTIFICATES,
      DEFAULT_DOWNLOAD_DOCUMENTS: mediaMod.DEFAULT_DOWNLOAD_DOCUMENTS,
      DEFAULT_VIDEO_GALLERY: mediaMod.DEFAULT_VIDEO_GALLERY,
      DEFAULT_FAQ_ITEMS: mediaMod.DEFAULT_FAQ_ITEMS,
      DEFAULT_HOME_SECTIONS: pageMod.DEFAULT_HOME_SECTIONS,
      DEFAULT_PHOTO_GALLERY: galleryMod.DEFAULT_PHOTO_GALLERY,
      DEFAULT_EVENT_GALLERY: galleryMod.DEFAULT_EVENT_GALLERY
    };
  } finally {
    await vite.close();
  }
}

async function buildSeedPlan() {
  const {
    DEFAULT_CATEGORY_FILTERS,
    DEFAULT_ACCREDITATION_CERTIFICATES,
    DEFAULT_DOWNLOAD_DOCUMENTS,
    DEFAULT_VIDEO_GALLERY,
    DEFAULT_FAQ_ITEMS,
    DEFAULT_HOME_SECTIONS,
    DEFAULT_PHOTO_GALLERY,
    DEFAULT_EVENT_GALLERY
  } = await loadSourceDefaults();
  const products = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  const assetRegistry = new Map(); // publicUrl -> { urlPath, assetType, localPath, exists, sha1 }

  const trackAsset = (urlPath, assetType = 'image') => {
    if (!urlPath || typeof urlPath !== 'string' || !urlPath.startsWith('/assets/')) {
      return null;
    }
    if (!assetRegistry.has(urlPath)) {
      const localPath = resolvePublicAssetPath(urlPath);
      assetRegistry.set(urlPath, {
        urlPath,
        assetType,
        localPath,
        exists: Boolean(localPath),
        sha1: localPath ? computeFileSha1(localPath) : null
      });
    }
    return urlPath;
  };

  // 1. Product Categories
  const categoryDocs = DEFAULT_CATEGORY_FILTERS.filter((c) => c.id !== 'all').map((cat, idx) => ({
    doc: {
      _id: `category-${slugifyId(cat.id)}`,
      _type: 'productCategory',
      title: cat.label,
      slug: { _type: 'slug', current: cat.id },
      description: `${cat.label} — Commercial vehicle safety and telematics hardware.`,
      icon: 'Video',
      sortOrder: idx + 1
    },
    assets: []
  }));

  const categoryRefByTitle = new Map();
  categoryDocs.forEach(({ doc }) => {
    categoryRefByTitle.set(doc.title.toLowerCase(), doc._id);
  });

  const findCategoryRef = (catTitle = '') => {
    const lower = String(catTitle).toLowerCase();
    for (const [title, id] of categoryRefByTitle.entries()) {
      if (title === lower || title.includes(lower) || lower.includes(title.split(' ')[0])) {
        return id;
      }
    }
    if (lower.includes('bus')) return 'category-bus';
    if (lower.includes('car')) return 'category-car';
    if (lower.includes('motor') || lower.includes('bike')) return 'category-bike';
    if (lower.includes('dms') || lower.includes('adas') || lower.includes('driver')) return 'category-dms-adas';
    if (lower.includes('sensor') || lower.includes('radar')) return 'category-sensors';
    if (lower.includes('memory') || lower.includes('storage')) return 'category-storage';
    return 'category-accessories';
  };

  // 2. Catalogue Products (never modifies products.json)
  // Apply booklet-verified corrections & flag mismatches cleanly in CMS seed configuration
  const productSanityOverrides = {
    'mb-bus-black-box-t2': {
      specs: [
        { _key: 'spec-0', key: 'Channels', value: '4 Lens (4-Channel Video Recorder)' },
        { _key: 'spec-1', key: 'Screen', value: '7" IPS Touch Screen (1024 x 600)' },
        { _key: 'spec-2', key: 'Chipset', value: 'Jieli Chipset' },
        { _key: 'spec-3', key: 'Viewing Angle', value: '170° Wide View Angle' },
        { _key: 'spec-4', key: 'Power Input', value: '12–24V' },
        { _key: 'spec-5', key: 'Battery', value: 'Built-in Battery' },
        { _key: 'spec-6', key: 'Storage', value: 'Supports up to 256GB' },
        { _key: 'spec-7', key: 'Extension Cables', value: '15m + 5m Cables' },
        { _key: 'spec-8', key: 'Working Temperature', value: '-15°C to +65°C' }
      ],
      features: [
        '4-lens video recorder with 7-inch IPS touch screen (1024 x 600) and Jieli chipset',
        '170° wide viewing angle with WDR, night vision, and loop recording',
        '12–24V power input, built-in battery, -15°C to +65°C rating, 256GB support, and 15m + 5m cables'
      ],
      shortDescription:
        '4-lens commercial bus video recorder featuring 7-inch IPS touch screen, Jieli chipset, 12–24V power, built-in battery, -15°C to +65°C rating, 256GB storage support, and 15m + 5m cables.',
      fullDescription:
        'MB Bus Black Box T2 (BLACK BOX T2 per official product booklet) is a 4-lens vehicle video recorder equipped with a 7-inch IPS touch screen (1024 x 600), Jieli chipset, 170° viewing angle, night vision, WDR, loop recording, built-in battery, 12–24V voltage input, -15°C to +65°C working temperature range, support up to 256GB memory card, and 15m + 5m camera extension cables.',
      auditNote: 'Updated strictly to match MB-Automotives-India-Booklet.pdf (Page 2).'
    },
    'mb-bus-black-box-smart': {
      specs: [
        { _key: 'spec-0', key: 'Display', value: '10.1-Inch IPS Screen (1024 x 600, 1080P HD)' },
        { _key: 'spec-1', key: 'Processor', value: 'MTK6763 Octa-Core Cortex-A53 (2GB RAM + 32GB ROM)' },
        { _key: 'spec-2', key: 'Operating System', value: 'Android 8.1' },
        { _key: 'spec-3', key: 'Power Supply', value: 'DC 9–36V (Nominal DC 24V)' },
        { _key: 'spec-4', key: 'Channels', value: '4-Channel 1080P AHD / 720P Support' },
        { _key: 'spec-5', key: 'Connectivity', value: '4G LTE + Wi-Fi 802.11b/g/n' },
        { _key: 'spec-6', key: 'Positioning', value: 'GPS + BDS + GLONASS + AGPS' },
        { _key: 'spec-7', key: 'Storage', value: 'TF Card Storage up to 512GB' },
        { _key: 'spec-8', key: 'Operating Temp', value: '-20°C to +70°C' }
      ],
      features: [
        '10.1-inch IPS display with MTK6763 Octa-Core Cortex-A53 processor (2GB RAM + 32GB ROM)',
        'Supports 4-channel 1080p AHD / 720p vehicle surveillance with DMS, ADAS & BSD optional',
        '4G remote monitoring, Wi-Fi, GNSS positioning (GPS + BDS + GLONASS + AGPS), and reversing assist',
        'DC 9–36V wide power input and up to 512GB TF card loop recording'
      ],
      shortDescription:
        '10.1-inch Android 8.1 MDVR console with Octa-Core Cortex-A53 processor, 4-channel 1080p AHD / 720p camera support, 4G live monitoring, GNSS positioning, and DC 9–36V input.',
      fullDescription:
        'MB Bus Black Box Smart features a 10.1-inch IPS display, MTK6763 Octa-Core Cortex-A53 processor (2GB RAM + 32GB ROM) running Android 8.1, and supports 4-channel 1080p AHD / 720p vehicle surveillance (with optional DMS, ADAS, and BSD). Includes 4G LTE remote monitoring, Wi-Fi 802.11b/g/n, multi-constellation GNSS (GPS + BDS + GLONASS + AGPS), DC 9–36V power support, MP4 loop recording up to 512GB TF card, and -20°C to +70°C working temperature.',
      auditNote: 'Updated to reflect 4-channel 1080p AHD / 720p support per MB-Automotives-India-Booklet.pdf (Page 3).'
    },
    'mb-bus-black-box-t4': {
      auditNote: 'FLAGGED FOR CONFIRMATION: -20°C to +75°C working temperature and lockable door claims are not documented on Booklet Page 5.'
    },
    'mb-bike-black-box-b1': {
      name: 'MB Parking Radar',
      fullDescription:
        'The MB Parking Radar delivers proximity alerting for commercial haulage and passenger coaches with ultrasonic transducers and multi-stage audio warning.',
      auditNote: 'LEGACY SLUG MISMATCH: Retains slug "mb-bike-black-box-b1" for products.json compatibility, though hardware/photos represent commercial parking radar.'
    },
    'mb-accessories': {
      name: 'ADAS Camera',
      auditNote: 'LEGACY SLUG MISMATCH: Retains slug "mb-accessories" for products.json compatibility, though content/photos represent an ADAS forward camera.'
    }
  };

  const productDocs = products.map((p, idx) => {
    const slug = slugifyId(p.slug || p.id || p.name);
    const override = productSanityOverrides[slug] || {};
    const specsList = Array.isArray(override.specs)
      ? override.specs
      : p.specs && typeof p.specs === 'object'
      ? Object.entries(p.specs).map(([key, value], specIdx) => ({
          _key: `spec-${specIdx}`,
          key,
          value: String(value)
        }))
      : [];

    const primaryUrl = trackAsset(p.image || p.thumbnail, 'image');
    const galleryUrls = Array.isArray(p.gallery)
      ? p.gallery.map((g) => trackAsset(g, 'image')).filter(Boolean)
      : [];

    return {
      doc: {
        _id: `product-${slug}`,
        _type: 'product',
        name: override.name || p.name || p.title,
        slug: { _type: 'slug', current: slug },
        category: { _type: 'reference', _ref: findCategoryRef(p.category) },
        modelNumber: p.modelNumber || '',
        shortDescription: override.shortDescription || p.shortDescription || '',
        fullDescription: override.fullDescription || p.fullDescription || p.shortDescription || '',
        specs: specsList,
        features: Array.isArray(override.features)
          ? override.features
          : Array.isArray(p.features)
          ? p.features
          : [],
        inStock: p.inStock !== false,
        isTrending: Boolean(p.isTrending),
        isNewLaunch: Boolean(p.isNewLaunch),
        isUpcoming: Boolean(p.isUpcoming),
        sortOrder: idx + 1
      },
      assets: [
        ...(primaryUrl ? [{ field: 'primaryImage', urlPath: primaryUrl, assetType: 'image' }] : []),
        ...(galleryUrls.length > 0
          ? [{ field: 'gallery', urlPaths: galleryUrls, assetType: 'image' }]
          : [])
      ]
    };
  });

  // 3. Site Settings (Singleton)
  const hq = siteConfig.locations?.[0] || {};
  const siteSettingsDocs = [
    {
      doc: {
        _id: 'siteSettings',
        _type: 'siteSettings',
        companyName: siteConfig.companyName,
        legalEntity: siteConfig.legalEntity,
        tagline: siteConfig.tagline,
        operatingSince: siteConfig.operatingSince,
        contact: {
          salesPhone: siteConfig.contact.salesPhone,
          supportPhone: siteConfig.contact.supportPhone,
          salesEmail: siteConfig.contact.salesEmail,
          supportEmail: siteConfig.contact.supportEmail,
          businessHours: siteConfig.contact.businessHours,
          emergencySupport: siteConfig.contact.emergencySupport
        },
        headquarters: {
          title: hq.title,
          address: hq.address,
          city: hq.city,
          district: hq.district,
          state: hq.state,
          pincode: hq.pincode,
          country: hq.country,
          googleMapsUrl: hq.googleMapsEmbedUrl
        },
        seoDefaults: {
          defaultTitle: 'MB Automotives India — Commercial Vehicle Safety & Telematics',
          defaultDescription: siteConfig.description
        }
      },
      assets: [
        ...(trackAsset(siteConfig.branding?.logo, 'image')
          ? [{ field: 'logo', urlPath: siteConfig.branding.logo, assetType: 'image' }]
          : []),
        ...(trackAsset(siteConfig.branding?.logoIcon, 'image')
          ? [{ field: 'logoIcon', urlPath: siteConfig.branding.logoIcon, assetType: 'image' }]
          : [])
      ]
    }
  ];

  // 4. Testimonials — excluded temporarily until written customer approvals are verified (4 excluded)
  const testimonialDocs = [];

  // 5. Channel Partners — keep ONLY Veera Vaahana (verified logo & partnership); exclude SSC, Global TVS & 4 generic labels
  const verifiedPartnerIds = new Set(['veera-vaahana']);
  const partnerDocs = (siteConfig.channelPartners || [])
    .filter((partner) => verifiedPartnerIds.has(partner.id))
    .map((partner, idx) => {
      const logoUrl = trackAsset(partner.logo, 'image');
      return {
        doc: {
          _id: `partner-${slugifyId(partner.id || partner.name)}`,
          _type: 'channelPartner',
          name: partner.name,
          category: partner.category,
          subtitle: partner.subtitle,
          description: partner.desc,
          sortOrder: idx + 1
        },
        assets: logoUrl ? [{ field: 'logo', urlPath: logoUrl, assetType: 'image' }] : []
      };
    });

  // 6. Certificates — excluded temporarily until issuing authorities and statutory permissions are verified (5 excluded)
  const certificateDocs = [];

  // 7. Downloads — keep ONLY MB Automotives India Booklet PDF; exclude older MB-Catalogue.pdf (legacy contacts / Lorem Ipsum) & 2 JPGs
  const allowedDownloadIds = new Set(['doc-corporate-booklet']);
  const downloadDocs = DEFAULT_DOWNLOAD_DOCUMENTS
    .filter((dl) => allowedDownloadIds.has(dl.id) && String(dl.fileUrl || '').toLowerCase().endsWith('.pdf'))
    .map((dl) => {
      const fileUrl = trackAsset(dl.fileUrl, 'file');
      return {
        doc: {
          _id: `download-${slugifyId(dl.id || dl.title)}`,
          _type: 'downloadItem',
          title: dl.title,
          category: dl.category === 'booklet' ? 'catalogue' : dl.category || 'catalogue',
          fileSize: dl.fileSize || '',
          description: dl.desc || ''
        },
        assets: fileUrl ? [{ field: 'file', urlPath: fileUrl, assetType: 'file' }] : []
      };
    });

  // 8. Video Records — keep ONLY the 2 verified unique local MP4 videos (product-demo-1.mp4 & product-demo-2.mp4)
  const seenLocalVideoFiles = new Set();
  const videoDocs = DEFAULT_VIDEO_GALLERY
    .filter((vid) => {
      if (vid.type !== 'local' || !vid.src) return false;
      const diskPath = resolvePublicAssetPath(vid.src);
      if (!diskPath) return false;
      if (seenLocalVideoFiles.has(vid.src)) return false;
      seenLocalVideoFiles.add(vid.src);
      return true;
    })
    .map((vid, idx) => {
      const posterUrl = trackAsset(vid.poster, 'image');
      const videoFileUrl = trackAsset(vid.src, 'file');
      return {
        doc: {
          _id: `video-${slugifyId(vid.id || idx + 1)}`,
          _type: 'videoRecord',
          title: vid.title,
          type: 'local',
          category: vid.category,
          duration: vid.duration,
          badge: vid.badge,
          resolution: vid.resolution,
          route: vid.route,
          desc: vid.desc,
          keyPoints: Array.isArray(vid.keyPoints) ? vid.keyPoints : [],
          sortOrder: idx + 1
        },
        assets: [
          ...(posterUrl ? [{ field: 'poster', urlPath: posterUrl, assetType: 'image' }] : []),
          ...(videoFileUrl ? [{ field: 'videoFile', urlPath: videoFileUrl, assetType: 'file' }] : [])
        ]
      };
    });

  // 9. FAQ Items — exclude FAQs 1, 2, 3, 4, 6, 7, 8 containing contradictory or unsupported technical/warranty claims; keep only FAQ 5 (loop recording & collision lock)
  const verifiedFaqIds = new Set([5]);
  const faqDocs = DEFAULT_FAQ_ITEMS
    .filter((faq) => verifiedFaqIds.has(faq.id))
    .map((faq, idx) => ({
      doc: {
        _id: `faq-${slugifyId(faq.id || `item-${idx + 1}`)}`,
        _type: 'faqItem',
        question: faq.q || faq.question,
        category: faq.category || 'storage',
        answer: faq.a || faq.answer,
        sortOrder: idx + 1
      },
      assets: []
    }));

  // 10. Photo Gallery Items — excluded temporarily because all 8 entries use 3D product renders instead of real installation photos
  const photoGalleryDocs = [];

  // 11. Corporate Events — excluded temporarily because all 3 entries use generic placeholder dates/venues
  const corporateEventDocs = [];

  // 12. Visual Home Page Document (`page-home`) — strictly verified company info; NO supercapacitors, key-lock, TVS circuitry, GX12, or 14-hour claims
  const heroSlides = DEFAULT_HOME_SECTIONS.heroSliderSection.slides || [];
  const homeAbout = DEFAULT_HOME_SECTIONS.aboutSection;
  const homeWhy = DEFAULT_HOME_SECTIONS.whyChooseUsSection;
  const homeB2b = DEFAULT_HOME_SECTIONS.b2bCtaSection;

  const cleanHeroSlides = heroSlides.map((s, idx) => ({
    _key: `slide-${idx}`,
    eyebrow: s.eyebrow,
    headlineWhite: s.headlineWhite,
    headlineHighlight: s.headlineHighlight,
    subheadline:
      idx === 2
        ? 'Multi-channel MDVR systems with threaded aviation connectors and ultrasonic reversing sensors.'
        : s.subheadline,
    primaryButtonText: s.primaryBtn?.text || 'Explore Products',
    primaryButtonLink: s.primaryBtn?.link || '/products',
    secondaryButtonText: s.secondaryBtn?.text || 'Get a Quote',
    trustBadge: s.trustBadge,
    counter: s.counter,
    statusBadge: s.badge
  }));

  const cleanWhyFeatures = [
    {
      _key: 'feat-0',
      title: 'Wide-Voltage Commercial Support',
      subtitle: '',
      description:
        'Commercial models are available across DC 9V–36V (Black Box Smart and MB Parking Sensor) and DC 12V–24V ratings per official hardware specifications.',
      icon: 'ShieldCheck'
    },
    {
      _key: 'feat-1',
      title: 'AI DMS & ADAS Computer Vision',
      subtitle: '',
      description:
        'Driver Monitoring System (DMS) and forward ADAS options provide fatigue, distraction, yawning, phone-use, and collision-warning cabin alerts.',
      icon: 'Activity'
    },
    {
      _key: 'feat-2',
      title: 'Threaded Aviation Cable Connections',
      subtitle: '',
      description:
        'Multi-channel commercial bus recorders and cameras use threaded 4-pin aviation extension harnesses designed for commercial vehicle routing.',
      icon: 'Cable'
    }
  ];

  const pageHeroAssets = [];
  heroSlides.forEach((s, idx) => {
    const slideImg = trackAsset(s.image, 'image');
    if (slideImg) {
      pageHeroAssets.push({ path: ['sections', 0, 'slides', idx, 'image'], urlPath: slideImg, assetType: 'image' });
    }
  });
  const aboutImg = trackAsset(homeAbout.image, 'image');
  if (aboutImg) {
    pageHeroAssets.push({ path: ['sections', 1, 'image'], urlPath: aboutImg, assetType: 'image' });
  }

  const pageDocs = [
    {
      doc: {
        _id: 'page-home',
        _type: 'page',
        title: 'Home Page',
        slug: { _type: 'slug', current: 'home' },
        isSystemRoute: true,
        seo: {
          metaTitle: 'MB Automotives India — Commercial Vehicle Safety & Telematics',
          metaDescription: siteConfig.description,
          noIndex: false
        },
        sections: [
          {
            _key: 'sec-hero',
            _type: 'heroSliderSection',
            disabled: false,
            slides: cleanHeroSlides
          },
          {
            _key: 'sec-about',
            _type: 'aboutSection',
            disabled: false,
            eyebrow: homeAbout.eyebrow,
            heading: homeAbout.heading,
            paragraph1: homeAbout.paragraph1,
            paragraph2:
              'Headquartered in Kotagiri (The Nilgiris, Tamil Nadu) with operations in Chennai, MB Automotives India supplies commercial bus, car, and two-wheeler video recorders, AI DMS/ADAS modules, ultrasonic parking sensors, and automotive surveillance storage.',
            stats: [{ _key: 'stat-0', number: String(siteConfig.operatingSince || 2019), label: 'Operating Since' }]
          },
          {
            _key: 'sec-why',
            _type: 'whyChooseUsSection',
            disabled: false,
            eyebrow: homeWhy.eyebrow,
            heading: homeWhy.heading,
            features: cleanWhyFeatures
          },
          {
            _key: 'sec-b2b',
            _type: 'b2bCtaSection',
            disabled: false,
            heading: homeB2b.heading,
            subheading: homeB2b.subheading,
            buttonText: homeB2b.buttonText,
            secondaryButtonText: 'Download Company Booklet (PDF)'
          }
        ]
      },
      assets: [],
      nestedAssets: pageHeroAssets
    }
  ];

  const entries = [
    ...categoryDocs,
    ...productDocs,
    ...siteSettingsDocs,
    ...testimonialDocs,
    ...partnerDocs,
    ...certificateDocs,
    ...downloadDocs,
    ...videoDocs,
    ...faqDocs,
    ...photoGalleryDocs,
    ...corporateEventDocs,
    ...pageDocs
  ];

  return { entries, assetRegistry };
}

function buildExistingDatasetIndex({ documents = [], assets = [] } = {}) {
  const existingIds = new Set();
  const existingSlugsByType = new Map();
  let hasAnySiteSettings = false;
  const siteSettingsIds = [];

  for (const doc of documents) {
    if (!doc || !doc._id) continue;
    const rawId = String(doc._id);
    const baseId = rawId.replace(/^drafts\./, '');
    existingIds.add(rawId);
    existingIds.add(baseId);

    if (doc._type === 'siteSettings') {
      hasAnySiteSettings = true;
      siteSettingsIds.push(rawId);
    }

    const slug = typeof doc.slug === 'string' ? doc.slug.trim() : '';
    if (doc._type && slug) {
      if (!existingSlugsByType.has(doc._type)) {
        existingSlugsByType.set(doc._type, new Map());
      }
      const slugMap = existingSlugsByType.get(doc._type);
      // Prefer published baseId when available so category references stay valid
      if (!slugMap.has(slug) || !rawId.startsWith('drafts.')) {
        slugMap.set(slug, baseId);
      }
    }
  }

  const assetsBySha1 = new Map();
  for (const asset of assets) {
    if (asset?.sha1hash && asset?._id) {
      assetsBySha1.set(asset.sha1hash, {
        _id: asset._id,
        _type: asset._type
      });
    }
  }

  return {
    existingIds,
    existingSlugsByType,
    hasAnySiteSettings,
    siteSettingsIds,
    assetsBySha1,
    totalExistingDocuments: documents.length,
    totalExistingAssets: assets.length
  };
}

async function fetchExistingDatasetIndex(client) {
  const [documents, assets] = await Promise.all([
    client.fetch(
      '*[_type in $types] { _id, _type, "slug": slug.current }',
      { types: MANAGED_DOCUMENT_TYPES },
      { perspective: 'raw' }
    ),
    client.fetch(
      '*[_type in ["sanity.imageAsset", "sanity.fileAsset"] && defined(sha1hash)] { _id, _type, sha1hash }',
      {},
      { perspective: 'raw' }
    )
  ]);

  return buildExistingDatasetIndex({
    documents: Array.isArray(documents) ? documents : [],
    assets: Array.isArray(assets) ? assets : []
  });
}

function collectEntryAssetUrls(entry) {
  const urls = new Set();
  for (const assetReq of entry.assets || []) {
    if (assetReq.urlPath) urls.add(assetReq.urlPath);
    if (Array.isArray(assetReq.urlPaths)) {
      assetReq.urlPaths.forEach((u) => urls.add(u));
    }
  }
  for (const nested of entry.nestedAssets || []) {
    if (nested.urlPath) urls.add(nested.urlPath);
  }
  return urls;
}

function classifySeedEntries(entries, existingIndex = buildExistingDatasetIndex(), assetRegistry = new Map()) {
  const toCreate = [];
  const toSkip = [];
  const categoryRefRemap = new Map(); // plannedCategoryId -> existingCategoryId

  for (const entry of entries) {
    const doc = structuredClone(entry.doc);
    const type = doc._type;
    const slug = doc.slug?.current ? String(doc.slug.current).trim() : '';

    if (type === 'siteSettings' && existingIndex.hasAnySiteSettings) {
      toSkip.push({
        _id: doc._id,
        _type: type,
        slug,
        reason: `Existing Global Website Settings document preserved (${existingIndex.siteSettingsIds.join(', ')})`
      });
      continue;
    }

    if (existingIndex.existingIds.has(doc._id)) {
      toSkip.push({
        _id: doc._id,
        _type: type,
        slug,
        reason: 'Matching _id (published or draft) already exists'
      });
      continue;
    }

    const typeSlugs = existingIndex.existingSlugsByType.get(type);
    if (slug && typeSlugs && typeSlugs.has(slug)) {
      const existingCategoryId = typeSlugs.get(slug);
      if (type === 'productCategory' && existingCategoryId) {
        categoryRefRemap.set(doc._id, existingCategoryId);
      }
      toSkip.push({
        _id: doc._id,
        _type: type,
        slug,
        reason: `Matching slug.current ("${slug}") already exists on ${existingCategoryId}`
      });
      continue;
    }

    // If a product's category already exists manually in Studio under a UUID, point to that existing category
    if (type === 'product' && doc.category?._ref && categoryRefRemap.has(doc.category._ref)) {
      doc.category._ref = categoryRefRemap.get(doc.category._ref);
    }

    toCreate.push({
      ...entry,
      doc
    });
  }

  const neededAssetUrls = new Set();
  for (const entry of toCreate) {
    collectEntryAssetUrls(entry).forEach((u) => neededAssetUrls.add(u));
  }

  const assetsToUpload = [];
  const assetsToReuse = [];
  const assetsSkipped = [];

  for (const [urlPath, meta] of assetRegistry.entries()) {
    if (!neededAssetUrls.has(urlPath)) {
      assetsSkipped.push(meta);
      continue;
    }
    if (meta.sha1 && existingIndex.assetsBySha1.has(meta.sha1)) {
      assetsToReuse.push({
        ...meta,
        existingAsset: existingIndex.assetsBySha1.get(meta.sha1)
      });
    } else if (meta.exists) {
      assetsToUpload.push(meta);
    }
  }

  return {
    toCreate,
    toSkip,
    assetsToUpload,
    assetsToReuse,
    assetsSkipped,
    categoryRefRemap
  };
}

function setAtPath(obj, pathSegments, value) {
  let curr = obj;
  for (let i = 0; i < pathSegments.length - 1; i++) {
    curr = curr?.[pathSegments[i]];
    if (!curr) return;
  }
  curr[pathSegments[pathSegments.length - 1]] = value;
}

async function runImport({ execute = false, client: injectedClient = null } = {}) {
  loadEnvLocal();
  const { entries, assetRegistry } = await buildSeedPlan();

  const projectId = (process.env.SANITY_PROJECT_ID || process.env.VITE_SANITY_PROJECT_ID || '').trim();
  const dataset = (process.env.SANITY_DATASET || process.env.VITE_SANITY_DATASET || 'production').trim();
  const apiVersion = (process.env.SANITY_API_VERSION || process.env.VITE_SANITY_API_VERSION || '2024-03-01').trim();
  const writeToken = (process.env.SANITY_API_WRITE_TOKEN || '').trim();
  const readToken = (writeToken || process.env.SANITY_API_READ_TOKEN || '').trim();
  const activeTokenVar = writeToken ? 'SANITY_API_WRITE_TOKEN' : 'SANITY_API_READ_TOKEN';

  if (execute && (!projectId || !writeToken)) {
    throw new Error('VITE_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN are required for --execute.');
  }

  const tokenCheck = validateSanityToken(readToken, activeTokenVar);
  if (!tokenCheck.valid) {
    if (execute) {
      throw new Error(`Aborting --execute: ${tokenCheck.reason}`);
    }
    return {
      mode: 'dry-run',
      importPermitted: false,
      remoteChecked: false,
      inspectedDrafts: false,
      remoteCheckNote: tokenCheck.reason,
      totalPlannedDocs: entries.length,
      totalUniqueAssets: assetRegistry.size,
      offlineSeedSummary: {
        totalPlannedDocs: entries.length,
        totalUniqueAssets: assetRegistry.size,
        countsByType: summarizeByType(entries)
      },
      toCreate: [],
      toSkip: [],
      assetsToUpload: [],
      assetsToReuse: [],
      assetsSkipped: []
    };
  }

  let client = injectedClient;
  if (!client && projectId) {
    client = createClient({
      projectId,
      dataset,
      apiVersion,
      ...(readToken ? { token: readToken } : {}),
      useCdn: false
    });
  }

  let existingIndex = buildExistingDatasetIndex();
  let remoteChecked = false;
  let remoteCheckNote = '';
  let inspectedDrafts = Boolean(readToken);

  if (client) {
    try {
      existingIndex = await fetchExistingDatasetIndex(client);
      remoteChecked = true;
    } catch (err) {
      const causeMsg = err?.cause?.message ? ` [${err.cause.message}]` : '';
      const fullErr = `${err?.message || 'Unable to query remote Sanity dataset'}${causeMsg}`;
      if (execute) {
        throw new Error(`Aborting --execute: preflight Sanity check failed (${fullErr})`);
      }
      remoteCheckNote = fullErr;
    }
  } else {
    remoteCheckNote = 'No VITE_SANITY_PROJECT_ID / SANITY_PROJECT_ID configured';
    if (execute) {
      throw new Error(`Aborting --execute: ${remoteCheckNote}`);
    }
  }

  if (!remoteChecked) {
    return {
      mode: 'dry-run',
      importPermitted: false,
      remoteChecked: false,
      inspectedDrafts,
      remoteCheckNote,
      totalPlannedDocs: entries.length,
      totalUniqueAssets: assetRegistry.size,
      offlineSeedSummary: {
        totalPlannedDocs: entries.length,
        totalUniqueAssets: assetRegistry.size,
        countsByType: summarizeByType(entries)
      },
      toCreate: [],
      toSkip: [],
      assetsToUpload: [],
      assetsToReuse: [],
      assetsSkipped: []
    };
  }

  const plan = classifySeedEntries(entries, existingIndex, assetRegistry);

  if (!execute) {
    return {
      mode: 'dry-run',
      importPermitted: true,
      remoteChecked,
      inspectedDrafts,
      remoteCheckNote,
      totalPlannedDocs: entries.length,
      totalUniqueAssets: assetRegistry.size,
      existingIndex,
      ...plan
    };
  }

  // Execute mode: only upload assets needed by docs in `plan.toCreate` that don't already exist by sha1
  const resolvedAssetRefs = new Map();

  for (const reused of plan.assetsToReuse) {
    resolvedAssetRefs.set(reused.urlPath, {
      _type: reused.assetType === 'file' ? 'file' : 'image',
      asset: { _type: 'reference', _ref: reused.existingAsset._id }
    });
  }

  for (const meta of plan.assetsToUpload) {
    const stream = fs.createReadStream(meta.localPath);
    const assetDoc = await client.assets.upload(meta.assetType, stream, {
      filename: path.basename(meta.localPath)
    });
    resolvedAssetRefs.set(meta.urlPath, {
      _type: meta.assetType === 'file' ? 'file' : 'image',
      asset: { _type: 'reference', _ref: assetDoc._id }
    });
  }

  const created = [];
  for (const entry of plan.toCreate) {
    const doc = structuredClone(entry.doc);

    for (const assetReq of entry.assets || []) {
      if (assetReq.urlPath && resolvedAssetRefs.has(assetReq.urlPath)) {
        doc[assetReq.field] = resolvedAssetRefs.get(assetReq.urlPath);
      } else if (Array.isArray(assetReq.urlPaths)) {
        doc[assetReq.field] = assetReq.urlPaths
          .map((u, idx) => (resolvedAssetRefs.has(u) ? { _key: `img-${idx}`, ...resolvedAssetRefs.get(u) } : null))
          .filter(Boolean);
      }
    }

    for (const nested of entry.nestedAssets || []) {
      if (nested.urlPath && resolvedAssetRefs.has(nested.urlPath)) {
        setAtPath(doc, nested.path, resolvedAssetRefs.get(nested.urlPath));
      }
    }

    await client.createIfNotExists(doc);
    created.push({ _id: doc._id, _type: doc._type });
  }

  return {
    mode: 'execute',
    remoteChecked,
    inspectedDrafts,
    created,
    skipped: plan.toSkip,
    assetsUploaded: plan.assetsToUpload.length,
    assetsReused: plan.assetsToReuse.length,
    assetsSkipped: plan.assetsSkipped.length
  };
}

function summarizeByType(list) {
  return list.reduce((acc, item) => {
    const type = item.doc?._type || item._type;
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const shouldExecute = args.has('--execute');
  const result = await runImport({ execute: shouldExecute });

  console.log('================================================================');
  console.log('MB AUTOMOTIVES INDIA — SANITY SAFE IDEMPOTENT CONTENT IMPORT');
  console.log('================================================================');

  if (!shouldExecute) {
    console.log('Mode: DRY RUN (default — zero changes written to Sanity)');
    console.log(
      `Remote Dataset Preflight: ${
        result.remoteChecked
          ? `CONNECTED (${result.inspectedDrafts ? 'published + drafts inspected' : 'published inspected only — set SANITY_API_READ_TOKEN to inspect drafts'})`
          : `UNAVAILABLE (${result.remoteCheckNote})`
      }`
    );

    if (!result.remoteChecked || !result.importPermitted) {
      console.log('Import Permitted: NO — Remote dataset preflight failed, so existing documents/drafts could not be verified.');
      console.log('Action Blocked: Will NOT plan blind document creation or asset uploads while Sanity preflight is unavailable.');
      if (result.offlineSeedSummary) {
        console.log(
          `Offline Seed Inventory Only (${result.offlineSeedSummary.totalPlannedDocs} catalog/content definitions, ${result.offlineSeedSummary.totalUniqueAssets} local assets — unverified against live Sanity):`
        );
        for (const [type, count] of Object.entries(result.offlineSeedSummary.countsByType)) {
          console.log(`  · ${type}: ${count}`);
        }
      }
      process.exitCode = 1;
      return;
    }

    console.log('Import Permitted: YES (remote preflight succeeded)');
    console.log(`Documents to create: ${result.toCreate.length}`);
    for (const [type, count] of Object.entries(summarizeByType(result.toCreate))) {
      console.log(`  + ${type}: ${count}`);
    }
    console.log(`Documents to skip (preserved): ${result.toSkip.length}`);
    for (const item of result.toSkip) {
      console.log(`  = ${item._type} (${item._id}): ${item.reason}`);
    }
    console.log(
      `Assets breakdown -> Upload: ${result.assetsToUpload.length}, Reuse existing SHA-1: ${result.assetsToReuse.length}, Skip unused: ${result.assetsSkipped.length}`
    );
    console.log('\nDry run complete. No Sanity documents or assets were modified.');
    return;
  }

  console.log('Mode: EXECUTE (createIfNotExists — existing docs never modified)');
  console.log(`Created documents: ${result.created.length}`);
  console.log(`Skipped existing documents: ${result.skipped.length}`);
  console.log(
    `Assets -> Uploaded: ${result.assetsUploaded}, Reused: ${result.assetsReused}, Skipped: ${result.assetsSkipped.length}`
  );
}

const isCliRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isCliRun) {
  main().catch((err) => {
    console.error('Import script error:', err.message);
    process.exit(1);
  });
}

export {
  buildSeedPlan,
  buildExistingDatasetIndex,
  classifySeedEntries,
  validateSanityToken,
  runImport
};
