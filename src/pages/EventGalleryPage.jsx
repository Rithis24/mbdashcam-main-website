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
import SeoManager from '../components/SeoManager';
import { useGalleryContent } from '../cms/galleryService';
import { usePageContent } from '../cms/pageContentService';
import { useSiteContent } from '../cms/siteContentService';

export default function EventGalleryPage({ onOpenOrder }) {
  const { events: eventPhotos } = useGalleryContent();
  const { banner, seo } = usePageContent(['event-gallery', '/event-gallery', 'events']);
  const { siteSettings } = useSiteContent();
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxSlideIndex, setLightboxSlideIndex] = useState(0);

  return (
    <div className="event-gallery-page">
      <SeoManager
        seo={seo}
        title={`Corporate Event Gallery — ${siteSettings.companyName || 'MB Automotives India'}`}
        description={banner?.subtitle || ''}
      />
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

            <div style={{ backgroundColor: '#000000', maxHeight: '560px', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={
                  (Array.isArray(lightboxImage.gallery) &&
                    lightboxImage.gallery[lightboxSlideIndex]?.url) ||
                  lightboxImage.src
                }
                alt={lightboxImage.title}
                style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'contain' }}
              />
              {Array.isArray(lightboxImage.gallery) && lightboxImage.gallery.length > 1 && (
                <div style={{ display: 'flex', gap: '8px', padding: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {lightboxImage.gallery.map((item, idx) => (
                    <button
                      key={item.url || idx}
                      type="button"
                      onClick={() => setLightboxSlideIndex(idx)}
                      style={{
                        border: idx === lightboxSlideIndex ? '2px solid #38bdf8' : '1px solid #334155',
                        borderRadius: '6px',
                        padding: 0,
                        width: '56px',
                        height: '40px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        backgroundColor: '#0f172a'
                      }}
                      aria-label={`View event photo ${idx + 1}`}
                    >
                      <img src={item.url} alt={item.caption || lightboxImage.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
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
          <div className="section-eyebrow section-eyebrow-dark">
            {banner?.eyebrow || 'CORPORATE ARCHIVE & MILESTONES'}
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px', lineHeight: 1.2 }}>
            {banner?.heading || 'A look back at our moments.'}
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '780px', lineHeight: 1.6, marginBottom: '24px' }}>
            {banner?.subtitle ||
              'Browse the genuine corporate event photographs preserved from the MB Dashcam website archive. Witness our journey in automotive security, state transport partnerships, and trade exhibitions since 2019.'}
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

          {eventPhotos.length > 0 ? (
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
                    onClick={() => {
                      setLightboxImage(item);
                      setLightboxSlideIndex(0);
                    }}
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
          ) : (
            <div style={{ padding: '48px 24px', textAlign: 'center', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
              <p style={{ color: '#475569', fontSize: '0.9375rem', fontWeight: 600, margin: '0 0 8px 0' }}>
                No corporate event records are published yet.
              </p>
              <Link to="/video-gallery" style={{ color: '#0284c7', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
                View Published Product Videos →
              </Link>
            </div>
          )}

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

