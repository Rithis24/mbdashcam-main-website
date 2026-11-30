import { useState, useEffect } from 'react';
import siteConfig from '../data/siteConfig';
import { safeFetchCmsWithStatus, urlForImage } from './sanityClient';

export const DEFAULT_ACCREDITATION_CERTIFICATES = [
  {
    id: 'gem',
    name: 'Government e Marketplace (GeM)',
    title: 'Government e Marketplace (GeM)',
    src: '/assets/certificates/gem-logo.png',
    image: '/assets/certificates/gem-logo.png',
    alt: 'GeM Government e Marketplace Registered Vendor',
    widthRatio: 1.8
  },
  {
    id: 'satyamev',
    name: 'State Emblem of India',
    title: 'State Emblem of India',
    src: '/assets/certificates/satyamev-logo.png',
    image: '/assets/certificates/satyamev-logo.png',
    alt: 'Government of India State Emblem - Satyamev Jayate',
    widthRatio: 0.7
  },
  {
    id: 'iso',
    name: 'Certified ISO 9001:2015 Company',
    title: 'Certified ISO 9001:2015 Company',
    src: '/assets/certificates/iso-9001-logo.png',
    image: '/assets/certificates/iso-9001-logo.png',
    alt: 'Certified ISO 9001:2015 Company',
    widthRatio: 1
  },
  {
    id: 'bis',
    name: 'Bureau of Indian Standards (BIS)',
    title: 'Bureau of Indian Standards (BIS)',
    src: '/assets/certificates/bis-logo.png',
    image: '/assets/certificates/bis-logo.png',
    alt: 'Bureau of Indian Standards IS 616:2017 Certified',
    widthRatio: 1
  },
  {
    id: 'made-in-india',
    name: 'Made in India',
    title: 'Made in India',
    src: '/assets/certificates/made-in-india-logo.png',
    image: '/assets/certificates/made-in-india-logo.png',
    alt: 'Made in India Commercial Automotive Vision',
    widthRatio: 1
  }
];

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"] | order(_updatedAt desc)[0] {
    _id,
    companyName,
    legalEntity,
    tagline,
    operatingSince,
    logo,
    logoIcon,
    contact,
    headquarters,
    homepageQuickLinks,
    seoDefaults
  }
`;

export const TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
    _id,
    name,
    role,
    company,
    location,
    customerImage,
    rating,
    category,
    product,
    vehiclesEquipped,
    content,
    verified,
    published,
    sortOrder
  }
`;

export const CHANNEL_PARTNERS_QUERY = `
  *[_type == "channelPartner"] | order(coalesce(sortOrder, 9999) asc, name asc) {
    _id,
    name,
    category,
    subtitle,
    description,
    logo,
    websiteUrl,
    sortOrder
  }
`;

export const CERTIFICATES_QUERY = `
  *[_type == "certificate"] | order(coalesce(sortOrder, 9999) asc, title asc) {
    _id,
    title,
    issuingAuthority,
    badgeImage,
    "documentUrl": documentPdf.asset->url,
    registrationNumber,
    description,
    sortOrder
  }
`;

function pickNonEmpty(value, fallback) {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed !== '' ? trimmed : fallback;
  }
  if (typeof value === 'number' && !Number.isNaN(value)) {
    return value;
  }
  return value !== undefined && value !== null ? value : fallback;
}

function extractParentUnit(legalEntity, fallbackParentUnit) {
  if (typeof legalEntity !== 'string') return fallbackParentUnit;
  const match = legalEntity.match(/\(([^)]+)\)/);
  return match && match[1] ? match[1].trim() : fallbackParentUnit;
}

export function formatTelHref(phone) {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '#';
}

export function formatLocationAddress(loc, { includeCountry = true, includeDistrict = false } = {}) {
  if (!loc) return '';
  const statePin =
    loc.state && loc.pincode
      ? `${loc.state} - ${loc.pincode}`
      : loc.state || loc.pincode || '';
  const parts = [
    loc.address,
    loc.city,
    includeDistrict ? loc.district : '',
    statePin,
    includeCountry ? loc.country : ''
  ]
    .map((p) => (typeof p === 'string' ? p.trim() : ''))
    .filter(Boolean);
  return parts.join(', ');
}

const HOMEPAGE_QUICK_LINK_DEFS = [
  { key: 'liveWebView', id: 'live-web-view', defaultLabel: 'Live Web View', defaultSortOrder: 1, variant: 'primary' },
  { key: 'mobileApp', id: 'mobile-app', defaultLabel: 'Mobile App', defaultSortOrder: 2, variant: 'secondary' }
];

