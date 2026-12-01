import { useState, useEffect } from 'react';
import { safeFetchCmsWithStatus, urlForImage } from './sanityClient';

export const DEFAULT_DOWNLOAD_DOCUMENTS = [
  {
    id: 'doc-master-catalogue',
    title: 'MB Automotives Master Product Catalogue',
    category: 'catalogue',
    badge: 'OFFICIAL MASTER CATALOGUE • PDF',
    badgeColor: '#0284c7',
    format: 'PDF',
    fileSize: 'High-Resolution',
    fileUrl: '/assets/docs/MB-Catalogue.pdf',
    desc: 'Complete commercial hardware guide covering all 26 commercial dashcams, dual-lens bus black boxes, ultrasonic reverse sensors, and aviation cables.',
    highlights: [
      'Complete DC 9V–36V electrical wiring diagrams & pinouts',
      'Camera lens optical FOVs and night vision specs',
      'Vibration damping specifications and mounting dimensions'
    ]
  },
  {
    id: 'doc-corporate-booklet',
    title: 'MB Automotives Corporate Profile & Technical Dossier',
    category: 'booklet',
    badge: 'CORPORATE PROFILE • PDF',
    badgeColor: '#f59e0b',
    format: 'PDF',
    fileSize: 'Multi-Page Booklet',
    fileUrl: '/assets/docs/MB-Automotives-India-Booklet.pdf',
    desc: 'Official company profile of MB Automotives India (A Unit of MetroBasket). Details our operating history since 2019, Nilgiris & Chennai facilities, and QA methodologies.',
    highlights: [
      'Corporate history and domestic manufacturing capabilities',
      'Summary of ISO 9001:2015 and BIS IS 616 compliance',
      'Pan-India fleet maintenance and warranty service protocols'
    ]
  },
  {
    id: 'doc-msme-udyam',
    title: 'Govt. of India MSME Udyam Statutory Registration',
    category: 'certificate',
    badge: 'STATUTORY REGISTRATION • CERTIFIED',
    badgeColor: '#10b981',
    format: 'JPG / HD',
    fileSize: 'Official Record',
    fileUrl: '/assets/docs/Udyam-MSME-Certificate.jpg',
    desc: 'Ministry of MSME statutory registration certificate affirming domestic manufacturing under NIC 2651 & 2930 for automotive video recorders and telematics.',
    highlights: [
      'Registration Number: UDYAM-TN-22-0008892',
      'Classified under Micro Enterprise Manufacturing',
      'Direct GeM public fleet procurement homologation'
    ]
  },
  {
    id: 'doc-zed-certificate',
    title: 'MSME Sustainable (ZED) Bronze Quality Certification',
    category: 'certificate',
    badge: 'ZED QUALITY ACCREDITATION • CERTIFIED',
    badgeColor: '#06b6d4',
    format: 'JPG / HD',
    fileSize: 'Government Audit',
    fileUrl: '/assets/certificates/zed-msme-certificate.jpg',
    desc: 'National ZED accreditation affirming zero manufacturing defects, environmental waste minimization, and verified quality management in telematics hardware.',
    highlights: [
      'Certificate: ZED-MSME-BRONZE-84729',
      'Continuous component-level burn-in screening',
      'Standardized 24-hour heat and vibration stress audit'
    ]
  }
];

