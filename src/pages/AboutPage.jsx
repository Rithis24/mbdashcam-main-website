import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import SeoManager from '../components/SeoManager';
import { useSiteContent, formatLocationAddress } from '../cms/siteContentService';
import { usePageContent } from '../cms/pageContentService';
import { getLucideIcon } from '../utils/lucideIconMap';

const DEFAULT_ABOUT_STATS = [
  { number: '11,570+', label: 'Vehicles & Units Equipped', dataCount: '11570', dataSuffix: '+' },
  { number: '20,054+', label: 'Customer Evaluations', dataCount: '20054', dataSuffix: '+' },
  { number: '60+', label: 'R&D & Field Specialists', dataCount: '60', dataSuffix: '+' },
  { number: '100+', label: 'Commercial Hardware Models', dataCount: '100', dataSuffix: '+' }
];

const DEFAULT_CORE_PILLARS = [
  {
    id: 'cap-1',
    icon: 'ShieldCheck',
    title: 'Anti-Swell Supercapacitors',
    description:
      'Unlike consumer dashcams that use lithium pouches, our units use industrial supercapacitors that withstand direct 70°C windshield solar exposure without swelling or losing emergency lock power.'
  },
  {
    id: 'cap-2',
    icon: 'Award',
    title: 'BIS & ISO 9001 Compliance',
    description:
      'Traceable incoming circuit board testing, automated optical inspection, and rigorous vibration tests guarantee dependable hardware reliability across commercial transit operators.'
  },
  {
    id: 'cap-3',
    icon: 'Users',
    title: 'Direct Regional Field Support',
    description:
      'Our field technicians assist depot mechanics with cable harness routing, fuse-tap safety power integration, and multi-camera angle calibration for bus body builders.'
  }
];

