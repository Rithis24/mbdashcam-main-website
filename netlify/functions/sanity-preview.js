import crypto from 'node:crypto';
import { createClient } from '@sanity/client';

/**
 * Whitelisted GROQ queries executed only server-side in draft preview mode.
 * Keeping queries statically mapped prevents arbitrary GROQ injection from clients.
 */
export const PREVIEW_QUERIES = {
  products: `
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
  `,
  categories: `
    *[_type == "productCategory"] | order(coalesce(sortOrder, 9999) asc, title asc) {
      _id,
      title,
      "slug": slug.current,
      description,
      icon,
      coverImage,
      sortOrder
    }
  `,
  siteSettings: `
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
  `,
  testimonials: `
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
  `,
  channelPartners: `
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
  `,
  certificates: `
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
  `,
  downloadItems: `
    *[_type == "downloadItem"] | order(_createdAt desc) {
      _id,
      title,
      category,
      "fileUrl": file.asset->url,
      "fileOriginalName": file.asset->originalFilename,
      "fileSizeBytes": file.asset->size,
      fileSize,
      description,
      version
    }
  `,
  videoRecords: `
    *[_type == "videoRecord"] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
      _id,
      title,
      type,
      category,
      duration,
      badge,
      resolution,
      route,
      desc,
      poster,
      "videoFileUrl": videoFile.asset->url,
      embedUrl,
      externalUrl,
      keyPoints,
      sortOrder
    }
  `,
  faqItems: `
    *[_type == "faqItem"] | order(coalesce(sortOrder, 9999) asc, _createdAt asc) {
      _id,
      question,
      category,
      answer,
      sortOrder
    }
  `,
  homePage: `
    *[_type == "page" && slug.current in coalesce($slugs, ["home", "/"])][0] {
      _id,
      title,
      "slug": slug.current,
      seo,
      sections[] {
        ...,
        _type == "heroSliderSection" => {
          ...,
          slides[] {
            ...,
            image
          }
        },
        _type == "aboutSection" => {
          ...,
          image
        }
      }
    }
  `,
  photoGallery: `
    *[_type == "photoGalleryItem" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
      _id,
      title,
      category,
      categoryLabel,
      image,
      description,
      specs,
      eventOrProject,
      date,
      sortOrder,
      featured,
      published
    }
  `,
  corporateEvents: `
    *[_type == "corporateEvent" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
      _id,
      title,
      badge,
      category,
      date,
      location,
      coverImage,
      gallery,
      description,
      highlights,
      sortOrder,
      featured,
      published
    }
  `
};

const BASE_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
  'X-Content-Type-Options': 'nosniff'
};

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: BASE_HEADERS,
    body: JSON.stringify(payload)
  };
}

export function verifyPreviewSecret(providedSecret, expectedSecret) {
  if (typeof providedSecret !== 'string' || typeof expectedSecret !== 'string') {
    return false;
  }
  const a = Buffer.from(providedSecret.trim(), 'utf8');
  const b = Buffer.from(expectedSecret.trim(), 'utf8');
  if (a.length === 0 || b.length === 0 || a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

function getHeaderCaseInsensitive(headers = {}, target) {
  const lower = target.toLowerCase();
  const matchKey = Object.keys(headers).find((k) => k.toLowerCase() === lower);
  return matchKey ? headers[matchKey] : '';
}

function sanitizeParams(rawParams) {
  if (!rawParams || typeof rawParams !== 'object' || Array.isArray(rawParams)) {
    return {};
  }
  const safe = {};
  if (typeof rawParams.slug === 'string' && rawParams.slug.trim()) {
    safe.slug = rawParams.slug.trim().slice(0, 128);
  }
  if (Array.isArray(rawParams.slugs)) {
    const cleanSlugs = rawParams.slugs
      .filter((s) => typeof s === 'string' && s.trim())
      .slice(0, 10)
      .map((s) => s.trim().slice(0, 128));
    if (cleanSlugs.length > 0) {
      safe.slugs = cleanSlugs;
    }
  }
  return safe;
}

export async function createPreviewHandler({ env = process.env, clientFactory = createClient } = {}) {
  return async function previewRequestHandler(event = {}) {
    if (event.httpMethod === 'OPTIONS') {
      return {
        statusCode: 204,
        headers: {
          ...BASE_HEADERS,
          Allow: 'POST, OPTIONS'
        },
        body: ''
      };
    }

    if (event.httpMethod !== 'POST') {
      return jsonResponse(405, { error: 'Method Not Allowed. Use POST.' });
    }

    const projectId = (env.SANITY_PROJECT_ID || env.VITE_SANITY_PROJECT_ID || '').trim();
    const dataset = (env.SANITY_DATASET || env.VITE_SANITY_DATASET || 'production').trim();
    const apiVersion = (env.SANITY_API_VERSION || env.VITE_SANITY_API_VERSION || '2024-03-01').trim();
    const readToken = (env.SANITY_API_READ_TOKEN || '').trim();
    const previewSecret = (env.SANITY_PREVIEW_SECRET || '').trim();

    if (!projectId || !readToken || !previewSecret) {
      return jsonResponse(503, {
        error: 'Draft preview is not configured on the server yet.'
      });
    }

    const providedSecret = getHeaderCaseInsensitive(event.headers || {}, 'x-preview-secret');
    if (!verifyPreviewSecret(providedSecret, previewSecret)) {
      return jsonResponse(401, { error: 'Unauthorized preview token.' });
    }

    let body = {};
    try {
      body = event.body ? JSON.parse(event.body) : {};
    } catch {
      return jsonResponse(400, { error: 'Invalid JSON request body.' });
    }

    if (body.action === 'verify') {
      return jsonResponse(200, {
        ok: true,
        perspective: 'drafts',
        dataset
      });
    }

    const resource = typeof body.resource === 'string' ? body.resource.trim() : '';
    const query = PREVIEW_QUERIES[resource];
    if (!query) {
      return jsonResponse(400, { error: 'Unknown or unsupported preview resource.' });
    }

    try {
      const client = clientFactory({
        projectId,
        dataset,
        apiVersion,
        token: readToken,
        useCdn: false,
        perspective: 'drafts'
      });

      const params = sanitizeParams(body.params);
      const data = await client.fetch(query, params);
      return jsonResponse(200, { ok: true, perspective: 'drafts', data });
    } catch (err) {
      return jsonResponse(502, {
        error: 'Failed to fetch draft content from Sanity.',
        details: err?.message || 'Unknown error'
      });
    }
  };
}

export async function handler(event, context) {
  const fn = await createPreviewHandler();
  return fn(event, context);
}
