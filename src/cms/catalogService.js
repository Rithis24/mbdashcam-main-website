import { useState, useEffect } from 'react';
import fallbackProductsData from '../data/products.json';
import { safeFetchCmsWithStatus, urlForImage } from './sanityClient';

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
  *[_type == "product" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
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
    "demoVideo": demoVideo->{
      _id,
      title,
      type,
      badge,
      category,
      duration,
      desc,
      poster,
      "videoFileUrl": videoFile.asset->url,
      embedUrl,
      externalUrl
    },
    demoVideoUrl,
    "relatedProducts": relatedProducts[]->{
      _id,
      name,
      "slug": slug.current,
      shortDescription,
      primaryImage,
      specs,
      features,
      cardBadgeText,
      "category": category->{
        title,
        "slug": slug.current
      }
    },
    cardBadgeText,
    availabilityLabel,
    showcaseBadgeText,
    showcaseBadgeColor,
    inStock,
    isTrending,
    isNewLaunch,
    isUpcoming,
    published,
    seo,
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
  *[_type == "productCategory" && published != false] | order(coalesce(sortOrder, 9999) asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    icon,
    coverImage,
    browseActionLabel,
    featuredOnHome,
    published,
    seo,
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

function normalizeEmbeddedVideo(videoDoc) {
  if (!videoDoc || typeof videoDoc !== 'object') return null;
  const type = videoDoc.type === 'local' ? 'local' : 'external';
  const rawExternal = (videoDoc.embedUrl || videoDoc.externalUrl || '').trim();
  const src = type === 'local' ? (videoDoc.videoFileUrl || videoDoc.externalUrl || '').trim() : '';
  if (!rawExternal && !src) return null;
  return {
    id: videoDoc._id || '',
    title: (videoDoc.title || '').trim(),
    type,
    badge: (videoDoc.badge || (type === 'external' ? 'VIDEO STREAM' : 'FIELD VAULT')).trim(),
    category: (videoDoc.category || '').trim(),
    duration: (videoDoc.duration || '').trim(),
    desc: (videoDoc.desc || '').trim(),
    poster: urlForImage(videoDoc.poster) || '',
    src,
    embedUrl: rawExternal,
    externalUrl: (videoDoc.externalUrl || videoDoc.embedUrl || '').trim()
  };
}

/**
 * Normalizes a Sanity `productCategory` document into the shape used by ProductsPage filters.
 */
export function normalizeSanityCategory(cat) {
  if (!cat || typeof cat !== 'object') return null;
  if (cat.published === false) return null;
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
    imageAlt: (cat.coverImage?.alt || '').trim() || title || slug,
    browseActionLabel: (cat.browseActionLabel || '').trim() || 'Browse Category',
    featuredOnHome: cat.featuredOnHome !== false,
    seo: cat.seo || null,
    sortOrder: typeof cat.sortOrder === 'number' ? cat.sortOrder : 9999,
    _source: 'sanity'
  };
}

/**
 * Normalizes a Sanity `product` document to match the local `products.json` structure.
 */
export function normalizeSanityProduct(doc) {
  if (!doc || typeof doc !== 'object') return null;
  if (doc.published === false) return null;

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
  const imageAlt = (doc.primaryImage?.alt || '').trim() || name;
  const galleryAlts = Array.isArray(doc.gallery)
    ? doc.gallery.map((img, idx) => (img?.alt || '').trim() || `${name} Image ${idx + 1}`)
    : [];

  const normalizedRelated = Array.isArray(doc.relatedProducts)
    ? doc.relatedProducts
        .filter((rel) => rel && typeof rel === 'object' && (rel.name || rel.slug))
        .map((rel) => {
          const relName = (rel.name || '').trim() || 'Hardware System';
          const relSlug = (typeof rel.slug === 'string' ? rel.slug : rel.slug?.current || rel._id || '').trim();
          const relImg = urlForImage(rel.primaryImage) || DEFAULT_FALLBACK_IMAGE;
          return {
            id: rel._id || relSlug || relName,
            name: relName,
            title: relName,
            slug: relSlug,
            shortDescription: (rel.shortDescription || '').trim(),
            image: relImg,
            thumbnail: relImg,
            cardBadgeText: (rel.cardBadgeText || '').trim(),
            category:
              typeof rel.category === 'object'
                ? (rel.category?.title || 'Commercial Hardware').trim()
                : typeof rel.category === 'string'
                ? rel.category.trim()
                : 'Commercial Hardware',
            specs: normalizeSpecs(rel.specs),
            features: Array.isArray(rel.features)
              ? rel.features.map((f) => (typeof f === 'string' ? f.trim() : '')).filter(Boolean)
              : []
          };
        })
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
    imageAlt,
    galleryAlts,
    hasCmsImage: Boolean(primary || gallery.length > 0),
    brochureUrl: doc.brochureUrl || DEFAULT_CATALOGUE_PDF,
    demoVideo: normalizeEmbeddedVideo(doc.demoVideo),
    demoVideoUrl: (doc.demoVideoUrl || '').trim(),
    relatedProducts: normalizedRelated,
    cardBadgeText: (doc.cardBadgeText || '').trim(),
    availabilityLabel: (doc.availabilityLabel || '').trim(),
    showcaseBadgeText: (doc.showcaseBadgeText || '').trim(),
    showcaseBadgeColor: (doc.showcaseBadgeColor || '').trim(),
    pricingType: 'Place an Order / Dealer Pricing',
    inStock: doc.inStock !== false,
    isTrending: Boolean(doc.isTrending),
    isNewLaunch: Boolean(doc.isNewLaunch),
    isUpcoming: Boolean(doc.isUpcoming),
    seo: doc.seo || null,
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

/**
 * Merges normalized Sanity products with local fallback `products.json`.
 * - Empty CMS response when strictCms is true renders clean empty list; when offline/error uses local fallback.
 * - Matching slugs in Sanity override local records while preserving local images if omitted in CMS.
 */
export function mergeProducts(cmsProducts = [], fallbackProducts = fallbackProductsData, options = {}) {
  const { strictCms = false } = options || {};
  const localList = Array.isArray(fallbackProducts) ? fallbackProducts : [];
  const remoteList = Array.isArray(cmsProducts) ? cmsProducts.filter(Boolean) : [];

  if (remoteList.length === 0) {
    return strictCms ? [] : localList;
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
    if (strictCms) {
      return {
        ...cmsItem,
        image: cmsItem.hasCmsImage ? cmsItem.image : (localMatch.image || cmsItem.image),
        thumbnail: cmsItem.hasCmsImage ? cmsItem.thumbnail : (localMatch.thumbnail || localMatch.image || cmsItem.thumbnail),
        gallery: cmsItem.hasCmsImage ? cmsItem.gallery : (localMatch.gallery || cmsItem.gallery)
      };
    }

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

  if (strictCms) {
    return mergedRemote;
  }

  const remainingLocal = localList.filter((item) => {
    const slugKey = String(item?.slug || '').toLowerCase();
    return !matchedLocalSlugs.has(slugKey);
  });

  return [...mergedRemote, ...remainingLocal];
}

/**
 * Merges Sanity product categories with the default route-compatible filter tabs.
 */
export function mergeCategories(cmsCategories = [], defaultFilters = DEFAULT_CATEGORY_FILTERS, options = {}) {
  const { strictCms = false } = options || {};
  const baseFilters = Array.isArray(defaultFilters) ? defaultFilters : [];
  const allTab = baseFilters.find((f) => f.id === 'all') || { id: 'all', label: 'All Products', query: '' };
  const remoteCategories = Array.isArray(cmsCategories) ? cmsCategories.filter(Boolean) : [];

  if (remoteCategories.length === 0) {
    return strictCms ? [allTab] : baseFilters;
  }

  if (strictCms) {
    return [allTab, ...remoteCategories];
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
 * Supports explicit Studio references (`manualProducts`), flagged Sanity `product` docs,
 * and clean strict-CMS vs offline local fallback handling.
 */
export function buildShowcaseProducts(
  products = [],
  fallbackList = [],
  flagName,
  defaultBadge,
  defaultBadgeColor,
  options = {}
) {
  const { strictCms = false, manualProducts = [], limit = 3 } = options || {};
  const safeLimit = Number.isFinite(Number(limit)) && Number(limit) > 0 ? Math.min(12, Math.round(Number(limit))) : 3;

  const mapProductToCard = (p, fallbackMatch) => {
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
      badge: p.showcaseBadgeText || fallbackMatch?.badge || defaultBadge,
      badgeColor: p.showcaseBadgeColor || fallbackMatch?.badgeColor || defaultBadgeColor,
      image: p.image,
      imageAlt: p.imageAlt || p.title || p.name,
      slug: p.slug,
      specs: specBullets.length > 0 ? specBullets : (fallbackMatch?.specs || []),
      desc: p.shortDescription || p.fullDescription || fallbackMatch?.desc || ''
    };
  };

  const fallbackBySlug = new Map(
    (fallbackList || []).map((item) => [String(item.slug || '').toLowerCase(), item])
  );

  if (Array.isArray(manualProducts) && manualProducts.length > 0) {
    return manualProducts
      .map((raw) => (raw?._source === 'sanity' ? raw : normalizeSanityProduct(raw)))
      .filter(Boolean)
      .slice(0, safeLimit)
      .map((p) => mapProductToCard(p, fallbackBySlug.get(String(p.slug || '').toLowerCase())));
  }

  const cmsFlagged = (Array.isArray(products) ? products : []).filter(
    (p) => p?._source === 'sanity' && Boolean(p[flagName])
  );

  if (cmsFlagged.length === 0) {
    return strictCms ? [] : (fallbackList || []).slice(0, safeLimit);
  }

  const mappedCms = cmsFlagged.map((p) =>
    mapProductToCard(p, fallbackBySlug.get(String(p.slug || '').toLowerCase()))
  );

  if (strictCms) {
    return mappedCms.slice(0, safeLimit);
  }

  const cmsSlugs = new Set(mappedCms.map((item) => String(item.slug || '').toLowerCase()));
  const remainingFallback = (fallbackList || []).filter(
    (item) => !cmsSlugs.has(String(item.slug || '').toLowerCase())
  );

  const targetLength = Math.max(Math.min(fallbackList?.length || safeLimit, safeLimit), mappedCms.length);
  return [...mappedCms, ...remainingFallback].slice(0, Math.min(safeLimit, targetLength));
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

export function findProductByIdentifier(products = [], productId = '') {
  if (!Array.isArray(products) || !productId) return null;
  const target = String(productId).trim().toLowerCase();
  if (!target) return null;
  return (
    products.find(
      (p) =>
        p &&
        (String(p.slug || '').trim().toLowerCase() === target ||
          String(p.id || '').trim().toLowerCase() === target)
    ) || null
  );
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
    const [productsRes, categoriesRes] = await Promise.all([
      safeFetchCmsWithStatus(PRODUCTS_QUERY, {}, [], { resource: 'products' }),
      safeFetchCmsWithStatus(CATEGORIES_QUERY, {}, [], { resource: 'categories' })
    ]);

    const normalizedProducts = Array.isArray(productsRes.data)
      ? productsRes.data.map(normalizeSanityProduct).filter(Boolean)
      : [];
    const normalizedCategories = Array.isArray(categoriesRes.data)
      ? categoriesRes.data.map(normalizeSanityCategory).filter(Boolean)
      : [];

    const cmsActive = Boolean(productsRes.ok || categoriesRes.ok);
    const strictProducts = cmsActive && productsRes.ok;
    const strictCategories = cmsActive && categoriesRes.ok;

    const snapshot = {
      products: mergeProducts(normalizedProducts, fallbackProductsData, { strictCms: strictProducts }),
      categories: mergeCategories(normalizedCategories, DEFAULT_CATEGORY_FILTERS, { strictCms: strictCategories }),
      cmsProductCount: normalizedProducts.length,
      cmsCategoryCount: normalizedCategories.length,
      cmsActive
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
