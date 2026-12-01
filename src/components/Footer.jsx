import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ChevronRight, ExternalLink, MessageCircle } from 'lucide-react';
import MbEmblem from './MbEmblem';
import { useSiteContent, formatTelHref, formatLocationAddress } from '../cms/siteContentService';
import { getLucideIcon } from '../utils/lucideIconMap';

const DEFAULT_ACCREDITATION_BADGES = ['ISO 9001:2015', 'MSME Udyam', 'Make in India', 'BIS IS 616', 'GeM Registered'];

const DEFAULT_FOOTER_COLUMNS = [
  {
    title: 'Hardware Catalog',
    links: [
      { label: 'Bus & Commercial Dashcams', path: '/products/bus' },
      { label: 'Car Dash Cameras', path: '/products/car' },
      { label: 'Bike Dash Cameras', path: '/products/bike' },
      { label: 'AI DMS & ADAS Systems', path: '/products/dms-adas' },
      { label: 'Reverse Sensors & Radar', path: '/products/sensors' },
      { label: 'High-Endurance Memory', path: '/products/storage' },
      { label: 'Aviation Cables & Accessories', path: '/products/accessories' }
    ]
  },
  {
    title: 'Fleet & Resources',
    links: [
      { label: 'Applications & Fleet Solutions', path: '/applications' },
      { label: 'Online Warranty Registration', path: '/warranty' },
      { label: 'FAQs & Technical Documents', path: '/resources' },
      { label: 'Quality & ARAI Standards', path: '/certificates' },
      { label: 'OEM & Channel Partners', path: '/partners' },
      { label: 'Product Video Gallery', path: '/video-gallery' },
      { label: 'Corporate Event Gallery', path: '/event-gallery' },
      { label: 'Photo & Installation Gallery', path: '/photo-gallery' },
      { label: 'Catalog & Firmware Downloads', path: '/downloads' },
      { label: 'Request Fleet Quotation', path: '/order', isOrderAction: true }
    ]
  }
];

const DEFAULT_LEGAL_LINKS = [
  { label: 'Statutory Registrations', path: '/about' },
  { label: 'Quality Compliance', path: '/certificates' },
  { label: 'Warranty Policy', path: '/warranty' },
  { label: 'Support & Enquiries', path: '/contact' }
];

function isExternalHref(url) {
  return typeof url === 'string' && /^(https?:|mailto:|tel:)/i.test(url.trim());
}

