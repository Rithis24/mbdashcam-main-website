import React, { useState } from 'react';
import { Building, CheckCircle, Bus, ArrowRight, ShieldCheck, Check, ExternalLink } from 'lucide-react';
import SeoManager from '../components/SeoManager';
import { useSiteContent } from '../cms/siteContentService';
import { usePageContent } from '../cms/pageContentService';
import { getLucideIcon } from '../utils/lucideIconMap';

const DEFAULT_PARTNER_STATS = [
  { icon: 'Bus', title: '1,500+ Luxury Coaches', subtitle: 'Equipped at Body Builder Factories' },
  { icon: 'Building', title: '35+ Depot Fitting Locations', subtitle: 'Pan-India Field Engineering Support' },
  { icon: 'ShieldCheck', title: '99.8% Hardware Reliability', subtitle: 'Tested Across Indian Highways' }
];

const DEFAULT_ECOSYSTEM_CARDS = [
  {
    id: 'eco-1',
    icon: 'Bus',
    title: 'Coach & Bus Builders',
    description: 'Factory integration partners including Veera Vahana, SSC Bus Systems, and interstate coach body builders.'
  },
  {
    id: 'eco-2',
    icon: 'Truck',
    title: 'Interstate Freight & Trucks',
    description: 'Heavy highway transport operators equipped with ultrasonic blind spot proximity radar and 4G GPS tracking.'
  },
  {
    id: 'eco-3',
    icon: 'ShieldCheck',
    title: 'Institutional & School Fleets',
    description: 'School and college bus operators utilizing dual in-cabin cameras and AI DMS driver fatigue voice alert systems.'
  },
  {
    id: 'eco-4',
    icon: 'Radio',
    title: 'Telematics Telemetry Resellers',
    description: 'Regional automotive safety dealers and GPS software companies integrating MB Automotives hardware devices.'
  }
];

const DEFAULT_ARCHITECTURE_LAYERS = [
  {
    id: 'layer-1',
    badge: 'LAYER 01',
    title: 'Optical Sensors',
    description: 'Forward 1080P Starlight road lens, driver-facing infrared DMS camera, and IP68 ultrasonic radar.'
  },
  {
    id: 'layer-2',
    badge: 'LAYER 02',
    title: 'Power Clamping',
    description: 'Wide DC 9V–36V surge suppression, supercapacitor power isolation, and ACC ignition sensing.'
  },
  {
    id: 'layer-3',
    badge: 'LAYER 03',
    title: 'Edge AI & GPS',
    description: 'Real-time facial fatigue inference, speed logging, geofencing boundary alerts, and 3-axis G-sensor shock triggers.'
  },
  {
    id: 'layer-4',
    badge: 'LAYER 04',
    title: 'CMS Cloud Client',
    description: 'Live multi-camera streaming via CMS V7 / iCSee Pro with automated emergency incident clip downloads.'
  }
];

