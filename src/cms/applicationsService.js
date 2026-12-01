import { useState, useEffect } from 'react';
import { safeFetchCmsWithStatus, urlForImage } from './sanityClient';

export const DEFAULT_APPLICATION_CASES = [
  {
    id: 'school-buses',
    slug: 'school-buses',
    title: 'School & Institutional Buses',
    tagline: 'Student Safety & Cabin Oversight',
    icon: 'Bus',
    image: '/assets/products/mb-bus-black-box-smart-gallery-1.jpg',
    imageAlt: 'School & Institutional Buses Camera Setup',
    badge: 'CHILD SAFETY PRIORITY',
    challenges: [
      'Lack of real-time visibility into student boarding, seating, and disembarkation.',
      'High risk of unmonitored driver speeding or route deviations.',
      'Need for tamper-proof storage preventing unauthorized video deletion.'
    ],
    solution:
      'Dual-camera synchronized recording system with wide-angle passenger cabin surveillance, forward roadway documentation, emergency SOS panic button, and 4G GPS live fleet telemetry.',
    recommendedProducts: [
      { name: 'MB Bus Black Box Smart (Dual 1080P)', slug: 'mb-bus-black-box-smart' },
      { name: 'Lockable Tamper-Proof SD Card Enclosure', slug: 'mb-accessories' },
      { name: '10m Threaded GX12 Aviation Cable', slug: 'aviation-cable-10m' }
    ],
    ctaLabel: 'Request Deployment Quote',
    sortOrder: 1
  },
  {
    id: 'public-transport',
    slug: 'public-transport',
    title: 'Public Transport & State Buses',
    tagline: '18-Hour Continuous High-Transit Duty',
    icon: 'Bus',
    image: '/assets/products/mb-bus-black-box-t4-gallery-1.png',
    imageAlt: 'Public Transport & State Buses Black Box',
    badge: 'HEAVY TRANSIT ENDURANCE',
    challenges: [
      'Prolonged duty cycles on rough state highway corridors causing camera mount vibration looseness.',
      'Heavy diesel alternator starter surges up to 36V damaging consumer-grade electronics.',
      'High summer windshield solar heat exceeding 65°C causing lithium battery swelling.'
    ],
    solution:
      'Industrial dual supercapacitor commercial black box with DC 9V–36V dynamic voltage clamping, threaded GX12 screw-lock aviation couplings, and key-locked access.',
    recommendedProducts: [
      { name: 'MB Bus Black Box T4 System', slug: 'mb-bus-black-box-t4' },
      { name: 'AHD 1080P Waterproof Exterior Cameras', slug: 'ahd-1080p-vehicle-cameras' },
      { name: 'High-Endurance 128GB Flash Storage', slug: 'high-speed-memory-card-128gb' }
    ],
    ctaLabel: 'Request Deployment Quote',
    sortOrder: 2
  },
  {
    id: 'trucks-logistics',
    slug: 'trucks-logistics',
    title: 'Heavy Freight Trucks & Logistics Fleets',
    tagline: 'Blind Spot Elimination & Cargo Security',
    icon: 'Truck',
    image: '/assets/products/bus-and-truck-parking-sensors-thumb.jpg',
    imageAlt: 'Heavy Freight Truck Sensors',
    badge: 'LOGISTICS & TRAILER FLEET',
    challenges: [
      'Dangerous blind spots on massive 14-wheeler articulated trailers during lane merges.',
      'Driver fatigue, drowsiness, and distraction during overnight intercity freight transit.',
      'Reversing accidents at unlit warehouse cargo loading bays.'
    ],
    solution:
      'Comprehensive multi-channel recording with ultrasonic proximity radar, IP68 heavy-duty reverse sensors, and real-time AI DMS fatigue detection cameras.',
    recommendedProducts: [
      { name: 'Bus and Truck Parking Sensors (Heavy Duty)', slug: 'bus-and-truck-parking-sensors' },
      { name: 'MB Driver Monitoring System (DMS)', slug: 'mb-black-box-dms' },
      { name: '15m Aviation Extension Harness', slug: 'aviation-cable-15m' }
    ],
    ctaLabel: 'Request Deployment Quote',
    sortOrder: 3
  },
  {
    id: 'driver-monitoring',
    slug: 'driver-monitoring',
    title: 'AI Driver Monitoring & ADAS Safety',
    tagline: 'Edge Neural Vision Incident Prevention',
    icon: 'Activity',
    image: '/assets/products/mb-dms-driver-monitoring-system-3d.png',
    imageAlt: 'AI Driver Monitoring System',
    badge: 'AUTONOMOUS PREVENTION',
    challenges: [
      'Microsleep incidents occurring during 2 AM – 5 AM interstate driving.',
      'Drivers distracted by handheld mobile phone calls or texting while operating.',
      'Lack of proactive pre-collision headway safety distances on dense highways.'
    ],
    solution:
      'Infrared 940nm facial recognition neural processing continuously monitors driver pupils, eyelids, yawns, and distraction, triggering immediate high-decibel voice alerts in-cabin and via cloud CMS.',
    recommendedProducts: [
      { name: 'MB Driver Monitoring System (DMS)', slug: 'mb-black-box-dms' },
      { name: 'ADAS Forward Collision Camera', slug: 'adas-cameras' },
      { name: '7" HD Dashboard Display Stand', slug: '7-display-stand' }
    ],
    ctaLabel: 'Request Deployment Quote',
    sortOrder: 4
  },
  {
    id: 'passenger-cars',
    slug: 'passenger-cars',
    title: 'Commercial & Private Cars / Taxis',
    tagline: 'Compact UHD Evidence & Parking Guard',
    icon: 'Car',
    image: '/assets/products/mb-car-dash-z1-3d.png',
    imageAlt: 'Passenger Car Dash Camera',
    badge: 'URBAN TAXI & PRIVATE FLEETS',
    challenges: [
      'Insurance fraud claims, side-swipes, and hit-and-run traffic disputes without witness video.',
      'Unauthorized overnight vehicle impacts while parked at unattended taxi stands.',
      'High cabin temperatures cracking consumer-grade plastic camera mounts.'
    ],
    solution:
      'Sleek OEM-fit 4K UHD dashcams with Sony Starvis night clarity, automatic collision file locking, Wi-Fi mobile app clip downloads, and 24-hour ACC hardwired parking guard.',
    recommendedProducts: [
      { name: 'MB Car Dashcam Z1 Pro', slug: 'mb-car-dash-z1' },
      { name: 'MB Car Smart Box R6', slug: 'mb-car-smart-box-r6' },
      { name: 'Hardwire Step-Down Parking Kit', slug: 'mb-accessories' }
    ],
    ctaLabel: 'Request Deployment Quote',
    sortOrder: 5
  },
  {
    id: 'two-wheelers',
    slug: 'two-wheelers',
    title: 'Two-Wheelers, Delivery & Patrol Bikes',
    tagline: 'IP67 Submersible Motorcycle Video Black Box',
    icon: 'Bike',
    image: '/assets/products/mb-bike-black-box-smart-3d.png',
    imageAlt: 'Motorcycle Dual Dashcam',
    badge: 'IP67 WEATHERPROOF TWO-WHEELER',
    challenges: [
      'Exposure to torrential monsoon rains, muddy road spray, and high-pressure washes.',
      'Intense continuous engine and handlebar vibrations degrading normal optical mounts.',
      'Last-mile delivery riders and traffic patrol incidents lacking clear video protection.'
    ],
    solution:
      'IP67 weatherproof sealed front and rear 1080P lenses directly powered from the motorcycle ignition battery with solid-state vibration damping.',
    recommendedProducts: [
      { name: 'MB Bike Black Box Smart (Dual Lens)', slug: 'mb-bike-black-box-smart' },
      { name: 'High-Speed MicroSD 64GB', slug: 'high-speed-memory-card-64gb' }
    ],
    ctaLabel: 'Request Deployment Quote',
    sortOrder: 6
  }
];