export const DEFAULT_VIDEO_GALLERY = [
  {
    id: 1,
    type: 'local',
    title: 'Bus Camera System Unboxing & Hardware Overview',
    category: 'Product Demonstration',
    filterCategory: 'bus',
    duration: '36 Seconds',
    badge: 'HARDWARE UNBOXING',
    streamType: 'Self-Hosted Vault',
    resolution: '1080P Full HD',
    poster: '/assets/videos/truck-camera-poster.jpg',
    src: '/assets/videos/product-demo-1.mp4',
    route: 'Depot Inspection & Hardware Unboxing',
    desc: 'An authentic bench-test unboxing showing the complete dual-camera bus surveillance system: high-contrast 7-inch dashboard monitor, rugged front and cabin camera lenses, threaded aviation lock cables, and automotive fuse harness.',
    keyPoints: [
      'High-contrast 7-inch commercial IPS dashboard monitor',
      'Dual road-facing and interior cabin night-vision cameras',
      'Threaded GX12 4-pin aviation screw couplings',
      'DC 9V–36V heavy diesel vehicle power adapter'
    ]
  },
  {
    id: 2,
    type: 'local',
    title: 'AI Driver Monitoring System (DMS) Active In-Cabin Prompts',
    category: 'AI Safety & DMS',
    filterCategory: 'dms',
    duration: '29 Seconds',
    badge: 'AI DMS PROMPTS',
    streamType: 'Self-Hosted Vault',
    resolution: 'Edge Neural Vision',
    poster: '/assets/videos/driver-monitoring-poster.jpg',
    src: '/assets/videos/product-demo-2.mp4',
    route: 'In-Cabin Real-Time Testing',
    desc: 'Live edge neural processing demonstration highlighting prompt audible voice alerts for hazardous driver behaviors: eye fatigue, head nod drowsiness, smartphone distractions, and obstructed camera lens.',
    keyPoints: [
      'Sub-second drowsiness and eyelid micro-sleep detection',
      'Audible high-decibel spoken alerts in cabin',
      'Night-vision infrared sensor unaffected by dark cabins or sunglasses',
      'Seamless event logging to commercial MDVR hub'
    ]
  },
  {
    id: 3,
    type: 'external',
    title: 'MB Bus Black Box Smart — 4G Live Telematics & Cloud CMS Field Stream',
    category: 'Bus & Fleet Telematics',
    filterCategory: 'bus',
    duration: '3:45 Min',
    badge: '4G CLOUD TELEMATICS',
    streamType: 'YouTube Stream',
    resolution: '1080P 60FPS Stream',
    poster: '/assets/branding/hero-windshield-cockpit.jpg',
    embedUrl: 'https://www.youtube-nocookie.com/embed/5qap5aO4i9A',
    externalUrl: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
    route: 'Intercity Bus Fleet Live GPS & Web CMS Stream',
    desc: 'Real-time cloud CMS streaming demonstration showing live multi-channel bus video streaming over 4G LTE, dual TF card mirroring, and automated remote alert triggers for geofencing and overspeeding.',
    keyPoints: [
      'Real-time 4G LTE cellular streaming to centralized web dispatch CMS',
      'Synchronized GPS vehicle tracking and breadcrumb speed telemetry',
      'Remote snapshot capture and live driver intercom callout',
      'DC 9V–36V surge-proof automotive power filtering'
    ]
  },
  {
    id: 4,
    type: 'external',
    title: 'MB AI DMS & Forward ADAS Dual-Sensor Commercial Vehicle Test',
    category: 'AI Safety & DMS',
    filterCategory: 'dms',
    duration: '4:12 Min',
    badge: 'AI ADAS & DMS TEST',
    streamType: 'YouTube Stream',
    resolution: 'AI Neural 1080P',
    poster: '/assets/products/mb-dms-driver-monitoring-system-gallery-1.jpg',
    embedUrl: 'https://www.youtube-nocookie.com/embed/7hPq2V_2Wb0',
    externalUrl: 'https://www.youtube.com/watch?v=7hPq2V_2Wb0',
    route: 'Dual-Channel Active Cabin Road Safety Test',
    desc: 'Synchronized forward road collision warning (FCW) alongside real-time driver fatigue telemetry. Edge AI neural computer vision evaluates following distance, lane departure, and driver eye gaze simultaneously.',
    keyPoints: [
      'Forward Collision Warning (FCW) & Lane Departure (LDW)',
      'Simultaneous driver pupil dilation and head angle tracking',
      'Immediate voice caution prompts in under 350ms',
      'Tamper-proof encrypted MP4 incident black-box clip archiving'
    ]
  },
  {
    id: 5,
    type: 'local',
    title: 'Dual 1080P Commercial Bus Road & Cabin Sync Highway Drive',
    category: 'Highway Endurance',
    filterCategory: 'bus',
    duration: '4:20 Minutes',
    badge: 'DUAL 1080P RECORDING',
    streamType: 'Self-Hosted Vault',
    resolution: '1080P 30FPS Dual',
    poster: '/assets/hero/hero-bus-surveillance-highway.jpg',
    src: '/assets/videos/product-demo-1.mp4',
    route: 'Bangalore – Salem NH44 Highway Route',
    desc: 'Simultaneous forward roadway view and interior passenger cabin monitoring under active heavy highway transit conditions with zero frame drops, wide dynamic range headlight glare compensation, and supercapacitor reliability.',
    keyPoints: [
      'Dual-channel synchronized audio & video timestamping',
      '75°C solar-baked windshield supercapacitor endurance',
      'Starlight low-noise sensor capturing highway license plates',
      'Continuous loop recording with zero footage gaps'
    ]
  },
  {
    id: 6,
    type: 'external',
    title: 'MB Bike Black Box Smart — Monsoon IP67 Waterproof & High Vibration Road Test',
    category: 'Two-Wheeler Dashcam',
    filterCategory: 'other',
    duration: '2:15 Min',
    badge: 'IP67 MONSOON TEST',
    streamType: 'YouTube Stream',
    resolution: 'Dual 1080P 30FPS',
    poster: '/assets/products/mb-bike-black-box-smart-thumb.png',
    embedUrl: 'https://www.youtube-nocookie.com/embed/fJ9rUzIMcZQ',
    externalUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    route: 'Two-Wheeler Urban Delivery Monsoon Trial',
    desc: 'Rigorous field test of the front and rear IP67 waterproof cameras under torrential rain, high engine vibration damping, and emergency G-sensor incident file locking for commercial delivery motorcycles.',
    keyPoints: [
      'Complete IP67 lens sealing against high-pressure water and road mud',
      'Solid-state vibration dampening for motorcycle handlebar mount',
      'Automatic ignition-linked engine on/off recording triggers',
      'Dual wide-angle 140° lenses covering blind spots'
    ]
  },
  {
    id: 7,
    type: 'local',
    title: 'Ultrasonic Blind Spot Radar Escalating Buzzer & Reversing Test',
    category: 'Proximity Radar',
    filterCategory: 'other',
    duration: '2:45 Minutes',
    badge: 'PROXIMITY RADAR',
    streamType: 'Self-Hosted Vault',
    resolution: '0.3m–2.5m Radar Range',
    poster: '/assets/products/mb-parking-sensor-gallery-1.png',
    src: '/assets/videos/product-demo-2.mp4',
    route: 'Commercial Freight Trailer Loading Dock',
    desc: 'Graduated distance audible alerts and digital LED metric readout assisting heavy trailer reversing in tight warehouse bays, eliminating dangerous blind spots.',
    keyPoints: [
      'IP68 waterproof ultrasonic transducers impervious to road grit',
      'Real-time metric LED cabin distance readout',
      'Multi-stage audible frequency buzzer warning',
      'Instant activation on reverse gear engagement'
    ]
  },
  {
    id: 8,
    type: 'external',
    title: 'MB Commercial Reversing Radar — Warehouse Bay Blind Spot Docking Test',
    category: 'Ultrasonic Radar',
    filterCategory: 'other',
    duration: '1:58 Min',
    badge: 'BLIND SPOT DOCKING',
    streamType: 'YouTube Stream',
    resolution: '0.3m–2.5m Radar Range',
    poster: '/assets/products/mb-parking-sensor-thumb.png',
    embedUrl: 'https://www.youtube-nocookie.com/embed/0T3649xYyoc',
    externalUrl: 'https://www.youtube.com/watch?v=0T3649xYyoc',
    route: 'Freight Trailer Loading Dock Bay',
    desc: 'Field demonstration showing ultrasonic reversing radar sensors installed on heavy cargo trailers, with graduated audible buzzer frequency and digital cabin distance readout for zero-incident docking.',
    keyPoints: [
      'Heavy-gauge metal sensor brackets for bumper mounting',
      'Instant obstacle acquisition speed < 50ms',
      'Reverse gear auto-trigger without manual switchgear',
      'Audible buzzer audible up to 90dB in noisy depot yards'
    ]
  }
];

