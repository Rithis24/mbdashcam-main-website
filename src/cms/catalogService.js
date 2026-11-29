import { useState, useEffect } from 'react';
import fallbackProductsData from '../data/products.json';
import { safeFetchCms, urlForImage } from './sanityClient';

const DEFAULT_FALLBACK_IMAGE = '/assets/branding/about-hero-image.png';
const DEFAULT_CATALOGUE_PDF = '/assets/docs/MB-Catalogue.pdf';

export const DEFAULT_CATEGORY_FILTERS = [
  { id: 'all', label: 'All Products', query: '' },
  { id: 'bus', label: 'Bus & Commercial Dashcams', query: 'bus' },
  { id: 'car', label: 'Car & Light Vehicle Dashcams', query: 'car' },
  { id: 'bike', label: 'Motorcycle Dashcams', query: 'motorcycle' },
  { id: 'dms-adas', label: 'Driver Monitoring & ADAS', query: 'driver monitoring' },
  { id: 'sensors', label: 'Vehicle Sensors & Radar', query: 'sensors' },
  { id: 'storage', label: 'Memory & Storage', query: 'memory' },
  { id: 'accessories', label: 'Accessories & Spares', query: 'accessories' }
];

export const PRODUCTS_QUERY = `
  *[_type == "product"] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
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
    "brochureUrl": brochurePdf.asset->url,
    inStock,
    isTrending,
    isNewLaunch,
    isUpcoming,
    sortOrder,
    "category": category->{
      _id,
      title,
      "slug": slug.current,
      description,
      icon,
      coverImage,
      sortOrder
    }
  }
`;

export const CATEGORIES_QUERY = `
  *[_type == "productCategory"] | order(coalesce(sortOrder, 9999) asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    icon,
    coverImage,
    sortOrder
  }
`;

function normalizeSpecs(rawSpecs) {
  if (!rawSpecs) return {};
  if (Array.isArray(rawSpecs)) {
    return rawSpecs.reduce((acc, item) => {
      const key = typeof item?.key === 'string' ? item.key.trim() : '';
      const value = typeof item?.value === 'string' ? item.value.trim() : '';
      if (key && value) {
        acc[key] = value;
      }
      return acc;
    }, {});
  }
  if (typeof rawSpecs === 'object') {
    return rawSpecs;
  }
  return {};
}

function normalizeImageList(primaryImage, rawGallery) {
  const resolvedPrimary = urlForImage(primaryImage);
  const resolvedGallery = Array.isArray(rawGallery)
    ? rawGallery.map((img) => urlForImage(img)).filter(Boolean)
    : [];

  const combined = [];
  if (resolvedPrimary) combined.push(resolvedPrimary);
  resolvedGallery.forEach((src) => {
    if (src && !combined.includes(src)) {
      combined.push(src);
    }
  });

  return {
    primary: resolvedPrimary || combined[0] || '',
    gallery: combined
  };
}

/**
 * Normalizes a Sanity `productCategory` document into the shape used by ProductsPage filters.
 */
export function normalizeSanityCategory(cat) {
  if (!cat || typeof cat !== 'object') return null;
  const title = (cat.title || '').trim();
  const slug = (typeof cat.slug === 'string' ? cat.slug : cat.slug?.current || '').trim();
  if (!title && !slug) return null;

  return {
    id: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    label: title || slug,
    query: (title || slug).toLowerCase(),
    description: cat.description || '',
    icon: cat.icon || 'Video',
    coverImage: urlForImage(cat.coverImage) || '',
    sortOrder: typeof cat.sortOrder === 'number' ? cat.sortOrder : 9999,
    _source: 'sanity'
  };
}

/**
 * Normalizes a Sanity `product` document to match the local `products.json` structure.
 */
