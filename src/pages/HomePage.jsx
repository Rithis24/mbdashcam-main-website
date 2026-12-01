import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Check,
  FileText,
  Phone,
  Layers,
  Sparkles,
  Zap
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import HomepageQuickLinks from '../components/HomepageQuickLinks';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import PartnerLogoSlider from '../components/PartnerLogoSlider';
import CertificateLogoSlider from '../components/CertificateLogoSlider';
import VideoShowcaseSlider from '../components/VideoShowcaseSlider';
import SeoManager from '../components/SeoManager';
import { useSiteContent, formatTelHref } from '../cms/siteContentService';
import { useCatalogData, buildShowcaseProducts } from '../cms/catalogService';
import { useHomePageContent, DEFAULT_HOME_SECTION_ORDER } from '../cms/pageContentService';
import { useMediaSupportContent } from '../cms/mediaSupportService';
import { getLucideIcon } from '../utils/lucideIconMap';

const DEFAULT_TRENDING_PRODUCTS = [
  {
    id: 'trend-1',
    title: 'MB Bus Black Box Smart',
    category: 'Bus & Commercial Dashcams',
    badge: 'TOP TRENDING 2025',
    badgeColor: '#0284c7',
    image: '/assets/products/mb-bus-black-box-smart-3d.png',
    slug: 'mb-bus-black-box-smart',
    specs: ['Dual 1080P Road & Cabin Sync', 'DC 9V–36V Clamped Voltage', 'Dual Supercapacitors (-20°C to +75°C)', 'Lockable Anti-Tamper SD Bay'],
    desc: 'Industry benchmark dual-lens transit camera synchronized for commercial passenger coaches and interstate bus fleets.'
  },
  {
    id: 'trend-2',
    title: 'MB Black Box DMS (Driver Monitoring)',
    category: 'Driver Monitoring & ADAS',
    badge: 'NEURAL AI VISION',
    badgeColor: '#00b4d8',
    image: '/assets/products/mb-dms-driver-monitoring-system-3d.png',
    slug: 'mb-black-box-dms',
    specs: ['Infrared 940nm Night Eye Tracking', 'Drowsiness & Micro-Sleep Alarm', 'Mobile Phone Distraction Alert', 'In-Cabin Spoken Voice Speaker'],
    desc: 'Edge neural computer vision detecting fatigue, yawning, and distractions in pitch-dark night cabins.'
  },
  {
    id: 'trend-3',
    title: 'MB Car Black Box C2 Dual UHD',
    category: 'Car & Light Vehicle Dashcams',
    badge: 'DUAL ULTRA HD',
    badgeColor: '#10b981',
    image: '/assets/products/mb-car-black-box-c2-3d.png',
    slug: 'mb-car-black-box-c2',
    specs: ['Dual-Lens Road & Cabin Sensor', 'Emergency G-Sensor File Lock', 'Supercapacitor Heat Endurance', 'Mobile WiFi Instant Clip Export'],
    desc: 'Discreet stealth windshield dashcam engineered for high thermal resilience without volatile lithium batteries.'
  }
];