export const DEFAULT_GALLERY_PLAYLIST = [
  {
    id: 1,
    type: 'local',
    title: 'Dual 1080P Commercial Bus Road & Cabin Sync',
    route: 'Bangalore – Salem NH44 Highway Route',
    badge: 'DUAL 1080P RECORDING',
    duration: '4:20 Min',
    src: '/assets/videos/product-demo-1.mp4',
    poster: '/assets/branding/about-hero-image.png',
    desc: 'Simultaneous forward roadway view and interior passenger cabin monitoring under active heavy highway transit conditions with zero frame drops.'
  },
  {
    id: 2,
    type: 'local',
    title: 'AI Driver Monitoring System (DMS) Fatigue Detection',
    route: 'Night Highway Intercity Luxury Coach',
    badge: 'AI DMS ALARM',
    duration: '3:15 Min',
    src: '/assets/videos/product-demo-2.mp4',
    poster: '/assets/products/mb-dms-driver-monitoring-system-gallery-1.jpg',
    desc: 'Real-time eye closure, head-nod, and distraction detection triggering instant high-decibel in-cabin voice warnings on unlit highway routes.'
  },
  {
    id: 3,
    type: 'local',
    title: 'Ultrasonic Blind Spot Radar Escalating Buzzer Test',
    route: 'Heavy Freight Trailer Loading Dock',
    badge: 'PROXIMITY RADAR',
    duration: '2:45 Min',
    src: '/assets/videos/product-demo-1.mp4',
    poster: '/assets/products/mb-parking-sensor-gallery-1.png',
    desc: 'Graduated distance audible alerts and digital LED metric readout assisting heavy trailer reversing in tight warehouse bays.'
  },
  {
    id: 4,
    type: 'local',
    title: 'Heavy Monsoon Rain Night Vision Optical Test',
    route: 'Western Ghats Wet Asphalt Incline',
    badge: 'STARLIGHT OPTICS',
    duration: '3:50 Min',
    src: '/assets/videos/product-demo-2.mp4',
    poster: '/assets/products/mb-bus-black-box-smart-gallery-1.jpg',
    desc: 'F/1.8 wide aperture starlight optical sensor capturing clear lane markings and vehicle numbers through heavy wiper sweeps and road spray.'
  }
];

