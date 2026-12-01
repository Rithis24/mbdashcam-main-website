import React from 'react';
import { Award, FileText } from 'lucide-react';
import CertificateLogoSlider from '../components/CertificateLogoSlider';
import SeoManager from '../components/SeoManager';
import { useSiteContent } from '../cms/siteContentService';
import { usePageContent } from '../cms/pageContentService';
import { getLucideIcon } from '../utils/lucideIconMap';

const DEFAULT_ACCREDITATION_KPIS = [
  { icon: 'Award', title: 'ISO 9001:2015', subtitle: 'Quality Management Certified' },
  { icon: 'ShieldCheck', title: 'Govt. MSME Udyam', subtitle: 'UDYAM-TN-22-0008892' },
  { icon: 'CheckCircle2', title: 'BIS IS 616 : 2017', subtitle: 'Bureau of Indian Standards' },
  { icon: 'Zap', title: 'ZED MSME Bronze', subtitle: 'Zero Defect Zero Effect' }
];

const DEFAULT_LAB_BENCHES = [
  {
    id: 'lab-1',
    title: 'Windshield Solar Thermal Chamber',
    badge: '-20°C to +75°C Continuous Soak',
    description: 'Simulating extreme Indian summer solar baking on commercial bus windshields to guarantee supercapacitor reliability with zero fire or swell risks.',
    image: '/assets/branding/about-hero-image.png'
  },
  {
    id: 'lab-2',
    title: 'Alternator Transient Surge Bench',
    badge: 'DC 9V–36V Clamped Overvoltage',
    description: 'Injecting high-voltage inductive kickback spikes encountered during heavy diesel starter turnover to verify automotive power supply isolation.',
    image: '/assets/products/mb-bus-black-box-smart-gallery-1.jpg'
  },
  {
    id: 'lab-3',
    title: '3-Axis Highway Vibration Rig',
    badge: '10–500Hz Commercial Shock',
    description: 'Subjecting threaded aviation metal connectors, optical lenses, and circuit boards to prolonged high-frequency transit vibration without signal interruption.',
    image: '/assets/products/mb-parking-sensor-gallery-1.png'
  },
  {
    id: 'lab-4',
    title: 'Starlight Night Optics Bench',
    badge: '0.01 Lux Low-Light Calibration',
    description: 'Calibrating F/1.8 wide-angle lenses for unlit highway license plate readability, headlight glare suppression, and interior cabin passenger surveillance.',
    image: '/assets/products/mb-dms-driver-monitoring-system-gallery-1.jpg'
  }
];

