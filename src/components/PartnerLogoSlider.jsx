import React from 'react';
import { useSiteContent } from '../cms/siteContentService';

export default function PartnerLogoSlider({ eyebrow, heading, subtitle, maxDisplayCount = 0 }) {
  const { channelPartners } = useSiteContent();
  const rawPartners = channelPartners || [];
  const partners = maxDisplayCount > 0 ? rawPartners.slice(0, maxDisplayCount) : rawPartners;

  if (partners.length === 0) {
    return null;
  }

  // Double array for seamless infinite CSS loop when multiple partners exist
  const useMarquee = partners.length > 2;
  const loopList = useMarquee ? [...partners, ...partners] : partners;

  return (
    <section className="logo-ticker-section">
      <div className="container">
        {eyebrow && (
          <div style={{ textAlign: 'center', marginBottom: '6px' }}>
            <span className="section-eyebrow">{eyebrow}</span>
          </div>
        )}
        <div className="logo-ticker-title">
          {heading || 'TRUSTED OEM INTEGRATIONS & CHANNEL PARTNERS'}
        </div>
        {subtitle && (
          <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.875rem', margin: '6px auto 18px auto', maxWidth: '680px' }}>
            {subtitle}
          </p>
        )}
      </div>

      {useMarquee ? (
        <div className="logo-loop-mask">
          <div className="logo-loop-track">
            {loopList.map((partner, idx) => (
              <div key={idx} className="logo-loop-item" title={`${partner.name} • ${partner.subtitle || 'OEM Partner'}`}>
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={partner.logoAlt || partner.name}
                    className="logo-loop-img"
                    loading="lazy"
                  />
                ) : null}
                <span className="logo-loop-text">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px' }}>
          {loopList.map((partner, idx) => (
            <div key={partner.id || idx} className="logo-loop-item" title={`${partner.name} • ${partner.subtitle || 'OEM Partner'}`}>
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.logoAlt || partner.name}
                  className="logo-loop-img"
                  loading="lazy"
                />
              ) : null}
              <span className="logo-loop-text">{partner.name}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