export const DEFAULT_SHOWCASE_VIDEOS = [
  {
    id: 1,
    type: 'local',
    title: 'Commercial Bus Dual-Channel Black Box Demonstration',
    src: '/assets/videos/product-demo-1.mp4',
    poster: '/assets/branding/about-hero-image.png',
    badge: 'Dual 1080P In-Cabin & Road Recording',
    desc: 'Simultaneous forward roadway traffic recording alongside interior passenger cabin observation.'
  },
  {
    id: 2,
    type: 'local',
    title: 'AI Driver Monitoring & Collision Avoidance Demonstration',
    src: '/assets/videos/product-demo-2.mp4',
    poster: '/assets/products/mb-dms-driver-monitoring-system-gallery-1.jpg',
    badge: 'AI DMS & ADAS Alerts',
    desc: 'Real-time facial fatigue alerts, drowsiness warnings, and active forward collision prevention on highway routes.'
  }
];

export const DEFAULT_FAQ_ITEMS = [
  {
    id: 1,
    category: 'power',
    question: 'Why does MB Automotives use Supercapacitors instead of Lithium Batteries?',
    answer:
      'Standard lithium batteries frequently overheat, swell, and pose severe thermal fire hazards when exposed to prolonged Indian summer solar baking on commercial windshields (which regularly exceeds 65°C to 70°C). MB Automotives uses automotive-grade dual supercapacitors rated from -20°C to +75°C continuous soak. Supercapacitors provide millions of charge-discharge cycles, zero swell risk, and sufficient reserve power to safely save the final incident file when vehicle ignition turns off.'
  },
  {
    id: 2,
    category: 'power',
    question: 'How does DC 9V–36V dynamic voltage clamping protect against heavy diesel alternators?',
    answer:
      'Commercial 24V bus and truck electrical systems frequently generate extreme inductive voltage kickback spikes (transient overvoltages exceeding 50V) during diesel starter motor turnover. MB Automotives commercial hardware features built-in industrial TVS diode suppression and step-down power conversion that safely clamps surges up to 36V DC, preventing circuit board blowout and ensuring uninterrupted continuous recording.'
  },
  {
    id: 3,
    category: 'hardware',
    question: 'What are threaded GX12 aviation connectors and why are they required on buses?',
    answer:
      'Consumer dashcams use standard USB or 3.5mm push-fit plugs that easily shake loose on rough Indian highways, causing fatal power drops or video flickering. Our commercial bus black boxes and truck cameras use heavy-duty GX12 4-pin metal couplings with knurled screw-locking threads. Once tightened, they cannot be disconnected by transit vibration, chassis flex, or accidental passenger contact.'
  },
  {
    id: 4,
    category: 'dms-adas',
    question: 'How do the AI Driver Monitoring System (DMS) cameras operate at night?',
    answer:
      'The MB DMS camera uses a 940nm invisible infrared illuminator combined with a dedicated neural computer vision processing unit. Even in completely pitch-dark bus cabins without interior lighting, the system accurately tracks the driver’s facial landmarks, eyelid blink duration, eye closure, yawning frequency, and head nod angles, alerting the driver via high-decibel spoken cabin audio in real time before micro-sleep occurs.'
  },
  {
    id: 5,
    category: 'storage',
    question: 'What happens when the memory card fills up during a long journey?',
    answer:
      'All MB Automotives dashcams use seamless FIFO (First-In, First-Out) loop recording. When storage capacity is reached, the system automatically overwrites the oldest non-critical video segment without a single dropped frame between clips. Emergency incident recordings triggered by the 3-axis G-Sensor or SOS button are automatically locked into a dedicated protected directory that is immune to automatic loop overwriting.'
  },
  {
    id: 6,
    category: 'warranty',
    question: 'What is the procedure for registering and claiming hardware warranty?',
    answer:
      'Fleet buyers and vehicle owners can register their hardware online at our Warranty Portal within 30 days of fitment by providing the serial number (S/N) and dealer tax invoice. Commercial systems include 24 months of full factory warranty. In case of any technical issue, our pan-India service depots provide on-site diagnostics, harness testing, and immediate unit replacement.'
  },
  {
    id: 7,
    category: 'telematics',
    question: 'Can fleet managers view live 4G video streaming from their central office?',
    answer:
      'Yes. Our 4G-enabled commercial models connect directly to the MB Fleet CMS Cloud platform (hosted on high-speed Indian server infrastructure for low latency and data residency compliance). Fleet dispatchers can view multi-camera live video feeds, real-time GPS speed and location, historical route playback, and receive instant alert notifications on desktop and Android mobile clients.'
  },
  {
    id: 8,
    category: 'hardware',
    question: 'Is the storage card protected against unauthorized driver tampering or removal?',
    answer:
      'Yes. Commercial models such as the MB Bus Black Box Smart and MB Bus T4 feature a heavy physical key lock on the SD/SIM access bay. Without the designated fleet manager key, drivers or unauthorized personnel cannot access, eject, or tamper with the recording media.'
  }
];

