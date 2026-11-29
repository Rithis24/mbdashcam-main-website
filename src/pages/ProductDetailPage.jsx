import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Check,
  FileText,
  Download,
  Share2,
  CheckCircle,
  Truck,
  Phone,
  ShieldCheck,
  Play,
  Video,
  ExternalLink
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useCatalogData } from '../cms/catalogService';

export default function ProductDetailPage({ onOpenOrder }) {
  const { productId } = useParams();
  const { products, loading } = useCatalogData();

  const matchedProduct = products.find(
    (p) => String(p.slug) === String(productId) || String(p.id) === String(productId)
  );
  const product = matchedProduct || products[0];

  const galleryImages =
    product?.gallery && product.gallery.length > 0
      ? product.gallery
      : [product?.thumbnail || product?.image];

  const primaryImage = galleryImages[0];
  const [activeImage, setActiveImage] = useState(primaryImage);

  useEffect(() => {
    if (primaryImage) {
      setActiveImage(primaryImage);
    }
  }, [productId, product?.slug, primaryImage]);

  if (loading && !matchedProduct) {
    return (
      <div className="product-detail-page" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 20px' }}>
        <div style={{ textAlign: 'center', color: '#64748b', fontSize: '0.9375rem', fontWeight: 600 }}>
          Loading product specifications...
        </div>
      </div>
    );
  }

  // Related products from same category
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Determine relevant operational demo video based on category/slug
  const getDemoVideo = () => {
    const cat = (product.category || '').toLowerCase();
    const slug = (product.slug || '').toLowerCase();

    if (cat.includes('dms') || cat.includes('driver') || slug.includes('dms')) {
      return {
        title: 'MB AI DMS & Forward ADAS Dual-Sensor Commercial Vehicle Test',
        badge: 'AI NEURAL FIELD TEST',
        embedUrl: 'https://www.youtube-nocookie.com/embed/7hPq2V_2Wb0',
        externalUrl: 'https://www.youtube.com/watch?v=7hPq2V_2Wb0',
        desc: 'Real-time demonstration of edge computer vision evaluating driver eye blink rate, microsleep, head position, and forward obstacle detection with instant cabin alerts.'
      };
    }
    if (cat.includes('bike') || slug.includes('bike')) {
      return {
        title: 'MB Bike Black Box Smart — Monsoon IP67 Waterproof & High Vibration Road Test',
        badge: 'TWO-WHEELER ROAD TRIAL',
        embedUrl: 'https://www.youtube-nocookie.com/embed/fJ9rUzIMcZQ',
        externalUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
        desc: 'Testing dual front and rear high-speed lenses under intense monsoon downpour and engine vibration damping on commercial two-wheelers.'
      };
    }
    if (cat.includes('sensor') || slug.includes('sensor') || slug.includes('radar')) {
      return {
        title: 'MB Commercial Reversing Radar — Warehouse Bay Blind Spot Docking Test',
        badge: 'ULTRASONIC RADAR TEST',
        embedUrl: 'https://www.youtube-nocookie.com/embed/0T3649xYyoc',
        externalUrl: 'https://www.youtube.com/watch?v=0T3649xYyoc',
        desc: 'Depot docking demonstration of heavy commercial freight trailer proximity radar with graduated audible frequency warnings and driver cabin LED meter.'
      };
    }
    // Default to Bus / Fleet MDVR
    return {
      title: 'MB Bus Black Box Smart — 4G Live Telematics & Cloud CMS Field Stream',
      badge: '4G LIVE FLEET TELEMATICS',
      embedUrl: 'https://www.youtube-nocookie.com/embed/5qap5aO4i9A',
      externalUrl: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
      desc: 'Real-time 4G cloud telematics showing synchronized road and in-cabin Full HD video transmission to centralized web dispatch CMS.'
    };
  };

  const demoVideo = getDemoVideo();

  const title = product.title || product.name;

  return (
    <div className="product-detail-page">
      {/* Breadcrumb Navigation */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '14px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8125rem', color: '#64748b' }}>
          <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#0284c7', fontWeight: 600 }}>
            <ArrowLeft size={14} /> Back to Products
          </Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span style={{ color: '#0f172a', fontWeight: 600 }}>{title}</span>
        </div>
      </div>

      {/* Main Spec & Showcase Section */}
      <section className="section" style={{ backgroundColor: '#ffffff', paddingTop: '36px' }}>
        <div className="container">
          <div className="product-detail-grid">
            {/* Left: Gallery Stage */}
            <div>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px',
                  padding: '36px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '360px',
                  boxShadow: 'var(--shadow-sm)',
                  marginBottom: '16px'
                }}
              >
                <img
                  src={activeImage}
                  alt={title}
                  style={{
                    maxHeight: '320px',
                    maxWidth: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>

              {/* Thumbnails row */}
              {galleryImages.length > 1 && (
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      style={{
                        width: '68px',
                        height: '68px',
                        borderRadius: '8px',
                        border: '2px solid',
                        borderColor: activeImage === img ? '#0284c7' : '#e2e8f0',
                        padding: '4px',
                        backgroundColor: '#ffffff',
                        cursor: 'pointer'
                      }}
                    >
                      <img src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Technical Specifications & Actions */}
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                <span className="badge badge-blue">{product.category}</span>
                <span className="badge badge-slate">DC 9V–36V Commercial Protection</span>
                <span className="badge badge-emerald">Available for Commercial Deployment</span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.375rem)', fontWeight: 800, color: '#0f172a', lineHeight: 1.2, marginBottom: '16px' }}>
                {title}
              </h1>

              <p style={{ color: '#475569', fontSize: '1rem', lineHeight: 1.6, marginBottom: '24px' }}>
                {product.fullDescription || product.shortDescription}
              </p>

              {/* Verified Features */}
              {product.features && product.features.length > 0 && (
                <div style={{ marginBottom: '28px' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.05em', marginBottom: '12px' }}>
                    Key Engineering Features
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {product.features.map((feat, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: '#334155' }}>
                        <Check size={16} color="#0284c7" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications Table */}
              {product.specs && Object.keys(product.specs).length > 0 && (
                <div style={{ marginBottom: '32px' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.05em', marginBottom: '12px' }}>
                    Verified Hardware Specifications
                  </h4>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                    {Object.entries(product.specs).map(([key, value], idx) => (
                      <div
                        key={key}
                        className="product-spec-row"
                        style={{
                          backgroundColor: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          borderBottom: idx < Object.keys(product.specs).length - 1 ? '1px solid #e2e8f0' : 'none'
                        }}
                      >
                        <span className="product-spec-key">{key}</span>
                        <span className="product-spec-val">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions Box */}
              <div
                style={{
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '24px',
                  marginBottom: '24px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600, display: 'block' }}>
                      Pricing Structure
                    </span>
                    <strong style={{ fontSize: '1.125rem', color: '#0f172a' }}>
                      Place an Order / Dealer Pricing
                    </strong>
                  </div>
                  <span className="badge badge-blue">Official B2B Fleet Supply</span>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => onOpenOrder && onOpenOrder(product)}
                    className="btn btn-primary btn-lg"
                    style={{ flex: 1, minWidth: '200px' }}
                  >
                    <ShoppingBag size={18} />
                    <span>Place an Order / Request Quote</span>
                  </button>

                  <a
                    href={product.brochureUrl || '/assets/docs/MB-Catalogue.pdf'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-lg"
                  >
                    <Download size={16} />
                    <span>Spec Sheet (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Field Demonstration Section */}
      <section className="section" style={{ backgroundColor: '#070c18', color: '#ffffff', padding: '56px 0', borderTop: '1px solid #1e293b' }}>
        <div className="container">
          <div style={{ maxWidth: '960px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="section-eyebrow section-eyebrow-dark">LIVE FIELD FOOTAGE</span>
                <h3 style={{ fontSize: '1.625rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 0 0' }}>
                  Operational Video Demonstration
                </h3>
              </div>
              <Link
                to="/video-gallery"
                className="btn btn-secondary"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', color: '#38bdf8', borderColor: '#38bdf8' }}
              >
                <Video size={16} />
                <span>Explore All 8 Videos</span>
              </Link>
            </div>

            {/* Video Player Card */}
            <div
              style={{
                backgroundColor: '#000000',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #1e293b',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
              }}
            >
              <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', backgroundColor: '#000000' }}>
                <iframe
                  src={demoVideo.embedUrl}
                  title={demoVideo.title}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div style={{ padding: '24px', backgroundColor: '#0c121e', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ maxWidth: '640px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="badge badge-blue" style={{ fontSize: '0.71875rem' }}>{demoVideo.badge}</span>
                    <span style={{ fontSize: '0.71875rem', color: '#f87171', fontWeight: 700 }}>• YOUTUBE STREAM</span>
                  </div>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#ffffff', margin: '0 0 6px 0' }}>
                    {demoVideo.title}
                  </h4>
                  <p style={{ fontSize: '0.84375rem', color: '#94a3b8', margin: 0, lineHeight: 1.5 }}>
                    {demoVideo.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <a
                    href={demoVideo.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ fontSize: '0.8125rem', padding: '8px 16px', backgroundColor: '#0f172a', borderColor: '#334155', color: '#ffffff' }}
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenOrder && onOpenOrder(product)}
                    className="btn btn-primary"
                    style={{ fontSize: '0.8125rem', padding: '8px 16px' }}
                  >
                    <span>Request Quotation</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="section section-subtle">
          <div className="container">
            <div style={{ marginBottom: '32px' }}>
              <span className="section-eyebrow">RELATED SYSTEMS</span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>
                Similar Commercial Hardware
              </h3>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '24px'
              }}
            >
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} onOpenOrder={onOpenOrder} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