export default function CertificatesPage() {
  const { certificates, siteSettings } = useSiteContent();
  const { banner, statsBands, pillarsByKey, pillarsGrids, certificatesSection, seo } = usePageContent([
    'certificates',
    '/certificates',
    'our-certificates'
  ]);

  const statsBand = statsBands?.[0];
  const statItems = statsBand?.items?.length > 0 ? statsBand.items : DEFAULT_ACCREDITATION_KPIS;
  const labsSection = pillarsByKey?.labs || pillarsGrids?.[0] || null;
  const labBenches = labsSection?.cards?.length > 0 ? labsSection.cards : DEFAULT_LAB_BENCHES;
  const detailedCertificates = Array.isArray(certificates)
    ? certificates.filter((c) => c.description || c.registrationNumber || c.documentUrl)
    : [];

  return (
    <div className="certificates-page">
      <SeoManager
        seo={seo}
        title={`Regulatory Certifications — ${siteSettings.companyName || 'MB Automotives India'}`}
        description={banner?.subtitle || ''}
      />

      {/* Page Hero */}
      {!banner?.disabled && (
        <section
          style={{
            backgroundColor: '#070a12',
            color: '#ffffff',
            padding: '64px 0 48px 0',
            borderBottom: '1px solid #1e293b'
          }}
        >
          <div className="container text-center">
            <span className="section-eyebrow section-eyebrow-dark">
              {banner?.eyebrow || 'STATUTORY HOMOLOGATION & ACCREDITATIONS'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '14px' }}>
              {banner?.heading || 'Regulatory Certifications & Quality Compliance'}
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '740px', margin: '0 auto', lineHeight: 1.6 }}>
              {banner?.subtitle ||
                'Accredited by the Government of India Ministry of MSME, ISO 9001:2015 Quality Frameworks, GeM Central Procurement, and Bureau of Indian Standards (BIS) for commercial vehicle telematics.'}
            </p>
          </div>
        </section>
      )}

      {/* KPI Accreditations Summary Row */}
      {!statsBand?.disabled && (
        <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '24px 0' }}>
          <div className="container">
            <div className="grid-4">
              {statItems.map((item, idx) => {
                const IconComp = getLucideIcon(item.icon, Award);
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <IconComp size={28} color="#0284c7" />
                    <div>
                      <strong style={{ fontSize: '0.9375rem', color: '#0f172a', display: 'block' }}>{item.title}</strong>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Auto-scroll moving logos ticker */}
      {!certificatesSection?.disabled && (
        <CertificateLogoSlider
          eyebrow={certificatesSection?.eyebrow}
          heading={certificatesSection?.heading}
          subtitle={certificatesSection?.subtitle}
          maxDisplayCount={certificatesSection?.maxDisplayCount}
        />
      )}

      {/* Detailed CMS Certificate Cards (when certificate records include descriptions / PDF docs) */}
      {detailedCertificates.length > 0 && (
        <section className="section" style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
          <div className="container">
            <div className="section-header text-center">
              <span className="section-eyebrow">VERIFIED CERTIFICATES</span>
              <h2 className="section-title">Accreditation Documentation & Registry</h2>
            </div>
            <div className="grid-3" style={{ gap: '24px' }}>
              {detailedCertificates.map((cert) => (
                <div key={cert.id || cert.title} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {cert.src && (
                    <div style={{ height: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', borderRadius: '8px', padding: '12px' }}>
                      <img src={cert.src} alt={cert.alt || cert.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} loading="lazy" />
                    </div>
                  )}
                  <span className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>{cert.issuingAuthority || cert.badge}</span>
                  <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{cert.title}</h3>
                  {cert.registrationNumber && (
                    <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#0284c7', fontWeight: 700 }}>
                      Reg No: {cert.registrationNumber}
                    </div>
                  )}
                  {cert.description && (
                    <p style={{ fontSize: '0.84375rem', color: '#64748b', lineHeight: 1.55, margin: 0, flexGrow: 1 }}>{cert.description}</p>
                  )}
                  {cert.documentUrl && (
                    <a href={cert.documentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ marginTop: 'auto', width: '100%', justifyContent: 'center' }}>
                      <FileText size={14} />
                      <span>View Certificate Document (PDF)</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Environmental & Reliability Lab Rigor */}
      {!labsSection?.disabled && (
        <section className="section" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
          <div className="container">
            <div className="section-header text-center">
              <span className="section-eyebrow">{labsSection?.eyebrow || 'LABORATORY RIGOR'}</span>
              <h2 className="section-title">{labsSection?.heading || 'Environmental & Reliability Testing Benches'}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {labsSection?.subtitle ||
                  'Commercial telematics hardware subjected to extreme temperature soak, 3-axis vibration, and transient overvoltage prior to fleet dispatch.'}
              </p>
            </div>

            <div className="grid-4">
              {labBenches.map((bench, idx) => (
                <div key={bench.id || idx} className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: '140px', backgroundColor: '#070a12', borderRadius: '8px', overflow: 'hidden', marginBottom: '16px' }}>
                    <img src={bench.image || '/assets/branding/about-hero-image.png'} alt={bench.imageAlt || bench.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <span className="badge badge-blue" style={{ alignSelf: 'flex-start', fontSize: '0.6875rem', marginBottom: '8px' }}>
                    {bench.badge}
                  </span>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                    {bench.title}
                  </h4>
                  <p style={{ fontSize: '0.78125rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                    {bench.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