export const DOWNLOADS_QUERY = `
  *[_type == "downloadItem" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
    _id,
    title,
    category,
    "fileUrl": coalesce(file.asset->url, externalUrl),
    externalUrl,
    badge,
    badgeColor,
    formatLabel,
    fileSize,
    description,
    highlights,
    version,
    published,
    sortOrder
  }
`;

export const VIDEOS_QUERY = `
  *[_type == "videoRecord" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
    _id,
    title,
    type,
    category,
    duration,
    badge,
    resolution,
    route,
    desc,
    poster,
    "videoFileUrl": videoFile.asset->url,
    embedUrl,
    externalUrl,
    keyPoints,
    featuredOnHome,
    published,
    sortOrder
  }
`;

export const FAQS_QUERY = `
  *[_type == "faqItem" && published != false] | order(coalesce(sortOrder, 9999) asc, _createdAt asc) {
    _id,
    question,
    category,
    answer,
    published,
    sortOrder
  }
`;

function deriveFileFormat(fileUrl) {
  const cleanUrl = String(fileUrl || '').split('?')[0].toLowerCase();
  if (cleanUrl.endsWith('.pdf')) return 'PDF';
  if (cleanUrl.endsWith('.jpg') || cleanUrl.endsWith('.jpeg')) return 'JPG';
  if (cleanUrl.endsWith('.png')) return 'PNG';
  if (cleanUrl.endsWith('.apk')) return 'APK';
  return 'FILE';
}

function getDownloadBadgeStyle(category, format, version) {
  const labelMap = {
    catalogue: 'PRODUCT CATALOGUE',
    manual: 'INSTALLATION MANUAL',
    spec: 'SPECIFICATION SHEET',
    certificate: 'STATUTORY CERTIFICATION',
    booklet: 'CORPORATE PROFILE'
  };
  const colorMap = {
    catalogue: '#0284c7',
    manual: '#f59e0b',
    spec: '#06b6d4',
    certificate: '#10b981',
    booklet: '#f59e0b'
  };
  const baseLabel = labelMap[category] || 'OFFICIAL DOCUMENT';
  const suffix = version ? version : format;
  return {
    badge: `${baseLabel} • ${suffix}`,
    badgeColor: colorMap[category] || '#0284c7'
  };
}

/**
 * Normalizes a Sanity `downloadItem` document to match DownloadsPage cards.
 */