export function normalizeSanityProduct(doc) {
  if (!doc || typeof doc !== 'object') return null;

  const name = (doc.name || doc.title || '').trim() || 'Untitled Product';
  const slug = (
    typeof doc.slug === 'string'
      ? doc.slug
      : doc.slug?.current || doc._id || ''
  ).trim();

  const categoryTitle =
    typeof doc.category === 'object'
      ? (doc.category?.title || '').trim()
      : typeof doc.category === 'string'
      ? doc.category.trim()
      : '';

  const categorySlug =
    typeof doc.category === 'object'
      ? (
          typeof doc.category?.slug === 'string'
            ? doc.category.slug
            : doc.category?.slug?.current || ''
        ).trim()
      : '';

  const { primary, gallery } = normalizeImageList(doc.primaryImage, doc.gallery);
  const features = Array.isArray(doc.features)
    ? doc.features.map((f) => (typeof f === 'string' ? f.trim() : '')).filter(Boolean)
    : [];

  return {
    id: doc._id || slug || name,
    name,
    title: name,
    slug: slug || String(doc._id || name).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    modelNumber: (doc.modelNumber || '').trim(),
    category: categoryTitle || 'Commercial Hardware',
    categorySlug,
    shortDescription: doc.shortDescription || '',
    fullDescription: doc.fullDescription || doc.shortDescription || '',
    specs: normalizeSpecs(doc.specs),
    features,
    image: primary || DEFAULT_FALLBACK_IMAGE,
    thumbnail: primary || DEFAULT_FALLBACK_IMAGE,
    gallery: gallery.length > 0 ? gallery : [primary || DEFAULT_FALLBACK_IMAGE],
    hasCmsImage: Boolean(primary || gallery.length > 0),
    brochureUrl: doc.brochureUrl || DEFAULT_CATALOGUE_PDF,
    pricingType: 'Place an Order / Dealer Pricing',
    inStock: doc.inStock !== false,
    isTrending: Boolean(doc.isTrending),
    isNewLaunch: Boolean(doc.isNewLaunch),
    isUpcoming: Boolean(doc.isUpcoming),
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

/**
 * Merges normalized Sanity products with local fallback `products.json`.
 * - Empty or unavailable Sanity data leaves local fallback untouched.
 * - Matching slugs in Sanity override local records while preserving local images if omitted in CMS.
 * - New Sanity products appear alongside preserved local catalog entries.
 */
export function mergeProducts(cmsProducts = [], fallbackProducts = fallbackProductsData) {
  const localList = Array.isArray(fallbackProducts) ? fallbackProducts : [];
  const remoteList = Array.isArray(cmsProducts) ? cmsProducts.filter(Boolean) : [];

  if (remoteList.length === 0) {
    return localList;
  }

  const localBySlug = new Map();
  localList.forEach((item) => {
    if (item?.slug) {
      localBySlug.set(String(item.slug).toLowerCase(), item);
    }
  });

  const matchedLocalSlugs = new Set();
  const mergedRemote = remoteList.map((cmsItem) => {
    const slugKey = String(cmsItem.slug || '').toLowerCase();
    const localMatch = localBySlug.get(slugKey);
    if (!localMatch) {
      return cmsItem;
    }

    matchedLocalSlugs.add(slugKey);
    return {
      ...localMatch,
      ...cmsItem,
      specs: Object.keys(cmsItem.specs || {}).length > 0 ? cmsItem.specs : (localMatch.specs || {}),
      features: (cmsItem.features || []).length > 0 ? cmsItem.features : (localMatch.features || []),
      image: cmsItem.hasCmsImage ? cmsItem.image : (localMatch.image || cmsItem.image),
      thumbnail: cmsItem.hasCmsImage ? cmsItem.thumbnail : (localMatch.thumbnail || localMatch.image || cmsItem.thumbnail),
      gallery: cmsItem.hasCmsImage ? cmsItem.gallery : (localMatch.gallery || cmsItem.gallery)
    };
  });

  const remainingLocal = localList.filter((item) => {
    const slugKey = String(item?.slug || '').toLowerCase();
    return !matchedLocalSlugs.has(slugKey);
  });

  return [...mergedRemote, ...remainingLocal];
}

/**
 * Merges Sanity product categories with the default route-compatible filter tabs.
 */
export function mergeCategories(cmsCategories = [], defaultFilters = DEFAULT_CATEGORY_FILTERS) {
  const baseFilters = Array.isArray(defaultFilters) ? defaultFilters : [];
  const remoteCategories = Array.isArray(cmsCategories) ? cmsCategories.filter(Boolean) : [];
  if (remoteCategories.length === 0) {
    return baseFilters;
  }

  const knownLabels = new Set(baseFilters.map((f) => f.label.toLowerCase()));
  const knownIds = new Set(baseFilters.map((f) => f.id.toLowerCase()));

  const extraCategories = remoteCategories.filter((cat) => {
    const idKey = String(cat.id || '').toLowerCase();
    const labelKey = String(cat.label || '').toLowerCase();
    return !knownIds.has(idKey) && !knownLabels.has(labelKey);
  });

  return [...baseFilters, ...extraCategories];
}

/**
 * Builds HomePage showcase card items for `trending`, `new-launch`, or `upcoming`.
 * Sanity products flagged for that showcase override matching local slugs and lead the grid,
 * while local fallback cards keep the 3-card layout intact if fewer than 3 CMS items are flagged.
 */
export function buildShowcaseProducts(
  products = [],
  fallbackList = [],
  flagName,
  defaultBadge,
  defaultBadgeColor
) {
  const cmsFlagged = (Array.isArray(products) ? products : []).filter(
    (p) => p?._source === 'sanity' && Boolean(p[flagName])
  );

  if (cmsFlagged.length === 0) {
    return fallbackList;
  }

  const fallbackBySlug = new Map(
    (fallbackList || []).map((item) => [String(item.slug || '').toLowerCase(), item])
  );

  const mappedCms = cmsFlagged.map((p) => {
    const fallbackMatch = fallbackBySlug.get(String(p.slug || '').toLowerCase());
    const specBullets =
      p.features && p.features.length > 0
        ? p.features.slice(0, 4)
        : Object.entries(p.specs || {})
            .slice(0, 4)
            .map(([k, v]) => `${k}: ${v}`);

    return {
      id: p.id,
      title: p.title || p.name,
      category: p.category,
      badge: fallbackMatch?.badge || defaultBadge,
      badgeColor: fallbackMatch?.badgeColor || defaultBadgeColor,
      image: p.image,
      slug: p.slug,
      specs: specBullets.length > 0 ? specBullets : (fallbackMatch?.specs || []),
      desc: p.shortDescription || p.fullDescription || fallbackMatch?.desc || ''
    };
  });

  const cmsSlugs = new Set(mappedCms.map((item) => String(item.slug || '').toLowerCase()));
  const remainingFallback = (fallbackList || []).filter(
    (item) => !cmsSlugs.has(String(item.slug || '').toLowerCase())
  );

  const targetLength = Math.max(fallbackList?.length || 3, mappedCms.length);
  return [...mappedCms, ...remainingFallback].slice(0, targetLength);
}

let inFlightCatalogPromise = null;
let cachedCatalogSnapshot = null;
let cachedAtMs = 0;
const CACHE_TTL_MS = 10000;

export function clearCatalogCache() {
  cachedCatalogSnapshot = null;
  cachedAtMs = 0;
  inFlightCatalogPromise = null;
}

if (typeof window !== 'undefined') {
  window.addEventListener('mb-preview-changed', clearCatalogCache);
}

/**
 * Fetches published products & categories from Sanity and safely merges with local fallback data.
 */
export async function fetchCatalogFromCms({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedCatalogSnapshot && now - cachedAtMs < CACHE_TTL_MS) {
    return cachedCatalogSnapshot;
  }

  if (!forceRefresh && inFlightCatalogPromise) {
    return inFlightCatalogPromise;
  }

  inFlightCatalogPromise = (async () => {
    const [rawProducts, rawCategories] = await Promise.all([
      safeFetchCms(PRODUCTS_QUERY, {}, [], { resource: 'products' }),
      safeFetchCms(CATEGORIES_QUERY, {}, [], { resource: 'categories' })
    ]);

    const normalizedProducts = Array.isArray(rawProducts)
      ? rawProducts.map(normalizeSanityProduct).filter(Boolean)
      : [];
    const normalizedCategories = Array.isArray(rawCategories)
      ? rawCategories.map(normalizeSanityCategory).filter(Boolean)
      : [];

    const snapshot = {
      products: mergeProducts(normalizedProducts, fallbackProductsData),
      categories: mergeCategories(normalizedCategories, DEFAULT_CATEGORY_FILTERS),
      cmsProductCount: normalizedProducts.length,
      cmsCategoryCount: normalizedCategories.length,
      cmsActive: normalizedProducts.length > 0 || normalizedCategories.length > 0
    };

    cachedCatalogSnapshot = snapshot;
    cachedAtMs = Date.now();
    inFlightCatalogPromise = null;
    return snapshot;
  })().catch(() => {
    inFlightCatalogPromise = null;
    return {
      products: fallbackProductsData,
      categories: DEFAULT_CATEGORY_FILTERS,
      cmsProductCount: 0,
      cmsCategoryCount: 0,
      cmsActive: false
    };
  });

  return inFlightCatalogPromise;
}

/**
 * React hook providing instant local fallback catalog on initial render,
 * seamlessly upgrading with published Sanity products & categories once loaded.
 */
export function useCatalogData() {
  const [state, setState] = useState(() => ({
    products: cachedCatalogSnapshot?.products || fallbackProductsData,
    categories: cachedCatalogSnapshot?.categories || DEFAULT_CATEGORY_FILTERS,
    cmsActive: cachedCatalogSnapshot?.cmsActive || false,
    loading: !cachedCatalogSnapshot
  }));

  useEffect(() => {
    let active = true;
    const load = (forceRefresh = false) => {
      fetchCatalogFromCms({ forceRefresh }).then((snapshot) => {
        if (!active) return;
        setState({
          products: snapshot.products,
          categories: snapshot.categories,
          cmsActive: snapshot.cmsActive,
          loading: false
        });
      });
    };

    load(false);

    const handlePreviewChange = () => {
      clearCatalogCache();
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
