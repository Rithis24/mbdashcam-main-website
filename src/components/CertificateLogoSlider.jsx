import React from 'react';
import { useSiteContent } from '../cms/siteContentService';

export default function CertificateLogoSlider({ eyebrow, heading, subtitle, maxDisplayCount = 0 }) {
  const { certificates } = useSiteContent();
  const allVisible = (certificates || []).filter((item) => Boolean(item?.src));
  const visibleLogos = maxDisplayCount > 0 ? allVisible.slice(0, maxDisplayCount) : allVisible;

  if (visibleLogos.length === 0) {
    return null;
  }

  // Multiply for continuous, silky-smooth marquee loop
  const loopLogos = [
    ...visibleLogos,
    ...visibleLogos,
    ...visibleLogos,
    ...visibleLogos
  ];

  return (
    <section className="accreditation-logo-ticker-section" id="accreditation-logos">
      <div className="container">
        <div className="accreditation-ticker-header">
          <span className="section-eyebrow">
            {eyebrow || 'STATUTORY ACCREDITATIONS & REGULATORY RECOGNITION'}
          </span>
          <h2 className="accreditation-ticker-title">
            {heading || 'Certified Quality & Government Homologation'}
          </h2>
          <p className="accreditation-ticker-sub">
            {subtitle || 'Recognized under Government of India frameworks, BIS automotive safety standards, and ISO 9001:2015 quality control.'}
          </p>
        </div>
      </div>

      {/* Pure Logo Scrolling Strip (No Certificate Frames) */}
      <div className="accreditation-marquee-container">
        <div className="accreditation-marquee-track">
          {loopLogos.map((logo, idx) => (
            <div key={`${logo.id}-${idx}`} className="accreditation-logo-item" title={logo.name}>
              <img
                src={logo.src}
                alt={logo.alt || logo.name}
                className="accreditation-logo-image"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