const DEFAULT_NEW_LAUNCH_PRODUCTS = [
  {
    id: 'launch-1',
    title: 'MB Bus Black Box T4 System',
    category: 'Bus & Multi-Channel MDVR',
    badge: 'NEW 2025 LAUNCH',
    badgeColor: '#ef4444',
    image: '/assets/products/mb-bus-black-box-t4-3d.png',
    slug: 'mb-bus-black-box-t4',
    specs: ['4-Channel Synchronized Video', 'GX12 Threaded Aviation Couplings', 'Heavy Metal Vibration-Damped Enclosure', 'Panic NC GPIO Emergency Output'],
    desc: 'Heavy-duty 4-channel vehicle recording hub engineered for heavy freight trailers and city transit buses.'
  },
  {
    id: 'launch-2',
    title: 'AHD 1080P Vehicle Cameras',
    category: 'Accessories & Exterior Optics',
    badge: 'IP68 WEATHERPROOF',
    badgeColor: '#38bdf8',
    image: '/assets/products/ahd-1080p-vehicle-cameras-3d.png',
    slug: 'ahd-1080p-vehicle-cameras',
    specs: ['Full HD 1080P Metal Housing', 'IP68 Immersion & Wash Proof', 'Starlight Night Headlight Glare Shield', 'Wide 140° Optical Field of View'],
    desc: 'Rugged exterior side and reverse cameras built to endure harsh monsoons, road grit, and power washers.'
  },
  {
    id: 'launch-3',
    title: 'Bus and Truck Parking Sensors',
    category: 'Vehicle Sensors & Radar',
    badge: 'COMMERCIAL RADAR',
    badgeColor: '#f59e0b',
    image: '/assets/products/mb-parking-sensor-3d.png',
    slug: 'bus-and-truck-parking-sensors',
    specs: ['Heavy-Duty Ultrasonic Transducers', '0.3m to 2.5m Precision Detection', 'In-Cabin Graduated Buzzer Warning', 'DC 12V–36V Commercial Feed'],
    desc: 'Eliminates dangerous trailer rear blind spots during warehouse cargo dock reversing maneuvers.'
  }
];

const DEFAULT_UPCOMING_PRODUCTS = [
  {
    id: 'upcoming-1',
    title: 'MB AIS-140 NavIC Telematics Hub',
    category: 'Next-Gen Intelligent Telematics',
    badge: 'COMING SOON • Q2 2025',
    badgeColor: '#8b5cf6',
    image: '/assets/products/mb-bus-black-box-t4-3d.png',
    slug: 'mb-accessories',
    specs: ['Govt. NavIC / IRNSS Satellite Receiver', 'Dual 4G M2M eSIM Cloud Sync', '8-Channel AI MDVR Architecture', 'Up to 2TB Shock-Isolated SSD Storage'],
    desc: 'Next-generation intelligent vehicle surveillance gateway meeting IS 16833:2018 national fleet standards.'
  },
  {
    id: 'upcoming-2',
    title: 'MB Bike Black Box Smart Dual 4K',
    category: 'Motorcycle & Delivery Fleets',
    badge: 'NEXT-GEN HARDWARE',
    badgeColor: '#ec4899',
    image: '/assets/products/mb-bike-black-box-smart-3d.png',
    slug: 'mb-bike-black-box-smart',
    specs: ['Front & Rear Dual 4K UHD Lenses', 'IP67 Submersible Weather Seal', 'Ignition Auto-On Loop Start', 'Vibration Damped Motorcycle Mounts'],
    desc: 'High-endurance optical recording engineered specifically for two-wheeler logistics and delivery motorbikes.'
  },
  {
    id: 'upcoming-3',
    title: 'MB Neural ADAS Vision Module v2',
    category: 'Driver Monitoring & ADAS',
    badge: 'ADVANCED AI VISION',
    badgeColor: '#06b6d4',
    image: '/assets/products/adas-cameras-3d.png',
    slug: 'adas-cameras',
    specs: ['Forward Collision Warning (FCW)', 'Lane Departure Drift Alert (LDW)', 'Millisecond Edge AI Processing', 'Direct Aviation Harness Interface'],
    desc: 'High-precision computer vision neural model delivering real-time auditory warnings on unlit Indian national highways.'
  }
];

