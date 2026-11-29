import React from 'react';
import { useSiteContent } from '../cms/siteContentService';

export default function PartnerLogoSlider({ heading }) {
  const { channelPartners } = useSiteContent();
  const partners = channelPartners || [];

  if (partners.length === 0) {
    return null;
  }

  // Double array for seamless infinite CSS loop when multiple partners exist
  const useMarquee = partners.length > 2;
  const loopList = useMarquee ? [...partners, ...partners] : partners;

  return (
    <section className="logo-ticker-section">
      <div className="container">
        <div className="logo-ticker-title">
          {heading || 'TRUSTED OEM INTEGRATIONS & CHANNEL PARTNERS'}
        </div>
      </div>

      {useMarquee ? (
        <div className="logo-loop-mask">
          <div className="logo-loop-track">
            {loopList.map((partner, idx) => (
              <div key={idx} className="logo-loop-item" title={`${partner.name} • ${partner.subtitle || 'OEM Partner'}`}>
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={partner.name}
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
                  alt={partner.name}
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
