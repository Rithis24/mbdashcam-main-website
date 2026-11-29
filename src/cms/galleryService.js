import { useState, useEffect } from 'react';
import { safeFetchCmsWithStatus, urlForImage } from './sanityClient';

export const PHOTO_GALLERY_CATEGORY_LABELS = {
  bus: 'Bus & Coach Installation',
  dms: 'AI Safety & DMS Fitment',
  sensors: 'Sensors & Chassis Fitment',
  hardware: 'Hardware Rig Anatomy',
  bike: 'Motorcycle Fleet Fitment'
};

export const PHOTO_GALLERY_FILTER_TABS = [
  { id: 'all', label: 'All Fitments' },
  { id: 'bus', label: 'Bus & Coach' },
  { id: 'dms', label: 'AI DMS & ADAS' },
  { id: 'sensors', label: 'Radar & Sensors' },
  { id: 'hardware', label: 'Hardware Anatomy' },
  { id: 'bike', label: 'Motorcycles' }
];

export const DEFAULT_PHOTO_GALLERY = [
  {
    id: 'photo-1',
    title: 'Intercity Luxury Coach Windshield Dual-Lens Mount',
    category: 'bus',
    categoryLabel: 'Bus & Coach Installation',
    src: '/assets/products/mb-bus-black-box-smart-3d.png',
    image: '/assets/products/mb-bus-black-box-smart-3d.png',
    alt: 'Intercity Luxury Coach Windshield Dual-Lens Mount',
    desc: 'Concealed aviation cabling and lockable anti-tamper bracket installed cleanly behind central rear-view mirror on Volvo B11R chassis.',
    specs: ['Concealed roofline wire routing', 'Anti-tamper Allen screw locking bracket', 'Zero driver vision obstruction'],
    eventOrProject: 'Coach Assembly',
    date: '',
    featured: true
  },
  {
    id: 'photo-2',
    title: 'Driver Fatigue DMS Optical Sensor A-Pillar Alignment',
    category: 'dms',
    categoryLabel: 'AI Safety & DMS Fitment',
    src: '/assets/products/mb-dms-driver-monitoring-system-3d.png',
    image: '/assets/products/mb-dms-driver-monitoring-system-3d.png',
    alt: 'Driver Fatigue DMS Optical Sensor A-Pillar Alignment',
    desc: 'A-pillar mounting angle calibrated for unobstructed eye blink and micro-sleep tracking even with reflective eyeglasses or sunglasses.',
    specs: ['Direct driver eye-level optical axis', 'Infrared illumination unaffected by darkness', 'Vibration-damped swivel mount'],
    eventOrProject: 'AI Safety Fitment',
    date: '',
    featured: true
  },
  {
    id: 'photo-3',
    title: 'Commercial Heavy-Duty Reverse Radar IP68 Weather-Sealed Sensor',
    category: 'sensors',
    categoryLabel: 'Sensors & Chassis Fitment',
    src: '/assets/products/mb-parking-sensor-3d.png',
    image: '/assets/products/mb-parking-sensor-3d.png',
    alt: 'Commercial Heavy-Duty Reverse Radar IP68 Weather-Sealed Sensor',
    desc: 'Chassis rear bumper placement with threaded locking metal couplings enduring road grit, mud, and continuous high-pressure water washes.',
    specs: ['IP68 water immersion seal', 'Threaded metal aviation couplings', 'Dynamic 0.3m–2.5m obstacle detection'],
    eventOrProject: 'Chassis Integration',
    date: '',
    featured: false
  },
  {
    id: 'photo-4',
    title: 'Forward-Facing ADAS High-Definition Optics Module',
    category: 'dms',
    categoryLabel: 'AI Safety & ADAS Fitment',
    src: '/assets/products/adas-cameras-3d.png',
    image: '/assets/products/adas-cameras-3d.png',
    alt: 'Forward-Facing ADAS High-Definition Optics Module',
    desc: 'High-mount optical module tracking highway headway distance and unintentional lane departure drift on heavy commercial tractors.',
    specs: ['Optical headway calibration', 'Multi-lane trajectory tracking', 'Direct aviation coupling to MDVR'],
    eventOrProject: 'Optical Telematics',
    date: '',
    featured: false
  },
  {
    id: 'photo-5',
    title: 'Bus Black Box Smart Dual 1080P Core Architecture Anatomy',
    category: 'hardware',
    categoryLabel: 'Hardware Rig Anatomy',
    src: '/assets/products/mb-bus-black-box-1-3d.png',
    image: '/assets/products/mb-bus-black-box-1-3d.png',
    alt: 'Bus Black Box Smart Dual 1080P Core Architecture Anatomy',
    desc: 'Internal supercapacitor layout and DC 9V–36V surge suppression circuits housed inside rugged heat-dissipating metal casing.',
    specs: ['Dual 75°C rated supercapacitors', 'Transient voltage clamping diodes', 'Heavy gauge automotive motherboard'],
    eventOrProject: 'Hardware Rig',
    date: '',
    featured: false
  },
  {
    id: 'photo-6',
    title: 'Multi-Angle Passenger Cabin Safety & Gangway Oversight',
    category: 'bus',
    categoryLabel: 'Bus & Coach Installation',
    src: '/assets/products/ahd-1080p-vehicle-cameras-3d.png',
    image: '/assets/products/ahd-1080p-vehicle-cameras-3d.png',
    alt: 'Multi-Angle Passenger Cabin Safety & Gangway Oversight',
    desc: 'Interior wide-angle panoramic view covering student seating, gangway aisles, and front passenger boarding doors on school bus fleet.',
    specs: ['140° wide field of view', 'Infrared night passenger coverage', 'Microphone audio synchronization'],
    eventOrProject: 'Passenger Transit',
    date: '',
    featured: false
  },
  {
    id: 'photo-7',
    title: 'Two-Wheeler Delivery Fleet Dual Camera Motorcycle Mounting',
    category: 'bike',
    categoryLabel: 'Motorcycle Fleet Fitment',
    src: '/assets/products/mb-bike-black-box-smart-3d.png',
    image: '/assets/products/mb-bike-black-box-smart-3d.png',
    alt: 'Two-Wheeler Delivery Fleet Dual Camera Motorcycle Mounting',
    desc: 'IP67 submersible front and rear camera brackets fitted to delivery motorbike handlebars and rear license tail cowl.',
    specs: ['IP67 fully waterproof optics', 'Hardwired ignition auto start-stop', 'Vibration-isolated clamp fixtures'],
    eventOrProject: 'Two-Wheeler Logistics',
    date: '',
    featured: false
  },
  {
    id: 'photo-8',
    title: 'Heavy Freight Trailer 4-Channel Synchronized Hub',
    category: 'hardware',
    categoryLabel: 'Hardware Rig Anatomy',
    src: '/assets/products/mb-bus-black-box-t4-3d.png',
    image: '/assets/products/mb-bus-black-box-t4-3d.png',
    alt: 'Heavy Freight Trailer 4-Channel Synchronized Hub',
    desc: '4-channel MDVR synchronizing front roadway, driver cabin, left blind spot, and rear trailer reversing camera feeds.',
    specs: ['4-channel GX12 aviation inputs', 'Key-locked SD memory card door', 'GPS NavIC telematics module'],
    eventOrProject: 'Logistics Fleet',
    date: '',
    featured: true
  }
];

