import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Image as ImageIcon,
  Video,
  Calendar,
  Maximize2,
  X,
  ArrowRight,
  ShieldCheck,
  Wrench,
  CheckCircle
} from 'lucide-react';
import SeoManager from '../components/SeoManager';
import { useGalleryContent, PHOTO_GALLERY_FILTER_TABS } from '../cms/galleryService';
import { usePageContent } from '../cms/pageContentService';
import { useSiteContent } from '../cms/siteContentService';

export default function PhotoGalleryPage({ onOpenOrder }) {
  const { photos } = useGalleryContent();
  const { banner, seo } = usePageContent(['photo-gallery', '/photo-gallery', 'gallery-photos']);
  const { siteSettings } = useSiteContent();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = PHOTO_GALLERY_FILTER_TABS;

  const filteredPhotos =
    selectedCategory === 'all'
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  return (
    <div className="photo-gallery-page">
      <SeoManager
        seo={seo}
        title={`Photo & Installation Gallery — ${siteSettings.companyName || 'MB Automotives India'}`}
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

            <div style={{ backgroundColor: '#000000', maxHeight: '560px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                style={{ width: '100%', height: 'auto', maxHeight: '560px', objectFit: 'contain' }}
              />
            </div>

            <div style={{ padding: '24px', color: '#ffffff' }}>
              <span className="badge badge-blue" style={{ marginBottom: '8px', display: 'inline-block' }}>
                {lightboxImage.categoryLabel}
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px', color: '#ffffff' }}>
                {lightboxImage.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#cbd5e1', lineHeight: 1.55, marginBottom: '14px' }}>
                {lightboxImage.desc}
              </p>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                {lightboxImage.specs.map((sp, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78125rem', color: '#38bdf8' }}>
                    <CheckCircle size={14} />
                    <span>{sp}</span>
                  </div>
                ))}
              </div>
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
            {banner?.eyebrow || 'FIELD INSTALLATIONS & HARDWARE RIG'}
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px', lineHeight: 1.2 }}>
            {banner?.heading || 'Photo & Chassis Installation Gallery'}
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '780px', lineHeight: 1.6, marginBottom: '24px' }}>
            {banner?.subtitle ||
              'Photographic evidence of commercial fleet deployments across India: concealed wiring conduits, coach body mountings, driver alertness sensor alignment, and weather-sealed radar integration.'}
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
              <Calendar size={15} />
              <span>Event Gallery</span>
            </Link>

            <Link
              to="/photo-gallery"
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
              <ImageIcon size={15} />
              <span>Photo Gallery ({photos.length})</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Photo Grid Section */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '48px 0' }}>
        <div className="container">
          {/* Category Filter Chips */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '20px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: selectedCategory === cat.id ? '1px solid #0284c7' : '1px solid #e2e8f0',
                  backgroundColor: selectedCategory === cat.id ? '#0284c7' : '#ffffff',
                  color: selectedCategory === cat.id ? '#ffffff' : '#475569',
                  transition: 'all 0.15s ease'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {filteredPhotos.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                gap: '24px'
              }}
            >
              {filteredPhotos.map((item) => (
                <div
                  key={item.id}
                  className="card"
                  style={{
                    padding: '16px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.25s ease',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)'
                  }}
                >
                  {/* Image Stage with Zoom */}
                  <div
                    style={{
                      position: 'relative',
                      height: '200px',
                      backgroundColor: '#070a12',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      marginBottom: '14px',
                      cursor: 'pointer'
                    }}
                    onClick={() => setLightboxImage(item)}
                    title="Click to zoom image"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '8px',
                        right: '8px',
                        backgroundColor: 'rgba(0, 0, 0, 0.75)',
                        borderRadius: '6px',
                        padding: '4px 8px',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.6875rem'
                      }}
                    >
                      <Maximize2 size={12} />
                      <span>Expand</span>
                    </div>
                  </div>

                  <span className="badge badge-slate" style={{ alignSelf: 'flex-start', fontSize: '0.6875rem', marginBottom: '8px' }}>
                    {item.categoryLabel}
                  </span>

                  <h3 style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px', lineHeight: 1.35 }}>
                    {item.title}
                  </h3>

                  <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.55, margin: 0, flexGrow: 1 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ padding: '48px 24px', textAlign: 'center', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
              <p style={{ color: '#475569', fontSize: '0.9375rem', fontWeight: 600, margin: '0 0 8px 0' }}>
                No installation photographs are published in this gallery yet.
              </p>
              <Link to="/video-gallery" style={{ color: '#0284c7', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
                View Published Product Videos →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Cross-Link Footer */}
      <section className="section" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '48px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
                Need installation assistance or chassis wiring blueprints?
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
                Our field engineering team provides step-by-step depot wiring guides and on-site integration support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenOrder && onOpenOrder({ title: 'Fleet Installation Inquiry', category: 'Technical Support' })}
              className="btn btn-primary"
            >
              <span>Contact Fleet Engineering Team</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