export default function AboutPage() {
  const { siteSettings } = useSiteContent();
  const { banner, aboutSection, pillarsByKey, pillarsGrids, seo } = usePageContent(['about', '/about', 'about-us']);

  const locations = Array.isArray(siteSettings.locations) ? siteSettings.locations : [];
  const pillarsSection = pillarsByKey?.pillars || pillarsGrids?.[0] || null;
  const pillars = pillarsSection?.cards?.length > 0 ? pillarsSection.cards : DEFAULT_CORE_PILLARS;
  const narrativeStats = aboutSection?.stats?.length > 0 ? aboutSection.stats : DEFAULT_ABOUT_STATS;
  const heroImg = aboutSection?.image || siteSettings.branding?.aboutHeroImage || '/assets/branding/about-hero-image.png';

  return (
    <div className="about-page">
      <SeoManager
        seo={seo}
        title={`About ${siteSettings.companyName || 'MB Automotives India'} | Commercial Telematics`}
        description={banner?.subtitle || `About ${siteSettings.companyName || 'MB Automotives India'} — leading commercial dashcam and telematics manufacturer in India.`}
      />

      {/* Banner */}
      {!banner?.disabled && (
        <section
          style={{
            backgroundColor: '#070a12',
            color: '#ffffff',
            padding: '64px 0',
            borderBottom: '1px solid #1e293b'
          }}
        >
          <div className="container">
            <div className="section-eyebrow section-eyebrow-dark">{banner?.eyebrow || 'CORPORATE OVERVIEW'}</div>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '14px' }}>
              {banner?.heading || `About ${siteSettings.companyName || 'MB Automotives India'}`}
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.125rem', maxWidth: '720px', lineHeight: 1.6 }}>
              {banner?.subtitle ||
                `${siteSettings.parentUnit || 'A Unit of MetroBasket'}. Leading Indian commercial telematics and vehicle safety hardware manufacturer dedicated to zero-compromise road endurance.`}
            </p>
          </div>
        </section>
      )}

      {/* Main Narrative & Facility Section */}
      {!aboutSection?.disabled && (
        <section className="section" style={{ backgroundColor: '#ffffff' }}>
          <div className="container">
            <div className="about-narrative-grid">
              <div>
                <span className="section-eyebrow">{aboutSection?.eyebrow || 'OUR HERITAGE & MISSION'}</span>
                <h2 className="section-title">
                  {aboutSection?.heading || 'Pioneering Safety Hardware for High-Risk Commercial Transit'}
                </h2>
                <p style={{ color: '#334155', fontSize: '1.0625rem', lineHeight: 1.6, marginBottom: '18px' }}>
                  {aboutSection?.paragraph1 ||
                    'MB Automotives India was established with a focused purpose: to engineer automotive recording and sensor technology that withstands the severe physical realities of Indian commercial road transport.'}
                </p>
                <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '18px' }}>
                  {aboutSection?.paragraph2 ||
                    'Standard consumer dashcams frequently suffer capacitor swelling, melted casing, corrupted memory cards, and disconnected power cables when subjected to prolonged 14-hour duty cycles on Indian highway buses and freight trucks.'}
                </p>
                <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '28px' }}>
                  {aboutSection?.paragraph3 ||
                    'We engineer our dashcams and telematics sensors with wide 9V–36V dynamic voltage clamping, dual supercapacitors, threaded aviation cables, and lockable tamper-proof casing.'}
                </p>

                {/* Verified Metric Counters */}
                <div className="about-stats-grid">
                  {narrativeStats.map((stat, idx) => (
                    <div key={`${stat.label}-${idx}`}>
                      <div
                        style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0284c7', fontFamily: 'var(--font-heading)' }}
                        {...(stat.dataCount ? { 'data-count': stat.dataCount } : {})}
                        {...(stat.dataSuffix ? { 'data-suffix': stat.dataSuffix } : {})}
                      >
                        {stat.number}
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 500 }}>{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Link to={aboutSection?.primaryButtonLink || '/products'} className="btn btn-primary">
                    <span>{aboutSection?.primaryButtonText || 'Explore Hardware Range'}</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link to={aboutSection?.secondaryButtonLink || '/certificates'} className="btn btn-secondary">
                    <span>{aboutSection?.secondaryButtonText || 'View Certifications'}</span>
                  </Link>
                </div>
              </div>

              <div>
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-lg)',
                    border: '1px solid #cbd5e1'
                  }}
                >
                  <img
                    src={heroImg}
                    alt={aboutSection?.imageAlt || `${siteSettings.companyName || 'MB Automotives'} Manufacturing Facility`}
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>

                {/* Verified Locations Details */}
                <div
                  style={{
                    marginTop: '24px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px'
                  }}
                >
                  {locations.map((loc, idx) => (
                    <div key={`${loc.title}-${idx}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <MapPin size={18} color="#0284c7" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <div>
                        <strong style={{ fontSize: '0.875rem', color: '#0f172a', display: 'block' }}>
                          {loc.title ? `${loc.title}:` : (idx === 0 ? 'Headquarters & Registered Facility:' : 'Regional Operations Base:')}
                        </strong>
                        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
                          {formatLocationAddress(loc, { includeCountry: false })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Engineering Pillars */}
      {!pillarsSection?.disabled && (
        <section className="section section-subtle">
          <div className="container">
            <div className="section-header text-center">
              <span className="section-eyebrow">{pillarsSection?.eyebrow || 'CORE COMPETENCIES'}</span>
              <h2 className="section-title">{pillarsSection?.heading || 'Built Upon Strict Engineering Principles'}</h2>
              <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                {pillarsSection?.subtitle || 'Every component integrated into MB Dashcam systems is chosen specifically for heavy automotive duty.'}
              </p>
            </div>

            <div className="grid-3">
              {pillars.map((item, idx) => {
                const IconComp = getLucideIcon(item.icon, ShieldCheck);
                return (
                  <div key={item.id || idx} className="card" style={{ padding: '28px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '10px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                      <IconComp size={26} />
                    </div>
                    <h3 style={{ fontSize: '1.1875rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