export const APPLICATIONS_QUERY = `
  *[_type == "applicationCase" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt asc) {
    _id,
    title,
    "slug": slug.current,
    tagline,
    badge,
    icon,
    image,
    challenges,
    solution,
    ctaLabel,
    sortOrder,
    published,
    "recommendedProducts": recommendedProducts[]->{
      _id,
      name,
      "slug": slug.current
    }
  }
`;

export function normalizeApplicationCase(doc, idx = 0) {
  if (!doc || typeof doc !== 'object') return null;
  if (doc.published === false) return null;
  const title = typeof doc.title === 'string' ? doc.title.trim() : '';
  if (!title) return null;

  const slug =
    (typeof doc.slug === 'string' && doc.slug.trim()) ||
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return {
    id: slug || doc._id || `app-${idx}`,
    slug,
    title,
    tagline: (doc.tagline || '').trim(),
    badge: (doc.badge || '').trim(),
    icon: (doc.icon || 'Bus').trim(),
    image: urlForImage(doc.image) || '/assets/branding/about-hero-image.png',
    imageAlt: (typeof doc.image?.alt === 'string' && doc.image.alt.trim()) || title,
    challenges: Array.isArray(doc.challenges)
      ? doc.challenges.map((c) => (typeof c === 'string' ? c.trim() : '')).filter(Boolean)
      : [],
    solution: (doc.solution || '').trim(),
    recommendedProducts: Array.isArray(doc.recommendedProducts)
      ? doc.recommendedProducts
          .filter((p) => p && (p.name || p.title) && p.slug)
          .map((p) => ({
            name: (p.name || p.title || '').trim(),
            slug: String(p.slug).trim()
          }))
      : [],
    ctaLabel: (doc.ctaLabel || 'Request Deployment Quote').trim(),
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

let inFlightPromise = null;
let cachedResult = null;
let cachedAt = 0;
const CACHE_TTL_MS = 10000;

export function clearApplicationsCache() {
  cachedResult = null;
  cachedAt = 0;
  inFlightPromise = null;
}

if (typeof window !== 'undefined') {
  window.addEventListener('mb-preview-changed', clearApplicationsCache);
}

export async function fetchApplicationsFromCms({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedResult && now - cachedAt < CACHE_TTL_MS) {
    return cachedResult;
  }
  if (!forceRefresh && inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    try {
      const res = await safeFetchCmsWithStatus(APPLICATIONS_QUERY, {}, [], { resource: 'applications' });
      const normalized = Array.isArray(res.data)
        ? res.data.map((doc, idx) => normalizeApplicationCase(doc, idx)).filter(Boolean)
        : [];

      const result = {
        applications: res.ok ? normalized : normalized.length > 0 ? normalized : DEFAULT_APPLICATION_CASES,
        cmsActive: Boolean(res.ok)
      };

      cachedResult = result;
      cachedAt = Date.now();
      return result;
    } catch {
      const fallback = {
        applications: DEFAULT_APPLICATION_CASES,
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

export function useApplicationsContent() {
  const [state, setState] = useState(() => ({
    applications: cachedResult?.applications || DEFAULT_APPLICATION_CASES,
    cmsActive: Boolean(cachedResult?.cmsActive),
    loading: !cachedResult
  }));

  useEffect(() => {
    let active = true;
    const load = (forceRefresh = false) => {
      fetchApplicationsFromCms({ forceRefresh }).then((res) => {
        if (!active) return;
        setState({
          applications: res.applications,
          cmsActive: res.cmsActive,
          loading: false
        });
      });
    };
    load(false);

    const onPreview = () => {
      clearApplicationsCache();
      load(true);
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('mb-preview-changed', onPreview);
    }
    return () => {
      active = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('mb-preview-changed', onPreview);
      }
    };
  }, []);

  return state;
}
