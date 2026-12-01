import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ShoppingBag } from 'lucide-react';
import { useSiteContent } from '../cms/siteContentService';
import SeoManager from '../components/SeoManager';

export default function NotFoundPage() {
  const { siteSettings } = useSiteContent();
  const labels = siteSettings.utilityLabels || {};
  const title = labels.notFoundTitle || 'Page Not Found';
  const description =
    labels.notFoundDescription ||
    'The requested page could not be located on the MB Automotives India website. Please use the navigation links below to return to our commercial hardware catalog.';

  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        textAlign: 'center',
        backgroundColor: '#ffffff'
      }}
    >
      <SeoManager title={`404 — ${title} | ${siteSettings.companyName || 'MB Automotives India'}`} description={description} />
      <div style={{ maxWidth: '480px' }}>
        <div
          style={{
            fontSize: '5rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 800,
            color: '#0284c7',
            lineHeight: 1,
            marginBottom: '16px'
          }}
        >
          404
        </div>

        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
          {title}
        </h1>

        <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.6, marginBottom: '28px' }}>
          {description}
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            <Home size={16} />
            <span>Return to Homepage</span>
          </Link>
          <Link to="/products" className="btn btn-secondary">
            <ShoppingBag size={16} />
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
