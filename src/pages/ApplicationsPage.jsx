import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import SeoManager from '../components/SeoManager';
import { useApplicationsContent } from '../cms/applicationsService';
import { usePageContent } from '../cms/pageContentService';
import { useSiteContent } from '../cms/siteContentService';

export default function ApplicationsPage({ onOpenOrder }) {
  const { appId } = useParams();
  const { applications: applicationCategories } = useApplicationsContent();
  const { banner, applicationsSection, ctaBanners, seo } = usePageContent(['applications', '/applications']);
  const { siteSettings } = useSiteContent();

  const bottomCta = ctaBanners?.[0] || null;

  useEffect(() => {
    if (!appId) return;
    const aliasMap = {
      'school-bus': 'school-buses',
      'fleet-safety': 'driver-monitoring'
    };
    const targetId = aliasMap[appId] || appId;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [appId, applicationCategories.length]);

  return (
    <div className="applications-page">
      <SeoManager
        seo={seo}
        title={`Fleet Applications — ${siteSettings.companyName || 'MB Automotives India'}`}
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
              {banner?.eyebrow || applicationsSection?.eyebrow || 'COMMERCIAL APPLICATION SCOPE'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '14px' }}>
              {banner?.heading || applicationsSection?.heading || 'Specialized Hardware for Every Fleet Category'}
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '760px', margin: '0 auto', lineHeight: 1.6 }}>
              {banner?.subtitle ||
                applicationsSection?.subtitle ||
                'MB Automotives India designs application-specific surveillance systems tailored for school buses, interstate passenger coaches, heavy logistics trailers, commercial taxis, and two-wheeler fleets.'}
            </p>
          </div>
        </section>
      )}

      {/* Main Applications List */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          {applicationCategories.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 24px', borderRadius: '14px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                No Application Case Studies Published Yet
              </h2>
              <p style={{ color: '#64748b', marginBottom: '20px' }}>
                Add published Fleet Applications inside Sanity Studio to display sector deployments here.
              </p>
              <Link to="/products" className="btn btn-primary btn-sm">
                Browse Hardware Products
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              {applicationCategories.map((app, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <div
                    key={app.id}
                    id={app.slug || app.id}
                    className="application-detail-card"
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-sm)',
                      display: 'grid',
                      gridTemplateColumns: isEven ? '1.1fr 0.9fr' : '0.9fr 1.1fr',
                      alignItems: 'center'
                    }}
                  >
                    {/* Content Column */}
                    <div
                      style={{
                        padding: 'clamp(24px, 4vw, 40px)',
                        order: isEven ? 1 : 2
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                        {app.badge && <span className="badge badge-blue">{app.badge}</span>}
                        {app.tagline && (
                          <span style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 600 }}>
                            {app.tagline}
                          </span>
                        )}
                      </div>

                      <h2 style={{ fontSize: 'clamp(1.5rem, 2.4vw, 1.875rem)', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                        {app.title}
                      </h2>

                      {/* Challenges List */}
                      {app.challenges && app.challenges.length > 0 && (
                        <div style={{ marginBottom: '18px' }}>
                          <strong style={{ fontSize: '0.8125rem', textTransform: 'uppercase', color: '#dc2626', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                            Operational Challenges:
                          </strong>
                          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.84375rem', color: '#64748b' }}>
                            {app.challenges.map((c, i) => (
                              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                                <span style={{ color: '#ef4444', fontWeight: 800 }}>•</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Solution Paragraph */}
                      {app.solution && (
                        <div style={{ marginBottom: '22px', backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '14px 16px' }}>
                          <strong style={{ fontSize: '0.8125rem', textTransform: 'uppercase', color: '#0369a1', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                            MB Engineered Solution:
                          </strong>
                          <p style={{ fontSize: '0.875rem', color: '#0f172a', lineHeight: 1.5, margin: 0 }}>
                            {app.solution}
                          </p>
                        </div>
                      )}

                      {/* Recommended Products */}
                      {app.recommendedProducts && app.recommendedProducts.length > 0 && (
                        <div style={{ marginBottom: '24px' }}>
                          <strong style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.05em', display: 'block', marginBottom: '8px' }}>
                            Recommended Hardware Architecture:
                          </strong>
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {app.recommendedProducts.map((p, i) => (
                              <Link
                                key={i}
                                to={`/product/${p.slug}`}
                                className="badge badge-slate"
                                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              >
                                <span>{p.name}</span>
                                <ArrowRight size={11} />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          onClick={() => onOpenOrder && onOpenOrder({ title: app.title })}
                          className="btn btn-primary btn-sm"
                        >
                          <ShoppingBag size={14} />
                          <span>{app.ctaLabel || 'Request Application Quote'}</span>
                        </button>
                        <Link to="/products" className="btn btn-secondary btn-sm">
                          <span>Browse Related Products</span>
                        </Link>
                      </div>
                    </div>

                    {/* Image Column */}
                    <div
                      style={{
                        height: '100%',
                        minHeight: '320px',
                        backgroundColor: '#070c18',
                        order: isEven ? 2 : 1,
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <img
                        src={app.image}
                        alt={app.imageAlt || app.title}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          maxHeight: '440px',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Fleet Consultation Banner */}
      {!bottomCta?.disabled && (
        <section className="section" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
          <div className="container">
            <div className="figma-cta-banner">
              <div>
                <span className="section-eyebrow section-eyebrow-dark">
                  {bottomCta?.eyebrow || 'CUSTOM FLEET ARCHITECTURE'}
                </span>
                <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
                  {bottomCta?.heading || 'Require a Custom Fleet Configuration?'}
                </h2>
                <p style={{ color: '#cbd5e1', fontSize: '0.9375rem', lineHeight: 1.6, maxWidth: '580px', margin: 0 }}>
                  {bottomCta?.subtitle ||
                    'Our automotive engineering team provides on-site vehicle audits, custom wire harness fabrication, and depot technician training across India.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenOrder && onOpenOrder({ title: 'Custom Fleet Engineering' })}
                className="btn btn-primary btn-lg"
                style={{ flexShrink: 0 }}
              >
                <ShoppingBag size={16} />
                <span>{bottomCta?.primaryButtonText || 'Consult an Automotive Engineer'}</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