export const DEFAULT_EVENT_GALLERY = [
  {
    id: 'event-1',
    num: '01',
    title: 'Auto Expo Pavilion & Commercial Vehicle Technology Showcase',
    date: 'Corporate Exhibition',
    category: 'Industry Exhibition',
    badge: 'TECH EXPO',
    src: '/assets/events/event-1.webp',
    image: '/assets/events/event-1.webp',
    gallery: [{ url: '/assets/events/event-1.webp', caption: 'Auto Expo Pavilion Showcase' }],
    location: 'National Automotive Exhibition Pavilion',
    desc: 'Official MB Automotives India corporate booth presenting our dual-lens bus black boxes, AI DMS driver monitoring systems, and reversing radar sensors to commercial fleet managers and state transport delegates.',
    highlights: [
      'Live hardware unboxing and benchmark demonstrations',
      'Direct consultation with transport federation delegates',
      'Introduction of dual supercapacitor commercial architectures'
    ],
    featured: true
  },
  {
    id: 'event-2',
    num: '02',
    title: 'State Road Transport Corporation Technical Training Summit',
    date: 'Engineering Depot Workshop',
    category: 'Depot Training',
    badge: 'DEPOT CERTIFICATION',
    src: '/assets/events/event-2.webp',
    image: '/assets/events/event-2.webp',
    gallery: [{ url: '/assets/events/event-2.webp', caption: 'SRTC Engineering Depot Workshop' }],
    location: 'Regional State Transport Engineering Depot',
    desc: 'Hands-on technical orientation and training for depot automotive engineers, focusing on threaded GX12 aviation wiring routing, tamper-proof memory bay key operations, and electrical surge isolation.',
    highlights: [
      'Hands-on field wiring certification for fleet electricians',
      'Depot-level preventive maintenance workflows',
      'Standardized 4G cloud telematics setup walkthroughs'
    ],
    featured: true
  },
  {
    id: 'event-3',
    num: '03',
    title: 'Commercial Coach Builders Alliance & Fleet Safety Stakeholder Forum',
    date: 'OEM Assembly Alliance',
    category: 'OEM Conference',
    badge: 'OEM ALLIANCE',
    src: '/assets/events/event-3.webp',
    image: '/assets/events/event-3.webp',
    gallery: [{ url: '/assets/events/event-3.webp', caption: 'Coach Builders Alliance Forum' }],
    location: 'Coach & Bus Body Manufacturing Hub',
    desc: 'Strategic consultation with commercial coach builders and chassis integrators regarding factory-fitted pre-wired dashcam provisions, compliance with national school bus safety mandates, and IS 16833 specifications.',
    highlights: [
      'OEM pre-delivery dashcam installation guidelines',
      'School bus passenger safety standard alignment',
      'Rugged metal mounting bracket compatibility tests'
    ],
    featured: true
  }
];

