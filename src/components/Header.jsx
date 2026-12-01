import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  FileText,
  ShoppingBag,
  ArrowRight,
  Bus,
  Car,
  Bike,
  Activity,
  Radio,
  HardDrive,
  Wrench,
  ShieldCheck,
  Video,
  Image,
  Calendar,
  HelpCircle,
  FileCode,
  Award,
  Users,
  ShieldAlert,
  Truck,
  Phone
} from 'lucide-react';
import MbEmblem from './MbEmblem';
import { useSiteContent, formatTelHref } from '../cms/siteContentService';
import { useCatalogData } from '../cms/catalogService';
import { getLucideIcon } from '../utils/lucideIconMap';

const DEFAULT_PRODUCT_DROPDOWN = [
  {
    label: 'Bus & Heavy Commercial',
    path: '/products/bus',
    desc: 'Dual 1080P road & cabin sync with DC 9V–36V surge clamping',
    icon: Bus
  },
  {
    label: 'Passenger Car Dashcams',
    path: '/products/car',
    desc: 'Compact smart incident recording with emergency G-Sensor lock',
    icon: Car
  },
  {
    label: 'Motorcycle & Two-Wheeler',
    path: '/products/bike',
    desc: 'All-weather dual-lens systems engineered for two-wheeler chassis',
    icon: Bike
  },
  {
    label: 'Driver Monitoring & ADAS',
    path: '/products/dms-adas',
    desc: 'Neural computer vision tracking fatigue, eye-closure, and lane drift',
    icon: Activity
  },
  {
    label: 'Vehicle Sensors & Radar',
    path: '/products/sensors',
    desc: 'Heavy-duty ultrasonic blind-spot sensors and reverse radar',
    icon: Radio
  },
  {
    label: 'High-Endurance Memory',
    path: '/products/storage',
    desc: 'High-endurance flash memory cards designed for continuous loop writes',
    icon: HardDrive
  },
  {
    label: 'Cables & Installation Spares',
    path: '/products/accessories',
    desc: 'Threaded 4-pin aviation cables, heavy brackets, and step-down modules',
    icon: Wrench
  },
  {
    label: 'Complete Fleet Systems',
    path: '/products',
    desc: 'Tailored 4G GPS telematics, multi-channel MDVR, and fleet integration',
    icon: ShieldCheck
  }
];

const DEFAULT_APPLICATION_DROPDOWN = [
  {
    label: 'School Bus Surveillance',
    path: '/applications/school-bus',
    desc: 'Student safety compliance, live GPS tracking, and SOS triggers',
    icon: Bus
  },
  {
    label: 'Public Transport & State STUs',
    path: '/applications/public-transport',
    desc: 'High-capacity intercity coaches and municipal transit fleets',
    icon: ShieldAlert
  },
  {
    label: 'Trucks & Long-Haul Logistics',
    path: '/applications/trucks-logistics',
    desc: 'Cargo security, reverse blind-spot elimination, and route telemetry',
    icon: Truck
  },
  {
    label: 'AI ADAS & DMS Fleet Safety',
    path: '/applications/fleet-safety',
    desc: 'Driver drowsiness detection, forward collision, and lane departure warnings',
    icon: Activity
  },
  {
    label: 'Passenger & Commercial Cars',
    path: '/applications/passenger-cars',
    desc: 'Ultra-HD road recording, parking surveillance, and app connectivity',
    icon: Car
  },
  {
    label: 'Motorcycle & Delivery Fleets',
    path: '/applications/two-wheelers',
    desc: 'IP67 waterproof dual cameras for last-mile delivery and patrol bikes',
    icon: Bike
  }
];

const DEFAULT_GALLERY_DROPDOWN = [
  { label: 'Video Gallery', path: '/video-gallery', icon: Video, desc: 'Self-hosted unboxings, AI fatigue prompts & highway night footage' },
  { label: 'Events Gallery', path: '/event-gallery', icon: Calendar, desc: 'Corporate archive photos, Auto Expos, and SRTC depot workshops' },
  { label: 'Photo Gallery', path: '/photo-gallery', icon: Image, desc: 'Coach fitments, chassis installations & hardware anatomy' }
];

const DEFAULT_RESOURCE_DROPDOWN = [
  { label: 'FAQs & Technical Support', path: '/resources', icon: HelpCircle, desc: 'Answers to fleet deployment and hardware questions' },
  { label: 'Brochures & APK Downloads', path: '/downloads', icon: FileCode, desc: 'Download official catalogues and mobile apps' },
  { label: 'Certificates & Homologations', path: '/certificates', icon: Award, desc: 'ISO 9001:2015, ARAI, BIS, and GeM certifications' },
  { label: 'Channel Partners & OEM Network', path: '/partners', icon: Users, desc: 'Verified system integrators and bus body builders' }
];