export function normalizeSanityDownload(doc) {
  if (!doc || typeof doc !== 'object') return null;
  if (doc.published === false) return null;
  const title = typeof doc.title === 'string' ? doc.title.trim() : '';
  if (!title) return null;

  const fileUrl = typeof doc.fileUrl === 'string' && doc.fileUrl.trim()
    ? doc.fileUrl.trim()
    : (typeof doc.externalUrl === 'string' ? doc.externalUrl.trim() : '');
  const category = (doc.category || 'catalogue').trim();
  const format = (typeof doc.formatLabel === 'string' && doc.formatLabel.trim()) || deriveFileFormat(fileUrl);
  const version = typeof doc.version === 'string' ? doc.version.trim() : '';
  const styleDefaults = getDownloadBadgeStyle(category, format, version);

  return {
    id: doc._id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title,
    category,
    badge: (typeof doc.badge === 'string' && doc.badge.trim()) || styleDefaults.badge,
    badgeColor: (typeof doc.badgeColor === 'string' && doc.badgeColor.trim()) || styleDefaults.badgeColor,
    format,
    fileSize: (doc.fileSize || version || 'Official Document').trim(),
    fileUrl,
    desc: (doc.description || '').trim(),
    highlights: Array.isArray(doc.highlights)
      ? doc.highlights.map((h) => (typeof h === 'string' ? h.trim() : '')).filter(Boolean)
      : [],
    version,
    sortOrder: typeof doc.sortOrder === 'number' && !Number.isNaN(doc.sortOrder) ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

export function mergeDownloads(cmsItems = [], fallbackList = DEFAULT_DOWNLOAD_DOCUMENTS, options = {}) {
  const { strictCms = false } = options || {};
  const localList = Array.isArray(fallbackList) ? fallbackList : [];
  const remoteList = Array.isArray(cmsItems) ? cmsItems.filter(Boolean) : [];
  if (remoteList.length === 0) return strictCms ? [] : localList;

  const makeKey = (item) => String(item.title || '').trim().toLowerCase();
  const localByKey = new Map(localList.map((item) => [makeKey(item), item]));
  const matchedKeys = new Set();

  const mergedRemote = remoteList
    .map((cmsItem) => {
      const key = makeKey(cmsItem);
      const localMatch = localByKey.get(key);
      if (!localMatch) {
        return cmsItem.fileUrl ? cmsItem : null;
      }
      matchedKeys.add(key);
      if (strictCms) {
        return cmsItem.fileUrl
          ? {
              ...cmsItem,
              badgeColor: cmsItem.badgeColor || localMatch.badgeColor || '#0284c7'
            }
          : null;
      }
      return {
        ...localMatch,
        ...cmsItem,
        fileUrl: cmsItem.fileUrl || localMatch.fileUrl,
        format: cmsItem.fileUrl ? cmsItem.format : localMatch.format,
        badge: localMatch.badge || cmsItem.badge,
        badgeColor: localMatch.badgeColor || cmsItem.badgeColor,
        desc: cmsItem.desc || localMatch.desc,
        highlights:
          cmsItem.highlights && cmsItem.highlights.length > 0
            ? cmsItem.highlights
            : localMatch.highlights || []
      };
    })
    .filter(Boolean);

  if (strictCms) return mergedRemote;
  if (mergedRemote.length === 0) return localList;

  const remainingLocal = localList.filter((item) => !matchedKeys.has(makeKey(item)));
  return [...mergedRemote, ...remainingLocal];
}

function normalizeYouTubeEmbedUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  if (raw.includes('/embed/')) return raw;

  try {
    const parsed = new URL(raw);
    let videoId = '';
    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.replace('/', '').trim();
    } else if (parsed.searchParams.get('v')) {
      videoId = parsed.searchParams.get('v').trim();
    }
    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : raw;
  } catch {
    return raw;
  }
}

function deriveVideoFilterCategory(categoryText) {
  const lower = String(categoryText || '').toLowerCase();
  if (lower.includes('dms') || lower.includes('adas') || lower.includes('ai')) return 'dms';
  if (lower.includes('bus') || lower.includes('fleet') || lower.includes('highway') || lower.includes('mdvr')) {
    return 'bus';
  }
  return 'other';
}

/**
 * Normalizes a Sanity `videoRecord` document to match VideoGalleryPage,
 * GalleryPage playlist, and VideoShowcaseSlider.
 */
