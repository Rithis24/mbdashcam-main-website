import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { getSanityEnvConfig, isValidSanityProjectId } from './sanityValidation';
import { fetchPreviewResource, isPreviewModeActive } from './sanityPreview';

const { projectId, dataset, apiVersion, isConfigured } = getSanityEnvConfig();

export { isValidSanityProjectId };

// Check if a real, valid Sanity Project ID has been supplied
export const isSanityConfigured = isConfigured;

// Read-only client for public visitors (zero write token exposure in browser)
export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true, // Fast edge cache for public visitors
      perspective: 'published'
    })
  : null;

// Image URL builder for Sanity Asset Management
const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlForImage(source) {
  if (!source) return '';
  if (typeof source === 'string') return source;
  if (builder && source.asset) {
    try {
      return builder.image(source).auto('format').fit('max').url();
    } catch {
      return '';
    }
  }
  return source.asset?.url || source.url || '';
}

// Resilient query helper returning both fetched payload and CMS reachability status
export async function safeFetchCmsWithStatus(query, params = {}, fallbackData = null, options = {}) {
  if (options?.resource && isPreviewModeActive()) {
    const draftData = await fetchPreviewResource(options.resource, params);
    if (draftData !== null && draftData !== undefined) {
      return { data: draftData, ok: true, source: 'preview' };
    }
  }

  if (!sanityClient) {
    return { data: fallbackData, ok: false, source: 'fallback' };
  }
  try {
    const data = await sanityClient.fetch(query, params);
    if (data !== null && data !== undefined) {
      return { data, ok: true, source: 'sanity' };
    }
    return { data: fallbackData, ok: false, source: 'fallback' };
  } catch (err) {
    console.warn('[CMS Fallback Active] Query failed, using preserved verified content:', err.message);
    return { data: fallbackData, ok: false, source: 'fallback' };
  }
}

// Resilient query helper with zero-downtime fallback to local verified data
export async function safeFetchCms(query, params = {}, fallbackData = null, options = {}) {
  const { data } = await safeFetchCmsWithStatus(query, params, fallbackData, options);
  return data;
}

export default sanityClient;
