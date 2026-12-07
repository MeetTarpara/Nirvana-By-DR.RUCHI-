// ============================================================================
// SINGLE SOURCE OF TRUTH for clinic details. Edit here, it updates everywhere
// (header, footer, contact page, forms, legal pages, SEO).
// Items marked [PLACEHOLDER] must be confirmed with the client.
// ============================================================================
import logoFull from '../assets/logo-full.png';
import logoIcon from '../assets/logo-icon.png';
import heroImage from '../assets/hero.webp';
import doctorPhoto from '../assets/doctor-placeholder.jpg'; // replace this ONE file to change the doctor photo
import s1 from '../assets/services/s1.webp';
import s2 from '../assets/services/s2.webp';
import s3 from '../assets/services/s3.webp';

const pincode = '360002'; // [PLACEHOLDER - confirm with client] (client wrote 350002; Rajkot codes start with 360)

export const siteConfig = {
  name: 'Nirvaya by Dr. Ruchi Patel',
  shortName: 'Nirvaya',
  doctorName: 'Dr. Ruchi Patel',
  designation: 'Homeopathic Consultant',
  degrees: 'BHMS | CCH',
  siteUrl: 'https://www.example.com', // [PLACEHOLDER] your real domain, used for SEO / sharing links
  aboutLine:
    'Dedicated to providing personalized homeopathic care to help you achieve optimal health and wellness.',

  phone: '+91 9016521320',
  phoneHref: 'tel:+919016521320',
  email: 'drruchipatel@gmail.com',
  emailHref: 'mailto:drruchipatel@gmail.com',

  whatsappNumber: '919016521320',
  whatsappMessage: 'Hello Dr. Ruchi, I would like to schedule a consultation',

  address: {
    label: 'Practice - Rajkot, Gujarat',
    clinic: 'Gayatri Multispeciality Clinic',
    lines:
      'Devpara Chowk, in front of Axis Bank, beside New Shreeji Medical Store, Kothariya Road',
    city: 'Rajkot',
    state: 'Gujarat',
    country: 'India',
    pincode,
  },

  // Consultation hours. Booking slots are generated from `sessions` (24h format).
  hours: {
    clinicDays: 'Monday to Saturday',
    sessions: [
      { label: 'Morning', start: '10:00', end: '13:00' },
      { label: 'Evening', start: '17:00', end: '21:00' },
    ],
    slotMinutes: 30,
    online: 'Available (by appointment)', // [PLACEHOLDER - add online consultation timings]
    sunday: 'Closed',
    closedWeekdays: [0], // 0 = Sunday
  },

  yearsExperience: { value: 1, suffix: '+', label: 'Years Experience' }, // [PLACEHOLDER]

  social: {
    instagram: '', // [PLACEHOLDER] e.g. 'https://www.instagram.com/yourhandle'
    instagramHandle: '',
  },

  // Feature flags: sections temporarily removed from Home (see README to re-enable)
  features: {
    showSuccessStories: false,
    showInstagram: false,
  },

  images: {
    logoFull,
    logoIcon,
    hero: heroImage,
    doctor: doctorPhoto,
    services: { general: s1, children: s2, skin: s3 },
    ogImage: '/og-image.jpg',
  },
};

// ---------- helpers built from the config above ----------
const to12h = (t) => {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, '0')} ${suffix}`;
};
export const formatTime = to12h;

export const fullAddress = () => {
  const a = siteConfig.address;
  return `${a.clinic}, ${a.lines}, ${a.city}, ${a.state} - ${a.pincode}`;
};

export const mapsDirectionsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress())}`;
export const mapsEmbedUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(fullAddress())}&output=embed`;

export const whatsappUrl = (message = siteConfig.whatsappMessage) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

// Lines shown in footer, contact page and booking page
export const hoursLines = () => [
  ...siteConfig.hours.sessions.map((s) => ({
    label: `${siteConfig.hours.clinicDays}, ${s.label}`,
    value: `${to12h(s.start)} - ${to12h(s.end)}`,
  })),
  { label: 'Online consultation', value: siteConfig.hours.online },
  { label: 'Sunday', value: siteConfig.hours.sunday },
];

// 30-minute slots, e.g. "10:00 AM - 10:30 AM"
export const generateSlots = () => {
  const { sessions, slotMinutes } = siteConfig.hours;
  const toMin = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  const fmt = (mins) => to12h(`${Math.floor(mins / 60)}:${mins % 60}`);
  return sessions.map((s) => {
    const slots = [];
    for (let m = toMin(s.start); m + slotMinutes <= toMin(s.end); m += slotMinutes) {
      slots.push({ value: `${fmt(m)} - ${fmt(m + slotMinutes)}`, startMinutes: m });
    }
    return { label: `${s.label} (${to12h(s.start)} - ${to12h(s.end)})`, slots };
  });
};
