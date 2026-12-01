import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  Search,
  ChevronDown,
  FileText,
  Download,
  Phone,
  Mail,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  ArrowRight
} from 'lucide-react';
import SeoManager from '../components/SeoManager';
import { useSiteContent, formatTelHref } from '../cms/siteContentService';
import { useMediaSupportContent } from '../cms/mediaSupportService';
import { usePageContent } from '../cms/pageContentService';
import { getLucideIcon } from '../utils/lucideIconMap';

export default function ResourcesPage() {
  const { siteSettings } = useSiteContent();
  const { faqs: faqData, downloads } = useMediaSupportContent();
  const { banner, faqSection, pillarsByKey, pillarsGrids, seo } = usePageContent(['resources', '/resources', 'faqs', 'faq']);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState(null);

  const bookletDoc = downloads.find((d) => d.category === 'booklet' || d.title.toLowerCase().includes('booklet'));
  const catalogUrl = siteSettings.defaultCatalogUrl || '/assets/docs/MB-Catalogue.pdf';
  const bookletUrl = bookletDoc?.url || '/assets/docs/MB-Automotives-India-Booklet.pdf';
  const linksSection = pillarsByKey?.links || pillarsGrids?.[0] || null;

  const hasInstallationFaqs = faqData.some((f) => f.category === 'installation');
  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'power', label: 'Power & Supercapacitors' },
    { id: 'hardware', label: 'Hardware & Aviation Wiring' },
    { id: 'dms-adas', label: 'AI DMS & ADAS' },
    { id: 'storage', label: 'Storage & Loop Writes' },
    { id: 'telematics', label: '4G Cloud & Telematics' },
    { id: 'warranty', label: 'Warranty & Service' },
    ...(hasInstallationFaqs ? [{ id: 'installation', label: 'Depot Installation & Wiring' }] : [])
  ];

  const filteredFaqs = faqData.filter((faq) => {
    const matchesCat = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="resources-page">
      <SeoManager
        seo={seo}
        title={`Technical FAQs & Resources — ${siteSettings.companyName || 'MB Automotives India'}`}
        description={banner?.subtitle || faqSection?.subtitle || ''}
      />

      {/* Page Hero */}
      {!banner?.disabled && (
        <section
          style={{
            backgroundColor: '#070a12',
            color: '#ffffff',
            padding: '64px 0 44px 0',
            borderBottom: '1px solid #1e293b'
          }}
        >
          <div className="container text-center">
            <span className="section-eyebrow section-eyebrow-dark">
              {banner?.eyebrow || faqSection?.eyebrow || 'TECHNICAL KNOWLEDGE BASE'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '14px' }}>
              {banner?.heading || faqSection?.heading || 'Resources, Engineering FAQs & Technical Guides'}
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '720px', margin: '0 auto 28px auto', lineHeight: 1.6 }}>
              {banner?.subtitle ||
                faqSection?.subtitle ||
                'Comprehensive technical explanations, installation guidance, wiring pinouts, and regulatory compliance standards for commercial automotive hardware.'}
            </p>

            {/* Search Box */}
            <div style={{ maxWidth: '580px', margin: '0 auto', position: 'relative' }}>
              <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                aria-label="Search engineering FAQs and technical guides"
                placeholder={banner?.searchPlaceholder || 'Search by topic, e.g., supercapacitors, aviation cable, 9V-36V, warranty...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field"
                style={{
                  paddingLeft: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  color: '#ffffff',
                  border: '1px solid #334155',
                  fontSize: '0.9375rem'
                }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '36px', justifyContent: 'center' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  border: '1px solid',
                  borderColor: activeCategory === cat.id ? '#0284c7' : '#e2e8f0',
                  backgroundColor: activeCategory === cat.id ? '#0284c7' : '#f8fafc',
                  color: activeCategory === cat.id ? '#ffffff' : '#334155',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '64px' }}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    style={{
                      border: '1px solid',
                      borderColor: isOpen ? '#bae6fd' : '#e2e8f0',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      backgroundColor: isOpen ? '#f0f9ff' : '#ffffff',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      style={{
                        width: '100%',
                        padding: '18px 22px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '16px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        background: 'none',
                        border: 'none'
                      }}
                    >
                      <span style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        color="#0284c7"
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0
                        }}
                      />
                    </button>

                    {isOpen && (
                      <div
                        style={{
                          padding: '0 22px 20px 22px',
                          fontSize: '0.90625rem',
                          color: '#334155',
                          lineHeight: 1.65,
                          borderTop: '1px solid rgba(2, 132, 199, 0.15)',
                          paddingTop: '14px'
                        }}
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div style={{ textAlign: 'center', padding: '48px', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <HelpCircle size={36} color="#94a3b8" style={{ margin: '0 auto 12px auto' }} />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  No FAQs matching "{searchQuery}"
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '16px' }}>
                  Contact our fleet engineers directly for specific pinouts or electrical integration assistance.
                </p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                  className="btn btn-secondary btn-sm"
                >
                  Reset Search
                </button>
              </div>
            )}
          </div>

          {/* Quick Technical Links Row */}
          {linksSection?.cards?.length > 0 ? (
            <div className="grid-3" style={{ borderTop: '1px solid #e2e8f0', paddingTop: '48px' }}>
              {linksSection.cards.map((card, idx) => {
                const CardIcon = getLucideIcon(card.icon, FileText);
                const href = card.documentUrl || card.linkUrl || catalogUrl;
                return (
                  <div key={card.id || idx} className="card" style={{ padding: '24px' }}>
                    <CardIcon size={26} color="#0284c7" style={{ marginBottom: '12px' }} />
                    <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                      {card.title}
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.5, marginBottom: '16px' }}>
                      {card.description}
                    </p>
                    <a href={href} target={/^https?:|\/assets\//i.test(href) ? '_blank' : undefined} rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      <Download size={14} />
                      <span>{card.buttonText || 'Open Resource'}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid-3" style={{ borderTop: '1px solid #e2e8f0', paddingTop: '48px' }}>
              <div className="card" style={{ padding: '24px' }}>
                <FileText size={26} color="#0284c7" style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  Download Product Catalog
                </h3>
                <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.5, marginBottom: '16px' }}>
                  Comprehensive PDF document featuring electrical ratings, pinout diagrams, and model comparisons.
                </p>
                <a
                  href={catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>
              </div>

              <div className="card" style={{ padding: '24px' }}>
                <ShieldCheck size={26} color="#0284c7" style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  Corporate Compliance Booklet
                </h3>
                <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.5, marginBottom: '16px' }}>
                  Official MSME Udyam, ISO 9001:2015, and BIS homologation compliance dossier.
                </p>
                <a
                  href={bookletUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Download size={14} />
                  <span>Download Dossier</span>
                </a>
              </div>

              <div className="card" style={{ padding: '24px' }}>
                <Phone size={26} color="#0284c7" style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  Direct Fleet Support
                </h3>
                <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.5, marginBottom: '16px' }}>
                  Speak directly to an automotive telematics technician for on-site depot installation assistance.
                </p>
                <a href={formatTelHref(siteSettings.contact?.supportPhone)} className="btn btn-primary btn-sm">
                  <Phone size={14} />
                  <span>{siteSettings.contact?.supportPhone || '+91 88381 00080'}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