export default function Footer({ onOpenOrder }) {
  const { siteSettings } = useSiteContent();
  const hqLocation = siteSettings.locations?.[0] || {};
  const hqAddressText = formatLocationAddress(hqLocation, { includeCountry: true, includeDistrict: true });
  const footerLogoSrc = siteSettings.branding?.footerLogo || siteSettings.branding?.customLogoIcon;
  const footerCfg = siteSettings.footerSettings || {};

  const badges =
    Array.isArray(footerCfg.accreditationBadges) && footerCfg.accreditationBadges.length > 0
      ? footerCfg.accreditationBadges
      : DEFAULT_ACCREDITATION_BADGES;

  const columns =
    Array.isArray(footerCfg.columns) && footerCfg.columns.length > 0
      ? footerCfg.columns.slice(0, 2)
      : DEFAULT_FOOTER_COLUMNS;

  const legalLinks =
    Array.isArray(footerCfg.legalLinks) && footerCfg.legalLinks.length > 0
      ? footerCfg.legalLinks
      : DEFAULT_LEGAL_LINKS;

  const socialLinks = Array.isArray(footerCfg.socialLinks) ? footerCfg.socialLinks : [];
  const websiteHref = siteSettings.website?.startsWith('http')
    ? siteSettings.website
    : `https://${siteSettings.website || 'www.mbdashcam.com'}`;
  const portalHref = siteSettings.portalWebsite?.startsWith('http')
    ? siteSettings.portalWebsite
    : `https://${siteSettings.portalWebsite || 'www.metrobasket.in'}`;

  return (
    <footer className="figma-footer">
      <div className="container">
        <div className="figma-footer-grid">
          {/* Column 1: Company Profile */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              {footerLogoSrc ? (
                <img
                  src={footerLogoSrc}
                  alt={siteSettings.branding?.logoIconAlt || siteSettings.companyName || 'MB Automotives India'}
                  style={{ width: '44px', height: '44px', objectFit: 'contain', borderRadius: '8px' }}
                />
              ) : (
                <MbEmblem size={44} />
              )}
              <div>
                <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.125rem', letterSpacing: '-0.01em' }}>
                  {(siteSettings.companyName || 'MB Automotives India').toUpperCase()}
                </div>
                <div style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: '#0284c7', fontWeight: 600, letterSpacing: '0.05em' }}>
                  {siteSettings.parentUnit || 'A Unit of MetroBasket'} • Since {siteSettings.operatingSince || 2019}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.84375rem', lineHeight: 1.6, color: '#94a3b8', marginBottom: '14px' }}>
              {footerCfg.summaryText || (
                <>
                  {siteSettings.tagline || 'Your Safety, Our Priority'}. Manufacturer and system integrator of intelligent bus black boxes, edge AI driver monitoring (DMS), ADAS safety cameras, and high-precision vehicle telemetry engineered for Indian road environments.
                </>
              )}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {badges.map((badgeLabel) => (
                <span key={badgeLabel} className="badge badge-dark">{badgeLabel}</span>
              ))}
            </div>
          </div>

          {/* Columns 2 & 3: Configurable Navigation Columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 style={{ color: '#ffffff', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.84375rem' }}>
                {(col.links || []).map((lnk) => {
                  if (lnk.isOrderAction) {
                    return (
                      <li key={lnk.label}>
                        <button
                          onClick={() => onOpenOrder && onOpenOrder()}
                          style={{ color: '#38bdf8', fontWeight: 600, padding: 0, textAlign: 'left', display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <ChevronRight size={14} /> {lnk.label}
                        </button>
                      </li>
                    );
                  }
                  if (isExternalHref(lnk.path)) {
                    return (
                      <li key={lnk.label}>
                        <a
                          href={lnk.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}
                        >
                          <ChevronRight size={13} color="#0284c7" /> {lnk.label}
                        </a>
                      </li>
                    );
                  }
                  return (
                    <li key={lnk.label}>
                      <Link to={lnk.path || '/'} style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ChevronRight size={13} color="#0284c7" /> {lnk.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Column 4: Factory Facilities & Support */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
              {footerCfg.supportColumnTitle || 'Corporate & Support'}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.8125rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={17} color="#0284c7" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ color: '#e2e8f0', display: 'block', marginBottom: '2px' }}>
                    {hqLocation.title ? `${hqLocation.title}:` : 'Registered Facility:'}
                  </strong>
                  <span style={{ color: '#94a3b8', lineHeight: 1.5 }}>
                    {hqAddressText}.
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={16} color="#0284c7" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Sales & Institutional:</div>
                  <a href={formatTelHref(siteSettings.contact?.salesPhone)} style={{ color: '#cbd5e1' }}>{siteSettings.contact?.salesPhone}</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={16} color="#0284c7" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Service & Warranty:</div>
                  <a href={formatTelHref(siteSettings.contact?.supportPhone)} style={{ color: '#cbd5e1' }}>{siteSettings.contact?.supportPhone}</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={16} color="#0284c7" style={{ flexShrink: 0 }} />
                <div>
                  <a href={`mailto:${siteSettings.contact?.salesEmail}`} style={{ color: '#cbd5e1', display: 'block' }}>{siteSettings.contact?.salesEmail}</a>
                  <a href={`mailto:${siteSettings.contact?.supportEmail}`} style={{ color: '#94a3b8', display: 'block' }}>{siteSettings.contact?.supportEmail}</a>
                </div>
              </div>

              {siteSettings.contact?.whatsappUrl && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MessageCircle size={16} color="#38bdf8" style={{ flexShrink: 0 }} />
                  <a href={siteSettings.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#38bdf8', fontWeight: 600 }}>
                    {siteSettings.contact.whatsappLabel || 'WhatsApp Fleet Desk'}
                  </a>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Globe size={16} color="#0284c7" style={{ flexShrink: 0 }} />
                <div>
                  <a href={websiteHref} target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1' }}>{siteSettings.website || 'www.mbdashcam.com'}</a>
                  {' • '}
                  <a href={portalHref} target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8' }}>{siteSettings.portalWebsite || 'www.metrobasket.in'}</a>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '4px' }}>
                  {socialLinks.map((social) => {
                    const SocialIcon = getLucideIcon(social.icon, ExternalLink);
                    return (
                      <a
                        key={`${social.platform}-${social.url}`}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '5px 10px',
                          borderRadius: '6px',
                          backgroundColor: '#1e293b',
                          border: '1px solid #334155',
                          color: '#cbd5e1',
                          fontSize: '0.75rem',
                          fontWeight: 600
                        }}
                      >
                        <SocialIcon size={13} color="#38bdf8" />
                        <span>{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="figma-footer-bottom">
          <div>
            {footerCfg.copyrightText || (
              <>
                © {new Date().getFullYear()} <strong>{(siteSettings.companyName || 'MB Automotives India').toUpperCase()}</strong> ({siteSettings.parentUnit || 'A Unit of MetroBasket'}). Operating Since {siteSettings.operatingSince || 2019}. Tagline: <em>"{siteSettings.tagline || 'Your Safety, Our Priority'}"</em>. All rights reserved.
              </>
            )}
          </div>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {legalLinks.map((lnk) =>
              isExternalHref(lnk.path) ? (
                <a key={lnk.label} href={lnk.path} target="_blank" rel="noopener noreferrer" style={{ color: '#64748b' }}>
                  {lnk.label}
                </a>
              ) : (
                <Link key={lnk.label} to={lnk.path || '/'} style={{ color: '#64748b' }}>
                  {lnk.label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
