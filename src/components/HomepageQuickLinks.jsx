import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Smartphone, ExternalLink } from 'lucide-react';
import { useSiteContent, sanitizeQuickLinkUrl } from '../cms/siteContentService';

const ICON_BY_KEY = {
  liveWebView: Monitor,
  mobileApp: Smartphone
};

export default function HomepageQuickLinks() {
  const { siteSettings } = useSiteContent();
  const quickLinks = Array.isArray(siteSettings?.homepageQuickLinks)
    ? siteSettings.homepageQuickLinks.filter((item) => {
        if (!item || item.enabled === false) return false;
        return Boolean(sanitizeQuickLinkUrl(item.url));
      })
    : [];

  if (quickLinks.length === 0) {
    return null;
  }

  return (
    <section className="homepage-quick-links-bar" aria-label="Homepage Quick Links">
      <div className="container">
        <div className="homepage-quick-links-inner">
          {quickLinks.map((item) => {
            const IconComponent = ICON_BY_KEY[item.key] || Monitor;
            const variantClass =
              item.variant === 'secondary'
                ? 'homepage-quick-link-btn--secondary'
                : 'homepage-quick-link-btn--primary';
            const className = `homepage-quick-link-btn ${variantClass}`;

            const content = (
              <>
                <IconComponent size={16} aria-hidden="true" />
                <span>{item.label}</span>
                {item.openInNewTab && <ExternalLink size={13} className="homepage-quick-link-ext" aria-hidden="true" />}
              </>
            );

            if (!item.isExternal && !item.openInNewTab) {
              return (
                <Link key={item.id || item.key} to={item.url} className={className}>
                  {content}
                </Link>
              );
            }

            return (
              <a
                key={item.id || item.key}
                href={item.url}
                className={className}
                {...(item.openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
