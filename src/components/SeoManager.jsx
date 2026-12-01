import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteContent } from '../cms/siteContentService';

/**
 * Resolves effective SEO tags from page-level Sanity metadata, route fallbacks,
 * and Global Website Settings (`seoDefaults`) without overriding Studio's route.
 */
export function resolveSeoMetadata({
  pageSeo = null,
  fallbackTitle = '',
  fallbackDescription = '',
  fallbackKeywords = '',
  pathname = '/',
  siteSettings = {}
} = {}) {
  const defaults = siteSettings.seoDefaults || {};
  const companyName = siteSettings.companyName || 'MB Automotives India';
  const rawBase = defaults.canonicalBaseUrl || 'https://www.mbdashcam.com';
  const baseUrl = rawBase.replace(/\/+$/, '');
  const cleanPath = pathname === '/' ? '/' : `/${String(pathname || '').replace(/^\/+/, '')}`;

  const title =
    (pageSeo?.metaTitle || '').trim() ||
    (fallbackTitle || '').trim() ||
    (defaults.defaultTitle || '').trim() ||
    `${companyName} — Commercial Vehicle Safety & Telematics`;

  const description =
    (pageSeo?.metaDescription || '').trim() ||
    (fallbackDescription || '').trim() ||
    (defaults.defaultDescription || '').trim() ||
    `Official website of ${companyName} — Dual-Lens Commercial Dashcams, AI DMS, ADAS & Fleet Telematics Systems.`;

  const keywords =
    (pageSeo?.metaKeywords || '').trim() ||
    (fallbackKeywords || '').trim() ||
    (defaults.defaultKeywords || '').trim();

  const canonicalUrl =
    (pageSeo?.canonicalUrl || '').trim() ||
    `${baseUrl}${cleanPath}`;

  const ogTitle =
    (pageSeo?.ogTitle || '').trim() ||
    (cleanPath === '/' && (defaults.ogTitle || '').trim()) ||
    title;

  const ogDescription =
    (pageSeo?.ogDescription || '').trim() ||
    (cleanPath === '/' && (defaults.ogDescription || '').trim()) ||
    description;

  const ogImage =
    (pageSeo?.ogImageUrl || '').trim() ||
    (defaults.ogImage || '').trim() ||
    `${baseUrl}/assets/branding/about-hero-image.png`;

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage,
    ogSiteName: companyName,
    noIndex: Boolean(pageSeo?.noIndex)
  };
}

function upsertMeta(selectorAttr, selectorValue, content) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.head.querySelector(`meta[${selectorAttr}="${selectorValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(selectorAttr, selectorValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (typeof document === 'undefined' || !href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Dynamically synchronizes page `<title>`, Meta description/keywords, Canonical URL,
 * Open Graph social tags, and Organization JSON-LD from Sanity CMS content.
 */
export default function SeoManager({
  seo = null,
  title = '',
  description = '',
  keywords = '',
  ogType = 'website'
}) {
  const { pathname } = useLocation();
  const { siteSettings } = useSiteContent();

  const resolved = resolveSeoMetadata({
    pageSeo: seo,
    fallbackTitle: title,
    fallbackDescription: description,
    fallbackKeywords: keywords,
    pathname,
    siteSettings
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (pathname === '/studio' || pathname.startsWith('/studio/')) return;

    document.title = resolved.title;
    upsertMeta('name', 'description', resolved.description);
    if (resolved.keywords) {
      upsertMeta('name', 'keywords', resolved.keywords);
    }
    upsertMeta('name', 'robots', resolved.noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertLink('canonical', resolved.canonicalUrl);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', resolved.ogSiteName);
    upsertMeta('property', 'og:url', resolved.canonicalUrl);
    upsertMeta('property', 'og:title', resolved.ogTitle);
    upsertMeta('property', 'og:description', resolved.ogDescription);
    upsertMeta('property', 'og:image', resolved.ogImage);

    // Update verified Organization structured data
    const orgScript = document.head.querySelector('script[type="application/ld+json"]');
    if (orgScript) {
      const hq = siteSettings.locations?.[0] || {};
      const baseUrl = (siteSettings.seoDefaults?.canonicalBaseUrl || 'https://www.mbdashcam.com').replace(/\/+$/, '');
      const ldJson = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: siteSettings.companyName || 'MB Automotives India',
        alternateName: siteSettings.legalEntity || 'MB Dashcam (A Unit of MetroBasket)',
        url: `${baseUrl}/`,
        logo: siteSettings.branding?.logoIcon?.startsWith('http')
          ? siteSettings.branding.logoIcon
          : `${baseUrl}${siteSettings.branding?.logoIcon || '/assets/branding/metrobasket-logo-icon.png'}`,
        foundingDate: String(siteSettings.operatingSince || '2019'),
        email: siteSettings.contact?.salesEmail || 'sales@mbdashcam.com',
        telephone: siteSettings.contact?.salesPhone || '+91-93601-01871',
        address: {
          '@type': 'PostalAddress',
          streetAddress: hq.address || '14/145, Niton Estate, Club Road',
          addressLocality: hq.city || 'Kotagiri',
          addressRegion: hq.state || 'Tamil Nadu',
          postalCode: hq.pincode || '643217',
          addressCountry: hq.country === 'India' ? 'IN' : hq.country || 'IN'
        }
      };
      orgScript.textContent = JSON.stringify(ldJson, null, 2);
    }
  }, [resolved, ogType, pathname, siteSettings]);

  return null;
}