const DEFAULT_CATEGORY_BOXES = [
  {
    id: 'cat-car',
    title: 'Car Dash Cameras',
    description: 'Compact 4K UHD smart incident recording with G-Sensor emergency file locking and supercapacitor heat tolerance.',
    link: '/products/car',
    actionLabel: 'Browse Car Dashcams',
    icon: 'Car',
    image: '/assets/products/mb-car-dash-z1-3d.png',
    imageAlt: 'Car Dash Cameras'
  },
  {
    id: 'cat-bus',
    title: 'Bus Dash Cameras',
    description: 'Dual-channel forward roadway and cabin sync, key-locked SD bays, and DC 9V–36V heavy diesel power protection.',
    link: '/products/bus',
    actionLabel: 'Browse Bus Dashcams',
    icon: 'Bus',
    image: '/assets/products/mb-bus-black-box-smart-3d.png',
    imageAlt: 'Bus Dash Cameras'
  },
  {
    id: 'cat-bike',
    title: 'Bike Dash Cameras',
    description: 'IP67 all-weather waterproof front and rear cameras engineered for delivery motorbikes and two-wheelers.',
    link: '/products/bike',
    actionLabel: 'Browse Bike Dashcams',
    icon: 'Bike',
    image: '/assets/products/mb-bike-black-box-smart-3d.png',
    imageAlt: 'Bike Dash Cameras'
  },
  {
    id: 'cat-storage',
    title: 'Memory Devices',
    description: 'High-endurance V30 Class 10 flash storage cards rated for continuous 24/7 video loop write cycles.',
    link: '/products/storage',
    actionLabel: 'Browse Memory Cards',
    icon: 'HardDrive',
    image: '/assets/products/memory-storage-devices-3d.png',
    imageAlt: 'Memory Devices'
  },
  {
    id: 'cat-sensors',
    title: 'Sensors & Radar',
    description: 'Heavy-duty ultrasonic blind-spot proximity sensors and reversing radar with in-cabin audible alerts.',
    link: '/products/sensors',
    actionLabel: 'Browse Vehicle Sensors',
    icon: 'Radio',
    image: '/assets/products/mb-parking-sensor-3d.png',
    imageAlt: 'Sensors & Radar'
  },
  {
    id: 'cat-cables',
    title: 'Cables & Connectors',
    description: 'Threaded 4-pin GX12 aviation metal screw-lock cables available in 5m, 10m, and 15m lengths.',
    link: '/products/accessories',
    actionLabel: 'Browse Aviation Cables',
    icon: 'Cable',
    image: '/assets/products/aviation-cable-3d.png',
    imageAlt: 'Aviation Cables'
  },
  {
    id: 'cat-accessories',
    title: 'Other Accessories',
    description: '7" display dashboard stands, lockable SD enclosures, step-down voltage power modules, and brackets.',
    link: '/products/accessories',
    actionLabel: 'Browse All Accessories',
    icon: 'Wrench',
    image: '/assets/products/7-display-stand-3d.png',
    imageAlt: 'Other Accessories'
  }
];

function isExternalHref(url) {
  return typeof url === 'string' && /^(https?:|mailto:|tel:)/i.test(url.trim());
}