function isExternalUrl(url) {
  return typeof url === 'string' && /^(https?:|mailto:|tel:)/i.test(url.trim());
}

export default function Header({ onOpenOrder }) {
  const { siteSettings } = useSiteContent();
  const { products } = useCatalogData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);
  const location = useLocation();
  const headerCfg = siteSettings.headerSettings || {};
  const announcement = siteSettings.announcementBar || {};
  const catalogUrl = headerCfg.catalogButtonUrl || siteSettings.defaultCatalogUrl || '/assets/docs/MB-Catalogue.pdf';
  const productCount = products.length || 26;

  const navItems = useMemo(() => {
    if (Array.isArray(headerCfg.navItems) && headerCfg.navItems.length > 0) {
      return headerCfg.navItems.map((item, idx) => ({
        key: `${item.path || 'nav'}-${idx}`,
        label: item.label,
        path: item.path || '/',
        dropdownEyebrow: item.dropdownEyebrow || '',
        dropdownViewAllText: item.dropdownViewAllText || '',
        dropdownViewAllPath: item.dropdownViewAllPath || item.path || '/',
        dropdownItems: (item.dropdownItems || []).map((sub) => ({
          ...sub,
          icon: getLucideIcon(sub.icon, ShieldCheck)
        })),
        menuClass:
          item.path === '/products'
            ? 'mega-dropdown-products'
            : item.path === '/applications'
              ? 'mega-dropdown-applications'
              : item.path === '/gallery'
                ? 'mega-dropdown-gallery'
                : 'mega-dropdown-resources',
        twoColGrid: item.dropdownItems?.length > 4
      }));
    }

    return [
      { key: 'home', label: 'Home', path: '/', dropdownItems: [] },
      { key: 'about', label: 'About Us', mobileLabel: `About Us (Operating Since ${siteSettings.operatingSince || 2019})`, path: '/about', dropdownItems: [] },
      {
        key: 'products',
        label: 'Products',
        mobileLabel: `Hardware Products (${productCount} Models)`,
        path: '/products',
        menuClass: 'mega-dropdown-products',
        dropdownEyebrow: 'COMMERCIAL VEHICLE SECURITY & TELEMATICS',
        dropdownViewAllText: `View All ${productCount} Products`,
        dropdownViewAllPath: '/products',
        dropdownItems: DEFAULT_PRODUCT_DROPDOWN,
        twoColGrid: true
      },
      {
        key: 'applications',
        label: 'Applications',
        mobileLabel: 'Applications & Fleet Solutions',
        path: '/applications',
        menuClass: 'mega-dropdown-applications',
        dropdownEyebrow: 'TARGET INDUSTRY & FLEET SOLUTIONS',
        dropdownViewAllText: 'All Applications',
        dropdownViewAllPath: '/applications',
        dropdownItems: DEFAULT_APPLICATION_DROPDOWN,
        twoColGrid: true
      },
      { key: 'downloads', label: 'Downloads', mobileLabel: 'Downloads (Catalogues & Docs)', path: '/downloads', dropdownItems: [] },
      { key: 'warranty', label: 'Warranty', mobileLabel: 'Warranty Registration & Status', path: '/warranty', dropdownItems: [] },
      {
        key: 'gallery',
        label: 'Gallery',
        mobileLabel: 'Media & Field Gallery',
        path: '/gallery',
        menuClass: 'mega-dropdown-gallery',
        dropdownEyebrow: 'MEDIA & FIELD GALLERIES',
        dropdownViewAllText: 'View All Galleries',
        dropdownViewAllPath: '/gallery',
        dropdownItems: DEFAULT_GALLERY_DROPDOWN,
        twoColGrid: false
      },
      {
        key: 'resources',
        label: 'Resources',
        mobileLabel: 'Resources & Support',
        path: '/resources',
        menuClass: 'mega-dropdown-resources',
        dropdownEyebrow: 'DOCUMENTATION & SUPPORT',
        dropdownViewAllText: '',
        dropdownViewAllPath: '/resources',
        dropdownItems: DEFAULT_RESOURCE_DROPDOWN,
        twoColGrid: false
      },
      { key: 'contact', label: 'Contact', mobileLabel: 'Contact Us & Facilities', path: '/contact', dropdownItems: [] }
    ];
  }, [headerCfg.navItems, productCount, siteSettings.operatingSince]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileExpandedSection(null);
    document.body.style.overflow = '';
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMobileSection = (key) => {
    setMobileExpandedSection((prev) => (prev === key ? null : key));
  };

  const isActive = (path) => {
    if (!path || isExternalUrl(path)) return false;
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const renderSmartLink = (path, props, children) => {
    if (isExternalUrl(path)) {
      return (
        <a href={path} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link to={path || '/'} {...props}>
        {children}
      </Link>
    );
  };

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      {announcement.enabled && announcement.text && (
        <div
          style={{
            backgroundColor: '#0284c7',
            color: '#ffffff',
            fontSize: '0.78rem',
            fontWeight: 600,
            padding: '6px 16px',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap'
          }}
        >
          <span>{announcement.text}</span>
          {announcement.linkLabel && announcement.linkUrl && (
            isExternalUrl(announcement.linkUrl) ? (
              <a
                href={announcement.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#e0f2fe', textDecoration: 'underline', fontWeight: 700 }}
              >
                {announcement.linkLabel}
              </a>
            ) : (
              <Link
                to={announcement.linkUrl}
                style={{ color: '#e0f2fe', textDecoration: 'underline', fontWeight: 700 }}
              >
                {announcement.linkLabel}
              </Link>
            )
          )}
        </div>
      )}

      <nav className="header-main-nav" aria-label="Main Navigation">
        {/* Brand Identity on the Left */}
        <Link to="/" className="brand-logo-group" aria-label={`${siteSettings.companyName || 'MB Automotives India'} Homepage`}>
          <div className="brand-logo-emblem-wrap">
            {siteSettings.branding?.customLogoIcon ? (
              <img
                src={siteSettings.branding.customLogoIcon}
                alt={siteSettings.branding.logoIconAlt || siteSettings.companyName || 'MB Automotives India'}
                style={{ width: '38px', height: '38px', objectFit: 'contain', borderRadius: '6px' }}
              />
            ) : (
              <MbEmblem size={38} />
            )}
          </div>
          <div className="brand-logo-text">
            <span className="brand-logo-primary">{(siteSettings.companyName || 'MB Automotives India').toUpperCase()}</span>
            <div className="brand-logo-subline">
              <span className="brand-tagline">{siteSettings.tagline || 'Your Safety, Our Priority'}</span>
              <span className="brand-unit-tag">• {siteSettings.parentUnit || 'A Unit of MetroBasket'}</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links in One Row */}
        <ul className="nav-links-list">
          {navItems.map((nav) => {
            const hasDropdown = Array.isArray(nav.dropdownItems) && nav.dropdownItems.length > 0;
            if (!hasDropdown) {
              return (
                <li key={nav.key}>
                  {renderSmartLink(
                    nav.path,
                    { className: `nav-link-item ${isActive(nav.path) ? 'active' : ''}` },
                    <span>{nav.label}</span>
                  )}
                </li>
              );
            }

            const isOpen = activeDropdown === nav.key;
            return (
              <li
                key={nav.key}
                className="nav-dropdown-wrapper"
                onMouseEnter={() => setActiveDropdown(nav.key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {renderSmartLink(
                  nav.path,
                  {
                    onClick: () => setActiveDropdown(null),
                    className: `nav-link-item ${isActive(nav.path) || isOpen ? 'active' : ''}`
                  },
                  <>
                    <span>{nav.label}</span>
                    <ChevronDown size={13} className={`chevron-icon ${isOpen ? 'rotated' : ''}`} />
                  </>
                )}

                {isOpen && (
                  <div className={`mega-dropdown-menu ${nav.menuClass || 'mega-dropdown-resources'}`} role="menu">
                    {(nav.dropdownEyebrow || nav.dropdownViewAllText) && (
                      <div className="mega-dropdown-header">
                        {nav.dropdownEyebrow && (
                          <span className="mega-dropdown-eyebrow">{nav.dropdownEyebrow}</span>
                        )}
                        {nav.dropdownViewAllText && nav.dropdownViewAllPath && (
                          renderSmartLink(
                            nav.dropdownViewAllPath,
                            {
                              className: 'mega-dropdown-all-link',
                              onClick: () => setActiveDropdown(null)
                            },
                            <>
                              <span>{nav.dropdownViewAllText}</span>
                              <ArrowRight size={13} />
                            </>
                          )
                        )}
                      </div>
                    )}

                    <div
                      className="mega-dropdown-grid"
                      style={nav.twoColGrid ? undefined : { gridTemplateColumns: '1fr' }}
                    >
                      {nav.dropdownItems.map((item, idx) => {
                        const IconComponent = item.icon || ShieldCheck;
                        return renderSmartLink(
                          item.path,
                          {
                            key: `${nav.key}-sub-${idx}`,
                            className: 'mega-dropdown-item',
                            onClick: () => setActiveDropdown(null),
                            role: 'menuitem'
                          },
                          <>
                            <div className="mega-dropdown-icon-box">
                              <IconComponent size={16} />
                            </div>
                            <div className="mega-dropdown-content">
                              <div className="mega-dropdown-item-title">{item.label}</div>
                              {item.desc && <div className="mega-dropdown-item-desc">{item.desc}</div>}
                            </div>
                          </>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Action Group on Right */}
        <div className="header-actions-group">
          {headerCfg.showCatalogButton !== false && (
            <a
              href={catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-catalog-btn"
              title="Download Master Catalogue PDF"
            >
              <FileText size={14} />
              <span>{headerCfg.catalogButtonText || 'Catalog'}</span>
            </a>
          )}

          {headerCfg.showQuoteButton !== false && (
            <button
              type="button"
              onClick={() => onOpenOrder && onOpenOrder()}
              className="btn-header-cta"
              title="Request Commercial Fleet Quotation"
            >
              <ShoppingBag size={14} />
              <span>{headerCfg.quoteButtonText || 'Get Quote'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle-btn"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div className="mobile-nav-scroll-content">
            {navItems.map((nav) => {
              const hasDropdown = Array.isArray(nav.dropdownItems) && nav.dropdownItems.length > 0;
              const isExpanded = mobileExpandedSection === nav.key;
              if (!hasDropdown) {
                return renderSmartLink(
                  nav.path,
                  {
                    key: `mob-${nav.key}`,
                    onClick: () => setMobileMenuOpen(false),
                    className: `mobile-nav-link ${isActive(nav.path) ? 'active' : ''}`
                  },
                  nav.mobileLabel || nav.label
                );
              }

              return (
                <div key={`mob-${nav.key}`} className="mobile-nav-accordion-item">
                  <div className="mobile-nav-accordion-header">
                    {renderSmartLink(
                      nav.path,
                      {
                        onClick: () => setMobileMenuOpen(false),
                        className: `mobile-nav-link ${isActive(nav.path) ? 'active' : ''}`,
                        style: { flex: 1, paddingRight: '4px' }
                      },
                      nav.mobileLabel || nav.label
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMobileSection(nav.key);
                      }}
                      className={`mobile-nav-accordion-toggle-btn ${isExpanded ? 'expanded' : ''}`}
                      aria-label={`Toggle ${nav.label} Submenu`}
                    >
                      <ChevronDown size={18} className={`chevron-icon ${isExpanded ? 'rotated' : ''}`} />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mobile-nav-sublist">
                      {nav.dropdownViewAllText && nav.dropdownViewAllPath && (
                        renderSmartLink(
                          nav.dropdownViewAllPath,
                          {
                            onClick: () => setMobileMenuOpen(false),
                            className: 'mobile-nav-sublink highlight'
                          },
                          <>
                            <span>{nav.dropdownViewAllText}</span>
                            <ArrowRight size={13} />
                          </>
                        )
                      )}
                      {nav.dropdownItems.map((item, idx) => {
                        const IconComponent = item.icon || ShieldCheck;
                        return renderSmartLink(
                          item.path,
                          {
                            key: `mob-${nav.key}-sub-${idx}`,
                            onClick: () => setMobileMenuOpen(false),
                            className: 'mobile-nav-sublink'
                          },
                          <>
                            <IconComponent size={15} color="#38bdf8" />
                            <span>{item.label}</span>
                          </>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {!headerCfg.navItems?.length && (
              <>
                <Link to="/certificates" onClick={() => setMobileMenuOpen(false)} className={`mobile-nav-link ${isActive('/certificates') ? 'active' : ''}`}>
                  Certifications & Homologation
                </Link>
                <Link to="/partners" onClick={() => setMobileMenuOpen(false)} className={`mobile-nav-link ${isActive('/partners') ? 'active' : ''}`}>
                  Channel Partners & OEM Network
                </Link>
              </>
            )}

            {/* Drawer Actions & Contact */}
            <div className="mobile-nav-drawer-actions">
              {headerCfg.showQuoteButton !== false && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenOrder) onOpenOrder();
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <ShoppingBag size={16} />
                  <span>{headerCfg.mobileQuoteButtonText || 'Request Fleet Quotation'}</span>
                </button>
              )}

              {headerCfg.showCatalogButton !== false && (
                <a
                  href={catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ width: '100%', justifyContent: 'center', backgroundColor: '#0f172a', color: '#38bdf8', borderColor: '#334155' }}
                >
                  <FileText size={15} />
                  <span>{headerCfg.mobileCatalogButtonText || 'Download Master Catalogue (PDF)'}</span>
                </a>
              )}

              <div className="mobile-nav-contact-strip">
                <a href={formatTelHref(siteSettings.contact?.salesPhone)} className="mobile-nav-call-link">
                  <Phone size={14} color="#38bdf8" />
                  <span>Sales: {siteSettings.contact?.salesPhone}</span>
                </a>
                <span className="mobile-nav-divider">•</span>
                <span className="mobile-nav-hours">Since {siteSettings.operatingSince || 2019}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
