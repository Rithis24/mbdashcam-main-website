import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Play,
  Bus,
  Truck,
  Bike,
  Car,
  Activity,
  ShieldCheck,
  Award,
  CheckCircle,
  Zap,
  Lock,
  Cable,
  Check,
  FileText,
  Phone,
  Radio,
  Cpu,
  Layers,
  Thermometer,
  Moon,
  ChevronDown,
  PlayCircle,
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ExternalLink,
  HardDrive,
  Wrench
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import HomepageQuickLinks from '../components/HomepageQuickLinks';
import PartnerLogoSlider from '../components/PartnerLogoSlider';
import CertificateLogoSlider from '../components/CertificateLogoSlider';
import VideoShowcaseSlider from '../components/VideoShowcaseSlider';
import { useSiteContent, formatTelHref } from '../cms/siteContentService';
import { useCatalogData, buildShowcaseProducts } from '../cms/catalogService';
import { useHomePageContent } from '../cms/pageContentService';
import { useMediaSupportContent } from '../cms/mediaSupportService';

const WHY_CHOOSE_ICON_MAP = {
  Zap,
  ShieldCheck,
  Activity,
  Cable,
  Lock,
  Radio,
  Cpu,
  Thermometer,
  Moon,
  Award
};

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

export default function HomePage({ onOpenOrder }) {
  const { products } = useCatalogData();
  const { siteSettings, testimonials } = useSiteContent();
  const { sections, seo } = useHomePageContent();
  const { videos } = useMediaSupportContent();

  useEffect(() => {
    if (!seo?.metaTitle) return undefined;
    const prevTitle = document.title;
    document.title = seo.metaTitle;
    return () => {
      document.title = prevTitle;
    };
  }, [seo?.metaTitle]);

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

  // Tabs for: "Trending Now Box with 3D Images, New Launch the same, Upcoming Products also Same"
  const [activeShowcaseTab, setActiveShowcaseTab] = useState('trending'); // 'trending' | 'new-launch' | 'upcoming'

  // Reviews carousel state
  const [reviewIdx, setReviewIdx] = useState(0);
  const reviews = testimonials || [];
  const safeReviewIdx = reviews.length > 0 ? reviewIdx % reviews.length : 0;

  const handlePrevReview = () => {
    if (reviews.length === 0) return;
    setReviewIdx((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNextReview = () => {
    if (reviews.length === 0) return;
    setReviewIdx((prev) => (prev + 1) % reviews.length);
  };

  // 1. Trending Now Products (Sanity CMS flagged items with local fallback)
  const trendingProducts = buildShowcaseProducts(
    products,
    DEFAULT_TRENDING_PRODUCTS,
    'isTrending',
    'FEATURED TRENDING',
    '#0284c7'
  );

  // 2. New Launches (Sanity CMS flagged items with local fallback)
  const newLaunchProducts = buildShowcaseProducts(
    products,
    DEFAULT_NEW_LAUNCH_PRODUCTS,
    'isNewLaunch',
    'NEW LAUNCH',
    '#ef4444'
  );

  // 3. Upcoming Products (Sanity CMS flagged items with local fallback)
  const upcomingProducts = buildShowcaseProducts(
    products,
    DEFAULT_UPCOMING_PRODUCTS,
    'isUpcoming',
    'UPCOMING TECH',
    '#8b5cf6'
  );

  const currentShowcaseList =
    activeShowcaseTab === 'trending'
      ? trendingProducts
      : activeShowcaseTab === 'new-launch'
      ? newLaunchProducts
      : upcomingProducts;

  return (
    <div className="home-page">
      {/* CMS-managed Homepage Quick Links immediately below Header (Homepage Only) */}
      <HomepageQuickLinks />

      {/* =========================================================================
          SECTION 1: HERO SLIDING BANNERS WITH HIGH QUALITY BANNERS (FIGMA 4.1)
          ========================================================================= */}
      <HeroSlider onOpenOrder={onOpenOrder} sectionData={heroSliderSection} />

      {/* =========================================================================
          SECTION 2: ABOUT US (CORPORATE INTRODUCTION & SAFETY MISSION)
          ========================================================================= */}
      {!aboutSection.disabled && (
        <section className="section" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
          <div className="container">
            <div className="about-narrative-grid">
              <div>
                <span className="section-eyebrow">{aboutSection.eyebrow}</span>
                <h2 className="section-title">
                  {aboutSection.heading}
                </h2>
                <p style={{ color: '#0f172a', fontSize: '1.0625rem', fontWeight: 600, lineHeight: 1.6, marginBottom: '16px' }}>
                  {aboutSection.paragraph1}
                </p>
                <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '20px' }}>
                  {aboutSection.paragraph2}
                </p>
                <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '28px' }}>
                  {aboutSection.paragraph3}
                </p>

                {/* 4 KPI Metrics */}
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
                  <Link to="/about" className="btn btn-primary">
                    <span>Read Full Company Profile</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link to="/products" className="btn btn-secondary">
                    <span>Explore Hardware Range</span>
                  </Link>
                </div>
              </div>

              {/* Right Image Stage */}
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
                    alt={`${siteSettings.companyName || 'MB Automotives'} Manufacturing & Testing Facility`}
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>

                {/* Tagline Card */}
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
                      CORPORATE CREED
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
      )}

      {/* =========================================================================
          SECTION 3: WHY CHOOSE US (KEY TECHNOLOGY & RESILIENCE HIGHLIGHTS)
          ========================================================================= */}
      {!whyChooseUsSection.disabled && (
        <section className="section section-subtle">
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
                const IconComp = WHY_CHOOSE_ICON_MAP[feature.icon] || ShieldCheck;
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
      )}

      {/* =========================================================================
          SECTION 4: CUSTOMER REVIEWS & RATINGS SCROLLING SECTION (FIGMA 4.6)
          ========================================================================= */}
      {!reviewsSection.disabled && reviews.length > 0 && (
        <section className="section" style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span className="section-eyebrow">{reviewsSection.eyebrow}</span>
                <h2 className="section-title" style={{ margin: 0 }}>{reviewsSection.heading}</h2>
              </div>

            {/* Manual Navigation Controls */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={handlePrevReview}
                aria-label="Previous review"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#0f172a',
                  transition: 'all 0.15s ease'
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNextReview}
                aria-label="Next review"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#0f172a',
                  transition: 'all 0.15s ease'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Testimonial Cards Row */}
          {reviews.length > 0 && (
            <div className="grid-2">
              {(reviews.length > 1
                ? [reviews[safeReviewIdx], reviews[(safeReviewIdx + 1) % reviews.length]]
                : [reviews[0]]
              ).map((rev, idx) => (
              <div
                key={rev?.id || idx}
                className="card"
                style={{
                  padding: '28px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', gap: '4px', color: '#f59e0b' }}>
                      {[...Array(rev?.rating || 5)].map((_, i) => (
                        <Star key={i} size={16} fill="#f59e0b" />
                      ))}
                    </div>
                    <span className="badge badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle size={12} />
                      <span>{rev?.vehiclesEquipped || 'Verified Fleet Deployment'}</span>
                    </span>
                  </div>

                  <p style={{ fontSize: '0.9375rem', color: '#334155', lineHeight: 1.65, fontStyle: 'italic', marginBottom: '20px' }}>
                    "{rev?.content}"
                  </p>
                </div>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontSize: '0.9375rem', color: '#0f172a', display: 'block' }}>
                      {rev?.name}
                    </strong>
                    <span style={{ fontSize: '0.78125rem', color: '#64748b' }}>
                      {rev?.role} • {rev?.company}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                    {rev?.location}
                  </span>
                </div>
              </div>
              ))}
            </div>
          )}
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 5: PRODUCT CATEGORIES FEW BOXES (OPEN TO BROWSE ALL ITEMS)
          ========================================================================= */}
      {!productCategoryGridSection.disabled && (
        <section className="section" style={{ backgroundColor: '#ffffff' }}>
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
            {/* Box 1: Car Dash Cameras */}
            <Link to="/products/car" className="category-browse-box">
              <div className="category-browse-media">
                <img src="/assets/products/mb-car-dash-z1-3d.png" alt="Car Dash Cameras" loading="lazy" />
              </div>
              <div className="category-browse-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Car size={18} color="#0284c7" />
                  <h3 className="category-browse-title">Car Dash Cameras</h3>
                </div>
                <p className="category-browse-desc">
                  Compact 4K UHD smart incident recording with G-Sensor emergency file locking and supercapacitor heat tolerance.
                </p>
                <span className="category-browse-action">
                  <span>Browse Car Dashcams</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Box 2: Bus Dash Cameras */}
            <Link to="/products/bus" className="category-browse-box">
              <div className="category-browse-media">
                <img src="/assets/products/mb-bus-black-box-smart-3d.png" alt="Bus Dash Cameras" loading="lazy" />
              </div>
              <div className="category-browse-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Bus size={18} color="#0284c7" />
                  <h3 className="category-browse-title">Bus Dash Cameras</h3>
                </div>
                <p className="category-browse-desc">
                  Dual-channel forward roadway and cabin sync, key-locked SD bays, and DC 9V–36V heavy diesel power protection.
                </p>
                <span className="category-browse-action">
                  <span>Browse Bus Dashcams</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Box 3: Bike Dash Cameras */}
            <Link to="/products/bike" className="category-browse-box">
              <div className="category-browse-media">
                <img src="/assets/products/mb-bike-black-box-smart-3d.png" alt="Bike Dash Cameras" loading="lazy" />
              </div>
              <div className="category-browse-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Bike size={18} color="#0284c7" />
                  <h3 className="category-browse-title">Bike Dash Cameras</h3>
                </div>
                <p className="category-browse-desc">
                  IP67 all-weather waterproof front and rear cameras engineered for delivery motorbikes and two-wheelers.
                </p>
                <span className="category-browse-action">
                  <span>Browse Bike Dashcams</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Box 4: Memory Devices */}
            <Link to="/products/storage" className="category-browse-box">
              <div className="category-browse-media">
                <img src="/assets/products/memory-storage-devices-3d.png" alt="Memory Devices" loading="lazy" />
              </div>
              <div className="category-browse-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <HardDrive size={18} color="#0284c7" />
                  <h3 className="category-browse-title">Memory Devices</h3>
                </div>
                <p className="category-browse-desc">
                  High-endurance V30 Class 10 flash storage cards rated for continuous 24/7 video loop write cycles.
                </p>
                <span className="category-browse-action">
                  <span>Browse Memory Cards</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Box 5: Sensors & Radar */}
            <Link to="/products/sensors" className="category-browse-box">
              <div className="category-browse-media">
                <img src="/assets/products/mb-parking-sensor-3d.png" alt="Sensors & Radar" loading="lazy" />
              </div>
              <div className="category-browse-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Radio size={18} color="#0284c7" />
                  <h3 className="category-browse-title">Sensors & Radar</h3>
                </div>
                <p className="category-browse-desc">
                  Heavy-duty ultrasonic blind-spot proximity sensors and reversing radar with in-cabin audible alerts.
                </p>
                <span className="category-browse-action">
                  <span>Browse Vehicle Sensors</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Box 6: Cables & Connectors */}
            <Link to="/products/accessories" className="category-browse-box">
              <div className="category-browse-media">
                <img src="/assets/products/aviation-cable-3d.png" alt="Aviation Cables" loading="lazy" />
              </div>
              <div className="category-browse-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Cable size={18} color="#0284c7" />
                  <h3 className="category-browse-title">Cables & Connectors</h3>
                </div>
                <p className="category-browse-desc">
                  Threaded 4-pin GX12 aviation metal screw-lock cables available in 5m, 10m, and 15m lengths.
                </p>
                <span className="category-browse-action">
                  <span>Browse Aviation Cables</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Box 7: Other Accessories & Spares */}
            <Link to="/products/accessories" className="category-browse-box">
              <div className="category-browse-media">
                <img src="/assets/products/7-display-stand-3d.png" alt="Other Accessories" loading="lazy" />
              </div>
              <div className="category-browse-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Wrench size={18} color="#0284c7" />
                  <h3 className="category-browse-title">Other Accessories</h3>
                </div>
                <p className="category-browse-desc">
                  7" display dashboard stands, lockable SD enclosures, step-down voltage power modules, and brackets.
                </p>
                <span className="category-browse-action">
                  <span>Browse All Accessories</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 6: TRENDING NOW BOX WITH 3D IMAGES, NEW LAUNCH, UPCOMING PRODUCTS
          ========================================================================= */}
      {!productShowcaseSection.disabled && (
        <section className="section" style={{ backgroundColor: '#070c18', color: '#ffffff' }}>
          <div className="container">
            <div className="section-header text-center">
              <span className="section-eyebrow section-eyebrow-dark">{productShowcaseSection.eyebrow}</span>
              <h2 className="section-title section-title-dark">{productShowcaseSection.heading}</h2>
              <p className="section-subtitle section-subtitle-dark" style={{ margin: '0 auto 28px auto' }}>
                {productShowcaseSection.subtitle}
              </p>

            {/* 3-Tab Switcher */}
            <div className="tech-showcase-tabs-container">
              <button
                type="button"
                onClick={() => setActiveShowcaseTab('trending')}
                className={`tech-showcase-tab ${activeShowcaseTab === 'trending' ? 'active' : ''}`}
              >
                <Sparkles size={16} />
                <span>Trending Now</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveShowcaseTab('new-launch')}
                className={`tech-showcase-tab ${activeShowcaseTab === 'new-launch' ? 'active' : ''}`}
              >
                <Zap size={16} />
                <span>New Launch</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveShowcaseTab('upcoming')}
                className={`tech-showcase-tab ${activeShowcaseTab === 'upcoming' ? 'active' : ''}`}
              >
                <Layers size={16} />
                <span>Upcoming Products</span>
              </button>
            </div>
          </div>

          {/* 3D Hardware Cards Grid */}
          <div className="grid-3" style={{ gap: '28px' }}>
            {currentShowcaseList.map((item) => (
              <div key={item.id} className="card-3d-hardware">
                {/* Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span className="badge badge-blue" style={{ backgroundColor: 'rgba(2, 132, 199, 0.25)', borderColor: item.badgeColor, color: '#38bdf8' }}>
                    {item.badge}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    {item.category}
                  </span>
                </div>

                {/* 3D Perspective Image Stage */}
                <Link to={`/product/${item.slug}`} className="card-3d-media-stage">
                  <img src={item.image} alt={item.title} className="card-3d-product-img" loading="lazy" />
                  <div className="card-3d-glow-ring" />
                </Link>

                {/* Body Details */}
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                  <Link to={`/product/${item.slug}`} style={{ color: '#ffffff' }}>
                    {item.title}
                  </Link>
                </h3>

                <p style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '16px', flexGrow: 1 }}>
                  {item.desc}
                </p>

                {/* Specs Pill List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px', backgroundColor: 'rgba(15, 23, 42, 0.65)', border: '1px solid #1e293b', borderRadius: '8px', padding: '12px' }}>
                  {item.specs.map((spec, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#cbd5e1' }}>
                      <Check size={12} color="#38bdf8" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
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
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 7: OUR CHANNEL PARTNERS (HORIZONTAL SCROLLING CAROUSEL)
          ========================================================================= */}
      {!channelPartnersSection.disabled && (
        <PartnerLogoSlider heading={channelPartnersSection.heading} />
      )}

      {/* =========================================================================
          SECTION 8: OUR CERTIFICATES (SEPARATE SCROLLING LOGO TICKER)
          ========================================================================= */}
      {!certificatesSection.disabled && (
        <CertificateLogoSlider
          eyebrow={certificatesSection.eyebrow}
          heading={certificatesSection.heading}
        />
      )}

      {/* =========================================================================
          SECTION 9: VIDEO HIGHLIGHTS (ROAD DEMONSTRATION & IN-CABIN VAULT)
          ========================================================================= */}
      {!videoGallerySection.disabled && (
        <section id="video-showcase" className="section section-dark" style={{ borderTop: '1px solid #1e293b' }}>
          <div className="container">
            <div className="section-header text-center">
              <span className="section-eyebrow section-eyebrow-dark">{videoGallerySection.eyebrow}</span>
              <h2 className="section-title section-title-dark">{videoGallerySection.heading}</h2>
              <p className="section-subtitle section-subtitle-dark" style={{ margin: '0 auto' }}>
                {videoGallerySection.subtitle}
              </p>
            </div>

          <VideoShowcaseSlider />

          {/* 3 Dedicated Media & Gallery Hub Cards */}
          <div style={{ marginTop: '54px', paddingTop: '40px', borderTop: '1px solid #1e293b' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span className="section-eyebrow section-eyebrow-dark">OFFICIAL MEDIA ARCHIVE</span>
              <h3 style={{ fontSize: '1.625rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 8px 0' }}>
                Products, People & Field Milestones
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.90625rem', maxWidth: '680px', margin: '0 auto', lineHeight: 1.55 }}>
                Browse self-hosted unboxings and driver monitoring demonstrations, preserved event photographs from the MB Dashcam archive, and field chassis installations.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              {/* Card 1: Video Gallery */}
              <div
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
                  <img src="/assets/videos/truck-camera-poster.jpg" alt="Video Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '46px', height: '46px', borderRadius: '50%', backgroundColor: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', boxShadow: '0 4px 14px rgba(2, 132, 199, 0.5)' }}>
                      <Play size={20} fill="currentColor" />
                    </div>
                  </div>
                  <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(7,12,24,0.85)', color: '#38bdf8', padding: '4px 10px', borderRadius: '6px', fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.04em' }}>
                    VIDEO VAULT & STREAMS ({videos.length})
                  </span>
                </div>
                <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                    Product Video Gallery
                  </h4>
                  <p style={{ fontSize: '0.84375rem', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 18px 0', flexGrow: 1 }}>
                    Watch self-hosted field vault footage and external YouTube telematics streams, 4G cloud fleet tracking, and live AI driver monitoring prompts.
                  </p>
                  <Link to="/video-gallery" className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                    <span>Open Video Gallery ({videos.length})</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Card 2: Event Gallery */}
              <div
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
                  <img src="/assets/events/event-1.webp" alt="Event Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(7,12,24,0.85)', color: '#38bdf8', padding: '4px 10px', borderRadius: '6px', fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.04em' }}>
                    EVENT GALLERY
                  </span>
                </div>
                <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                    Corporate Event Gallery
                  </h4>
                  <p style={{ fontSize: '0.84375rem', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 18px 0', flexGrow: 1 }}>
                    Preserved historical photographs from the MB Dashcam archive: Auto Expo exhibitions, SRTC depot workshops, and OEM alliances.
                  </p>
                  <Link to="/event-gallery" className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', backgroundColor: '#0f172d', color: '#38bdf8', borderColor: '#1e293b' }}>
                    <span>Browse Event Photos</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Card 3: Photo & Installation Gallery */}
              <div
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
                  <img src="/assets/branding/about-hero-image.png" alt="Photo Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(7,12,24,0.85)', color: '#38bdf8', padding: '4px 10px', borderRadius: '6px', fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.04em' }}>
                    PHOTO GALLERY
                  </span>
                </div>
                <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                    Photo & Installation Gallery
                  </h4>
                  <p style={{ fontSize: '0.84375rem', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 18px 0', flexGrow: 1 }}>
                    Field photographic evidence of coach windshield mountings, concealed wiring conduits, and hardware rig anatomy.
                  </p>
                  <Link to="/photo-gallery" className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', backgroundColor: '#0f172d', color: '#38bdf8', borderColor: '#1e293b' }}>
                    <span>Inspect Installations</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

              <div style={{ textAlign: 'center', marginTop: '36px' }}>
                <Link to="/gallery" className="btn btn-secondary" style={{ backgroundColor: '#0f172d', color: '#38bdf8', borderColor: '#1e293b' }}>
                  <span>Explore Complete Media & Field Vault</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 10: B2B FLEET PROCUREMENT CTA BANNER & QUICK QUOTE
          ========================================================================= */}
      {!b2bCtaSection.disabled && (
        <section className="section" style={{ backgroundColor: '#ffffff', paddingBottom: '96px' }}>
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
                  <a href="/assets/docs/MB-Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline-white btn-lg">
                    <FileText size={16} />
                    <span>{b2bCtaSection.secondaryButtonText}</span>
                  </a>
                </div>
              </div>

              {/* Quick Consultation Form Box */}
              <div className="figma-cta-form-box">
                <h4 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  Request Fleet Quotation
                </h4>
                <p style={{ fontSize: '0.8125rem', color: '#64748b', marginBottom: '16px' }}>
                  Receive customized corporate quotation within 24 hours.
                </p>

                <form onSubmit={(e) => { e.preventDefault(); e.target.reset(); if (onOpenOrder) onOpenOrder(); }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input type="text" aria-label="Your Name or Company" placeholder="Your Name / Company" required className="input-field" style={{ height: '38px', fontSize: '0.8125rem' }} />
                  <input type="tel" aria-label="Mobile Phone Number" placeholder="Mobile Phone Number" required className="input-field" style={{ height: '38px', fontSize: '0.8125rem' }} />
                  <select aria-label="Fleet Size" className="input-field" style={{ height: '38px', fontSize: '0.8125rem' }}>
                    <option>Fleet Size: 1 – 10 Vehicles</option>
                    <option>Fleet Size: 11 – 50 Vehicles</option>
                    <option>Fleet Size: 50+ Enterprise Vehicles</option>
                  </select>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '40px', fontWeight: 700 }}>
                    Get Official Quotation
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