export default function PartnersPage({ onOpenOrder }) {
  const { channelPartners, siteSettings } = useSiteContent();
  const { banner, statsBands, aboutSection, pillarsByKey, pillarsGrids, ctaBanners, seo } = usePageContent([
    'partners',
    '/partners',
    'channel-partners'
  ]);
  const [partnerFormSubmitted, setPartnerFormSubmitted] = useState(false);

  const statsBand = statsBands?.[0];
  const statItems = statsBand?.items?.length > 0 ? statsBand.items : DEFAULT_PARTNER_STATS;
  const ecosystemSection = pillarsByKey?.ecosystem || pillarsGrids?.[0] || null;
  const ecosystemCards = ecosystemSection?.cards?.length > 0 ? ecosystemSection.cards : DEFAULT_ECOSYSTEM_CARDS;
  const layersSection = pillarsByKey?.layers || pillarsGrids?.[1] || null;
  const layerCards = layersSection?.cards?.length > 0 ? layersSection.cards : DEFAULT_ARCHITECTURE_LAYERS;
  const dealerCta = ctaBanners?.[0] || null;

  return (
    <div className="partners-page">
      <SeoManager
        seo={seo}
        title={`OEM & Channel Partners — ${siteSettings.companyName || 'MB Automotives India'}`}
        description={banner?.subtitle || ''}
      />

      {/* Banner */}
      {!banner?.disabled && (
        <section
          style={{
            backgroundColor: '#070a12',
            color: '#ffffff',
            padding: '60px 0 44px 0',
            borderBottom: '1px solid #1e293b'
          }}
        >
          <div className="container">
            <span className="section-eyebrow section-eyebrow-dark">
              {banner?.eyebrow || 'STRATEGIC ALLIANCES & OEM INTEGRATIONS'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
              {banner?.heading || 'OEM Integration, Fleet Operators & Pan-India Channel Partners'}
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '760px', lineHeight: 1.6 }}>
              {banner?.subtitle ||
                'Collaborating with commercial coach body builders, state transport corporations, and logistics enterprise fleets to integrate certified dashcam and telemetry hardware directly into vehicle builds.'}
            </p>
          </div>
        </section>
      )}

      {/* KPI Metrics Row */}
      {!statsBand?.disabled && (
        <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '24px 0' }}>
          <div className="container">
            <div className="grid-3">
              {statItems.map((item, idx) => {
                const IconComp = getLucideIcon(item.icon, Building);
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <IconComp size={32} color="#0284c7" />
                    <div>
                      <strong style={{ fontSize: '1.25rem', color: '#0f172a', display: 'block', fontWeight: 800 }}>{item.title}</strong>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          {/* Featured OEM Integration Card */}
          {!aboutSection?.disabled && (
            <div className="partner-feature-grid">
              <div>
                <span className="section-eyebrow">{aboutSection?.eyebrow || 'FACTORY ASSEMBLY INTEGRATION'}</span>
                <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', fontWeight: 800, color: '#0f172a', marginBottom: '14px', lineHeight: 1.2 }}>
                  {aboutSection?.heading || 'Assembly-Line Dashcam Fitment for Commercial Coach Builders'}
                </h2>
                <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  {aboutSection?.paragraph1 ||
                    'We partner directly with leading commercial vehicle body builders (including Veera Vahana, SSC Bus Systems, and interstate coach builders) to integrate concealed wiring harnesses, tamper-proof windshield mounts, and dual road/cabin lenses before vehicle delivery.'}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                  {(aboutSection?.paragraph2
                    ? [aboutSection.paragraph2, aboutSection.paragraph3].filter(Boolean)
                    : [
                        'Direct OEM wire harness tie-in to vehicle fuse box with transient suppression',
                        'Key-locked tamper-proof SD card protection preventing driver unauthorized removal',
                        'On-site depot technician training and installation certification provided'
                      ]
                  ).map((line) => (
                    <div key={line} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8125rem', color: '#334155' }}>
                      <Check size={16} color="#0284c7" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                <button onClick={() => onOpenOrder && onOpenOrder()} className="btn btn-primary">
                  <span>{aboutSection?.primaryButtonText || 'Inquire for OEM Factory Supply'}</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #cbd5e1', boxShadow: 'var(--shadow-md)' }}>
                <img
                  src={aboutSection?.image || '/assets/branding/about-hero-image.png'}
                  alt={aboutSection?.imageAlt || 'Commercial Coach Assembly Integration'}
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
          )}

          {/* Published CMS Channel Partners List (when available) */}
          {Array.isArray(channelPartners) && channelPartners.length > 0 && (
            <div style={{ marginBottom: '64px' }}>
              <div className="section-header">
                <span className="section-eyebrow">VERIFIED ALLIANCE ROSTER</span>
                <h2 className="section-title">Featured OEM & Channel Partners</h2>
              </div>
              <div className="grid-3" style={{ gap: '20px' }}>
                {channelPartners.map((partner) => (
                  <div key={partner.id || partner.name} className="card" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {partner.logo && (
                        <img
                          src={partner.logo}
                          alt={partner.logoAlt || partner.name}
                          style={{ width: '48px', height: '48px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #e2e8f0', padding: '4px', backgroundColor: '#ffffff' }}
                        />
                      )}
                      <div>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{partner.name}</h3>
                        <span style={{ fontSize: '0.75rem', color: '#0284c7', fontWeight: 600 }}>{partner.subtitle || partner.category || 'OEM Partner'}</span>
                      </div>
                    </div>
                    {(partner.description || partner.desc) && (
                      <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                        {partner.description || partner.desc}
                      </p>
                    )}
                    {partner.websiteUrl && (
                      <a href={partner.websiteUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#0284c7', fontWeight: 700, marginTop: 'auto' }}>
                        <span>Partner Website</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Partner Ecosystem Categorized */}
          {!ecosystemSection?.disabled && (
            <div style={{ marginBottom: '64px' }}>
              <div className="section-header">
                <span className="section-eyebrow">{ecosystemSection?.eyebrow || 'PAN-INDIA NETWORK'}</span>
                <h2 className="section-title">{ecosystemSection?.heading || 'Commercial Partner Ecosystem'}</h2>
                <p className="section-subtitle">
                  {ecosystemSection?.subtitle || 'Active commercial collaborations across bus body builders, state route contractors, and national transport logistics.'}
                </p>
              </div>

              <div className="grid-4">
                {ecosystemCards.map((card, idx) => {
                  const IconComp = getLucideIcon(card.icon, ShieldCheck);
                  return (
                    <div key={card.id || idx} className="card" style={{ padding: '24px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                        <IconComp size={22} />
                      </div>
                      <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                        {card.title}
                      </h3>
                      <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.55 }}>
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Hardware-to-Cloud Telematics Architecture */}
          {!layersSection?.disabled && (
            <div style={{ marginBottom: '64px' }}>
              <div className="section-header text-center">
                <span className="section-eyebrow">{layersSection?.eyebrow || 'SYSTEM ARCHITECTURE'}</span>
                <h2 className="section-title">{layersSection?.heading || 'Hardware-to-Cloud Telematics Architecture'}</h2>
                <p className="section-subtitle" style={{ margin: '0 auto' }}>
                  {layersSection?.subtitle || 'Seamless end-to-end telemetry from vehicle cockpit sensors to central fleet management software.'}
                </p>
              </div>

              <div className="grid-4">
                {layerCards.map((layer, idx) => (
                  <div key={layer.id || idx} style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '20px' }}>
                    <span className="section-eyebrow" style={{ fontSize: '0.6875rem' }}>{layer.badge || `LAYER 0${idx + 1}`}</span>
                    <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>{layer.title}</h4>
                    <p style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.5 }}>
                      {layer.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Join Dealer Network Form */}
          {!dealerCta?.disabled && (
            <div className="figma-cta-banner">
              <div>
                <span className="section-eyebrow section-eyebrow-dark">{dealerCta?.eyebrow || 'DEALERSHIP APPLICATION'}</span>
                <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px', lineHeight: 1.2 }}>
                  {dealerCta?.heading || 'Join the MB Automotives Certified Dealer & Installer Network'}
                </h2>
                <p style={{ color: '#cbd5e1', fontSize: '0.9375rem', lineHeight: 1.55, maxWidth: '580px' }}>
                  {dealerCta?.subtitle || 'Become an authorized regional distributor or certified depot installer. Access wholesale margin pricing, direct factory warranty swaps, and marketing collateral.'}
                </p>
              </div>

              <div className="figma-cta-form-box">
                {partnerFormSubmitted ? (
                  <div style={{ textAlign: 'center', padding: '16px 0' }}>
                    <CheckCircle size={36} color="#10b981" style={{ margin: '0 auto 10px auto' }} />
                    <h4 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a' }}>Application Received</h4>
                    <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Our commercial director will reach out within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); e.target.reset(); setPartnerFormSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      {dealerCta?.sideTitle || 'Apply for Dealership'}
                    </h4>
                    <input type="text" aria-label="Dealership or Business Name" placeholder="Dealership / Business Name" required className="input-field" style={{ height: '36px', fontSize: '0.8125rem' }} />
                    <input type="tel" aria-label="Phone Number" placeholder="Phone Number" required className="input-field" style={{ height: '36px', fontSize: '0.8125rem' }} />
                    <input type="text" aria-label="State or Operating Region" placeholder="State / Operating Region" required className="input-field" style={{ height: '36px', fontSize: '0.8125rem' }} />
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '38px', fontWeight: 700, fontSize: '0.8125rem' }}>
                      {dealerCta?.primaryButtonText || 'Submit Dealer Application'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