export function normalizeSanityVideo(doc) {
  if (!doc || typeof doc !== 'object') return null;
  if (doc.published === false) return null;
  const title = typeof doc.title === 'string' ? doc.title.trim() : '';
  if (!title) return null;

  const type = doc.type === 'local' ? 'local' : 'external';
  const rawEmbed = normalizeYouTubeEmbedUrl(doc.embedUrl || (type === 'external' ? doc.externalUrl : ''));
  const externalUrl = (doc.externalUrl || doc.embedUrl || '').trim();
  const src = type === 'local' ? (doc.videoFileUrl || doc.externalUrl || '').trim() : '';
  const poster = urlForImage(doc.poster) || '';
  const posterAlt = (doc.poster?.alt || '').trim() || `${title} Video Preview`;
  const category = (doc.category || 'Product Demonstration').trim();

  return {
    id: doc._id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    type,
    title,
    category,
    filterCategory: deriveVideoFilterCategory(category),
    duration: (doc.duration || '').trim(),
    badge: (doc.badge || (type === 'external' ? 'VIDEO STREAM' : 'FIELD VAULT')).trim(),
    streamType: type === 'external' ? 'YouTube Stream' : 'Self-Hosted Vault',
    resolution: (doc.resolution || '1080P Full HD').trim(),
    poster,
    posterAlt,
    src,
    embedUrl: rawEmbed,
    externalUrl,
    route: (doc.route || category).trim(),
    desc: (doc.desc || '').trim(),
    keyPoints: Array.isArray(doc.keyPoints)
      ? doc.keyPoints.map((kp) => (typeof kp === 'string' ? kp.trim() : '')).filter(Boolean)
      : [],
    featuredOnHome: doc.featuredOnHome !== false,
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

export function mergeVideos(cmsItems = [], fallbackList = DEFAULT_VIDEO_GALLERY, options = {}) {
  const { strictCms = false } = options || {};
  const localList = Array.isArray(fallbackList) ? fallbackList : [];
  const remoteList = Array.isArray(cmsItems) ? cmsItems.filter(Boolean) : [];
  if (remoteList.length === 0) return strictCms ? [] : localList;

  const makeKey = (item) => String(item.title || '').trim().toLowerCase();
  const localByKey = new Map(localList.map((item) => [makeKey(item), item]));
  const matchedKeys = new Set();

  const mergedRemote = remoteList
    .map((cmsItem) => {
      const key = makeKey(cmsItem);
      const localMatch = localByKey.get(key);
      if (!localMatch) {
        const isPlayable =
          (cmsItem.type === 'external' && Boolean(cmsItem.embedUrl)) ||
          (cmsItem.type === 'local' && Boolean(cmsItem.src));
        if (!isPlayable) return null;
        return {
          ...cmsItem,
          poster: cmsItem.poster || '/assets/branding/about-hero-image.png'
        };
      }

      matchedKeys.add(key);
      if (strictCms) {
        const isPlayable =
          (cmsItem.type === 'external' && Boolean(cmsItem.embedUrl)) ||
          (cmsItem.type === 'local' && Boolean(cmsItem.src));
        if (!isPlayable) return null;
        return {
          ...cmsItem,
          poster: cmsItem.poster || localMatch.poster || '/assets/branding/about-hero-image.png'
        };
      }
      return {
        ...localMatch,
        ...cmsItem,
        poster: cmsItem.poster || localMatch.poster,
        src: cmsItem.src || localMatch.src,
        embedUrl: cmsItem.embedUrl || localMatch.embedUrl,
        externalUrl: cmsItem.externalUrl || localMatch.externalUrl,
        keyPoints:
          cmsItem.keyPoints && cmsItem.keyPoints.length > 0
            ? cmsItem.keyPoints
            : localMatch.keyPoints || []
      };
    })
    .filter(Boolean);

  if (strictCms) return mergedRemote;
  if (mergedRemote.length === 0) return localList;

  const remainingLocal = localList.filter((item) => !matchedKeys.has(makeKey(item)));
  return [...mergedRemote, ...remainingLocal];
}

/**
 * Normalizes a Sanity `faqItem` document to match ResourcesPage FAQs.
 */
export function normalizeSanityFaq(doc) {
  if (!doc || typeof doc !== 'object') return null;
  if (doc.published === false) return null;
  const question = typeof doc.question === 'string' ? doc.question.trim() : '';
  const answer = typeof doc.answer === 'string' ? doc.answer.trim() : '';
  if (!question || !answer) return null;

  return {
    id: doc._id || question.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: (doc.category || 'hardware').trim(),
    question,
    answer,
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : 9999,
    _source: 'sanity'
  };
}

export function mergeFaqs(cmsItems = [], fallbackList = DEFAULT_FAQ_ITEMS, options = {}) {
  const { strictCms = false } = options || {};
  const localList = Array.isArray(fallbackList) ? fallbackList : [];
  const remoteList = Array.isArray(cmsItems) ? cmsItems.filter(Boolean) : [];
  if (remoteList.length === 0) return strictCms ? [] : localList;

  if (strictCms) return remoteList;

  const makeKey = (item) => String(item.question || '').trim().toLowerCase();
  const localByKey = new Map(localList.map((item) => [makeKey(item), item]));
  const matchedKeys = new Set();

  const mergedRemote = remoteList.map((cmsItem) => {
    const key = makeKey(cmsItem);
    const localMatch = localByKey.get(key);
    if (!localMatch) return cmsItem;
    matchedKeys.add(key);
    return {
      ...localMatch,
      ...cmsItem
    };
  });

  const remainingLocal = localList.filter((item) => !matchedKeys.has(makeKey(item)));
  return [...mergedRemote, ...remainingLocal];
}

let inFlightMediaPromise = null;
let cachedMediaSnapshot = null;
let cachedAtMs = 0;
const CACHE_TTL_MS = 10000;

export function clearMediaSupportCache() {
  cachedMediaSnapshot = null;
  cachedAtMs = 0;
  inFlightMediaPromise = null;
}

if (typeof window !== 'undefined') {
  window.addEventListener('mb-preview-changed', clearMediaSupportCache);
}

function getFallbackSnapshot() {
  return {
    downloads: DEFAULT_DOWNLOAD_DOCUMENTS,
    videos: DEFAULT_VIDEO_GALLERY,
    galleryPlaylist: DEFAULT_GALLERY_PLAYLIST,
    showcaseVideos: DEFAULT_SHOWCASE_VIDEOS,
    faqs: DEFAULT_FAQ_ITEMS,
    cmsActive: false
  };
}

/**
 * Fetches published downloadItem, videoRecord, and faqItem documents from Sanity
 * and merges them safely with verified local fallback lists.
 */
export async function fetchMediaSupportFromCms({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedMediaSnapshot && now - cachedAtMs < CACHE_TTL_MS) {
    return cachedMediaSnapshot;
  }

  if (!forceRefresh && inFlightMediaPromise) {
    return inFlightMediaPromise;
  }

  inFlightMediaPromise = (async () => {
    const [downloadsRes, videosRes, faqsRes] = await Promise.all([
      safeFetchCmsWithStatus(DOWNLOADS_QUERY, {}, [], { resource: 'downloadItems' }),
      safeFetchCmsWithStatus(VIDEOS_QUERY, {}, [], { resource: 'videoRecords' }),
      safeFetchCmsWithStatus(FAQS_QUERY, {}, [], { resource: 'faqItems' })
    ]);

    const rawDownloads = downloadsRes.data;
    const rawVideos = videosRes.data;
    const rawFaqs = faqsRes.data;

    const normalizedDownloads = Array.isArray(rawDownloads)
      ? rawDownloads.map(normalizeSanityDownload).filter(Boolean)
      : [];
    const normalizedVideos = Array.isArray(rawVideos)
      ? rawVideos.map(normalizeSanityVideo).filter(Boolean)
      : [];
    const normalizedFaqs = Array.isArray(rawFaqs)
      ? rawFaqs.map(normalizeSanityFaq).filter(Boolean)
      : [];

    const cmsActive = Boolean(downloadsRes.ok || videosRes.ok || faqsRes.ok);
    const strictDownloads = cmsActive && downloadsRes.ok;
    const strictVideos = cmsActive && videosRes.ok;
    const strictFaqs = cmsActive && faqsRes.ok;

    const featuredShowcaseVideos = normalizedVideos.filter((v) => v.featuredOnHome !== false);

    const snapshot = {
      downloads: mergeDownloads(normalizedDownloads, DEFAULT_DOWNLOAD_DOCUMENTS, { strictCms: strictDownloads }),
      videos: mergeVideos(normalizedVideos, DEFAULT_VIDEO_GALLERY, { strictCms: strictVideos }),
      galleryPlaylist: mergeVideos(normalizedVideos, DEFAULT_GALLERY_PLAYLIST, { strictCms: strictVideos }),
      showcaseVideos: mergeVideos(featuredShowcaseVideos, DEFAULT_SHOWCASE_VIDEOS, { strictCms: strictVideos }),
      faqs: mergeFaqs(normalizedFaqs, DEFAULT_FAQ_ITEMS, { strictCms: strictFaqs }),
      cmsActive
    };

    cachedMediaSnapshot = snapshot;
    cachedAtMs = Date.now();
    inFlightMediaPromise = null;
    return snapshot;
  })().catch(() => {
    inFlightMediaPromise = null;
    return getFallbackSnapshot();
  });

  return inFlightMediaPromise;
}

/**
 * Shared hook providing instant local fallback data for Stage 2B (downloads, videos, FAQs),
 * seamlessly updating when published Sanity data resolves.
 */
export function useMediaSupportContent() {
  const [state, setState] = useState(() => ({
    ...(cachedMediaSnapshot || getFallbackSnapshot()),
    loading: !cachedMediaSnapshot
  }));

  useEffect(() => {
    let active = true;
    const load = (forceRefresh = false) => {
      fetchMediaSupportFromCms({ forceRefresh }).then((snapshot) => {
        if (!active) return;
        setState({
          ...snapshot,
          loading: false
        });
      });
    };

    load(false);

    const handlePreviewChange = () => {
      clearMediaSupportCache();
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
