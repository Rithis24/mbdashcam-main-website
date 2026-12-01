import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react';
import SeoManager from '../components/SeoManager';
import { useSiteContent, formatTelHref, formatLocationAddress } from '../cms/siteContentService';
import { usePageContent } from '../cms/pageContentService';

const DEFAULT_SUBJECT_OPTIONS = [
  'Commercial Fleet Equipment (Bus / Truck Black Box)',
  'AI DMS Driver Monitoring & ADAS Systems',
  'Dealership / OEM Channel Partnership',
  'Depot Installation & Technical Support',
  'General Product Inquiry'
];

export default function ContactPage() {
  const { siteSettings } = useSiteContent();
  const { banner, contactSection, seo } = usePageContent(['contact', '/contact', 'contact-us']);

  const locations = Array.isArray(siteSettings.locations) ? siteSettings.locations : [];
  const hqLocation = locations[0] || {};
  const subjectOptions =
    contactSection?.subjectOptions?.length > 0 ? contactSection.subjectOptions : DEFAULT_SUBJECT_OPTIONS;

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    subject: subjectOptions[0] || 'Commercial Fleet Equipment',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="contact-page">
      <SeoManager
        seo={seo}
        title={`Contact ${siteSettings.companyName || 'MB Automotives India'} | Fleet Sales & Support`}
        description={banner?.subtitle || ''}
      />

      {/* Banner */}
      {!banner?.disabled && (
        <section
          style={{
            backgroundColor: '#070a12',
            color: '#ffffff',
            padding: '56px 0',
            borderBottom: '1px solid #1e293b'
          }}
        >
          <div className="container">
            <div className="section-eyebrow section-eyebrow-dark">
              {banner?.eyebrow || 'DIRECT FACTORY CONTACT'}
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
              {banner?.heading || `Contact ${siteSettings.companyName || 'MB Automotives India'}`}
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: '720px', lineHeight: 1.6 }}>
              {banner?.subtitle ||
                'Connect with our engineering and commercial sales division for fleet deployments, trade quotations, and depot installation support.'}
            </p>
          </div>
        </section>
      )}

      {/* Main Content */}
      {!contactSection?.disabled && (
        <section className="section" style={{ backgroundColor: '#ffffff' }}>
          <div className="container">
            <div className="contact-grid">
              {/* Left: Contact Form */}
              <div>
                <span className="section-eyebrow">{contactSection?.formEyebrow || 'SEND US A MESSAGE'}</span>
                <h2 className="section-title">{contactSection?.formHeading || 'Commercial & Fleet Inquiry'}</h2>
                <p style={{ color: '#64748b', fontSize: '0.9375rem', marginBottom: '28px' }}>
                  {contactSection?.formSubtitle ||
                    'Fill out the form below and an automotive fleet advisor will review your vehicle specifications and respond promptly.'}
                </p>

                {formSubmitted ? (
                  <div
                    style={{
                      backgroundColor: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      borderRadius: '12px',
                      padding: '36px',
                      textAlign: 'center'
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        backgroundColor: '#10b981',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px auto'
                      }}
                    >
                      <CheckCircle size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#065f46', marginBottom: '8px' }}>
                      {contactSection?.successTitle || 'Inquiry Received Successfully'}
                    </h3>
                    <p style={{ color: '#047857', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '20px' }}>
                      {contactSection?.successMessage ||
                        `Thank you for contacting ${siteSettings.companyName || 'MB Automotives India'}. Our regional fleet manager has received your inquiry and will contact you via phone or email within 24 business hours.`}
                    </p>
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          name: '',
                          company: '',
                          phone: '',
                          email: '',
                          subject: subjectOptions[0] || '',
                          message: ''
                        });
                      }}
                      className="btn btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="form-row-2">
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Rajesh Kumar"
                          className="input-field"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                          Company / Fleet Name
                        </label>
                        <input
                          type="text"
                          placeholder="Transport Logistics Ltd."
                          className="input-field"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-row-2">
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91-XXXXXXXXXX"
                          className="input-field"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="name@example.com"
                          className="input-field"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                        Inquiry Category *
                      </label>
                      <select
                        className="input-field"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                      >
                        {subjectOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                        Message / Vehicle Specifications *
                      </label>
                      <textarea
                        required
                        rows="4"
                        placeholder="Specify vehicle types (e.g., 25 commercial buses), camera channel requirements, or custom cable lengths..."
                        className="input-field"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" style={{ alignSelf: 'flex-start' }}>
                      <Send size={16} />
                      <span>{contactSection?.submitButtonText || 'Send Commercial Inquiry'}</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Right: Verified Facilities & Map */}
              <div>
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '32px',
                    marginBottom: '28px'
                  }}
                >
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '20px' }}>
                    {contactSection?.infoCardTitle || 'Facility Addresses & Telephones'}
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {locations.map((loc, idx) => (
                      <div key={`${loc.title}-${idx}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <MapPin size={20} color="#0284c7" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <div>
                          <strong style={{ fontSize: '0.9375rem', color: '#0f172a', display: 'block', marginBottom: '2px' }}>
                            {loc.title ? `${loc.title}:` : (idx === 0 ? 'Headquarters & Registered Facility:' : 'Regional Operations Base:')}
                          </strong>
                          <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
                            {formatLocationAddress(loc, { includeCountry: true })}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <Phone size={20} color="#0284c7" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <div>
                        <strong style={{ fontSize: '0.9375rem', color: '#0f172a', display: 'block', marginBottom: '2px' }}>
                          Direct Telephones:
                        </strong>
                        <div style={{ fontSize: '0.875rem', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          <div><strong style={{ color: '#0f172a' }}>Sales & Institutional:</strong> <a href={formatTelHref(siteSettings.contact?.salesPhone)} style={{ color: '#0284c7' }}>{siteSettings.contact?.salesPhone}</a></div>
                          <div><strong style={{ color: '#0f172a' }}>Service & Warranty:</strong> <a href={formatTelHref(siteSettings.contact?.supportPhone)} style={{ color: '#0284c7' }}>{siteSettings.contact?.supportPhone}</a></div>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <Mail size={20} color="#0284c7" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <div>
                        <strong style={{ fontSize: '0.9375rem', color: '#0f172a', display: 'block', marginBottom: '2px' }}>
                          Email Correspondence:
                        </strong>
                        <div style={{ fontSize: '0.875rem', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          <div><strong style={{ color: '#0f172a' }}>Commercial Sales:</strong> <a href={`mailto:${siteSettings.contact?.salesEmail}`} style={{ color: '#0284c7' }}>{siteSettings.contact?.salesEmail}</a></div>
                          <div><strong style={{ color: '#0f172a' }}>Technical Support:</strong> <a href={`mailto:${siteSettings.contact?.supportEmail}`} style={{ color: '#0284c7' }}>{siteSettings.contact?.supportEmail}</a></div>
                          <div style={{ marginTop: '4px', fontSize: '0.8125rem' }}>
                            Websites: <a href={`https://${siteSettings.website || 'www.mbdashcam.com'}`} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7' }}>{siteSettings.website || 'www.mbdashcam.com'}</a> • <a href={`https://${siteSettings.portalWebsite || 'www.metrobasket.in'}`} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7' }}>{siteSettings.portalWebsite || 'www.metrobasket.in'}</a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {siteSettings.contact?.whatsappUrl && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <MessageCircle size={20} color="#0284c7" style={{ flexShrink: 0 }} />
                        <div>
                          <strong style={{ fontSize: '0.9375rem', color: '#0f172a', display: 'block' }}>
                            Instant Fleet Desk:
                          </strong>
                          <a href={siteSettings.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.875rem', color: '#0284c7', fontWeight: 700 }}>
                            {siteSettings.contact.whatsappLabel || 'WhatsApp Fleet Desk'}
                          </a>
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Clock size={20} color="#0284c7" style={{ flexShrink: 0 }} />
                      <div>
                        <strong style={{ fontSize: '0.9375rem', color: '#0f172a', display: 'block' }}>
                          Business Operations:
                        </strong>
                        <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
                          {siteSettings.contact?.businessHours || 'Monday – Saturday: 9:00 AM – 7:00 PM IST'}
                        </span>
                        {siteSettings.contact?.emergencySupport && (
                          <div style={{ fontSize: '0.8125rem', color: '#0284c7', marginTop: '2px', fontWeight: 600 }}>
                            {siteSettings.contact.emergencySupport}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps Embed */}
                {hqLocation.googleMapsEmbedUrl && (
                  <div
                    style={{
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid #e2e8f0',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <iframe
                      title={`${siteSettings.companyName || 'MB Automotives India'} Headquarters Map`}
                      src={hqLocation.googleMapsEmbedUrl}
                      width="100%"
                      height="260"
                      style={{ border: 0, display: 'block' }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