/**
 * Validates and sanitizes a destination URL for CMS-managed quick action buttons.
 * Returns empty string if missing, dangerous, or malformed so invalid links never render.
 */
export function sanitizeQuickLinkUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === '#') return '';

  if (trimmed.startsWith('/')) {
    return trimmed.startsWith('//') ? '' : trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if ((parsed.protocol === 'http:' || parsed.protocol === 'https:') && Boolean(parsed.hostname)) {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Normalizes the `homepageQuickLinks` object from Sanity `siteSettings` into an ordered
 * list of active, validated quick-action buttons.
 */
export function normalizeHomepageQuickLinks(rawQuickLinks) {
  if (!rawQuickLinks || typeof rawQuickLinks !== 'object') {
    return [];
  }

  return HOMEPAGE_QUICK_LINK_DEFS
    .map((def) => {
      const entry = rawQuickLinks[def.key];
      if (!entry || typeof entry !== 'object') return null;
      if (entry.enabled === false) return null;

      const validUrl = sanitizeQuickLinkUrl(entry.url);
      if (!validUrl) return null;

      const label = pickNonEmpty(entry.label, def.defaultLabel);
      const sortOrder =
        typeof entry.sortOrder === 'number' && !Number.isNaN(entry.sortOrder)
          ? entry.sortOrder
          : def.defaultSortOrder;

      return {
        id: def.id,
        key: def.key,
        label,
        url: validUrl,
        enabled: true,
        openInNewTab: entry.openInNewTab !== false,
        isExternal: /^https?:\/\//i.test(validUrl),
        sortOrder,
        variant: def.variant
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

/**
 * Normalizes Sanity `siteSettings` into the `siteConfig` structure while
 * preserving all verified defaults (including the Chennai regional location).
 */
export function normalizeSiteSettings(doc, fallback = siteConfig) {
  if (!doc || typeof doc !== 'object') {
    return {
      ...fallback,
      homepageQuickLinks: []
    };
  }

  const cmsContact = doc.contact && typeof doc.contact === 'object' ? doc.contact : {};
  const salesPhone = pickNonEmpty(cmsContact.salesPhone, fallback.contact.salesPhone);
  const supportPhone = pickNonEmpty(cmsContact.supportPhone, fallback.contact.supportPhone);
  const salesEmail = pickNonEmpty(cmsContact.salesEmail, fallback.contact.salesEmail);
  const supportEmail = pickNonEmpty(cmsContact.supportEmail, fallback.contact.supportEmail);

  const contact = {
    ...fallback.contact,
    salesPhone,
    supportPhone,
    salesEmail,
    supportEmail,
    primaryPhone: salesPhone,
    secondaryPhone: supportPhone,
    primaryEmail: salesEmail,
    corporateEmail: supportEmail,
    businessHours: pickNonEmpty(cmsContact.businessHours, fallback.contact.businessHours),
    emergencySupport: pickNonEmpty(cmsContact.emergencySupport, fallback.contact.emergencySupport)
  };

  const fallbackHq = fallback.locations?.[0] || {};
  const cmsHq = doc.headquarters && typeof doc.headquarters === 'object' ? doc.headquarters : {};
  const mergedHq = {
    ...fallbackHq,
    title: pickNonEmpty(cmsHq.title, fallbackHq.title),
    address: pickNonEmpty(cmsHq.address, fallbackHq.address),
    city: pickNonEmpty(cmsHq.city, fallbackHq.city),
    district: pickNonEmpty(cmsHq.district, fallbackHq.district),
    state: pickNonEmpty(cmsHq.state, fallbackHq.state),
    pincode: pickNonEmpty(cmsHq.pincode, fallbackHq.pincode),
    country: pickNonEmpty(cmsHq.country, fallbackHq.country),
    googleMapsEmbedUrl: pickNonEmpty(cmsHq.googleMapsUrl, fallbackHq.googleMapsEmbedUrl)
  };

  // Always preserve regional locations (e.g., Chennai) alongside Headquarters
  const regionalLocations = Array.isArray(fallback.locations) ? fallback.locations.slice(1) : [];

  const customLogo = urlForImage(doc.logo);
  const customLogoIcon = urlForImage(doc.logoIcon);
  const legalEntity = pickNonEmpty(doc.legalEntity, fallback.legalEntity);

  return {
    ...fallback,
    companyName: pickNonEmpty(doc.companyName, fallback.companyName),
    legalEntity,
    parentUnit: extractParentUnit(legalEntity, fallback.parentUnit),
    tagline: pickNonEmpty(doc.tagline, fallback.tagline),
    operatingSince: pickNonEmpty(doc.operatingSince, fallback.operatingSince),
    contact,
    locations: [mergedHq, ...regionalLocations],
    homepageQuickLinks: normalizeHomepageQuickLinks(doc.homepageQuickLinks),
    branding: {
      ...fallback.branding,
      logo: customLogo || fallback.branding.logo,
      logoIcon: customLogoIcon || fallback.branding.logoIcon,
      customLogo: customLogo || '',
      customLogoIcon: customLogoIcon || ''
    },
    seoDefaults: {
      defaultTitle: pickNonEmpty(doc.seoDefaults?.defaultTitle, ''),
      defaultDescription: pickNonEmpty(doc.seoDefaults?.defaultDescription, ''),
      ogImage: urlForImage(doc.seoDefaults?.ogImage) || ''
    },
    _source: 'sanity'
  };
}

/**
 * Normalizes a Sanity `testimonial` document while preserving every UI field
 * used by HomePage and TestimonialsCarousel.
 */
export function normalizeSanityTestimonial(doc) {
  if (!doc || typeof doc !== 'object') return null;
  if (doc.published === false) return null;
  const name = typeof doc.name === 'string' ? doc.name.trim() : '';
  const content = typeof doc.content === 'string' ? doc.content.trim() : '';
  if (!name || !content) return null;

  const rawRating = typeof doc.rating === 'number' ? doc.rating : 5;
  const rating = Math.min(5, Math.max(1, Math.round(rawRating)));
  const customerImage = urlForImage(doc.customerImage) || '';
  const customerImageAlt =
    (typeof doc.customerImage?.alt === 'string' && doc.customerImage.alt.trim()) ||
    name;

  return {
    id: doc._id || `${name}-${doc.company || ''}`,
    name,
    role: (doc.role || '').trim(),
    company: (doc.company || '').trim(),
    location: (doc.location || '').trim(),
    customerImage,
    customerImageAlt,
    rating,
    product: (doc.product || '').trim(),
    vehiclesEquipped: (doc.vehiclesEquipped || '').trim(),
    category: (doc.category || doc.product || doc.vehiclesEquipped || '').trim(),
    content,
    verified: doc.verified !== false,
    published: true,
    sortOrder: typeof doc.sortOrder === 'number' && !Number.isNaN(doc.sortOrder) ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

export function mergeTestimonials(cmsItems = [], fallbackList = siteConfig.testimonials || [], options = {}) {
  const { strictCms = false } = options || {};
  const localList = Array.isArray(fallbackList) ? fallbackList : [];
  const remoteList = Array.isArray(cmsItems) ? cmsItems.filter(Boolean) : [];
  if (remoteList.length === 0) return strictCms ? [] : localList;

  const makeKey = (item) =>
    `${String(item.name || '').trim().toLowerCase()}|${String(item.company || '').trim().toLowerCase()}`;

  const localByKey = new Map(localList.map((item) => [makeKey(item), item]));
  const matchedKeys = new Set();

  const mergedRemote = remoteList
    .map((cmsItem) => {
      const key = makeKey(cmsItem);
      const localMatch = localByKey.get(key);
      if (!localMatch) return cmsItem;
      matchedKeys.add(key);
      if (strictCms) {
        return cmsItem;
      }
      return {
        ...localMatch,
        ...cmsItem,
        role: cmsItem.role || localMatch.role || '',
        location: cmsItem.location || localMatch.location || '',
        product: cmsItem.product || localMatch.product || '',
        vehiclesEquipped: cmsItem.vehiclesEquipped || localMatch.vehiclesEquipped || '',
        category:
          cmsItem.category ||
          cmsItem.product ||
          cmsItem.vehiclesEquipped ||
          localMatch.product ||
          localMatch.vehiclesEquipped ||
          'Verified Client'
      };
    })
    .sort((a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999));

  if (strictCms) return mergedRemote;

  const remainingLocal = localList.filter((item) => !matchedKeys.has(makeKey(item)));
  return [...mergedRemote, ...remainingLocal];
}

/**
 * Normalizes a Sanity `channelPartner` document to match `siteConfig.channelPartners`.
 */
export function normalizeSanityPartner(doc) {
  if (!doc || typeof doc !== 'object') return null;
  const name = typeof doc.name === 'string' ? doc.name.trim() : '';
  if (!name) return null;

  const logoUrl = urlForImage(doc.logo);
  return {
    id: doc._id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    logo: logoUrl || '',
    category: (doc.category || '').trim(),
    subtitle: (doc.subtitle || doc.category || 'OEM Partner').trim(),
    desc: (doc.description || '').trim(),
    description: (doc.description || '').trim(),
    websiteUrl: (doc.websiteUrl || '').trim(),
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

export function mergeChannelPartners(cmsItems = [], fallbackList = siteConfig.channelPartners || [], options = {}) {
  const { strictCms = false } = options || {};
  const localList = Array.isArray(fallbackList) ? fallbackList : [];
  const remoteList = Array.isArray(cmsItems) ? cmsItems.filter(Boolean) : [];
  if (remoteList.length === 0) return strictCms ? [] : localList;

  const makeKey = (item) => String(item.name || '').trim().toLowerCase();
  const localByKey = new Map(localList.map((item) => [makeKey(item), item]));
  const matchedKeys = new Set();

  const mergedRemote = remoteList.map((cmsItem) => {
    const key = makeKey(cmsItem);
    const localMatch = localByKey.get(key);
    if (!localMatch) return cmsItem;
    matchedKeys.add(key);
    if (strictCms) {
      return {
        ...cmsItem,
        logo: cmsItem.logo || localMatch.logo || ''
      };
    }
    return {
      ...localMatch,
      ...cmsItem,
      logo: cmsItem.logo || localMatch.logo || '',
      category: cmsItem.category || localMatch.category || '',
      subtitle: cmsItem.subtitle || localMatch.subtitle || 'OEM Partner',
      desc: cmsItem.desc || localMatch.desc || ''
    };
  });

  if (strictCms) return mergedRemote;

  const remainingLocal = localList.filter((item) => !matchedKeys.has(makeKey(item)));
  return [...mergedRemote, ...remainingLocal];
}

/**
 * Normalizes a Sanity `certificate` document to match CertificateLogoSlider & CertificateModal.
 */
export function normalizeSanityCertificate(doc) {
  if (!doc || typeof doc !== 'object') return null;
  const title = typeof doc.title === 'string' ? doc.title.trim() : '';
  if (!title) return null;

  const badgeSrc = urlForImage(doc.badgeImage) || '';
  const authority = (doc.issuingAuthority || '').trim();

  return {
    id: doc._id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: title,
    title,
    src: badgeSrc,
    image: badgeSrc,
    alt: authority ? `${title} — ${authority}` : title,
    badge: authority || 'Accredited Certification',
    issuingAuthority: authority,
    certNumber: (doc.registrationNumber || '').trim(),
    registrationNumber: (doc.registrationNumber || '').trim(),
    description: (doc.description || '').trim(),
    documentUrl: (doc.documentUrl || '').trim(),
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

export function mergeCertificates(cmsItems = [], fallbackList = DEFAULT_ACCREDITATION_CERTIFICATES, options = {}) {
  const { strictCms = false } = options || {};
  const localList = Array.isArray(fallbackList) ? fallbackList : [];
  const remoteList = Array.isArray(cmsItems) ? cmsItems.filter(Boolean) : [];
  if (remoteList.length === 0) return strictCms ? [] : localList;

  const makeKey = (item) => String(item.title || item.name || '').trim().toLowerCase();
  const localByKey = new Map(localList.map((item) => [makeKey(item), item]));
  const matchedKeys = new Set();

  const mergedRemote = remoteList.map((cmsItem) => {
    const key = makeKey(cmsItem);
    const localMatch = localByKey.get(key);
    if (!localMatch) return cmsItem;
    matchedKeys.add(key);
    if (strictCms) {
      return {
        ...cmsItem,
        src: cmsItem.src || localMatch.src || '',
        image: cmsItem.image || localMatch.image || localMatch.src || ''
      };
    }
    return {
      ...localMatch,
      ...cmsItem,
      src: cmsItem.src || localMatch.src || '',
      image: cmsItem.image || localMatch.image || localMatch.src || ''
    };
  });

  if (strictCms) return mergedRemote;

  const remainingLocal = localList.filter((item) => !matchedKeys.has(makeKey(item)));
  return [...mergedRemote, ...remainingLocal];
}

let inFlightSiteContentPromise = null;
let cachedSiteContentSnapshot = null;
let cachedAtMs = 0;
const CACHE_TTL_MS = 10000;

export function clearSiteContentCache() {
  cachedSiteContentSnapshot = null;
  cachedAtMs = 0;
  inFlightSiteContentPromise = null;
}

if (typeof window !== 'undefined') {
  window.addEventListener('mb-preview-changed', clearSiteContentCache);
}

function getFallbackSnapshot() {
  return {
    siteSettings: siteConfig,
    testimonials: siteConfig.testimonials || [],
    channelPartners: siteConfig.channelPartners || [],
    certificates: DEFAULT_ACCREDITATION_CERTIFICATES,
    cmsActive: false
  };
}

/**
 * Fetches published siteSettings, testimonials, channelPartners, and certificates
 * from Sanity and safely merges them with verified local fallback content.
 */
export async function fetchSiteContentFromCms({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedSiteContentSnapshot && now - cachedAtMs < CACHE_TTL_MS) {
    return cachedSiteContentSnapshot;
  }

  if (!forceRefresh && inFlightSiteContentPromise) {
    return inFlightSiteContentPromise;
  }

  inFlightSiteContentPromise = (async () => {
    const [settingsRes, testimonialsRes, partnersRes, certificatesRes] = await Promise.all([
      safeFetchCmsWithStatus(SITE_SETTINGS_QUERY, {}, null, { resource: 'siteSettings' }),
      safeFetchCmsWithStatus(TESTIMONIALS_QUERY, {}, [], { resource: 'testimonials' }),
      safeFetchCmsWithStatus(CHANNEL_PARTNERS_QUERY, {}, [], { resource: 'channelPartners' }),
      safeFetchCmsWithStatus(CERTIFICATES_QUERY, {}, [], { resource: 'certificates' })
    ]);

    const rawSettings = settingsRes.data;
    const rawTestimonials = testimonialsRes.data;
    const rawPartners = partnersRes.data;
    const rawCertificates = certificatesRes.data;

    const normalizedTestimonials = Array.isArray(rawTestimonials)
      ? rawTestimonials.map(normalizeSanityTestimonial).filter(Boolean)
      : [];
    const normalizedPartners = Array.isArray(rawPartners)
      ? rawPartners.map(normalizeSanityPartner).filter(Boolean)
      : [];
    const normalizedCertificates = Array.isArray(rawCertificates)
      ? rawCertificates.map(normalizeSanityCertificate).filter(Boolean)
      : [];

    const cmsActive = Boolean(
      (settingsRes.ok && rawSettings) ||
      testimonialsRes.ok ||
      partnersRes.ok ||
      certificatesRes.ok
    );

    const snapshot = {
      siteSettings: normalizeSiteSettings(rawSettings, siteConfig),
      testimonials: mergeTestimonials(normalizedTestimonials, siteConfig.testimonials, {
        strictCms: cmsActive && testimonialsRes.ok
      }),
      channelPartners: mergeChannelPartners(normalizedPartners, siteConfig.channelPartners, {
        strictCms: cmsActive && partnersRes.ok
      }),
      certificates: mergeCertificates(normalizedCertificates, DEFAULT_ACCREDITATION_CERTIFICATES, {
        strictCms: cmsActive && certificatesRes.ok
      }),
      cmsActive
    };

    cachedSiteContentSnapshot = snapshot;
    cachedAtMs = Date.now();
    inFlightSiteContentPromise = null;
    return snapshot;
  })().catch(() => {
    inFlightSiteContentPromise = null;
    return getFallbackSnapshot();
  });

  return inFlightSiteContentPromise;
}

/**
 * Shared hook providing instant local fallback data for Stage 2A content types,
 * seamlessly updating when published Sanity data resolves.
 */
export function useSiteContent() {
  const [state, setState] = useState(() => ({
    ...(cachedSiteContentSnapshot || getFallbackSnapshot()),
    loading: !cachedSiteContentSnapshot
  }));

  useEffect(() => {
    let active = true;
    const load = (forceRefresh = false) => {
      fetchSiteContentFromCms({ forceRefresh }).then((snapshot) => {
        if (!active) return;
        setState({
          ...snapshot,
          loading: false
        });
      });
    };

    load(false);

    const handlePreviewChange = () => {
      clearSiteContentCache();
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