export default function HomePage({ onOpenOrder }) {
  const { products, categories, cmsActive: catalogCmsActive } = useCatalogData();
  const { siteSettings, testimonials } = useSiteContent();
  const { sections, orderedSectionKeys, seo } = useHomePageContent();
  const { videos } = useMediaSupportContent();

  const {
    heroSliderSection,
    aboutSection,
    whyChooseUsSection,
    reviewsSection,
    productCategoryGridSection,
    productShowcaseSection,
    channelPartnersSection,
    certificatesSection,
    videoGallerySection,
    b2bCtaSection
  } = sections;

  const [activeShowcaseTab, setActiveShowcaseTab] = useState('trending');
  const reviews = testimonials || [];

  const showcaseLimit = productShowcaseSection.displayCount || 3;
  const trendingProducts = buildShowcaseProducts(
    products,
    DEFAULT_TRENDING_PRODUCTS,
    'isTrending',
    'FEATURED TRENDING',
    '#0284c7',
    {
      strictCms: catalogCmsActive && productShowcaseSection.trendingProducts?.length === 0 && !products.some((p) => p._source === 'sanity' && p.isTrending),
      manualProducts: productShowcaseSection.trendingProducts || [],
      limit: showcaseLimit
    }
  );

  const newLaunchProducts = buildShowcaseProducts(
    products,
    DEFAULT_NEW_LAUNCH_PRODUCTS,
    'isNewLaunch',
    'NEW LAUNCH',
    '#ef4444',
    {
      strictCms: catalogCmsActive && productShowcaseSection.newLaunchProducts?.length === 0 && !products.some((p) => p._source === 'sanity' && p.isNewLaunch),
      manualProducts: productShowcaseSection.newLaunchProducts || [],
      limit: showcaseLimit
    }
  );

  const upcomingProducts = buildShowcaseProducts(
    products,
    DEFAULT_UPCOMING_PRODUCTS,
    'isUpcoming',
    'UPCOMING TECH',
    '#8b5cf6',
    {
      strictCms: catalogCmsActive && productShowcaseSection.upcomingProducts?.length === 0 && !products.some((p) => p._source === 'sanity' && p.isUpcoming),
      manualProducts: productShowcaseSection.upcomingProducts || [],
      limit: showcaseLimit
    }
  );

  const currentShowcaseList =
    activeShowcaseTab === 'trending'
      ? trendingProducts
      : activeShowcaseTab === 'new-launch'
        ? newLaunchProducts
        : upcomingProducts;

  // Determine homepage Category Grid boxes (CMS custom cards -> CMS Product Categories -> verified local boxes)
  const categoryGridItems =
    productCategoryGridSection.categories && productCategoryGridSection.categories.length > 0
      ? productCategoryGridSection.categories
      : productCategoryGridSection.useCmsCategories
        ? categories
            .filter((c) => c.id !== 'all' && c.featuredOnHome !== false)
            .map((c) => ({
              id: c.id,
              title: c.label,
              description: c.description || '',
              link: `/products/${c.id}`,
              actionLabel: c.browseActionLabel || 'Browse Category',
              icon: c.icon || 'Video',
              image: c.coverImage || '/assets/branding/about-hero-image.png',
              imageAlt: c.imageAlt || c.label
            }))
        : DEFAULT_CATEGORY_BOXES;

  const archiveCards =
    videoGallerySection.archiveCards && videoGallerySection.archiveCards.length > 0
      ? videoGallerySection.archiveCards
      : [
          {
            id: 'archive-video',
            badge: `VIDEO VAULT & STREAMS (${videos.length})`,
            title: 'Product Video Gallery',
            description:
              'Watch self-hosted field vault footage and external YouTube telematics streams, 4G cloud fleet tracking, and live AI driver monitoring prompts.',
            buttonText: `Open Video Gallery (${videos.length})`,
            link: '/video-gallery',
            isVideoHub: true,
            image: '/assets/videos/truck-camera-poster.jpg',
            imageAlt: 'Video Gallery'
          },
          {
            id: 'archive-event',
            badge: 'EVENT GALLERY',
            title: 'Corporate Event Gallery',
            description:
              'Preserved historical photographs from the MB Dashcam archive: Auto Expo exhibitions, SRTC depot workshops, and OEM alliances.',
            buttonText: 'Browse Event Photos',
            link: '/event-gallery',
            isVideoHub: false,
            image: '/assets/events/event-1.webp',
            imageAlt: 'Event Gallery'
          },
          {
            id: 'archive-photo',
            badge: 'PHOTO GALLERY',
            title: 'Photo & Installation Gallery',
            description:
              'Field photographic evidence of coach windshield mountings, concealed wiring conduits, and hardware rig anatomy.',
            buttonText: 'Inspect Installations',
            link: '/photo-gallery',
            isVideoHub: false,
            image: '/assets/branding/about-hero-image.png',
            imageAlt: 'Photo Gallery'
          }
        ];

  const b2bSecondaryDocHref =
    b2bCtaSection.secondaryDocumentUrl ||
    b2bCtaSection.secondaryButtonUrl ||
    siteSettings.defaultCatalogUrl ||
    '/assets/docs/MB-Catalogue.pdf';

  const sectionOrder =
    Array.isArray(orderedSectionKeys) && orderedSectionKeys.length > 0
      ? orderedSectionKeys
      : DEFAULT_HOME_SECTION_ORDER;

  const renderSection = (key) => {
    switch (key) {
      case 'heroSliderSection':
        return <HeroSlider key={key} onOpenOrder={onOpenOrder} sectionData={heroSliderSection} />;

      case 'aboutSection':
        if (aboutSection.disabled) return null;
        return (
          <section key={key} className="section" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
            <div className="container">
              <div className="about-narrative-grid">
                <div>
                  <span className="section-eyebrow">{aboutSection.eyebrow}</span>
                  <h2 className="section-title">{aboutSection.heading}</h2>
                  <p style={{ color: '#0f172a', fontSize: '1.0625rem', fontWeight: 600, lineHeight: 1.6, marginBottom: '16px' }}>
                    {aboutSection.paragraph1}
                  </p>
                  <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '20px' }}>
                    {aboutSection.paragraph2}
                  </p>
                  {aboutSection.paragraph3 && (
                    <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '28px' }}>
                      {aboutSection.paragraph3}
                    </p>
                  )}

                  <div className="about-stats-grid" style={{ marginBottom: '28px' }}>
                    {aboutSection.stats.map((stat, idx) => (
                      <div key={`${stat.label}-${idx}`}>
                        <div
                          style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0284c7', fontFamily: 'var(--font-heading)' }}
                          {...(stat.dataCount ? { 'data-count': stat.dataCount } : {})}
                          {...(stat.dataSuffix ? { 'data-suffix': stat.dataSuffix } : {})}
                        >
                          {stat.number}
                        </div>
                        <div style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 500 }}>{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                    <Link to={aboutSection.primaryButtonLink || '/about'} className="btn btn-primary">
                      <span>{aboutSection.primaryButtonText || 'Read Full Company Profile'}</span>
                      <ArrowRight size={16} />
                    </Link>
                    <Link to={aboutSection.secondaryButtonLink || '/products'} className="btn btn-secondary">
                      <span>{aboutSection.secondaryButtonText || 'Explore Hardware Range'}</span>
                    </Link>
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      borderRadius: '16px',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-xl)',
                      border: '1px solid #cbd5e1'
                    }}
                  >
                    <img
                      src={aboutSection.image}
                      alt={aboutSection.imageAlt || `${siteSettings.companyName || 'MB Automotives'} Manufacturing & Testing Facility`}
                      loading="lazy"
                      style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                  </div>

                  <div
                    style={{
                      marginTop: '16px',
                      backgroundColor: '#070a12',
                      border: '1px solid #1e293b',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px'
                    }}
                  >
                    <ShieldCheck size={28} color="#38bdf8" style={{ flexShrink: 0 }} />
                    <div>
                      <span style={{ fontSize: '0.6875rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
                        {aboutSection.creedLabel || 'CORPORATE CREED'}
                      </span>
                      <strong style={{ color: '#ffffff', fontSize: '1rem', letterSpacing: '-0.01em' }}>
                        "{siteSettings.tagline || 'Your Safety, Our Priority'}"
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'whyChooseUsSection':
        if (whyChooseUsSection.disabled) return null;
        return (
          <section key={key} className="section section-subtle">
            <div className="container">
              <div className="section-header text-center">
                <span className="section-eyebrow">{whyChooseUsSection.eyebrow}</span>
                <h2 className="section-title">{whyChooseUsSection.heading}</h2>
                <p className="section-subtitle" style={{ margin: '0 auto' }}>
                  {whyChooseUsSection.subtitle}
                </p>
              </div>

              <div className="grid-3" style={{ gap: '24px' }}>
                {whyChooseUsSection.features.map((feature, idx) => {
                  const IconComp = getLucideIcon(feature.icon, ShieldCheck);
                  return (
                    <div key={`${feature.title}-${idx}`} className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '10px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                        <IconComp size={24} />
                      </div>
                      <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                        {feature.title}
                      </h3>
                      <p style={{ fontSize: '0.84375rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'reviewsSection':
        return <TestimonialsCarousel key={key} sectionData={reviewsSection} testimonials={reviews} />;

      case 'productCategoryGridSection':
        if (productCategoryGridSection.disabled) return null;
        return (
          <section key={key} className="section" style={{ backgroundColor: '#ffffff' }}>
            <div className="container">
              <div className="section-header text-center">
                <span className="section-eyebrow">{productCategoryGridSection.eyebrow}</span>
                <h2 className="section-title">{productCategoryGridSection.heading}</h2>
                <p className="section-subtitle" style={{ margin: '0 auto' }}>
                  {productCategoryGridSection.subtitle}
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                  gap: '20px'
                }}
              >
                {categoryGridItems.map((box) => {
                  const IconComp = getLucideIcon(box.icon, ShieldCheck);
                  const dest = box.link || '/products';
                  const content = (
                    <>
                      <div className="category-browse-media">
                        <img
                          src={box.image || '/assets/branding/about-hero-image.png'}
                          alt={box.imageAlt || box.title}
                          loading="lazy"
                        />
                      </div>
                      <div className="category-browse-body">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <IconComp size={18} color="#0284c7" />
                          <h3 className="category-browse-title">{box.title}</h3>
                        </div>
                        <p className="category-browse-desc">{box.description}</p>
                        <span className="category-browse-action">
                          <span>{box.actionLabel || 'Browse Category'}</span>
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </>
                  );

                  if (isExternalHref(dest)) {
                    return (
                      <a key={box.id} href={dest} target="_blank" rel="noopener noreferrer" className="category-browse-box">
                        {content}
                      </a>
                    );
                  }
                  return (
                    <Link key={box.id} to={dest} className="category-browse-box">
                      {content}
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'productShowcaseSection':
        if (productShowcaseSection.disabled) return null;
        return (
          <section key={key} className="section" style={{ backgroundColor: '#070c18', color: '#ffffff' }}>
            <div className="container">
              <div className="section-header text-center">
                <span className="section-eyebrow section-eyebrow-dark">{productShowcaseSection.eyebrow}</span>
                <h2 className="section-title section-title-dark">{productShowcaseSection.heading}</h2>
                <p className="section-subtitle section-subtitle-dark" style={{ margin: '0 auto 28px auto' }}>
                  {productShowcaseSection.subtitle}
                </p>

                <div className="tech-showcase-tabs-container">
                  <button
                    type="button"
                    onClick={() => setActiveShowcaseTab('trending')}
                    className={`tech-showcase-tab ${activeShowcaseTab === 'trending' ? 'active' : ''}`}
                  >
                    <Sparkles size={16} />
                    <span>{productShowcaseSection.trendingTabLabel || 'Trending Now'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveShowcaseTab('new-launch')}
                    className={`tech-showcase-tab ${activeShowcaseTab === 'new-launch' ? 'active' : ''}`}
                  >
                    <Zap size={16} />
                    <span>{productShowcaseSection.newLaunchTabLabel || 'New Launch'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveShowcaseTab('upcoming')}
                    className={`tech-showcase-tab ${activeShowcaseTab === 'upcoming' ? 'active' : ''}`}
                  >
                    <Layers size={16} />
                    <span>{productShowcaseSection.upcomingTabLabel || 'Upcoming Products'}</span>
                  </button>
                </div>
              </div>

              {currentShowcaseList.length === 0 ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '44px 20px',
                    borderRadius: '14px',
                    border: '1px solid #1e293b',
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    color: '#94a3b8'
                  }}
                >
                  <p style={{ margin: '0 0 14px 0', fontSize: '0.95rem' }}>
                    No hardware models are assigned to this spotlight tab yet.
                  </p>
                  <Link to="/products" className="btn btn-primary btn-sm">
                    <span>Browse Full Product Catalog</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="grid-3" style={{ gap: '28px' }}>
                  {currentShowcaseList.map((item) => (
                    <div key={item.id} className="card-3d-hardware">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                        <span className="badge badge-blue" style={{ backgroundColor: 'rgba(2, 132, 199, 0.25)', borderColor: item.badgeColor, color: '#38bdf8' }}>
                          {item.badge}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                          {item.category}
                        </span>
                      </div>

                      <Link to={`/product/${item.slug}`} className="card-3d-media-stage">
                        <img src={item.image} alt={item.imageAlt || item.title} className="card-3d-product-img" loading="lazy" />
                        <div className="card-3d-glow-ring" />
                      </Link>

                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                        <Link to={`/product/${item.slug}`} style={{ color: '#ffffff' }}>
                          {item.title}
                        </Link>
                      </h3>

                      <p style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '16px', flexGrow: 1 }}>
                        {item.desc}
                      </p>

                      {item.specs && item.specs.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px', backgroundColor: 'rgba(15, 23, 42, 0.65)', border: '1px solid #1e293b', borderRadius: '8px', padding: '12px' }}>
                          {item.specs.map((spec, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#cbd5e1' }}>
                              <Check size={12} color="#38bdf8" />
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: 'auto' }}>
                        <Link to={`/product/${item.slug}`} className="btn btn-secondary btn-sm" style={{ width: '100%', fontSize: '0.75rem', justifyContent: 'center', backgroundColor: '#0f172d', color: '#38bdf8', borderColor: '#1e293b' }}>
                          <span>Explore Model</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => onOpenOrder && onOpenOrder({ title: item.title, category: item.category })}
                          className="btn btn-primary btn-sm"
                          style={{ width: '100%', fontSize: '0.75rem', justifyContent: 'center' }}
                        >
                          <span>Enquire Now</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );

      case 'channelPartnersSection':
        if (channelPartnersSection.disabled) return null;
        return (
          <PartnerLogoSlider
            key={key}
            eyebrow={channelPartnersSection.eyebrow}
            heading={channelPartnersSection.heading}
            subtitle={channelPartnersSection.subtitle}
            maxDisplayCount={channelPartnersSection.maxDisplayCount}
          />
        );

      case 'certificatesSection':
        if (certificatesSection.disabled) return null;
        return (
          <CertificateLogoSlider
            key={key}
            eyebrow={certificatesSection.eyebrow}
            heading={certificatesSection.heading}
            subtitle={certificatesSection.subtitle}
            maxDisplayCount={certificatesSection.maxDisplayCount}
          />
        );

      case 'videoGallerySection':
        if (videoGallerySection.disabled) return null;
        return (
          <section key={key} id="video-showcase" className="section section-dark" style={{ borderTop: '1px solid #1e293b' }}>
            <div className="container">
              <div className="section-header text-center">
                <span className="section-eyebrow section-eyebrow-dark">{videoGallerySection.eyebrow}</span>
                <h2 className="section-title section-title-dark">{videoGallerySection.heading}</h2>
                <p className="section-subtitle section-subtitle-dark" style={{ margin: '0 auto' }}>
                  {videoGallerySection.subtitle}
                </p>
              </div>

              <VideoShowcaseSlider />

              {/* Media & Gallery Hub Cards */}
              <div style={{ marginTop: '54px', paddingTop: '40px', borderTop: '1px solid #1e293b' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <span className="section-eyebrow section-eyebrow-dark">
                    {videoGallerySection.archiveEyebrow || 'OFFICIAL MEDIA ARCHIVE'}
                  </span>
                  <h3 style={{ fontSize: '1.625rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 8px 0' }}>
                    {videoGallerySection.archiveHeading || 'Products, People & Field Milestones'}
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.90625rem', maxWidth: '680px', margin: '0 auto', lineHeight: 1.55 }}>
                    {videoGallerySection.archiveSubtitle}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                  {archiveCards.map((card, idx) => (
                    <div
                      key={card.id || idx}
                      style={{
                        background: 'linear-gradient(145deg, #0d162d 0%, #080f20 100%)',
                        border: '1px solid #1e293b',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'transform 0.25s ease, border-color 0.25s ease'
                      }}
                    >
                      <div style={{ height: '180px', position: 'relative', overflow: 'hidden', backgroundColor: '#000000' }}>
                        <img
                          src={card.image || '/assets/branding/about-hero-image.png'}
                          alt={card.imageAlt || card.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        {card.isVideoHub && (
                          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '46px', height: '46px', borderRadius: '50%', backgroundColor: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', boxShadow: '0 4px 14px rgba(2, 132, 199, 0.5)' }}>
                              <Play size={20} fill="currentColor" />
                            </div>
                          </div>
                        )}
                        {card.badge && (
                          <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(7,12,24,0.85)', color: '#38bdf8', padding: '4px 10px', borderRadius: '6px', fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.04em' }}>
                            {card.badge}
                          </span>
                        )}
                      </div>
                      <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                        <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                          {card.title}
                        </h4>
                        <p style={{ fontSize: '0.84375rem', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 18px 0', flexGrow: 1 }}>
                          {card.description}
                        </p>
                        <Link
                          to={card.link || '/gallery'}
                          className={card.isVideoHub ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                          style={
                            card.isVideoHub
                              ? { width: '100%', justifyContent: 'center' }
                              : { width: '100%', justifyContent: 'center', backgroundColor: '#0f172d', color: '#38bdf8', borderColor: '#1e293b' }
                          }
                        >
                          <span>{card.buttonText}</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '36px' }}>
                  <Link
                    to={videoGallerySection.archiveCtaLink || '/gallery'}
                    className="btn btn-secondary"
                    style={{ backgroundColor: '#0f172d', color: '#38bdf8', borderColor: '#1e293b' }}
                  >
                    <span>{videoGallerySection.archiveCtaText || 'Explore Complete Media & Field Vault'}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );

      case 'b2bCtaSection':
        if (b2bCtaSection.disabled) return null;
        return (
          <section key={key} className="section" style={{ backgroundColor: '#ffffff', paddingBottom: '96px' }}>
            <div className="container">
              <div className="figma-cta-banner">
                <div>
                  <span className="section-eyebrow section-eyebrow-dark">{b2bCtaSection.eyebrow}</span>
                  <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#ffffff', marginBottom: '14px', lineHeight: 1.15 }}>
                    {b2bCtaSection.heading}
                  </h2>
                  <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.6, marginBottom: '28px', maxWidth: '580px' }}>
                    {b2bCtaSection.subheading}
                  </p>

                  <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                    <a href={formatTelHref(siteSettings.contact?.salesPhone)} className="btn btn-primary btn-lg">
                      <Phone size={16} />
                      <span>
                        {b2bCtaSection.buttonText === 'Call Fleet Sales'
                          ? `Call Fleet Sales: ${siteSettings.contact?.salesPhone || '+91 93601 01871'}`
                          : b2bCtaSection.buttonText}
                      </span>
                    </a>
                    <a href={b2bSecondaryDocHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline-white btn-lg">
                      <FileText size={16} />
                      <span>{b2bCtaSection.secondaryButtonText}</span>
                    </a>
                  </div>
                </div>

                <div className="figma-cta-form-box">
                  <h4 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                    {b2bCtaSection.formHeading || 'Request Fleet Quotation'}
                  </h4>
                  <p style={{ fontSize: '0.8125rem', color: '#64748b', marginBottom: '16px' }}>
                    {b2bCtaSection.formSubheading || 'Receive customized corporate quotation within 24 hours.'}
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      e.target.reset();
                      if (onOpenOrder) onOpenOrder();
                    }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                  >
                    <input type="text" aria-label="Your Name or Company" placeholder="Your Name / Company" required className="input-field" style={{ height: '38px', fontSize: '0.8125rem' }} />
                    <input type="tel" aria-label="Mobile Phone Number" placeholder="Mobile Phone Number" required className="input-field" style={{ height: '38px', fontSize: '0.8125rem' }} />
                    <select aria-label="Fleet Size" className="input-field" style={{ height: '38px', fontSize: '0.8125rem' }}>
                      {(b2bCtaSection.fleetSizeOptions || []).map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '40px', fontWeight: 700 }}>
                      {b2bCtaSection.submitButtonText || 'Get Official Quotation'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="home-page">
      <SeoManager seo={seo} />
      <HomepageQuickLinks />
      {sectionOrder.map((key) => renderSection(key))}
    </div>
  );
}