export const PHOTO_GALLERY_QUERY = `
  *[_type == "photoGalleryItem" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
    _id,
    title,
    category,
    categoryLabel,
    image,
    description,
    specs,
    eventOrProject,
    date,
    sortOrder,
    featured,
    published
  }
`;

export const CORPORATE_EVENTS_QUERY = `
  *[_type == "corporateEvent" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
    _id,
    title,
    badge,
    category,
    date,
    location,
    coverImage,
    gallery,
    description,
    highlights,
    sortOrder,
    featured,
    published
  }
`;

function textOrFallback(value, fallback = '') {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

export function normalizePhotoGalleryItem(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;

  const src = urlForImage(raw.image) || textOrFallback(raw.src) || textOrFallback(raw.image);
  const title = textOrFallback(raw.title);
  if (!src || !title) return null;

  const category = textOrFallback(raw.category, 'bus');
  const categoryLabel =
    textOrFallback(raw.categoryLabel) ||
    PHOTO_GALLERY_CATEGORY_LABELS[category] ||
    'Commercial Fitment';

  return {
    id: raw._id || raw.id || `photo-cms-${index + 1}`,
    title,
    category,
    categoryLabel,
    src,
    image: src,
    alt: textOrFallback(raw.image?.alt, title),
    desc: textOrFallback(raw.description) || textOrFallback(raw.desc),
    specs: Array.isArray(raw.specs) ? raw.specs.filter((s) => typeof s === 'string' && s.trim()) : [],
    eventOrProject: textOrFallback(raw.eventOrProject),
    date: textOrFallback(raw.date),
    featured: Boolean(raw.featured)
  };
}

export function normalizeCorporateEvent(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;

  const coverUrl = urlForImage(raw.coverImage) || textOrFallback(raw.src) || textOrFallback(raw.image);
  const title = textOrFallback(raw.title);
  if (!coverUrl || !title) return null;

  const extraImages = Array.isArray(raw.gallery)
    ? raw.gallery
        .map((img) => {
          const url = urlForImage(img) || textOrFallback(img?.url);
          return url ? { url, caption: textOrFallback(img?.caption, title) } : null;
        })
        .filter(Boolean)
    : [];

  const galleryImages = [{ url: coverUrl, caption: textOrFallback(raw.coverImage?.alt, title) }];
  extraImages.forEach((entry) => {
    if (!galleryImages.some((existing) => existing.url === entry.url)) {
      galleryImages.push(entry);
    }
  });

  const num = textOrFallback(raw.num) || String(index + 1).padStart(2, '0');

  return {
    id: raw._id || raw.id || `event-cms-${index + 1}`,
    num,
    title,
    date: textOrFallback(raw.date, 'Corporate Milestone'),
    category: textOrFallback(raw.category, textOrFallback(raw.badge, 'Corporate Event')),
    badge: textOrFallback(raw.badge, 'CORPORATE EVENT'),
    src: coverUrl,
    image: coverUrl,
    gallery: galleryImages,
    location: textOrFallback(raw.location, 'India'),
    desc: textOrFallback(raw.description) || textOrFallback(raw.desc),
    highlights: Array.isArray(raw.highlights)
      ? raw.highlights.filter((h) => typeof h === 'string' && h.trim())
      : [],
    featured: Boolean(raw.featured)
  };
}

const CACHE_TTL_MS = 10000;
let cachedResult = null;
let cachedAt = 0;
let inFlightPromise = null;

export function clearGalleryCache() {
  cachedResult = null;
  cachedAt = 0;
  inFlightPromise = null;
}

if (typeof window !== 'undefined') {
  window.addEventListener('mb-preview-changed', clearGalleryCache);
}

export async function fetchGalleryContent({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedResult && now - cachedAt < CACHE_TTL_MS) {
    return cachedResult;
  }
  if (!forceRefresh && inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    try {
      const [photosRes, eventsRes] = await Promise.all([
        safeFetchCmsWithStatus(PHOTO_GALLERY_QUERY, {}, [], { resource: 'photoGallery' }),
        safeFetchCmsWithStatus(CORPORATE_EVENTS_QUERY, {}, [], { resource: 'corporateEvents' })
      ]);

      const rawPhotos = photosRes.data;
      const rawEvents = eventsRes.data;

      const normalizedPhotos = Array.isArray(rawPhotos)
        ? rawPhotos.map((item, idx) => normalizePhotoGalleryItem(item, idx)).filter(Boolean)
        : [];
      const normalizedEvents = Array.isArray(rawEvents)
        ? rawEvents.map((item, idx) => normalizeCorporateEvent(item, idx)).filter(Boolean)
        : [];

      const cmsActive = Boolean(photosRes.ok || eventsRes.ok);
      const strictPhotos = cmsActive && photosRes.ok;
      const strictEvents = cmsActive && eventsRes.ok;

      const result = {
        photos: strictPhotos ? normalizedPhotos : normalizedPhotos.length > 0 ? normalizedPhotos : DEFAULT_PHOTO_GALLERY,
        events: strictEvents ? normalizedEvents : normalizedEvents.length > 0 ? normalizedEvents : DEFAULT_EVENT_GALLERY,
        isPhotosFromCms: strictPhotos || normalizedPhotos.length > 0,
        isEventsFromCms: strictEvents || normalizedEvents.length > 0,
        cmsActive
      };

      cachedResult = result;
      cachedAt = Date.now();
      return result;
    } catch {
      const fallback = {
        photos: DEFAULT_PHOTO_GALLERY,
        events: DEFAULT_EVENT_GALLERY,
        isPhotosFromCms: false,
        isEventsFromCms: false,
        cmsActive: false
      };
      cachedResult = fallback;
      cachedAt = Date.now();
      return fallback;
    } finally {
      inFlightPromise = null;
    }
  })();

  return inFlightPromise;
}

export function useGalleryContent() {
  const [state, setState] = useState(() => ({
    photos: cachedResult?.photos || DEFAULT_PHOTO_GALLERY,
    events: cachedResult?.events || DEFAULT_EVENT_GALLERY,
    loading: !cachedResult,
    isPhotosFromCms: Boolean(cachedResult?.isPhotosFromCms),
    isEventsFromCms: Boolean(cachedResult?.isEventsFromCms),
    cmsActive: Boolean(cachedResult?.cmsActive)
  }));

  useEffect(() => {
    let active = true;

    const load = (forceRefresh = false) => {
      fetchGalleryContent({ forceRefresh }).then((data) => {
        if (!active) return;
        setState({
          ...data,
          loading: false
        });
      });
    };

    load(false);

    const handlePreviewChange = () => {
      clearGalleryCache();
      load(true);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mb-preview-changed', handlePreviewChange);
    }

    return () => {
      active = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('mb-preview-changed', handlePreviewChange);
      }
    };
  }, []);

  return state;
}
