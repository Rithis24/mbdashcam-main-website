import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Video,
  Image as ImageIcon,
  Maximize2,
  X,
  ArrowRight,
  ShieldCheck,
  Award,
  Users
} from 'lucide-react';

export default function EventGalleryPage({ onOpenOrder }) {
  const [lightboxImage, setLightboxImage] = useState(null);

  const eventPhotos = [
    {
      id: 'event-1',
      num: '01',
      title: 'Auto Expo Pavilion & Commercial Vehicle Technology Showcase',
      date: 'Corporate Exhibition',
      badge: 'TECH EXPO',
      src: '/assets/events/event-1.webp',
      location: 'National Automotive Exhibition Pavilion',
      desc: 'Official MB Automotives India corporate booth presenting our dual-lens bus black boxes, AI DMS driver monitoring systems, and reversing radar sensors to commercial fleet managers and state transport delegates.',
      highlights: [
        'Live hardware unboxing and benchmark demonstrations',
        'Direct consultation with transport federation delegates',
        'Introduction of dual supercapacitor commercial architectures'
      ]
    },
    {
      id: 'event-2',
      num: '02',
      title: 'State Road Transport Corporation Technical Training Summit',
      date: 'Engineering Depot Workshop',
      badge: 'DEPOT CERTIFICATION',
      src: '/assets/events/event-2.webp',
      location: 'Regional State Transport Engineering Depot',
      desc: 'Hands-on technical orientation and training for depot automotive engineers, focusing on threaded GX12 aviation wiring routing, tamper-proof memory bay key operations, and electrical surge isolation.',
      highlights: [
        'Hands-on field wiring certification for fleet electricians',
        'Depot-level preventive maintenance workflows',
        'Standardized 4G cloud telematics setup walkthroughs'
      ]
    },
    {
      id: 'event-3',
      num: '03',
      title: 'Commercial Coach Builders Alliance & Fleet Safety Stakeholder Forum',
      date: 'OEM Assembly Alliance',
      badge: 'OEM ALLIANCE',
      src: '/assets/events/event-3.webp',
      location: 'Coach & Bus Body Manufacturing Hub',
      desc: 'Strategic consultation with commercial coach builders and chassis integrators regarding factory-fitted pre-wired dashcam provisions, compliance with national school bus safety mandates, and IS 16833 specifications.',
      highlights: [
        'OEM pre-delivery dashcam installation guidelines',
        'School bus passenger safety standard alignment',
        'Rugged metal mounting bracket compatibility tests'
      ]
    }
  ];

  return (
    <div className="event-gallery-page">
      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(7, 12, 24, 0.94)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
          onClick={() => setLightboxImage(null)}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '920px',
              width: '100%',
              backgroundColor: '#0c162e',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #1e293b',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10
              }}
              aria-label="Close image inspection"
            >
              <X size={20} />
            </button>

            <div style={{ backgroundColor: '#000000', maxHeight: '560px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                style={{ width: '100%', height: 'auto', maxHeight: '560px', objectFit: 'contain' }}
              />
            </div>

            <div style={{ padding: '24px', color: '#ffffff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-blue">{lightboxImage.badge}</span>
                <span style={{ fontSize: '0.78125rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                  ARCHIVE PHOTOGRAPH {lightboxImage.num}
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px', color: '#ffffff' }}>
                {lightboxImage.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                {lightboxImage.desc}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <section
        style={{
          backgroundColor: '#070a12',
          color: '#ffffff',
          padding: '56px 0 40px 0',
          borderBottom: '1px solid #1e293b'
        }}
      >
        <div className="container">
          <div className="section-eyebrow section-eyebrow-dark">CORPORATE ARCHIVE & MILESTONES</div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px', lineHeight: 1.2 }}>
            A look back at our moments.
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '780px', lineHeight: 1.6, marginBottom: '24px' }}>
            Browse the genuine corporate event photographs preserved from the MB Dashcam website archive. Witness our journey in automotive security, state transport partnerships, and trade exhibitions since 2019.
          </p>

          {/* Gallery Switcher Pills */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              to="/video-gallery"
              style={{
                padding: '9px 20px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#cbd5e1',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <Video size={15} />
              <span>Video Gallery</span>
            </Link>

            <Link
              to="/event-gallery"
              style={{
                padding: '9px 20px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                backgroundColor: '#0284c7',
                color: '#ffffff',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Calendar size={15} />
              <span>Event Gallery ({eventPhotos.length})</span>
            </Link>

            <Link
              to="/photo-gallery"
              style={{
                padding: '9px 20px',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#cbd5e1',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <ImageIcon size={15} />
              <span>Photo & Installation Gallery</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Event Photo Grid */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '56px 0' }}>
        <div className="container">
          <div style={{ marginBottom: '32px' }}>
            <span className="section-eyebrow">PRESERVED CORPORATE ARCHIVE</span>
            <h2 className="section-title">Products, People & Milestones</h2>
            <p className="section-subtitle">
              Click any photograph below to inspect high-resolution details from our commercial vehicle deployments and national trade conferences.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '28px'
            }}
          >
            {eventPhotos.map((item) => (
              <figure
                key={item.id}
                className="card"
                style={{
                  margin: 0,
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.25s ease',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
                }}
              >
                {/* Image Container with Zoom Trigger */}
                <div
                  style={{
                    position: 'relative',
                    height: '240px',
                    backgroundColor: '#070a12',
                    cursor: 'pointer',
                    overflow: 'hidden'
                  }}
                  onClick={() => setLightboxImage(item)}
                  title="Click to view full size"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(7, 12, 24, 0.8)',
                      backdropFilter: 'blur(4px)',
                      color: '#38bdf8',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    EVENT {item.num}
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      backgroundColor: 'rgba(0, 0, 0, 0.7)',
                      borderRadius: '6px',
                      padding: '5px 10px',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}
                  >
                    <Maximize2 size={13} />
                    <span>Expand</span>
                  </div>
                </div>

                {/* Caption / Description Box */}
                <figcaption style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span className="badge badge-blue" style={{ fontSize: '0.6875rem' }}>
                      {item.badge}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      {item.date}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px', lineHeight: 1.35 }}>
                    {item.title}
                  </h3>

                  <p style={{ fontSize: '0.84375rem', color: '#64748b', lineHeight: 1.55, marginBottom: '16px', flexGrow: 1 }}>
                    {item.desc}
                  </p>

                  <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                    <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                      Key Event Outcomes:
                    </div>
                    {item.highlights.map((h, i) => (
                      <div key={i} style={{ fontSize: '0.78125rem', color: '#475569', marginBottom: '4px', display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                        <span style={{ color: '#0284c7', fontWeight: 800 }}>•</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: '36px', fontSize: '0.8125rem', color: '#94a3b8' }}>
            Event photographs are preserved from the original MB Dashcam / MB Automotives India archive.
          </p>
        </div>
      </section>

      {/* Cross-Link Navigation */}
      <section className="section" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '48px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
                Want to see our hardware in active operation?
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
                Explore live unedited test footage from highway buses and AI driver fatigue demonstrations.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Link to="/video-gallery" className="btn btn-primary">
                <Video size={16} />
                <span>View Product Video Gallery</span>
              </Link>
              <Link to="/photo-gallery" className="btn btn-secondary">
                <ImageIcon size={16} />
                <span>View Installation Photos</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

