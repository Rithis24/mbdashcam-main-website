import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Video,
  Image as ImageIcon,
  Calendar,
  CheckCircle,
  ExternalLink,
  Clock,
  Filter
} from 'lucide-react';
import SeoManager from '../components/SeoManager';
import { useMediaSupportContent } from '../cms/mediaSupportService';
import { usePageContent } from '../cms/pageContentService';
import { useSiteContent } from '../cms/siteContentService';

export default function VideoGalleryPage({ onOpenOrder }) {
  const { videos } = useMediaSupportContent();
  const { banner, videoGallerySection, seo } = usePageContent(['video-gallery', '/video-gallery', 'gallery-videos']);
  const { siteSettings } = useSiteContent();
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'external' | 'local' | 'bus' | 'dms'
  const [activeVideoId, setActiveVideoId] = useState(1);

  // Filter video playlist
  const filteredVideos = videos.filter((v) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'external') return v.type === 'external';
    if (activeFilter === 'local') return v.type === 'local';
    if (activeFilter === 'bus') return v.filterCategory === 'bus';
    if (activeFilter === 'dms') return v.filterCategory === 'dms';
    return true;
  });

  // Ensure current active video is always valid
  const currentVid = videos.find((v) => v.id === activeVideoId) || filteredVideos[0] || videos[0];
  const externalCount = videos.filter((v) => v.type === 'external').length;
  const localCount = videos.filter((v) => v.type === 'local').length;

  return (
    <div className="video-gallery-page">
      <SeoManager
        seo={seo}
        title={`Product Video Gallery — ${siteSettings.companyName || 'MB Automotives India'}`}
        description={banner?.subtitle || videoGallerySection?.subtitle || ''}
      />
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
            {banner?.eyebrow || videoGallerySection?.eyebrow || 'FIELD EVIDENCE & VIDEO VAULT'}
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px', lineHeight: 1.2 }}>
            {banner?.heading || videoGallerySection?.heading || 'Product Video Gallery'}
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '780px', lineHeight: 1.6, marginBottom: '24px' }}>
            {banner?.subtitle ||
              videoGallerySection?.subtitle ||
              'Watch self-hosted vault recordings and external YouTube streaming demonstrations of MB Dashcam vehicle surveillance, AI DMS prompts, and fleet road recordings.'}
          </p>

          {/* Gallery Switcher Pills */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              to="/video-gallery"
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
              <Video size={15} />
              <span>Video Gallery ({videos.length})</span>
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
              <span>Event Gallery (Expos & Milestones)</span>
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

      {/* Main Video Stage */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '48px 0' }}>
        <div className="container">
          {/* Filter Chips Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '28px',
              paddingBottom: '16px',
              borderBottom: '1px solid #e2e8f0'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#64748b', display: 'inline-flex', alignItems: 'center', gap: '5px', marginRight: '4px' }}>
                <Filter size={14} /> Filter:
              </span>

              {[
                { key: 'all', label: `All Videos (${videos.length})` },
                { key: 'external', label: `YouTube Streams (${externalCount})` },
                { key: 'local', label: `Self-Hosted Vault (${localCount})` },
                { key: 'bus', label: 'Bus & Fleet MDVR' },
                { key: 'dms', label: 'AI DMS & Safety' }
              ].map((chip) => {
                const isActive = activeFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setActiveFilter(chip.key)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '9999px',
                      fontSize: '0.78125rem',
                      fontWeight: isActive ? 700 : 500,
                      backgroundColor: isActive ? '#0284c7' : '#f1f5f9',
                      color: isActive ? '#ffffff' : '#334155',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <span style={{ fontSize: '0.78125rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
              Showing {filteredVideos.length} of {videos.length} Demonstrations
            </span>
          </div>

          {currentVid ? (
            <div className="gallery-showcase-grid" style={{ display: 'grid', gridTemplateColumns: '1.45fr 0.85fr', gap: '32px', alignItems: 'flex-start' }}>
              {/* Left: Active Dual-Mode Video Player (HTML5 / YouTube Embed) */}
              <div
                style={{
                  backgroundColor: '#000000',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid #1e293b',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)'
                }}
              >
                {currentVid.type === 'external' ? (
                /* Responsive 16:9 External Embed Player */
                <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', backgroundColor: '#000000' }}>
                  <iframe
                    key={currentVid.id}
                    src={currentVid.embedUrl}
                    title={currentVid.title}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 0
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : (
                /* Native HTML5 Player for Self-Hosted Vault Footage */
                <video
                  key={currentVid.id}
                  controls
                  preload="metadata"
                  poster={currentVid.poster}
                  style={{ width: '100%', maxHeight: '460px', objectFit: 'cover', display: 'block' }}
                  aria-label={currentVid.title}
                >
                  <source src={currentVid.src} type="video/mp4" />
                  Your browser does not support HTML5 video playback. Contact MB Automotives India for raw footage samples.
                </video>
              )}

              {/* Player Metadata & Capabilities Card */}
              <div style={{ padding: '24px 28px', backgroundColor: '#070c18', color: '#ffffff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className="badge badge-blue" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                      {currentVid.badge}
                    </span>
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '4px',
                        backgroundColor: currentVid.type === 'external' ? 'rgba(239, 68, 68, 0.18)' : 'rgba(16, 185, 129, 0.18)',
                        color: currentVid.type === 'external' ? '#f87171' : '#34d399',
                        border: `1px solid ${currentVid.type === 'external' ? 'rgba(239, 68, 68, 0.35)' : 'rgba(16, 185, 129, 0.35)'}`
                      }}
                    >
                      {currentVid.streamType}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '16px', fontSize: '0.8125rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                    <span>{currentVid.resolution}</span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={13} /> {currentVid.duration}
                    </span>
                  </div>
                </div>

                <h2 style={{ fontSize: '1.375rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                  {currentVid.title}
                </h2>
                <p style={{ fontSize: '0.90625rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '20px' }}>
                  {currentVid.desc}
                </p>

                {/* Technical highlights checklist */}
                {currentVid.keyPoints && currentVid.keyPoints.length > 0 && (
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: '10px', padding: '16px', border: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '20px' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                      Demonstrated Technical Capabilities
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                      {currentVid.keyPoints.map((pt, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.8125rem', color: '#e2e8f0' }}>
                          <CheckCircle size={14} color="#38bdf8" style={{ marginTop: '2px', flexShrink: 0 }} />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => onOpenOrder && onOpenOrder({ title: currentVid.title, category: currentVid.badge })}
                    className="btn btn-primary"
                    style={{ fontSize: '0.84375rem', padding: '10px 18px' }}
                  >
                    <span>Request System Quotation</span>
                  </button>

                  {currentVid.type === 'external' && currentVid.externalUrl && (
                    <a
                      href={currentVid.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ fontSize: '0.84375rem', padding: '10px 18px', backgroundColor: '#0f172a', color: '#cbd5e1', borderColor: '#334155' }}
                    >
                      <span>Open on YouTube</span>
                      <ExternalLink size={14} />
                    </a>
                  )}

                  <Link
                    to="/products"
                    className="btn btn-secondary"
                    style={{ fontSize: '0.84375rem', padding: '10px 18px', backgroundColor: '#0f172a', color: '#cbd5e1', borderColor: '#334155' }}
                  >
                    <span>View Product Catalogue</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Playlist Card Selection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.78125rem', fontWeight: 800, textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.06em' }}>
                  Select Demonstration
                </span>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  {filteredVideos.length} Available Records
                </span>
              </div>

              {filteredVideos.length > 0 ? (
                filteredVideos.map((vid) => {
                  const isSelected = currentVid.id === vid.id;
                  return (
                    <div
                      key={vid.id}
                      onClick={() => setActiveVideoId(vid.id)}
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #0284c7' : '1px solid #e2e8f0',
                        backgroundColor: isSelected ? '#f0f9ff' : '#ffffff',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: isSelected ? '0 4px 14px rgba(2, 132, 199, 0.14)' : '0 1px 3px rgba(0, 0, 0, 0.05)',
                        display: 'flex',
                        gap: '14px',
                        alignItems: 'center'
                      }}
                    >
                      {/* Thumbnail with Play Icon & Badge */}
                      <div
                        style={{
                          width: '94px',
                          height: '66px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          position: 'relative',
                          backgroundColor: '#070a12',
                          flexShrink: 0
                        }}
                      >
                        <img
                          src={vid.poster}
                          alt={vid.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: 'rgba(0, 0, 0, 0.4)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <Play
                            size={18}
                            color={isSelected ? '#38bdf8' : '#ffffff'}
                            fill={isSelected ? '#38bdf8' : '#ffffff'}
                          />
                        </div>
                      </div>

                      <div style={{ flexGrow: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <span
                            style={{
                              fontSize: '0.65625rem',
                              fontWeight: 800,
                              color: isSelected ? '#0284c7' : '#64748b',
                              textTransform: 'uppercase',
                              letterSpacing: '0.04em'
                            }}
                          >
                            {vid.streamType}
                          </span>
                          <span style={{ fontSize: '0.6875rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                            {vid.duration}
                          </span>
                        </div>
                        <h3
                          style={{
                            fontSize: '0.84375rem',
                            fontWeight: 700,
                            color: isSelected ? '#0284c7' : '#0f172a',
                            margin: '0 0 3px 0',
                            lineHeight: 1.3,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                          title={vid.title}
                        >
                          {vid.title}
                        </h3>
                        <div style={{ fontSize: '0.71875rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {vid.route}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div style={{ padding: '24px', textAlign: 'center', backgroundColor: '#f8fafc', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.84375rem' }}>
                  No videos match the selected filter.
                </div>
              )}
            </div>
          </div>
          ) : (
            <div style={{ padding: '48px 24px', textAlign: 'center', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
              <p style={{ color: '#475569', fontSize: '0.9375rem', fontWeight: 600, margin: 0 }}>
                No demonstration videos are published yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Cross-Link Banner to Event & Photo Galleries */}
      <section className="section" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '48px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <Link
              to="/event-gallery"
              className="card"
              style={{
                padding: '24px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                  <Calendar size={20} />
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  Corporate Event Gallery
                </h3>
                <p style={{ fontSize: '0.84375rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                  Browse the genuine preserved event photographs from the MB Dashcam archive: Auto Expo exhibitions, depot workshops, and transport summits.
                </p>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 700, color: '#0284c7', marginTop: '16px' }}>
                <span>Explore Event Gallery</span>
              </div>
            </Link>

            <Link
              to="/photo-gallery"
              className="card"
              style={{
                padding: '24px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                  <ImageIcon size={20} />
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                  Photo & Chassis Installation Gallery
                </h3>
                <p style={{ fontSize: '0.84375rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                  Inspect real bus windshield mounts, driver monitoring sensor A-pillar alignment, and IP68 waterproof sensor fittings.
                </p>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', fontWeight: 700, color: '#0284c7', marginTop: '16px' }}>
                <span>Explore Installation Photos</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
