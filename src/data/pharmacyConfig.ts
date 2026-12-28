import businessData from './business.json';

/**
 * Business Identity Source
 * -------------------------------------------------------------
 * To update the pharmacy's Name, Phone Number, or Address across
 * the ENTIRE website (header, hero, about, services, maps, call &
 * WhatsApp buttons, footer, and browser tab title), edit ONLY:
 *
 *   src/data/business.json
 *
 * Everything below automatically derives from that single file.
 */

export interface BusinessJson {
  name: string;
  phone: string;
  address: string;
  /** Optional fields — add to business.json if you ever want to override them */
  email?: string;
  tagline?: string;
  websiteUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'pill' | 'heart-pulse' | 'sparkles' | 'leaf' | 'stethoscope' | 'user-round-check';
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: 'hand-heart' | 'map-pin' | 'smile' | 'package-check' | 'message-circle' | 'shield-check';
}

export interface TestimonialItem {
  id: string;
  name: string;
  area: string;
  rating: number;
  quote: string;
}

export interface HoursRow {
  days: string;
  time: string;
}

export interface PharmacyConfig {
  isDemoMode: boolean;

  businessName: string;
  shortName: string;
  tagline: string;
  establishedNote: string;
  footerDescription: string;
  websiteUrl: string;

  theme: {
    navy: string;
    navyDark: string;
    teal: string;
    tealHover: string;
    tealTint: string;
  };

  areaName: string;
  locationShort: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  email: string;

  hours: HoursRow[];
  hoursSummary: string;

  regulatoryInfo: {
    drugLicenceNumber: string;
    drugLicenceNote: string;
    pharmacistName: string;
    pharmacistRegistrationNumber: string;
    pharmacistNote: string;
  };

  maps: {
    embedUrl: string;
    directionsUrl: string;
    label: string;
  };

  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };

  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    highlights: { label: string; detail: string }[];
    imageAlt: string;
  };

  servicesHeading: string;
  servicesSubheading: string;
  servicesNote: string;
  services: ServiceItem[];

  whyChooseUsHeading: string;
  whyChooseUsSubheading: string;
  whyChooseUsImageAlt: string;
  whyChooseUs: WhyChooseUsItem[];

  testimonialsHeading: string;
  testimonialsSubheading: string;
  testimonialsNote: string;
  testimonials: TestimonialItem[];

  navLinks: { label: string; href: string }[];
  socialLinks: { label: string; platform: 'facebook' | 'instagram' | 'linkedin'; url: string }[];
}

function normalizePhone(rawPhone: string): { display: string; href: string; whatsapp: string } {
  const display = rawPhone.trim();
  const hasPlus = display.startsWith('+');
  const digits = display.replace(/\D/g, '');

  if (!digits) {
    return { display, href: '', whatsapp: '' };
  }

  let e164Digits = digits;
  if (!hasPlus) {
    if (digits.length === 11 && digits.startsWith('0')) {
      e164Digits = `91${digits.slice(1)}`;
    } else if (digits.length === 10) {
      e164Digits = `91${digits}`;
    }
  }

  return {
    display,
    href: `+${e164Digits}`,
    whatsapp: e164Digits,
  };
}

function parseAddressParts(rawAddress: string): { areaName: string; locationShort: string } {
  const cleaned = rawAddress
    .split(',')
    .map((part) => part.replace(/\b\d{6}\b/g, '').trim())
    .filter((part) => part.length > 0 && part.toLowerCase() !== 'india');

  if (cleaned.length === 0) {
    return { areaName: 'Local Area', locationShort: rawAddress.trim() };
  }
  if (cleaned.length === 1) {
    return { areaName: cleaned[0], locationShort: cleaned[0] };
  }
  if (cleaned.length === 2) {
    return { areaName: cleaned[0], locationShort: `${cleaned[0]}, ${cleaned[1]}` };
  }

  const last = cleaned[cleaned.length - 1].toLowerCase();
  const secondLast = cleaned[cleaned.length - 2].toLowerCase();
  // Handle Indian addresses ending like "Rohini, New Delhi, Delhi"
  if (last === 'delhi' && secondLast.includes('delhi')) {
    const locality = cleaned[cleaned.length - 3];
    const city = cleaned[cleaned.length - 2];
    return { areaName: locality, locationShort: `${locality}, ${city}` };
  }

  const city = cleaned[cleaned.length - 2];
  const state = cleaned[cleaned.length - 1];
  return { areaName: city, locationShort: `${city}, ${state}` };
}

const rawBusiness = businessData as BusinessJson;
const businessName = rawBusiness.name.trim();
const address = rawBusiness.address.trim();
const phone = normalizePhone(rawBusiness.phone);
const { areaName, locationShort } = parseAddressParts(address);
const encodedAddress = encodeURIComponent(address);
const tagline = rawBusiness.tagline?.trim() || 'Your Health, Our Priority.';
const email = rawBusiness.email?.trim() || '';
const websiteUrl = rawBusiness.websiteUrl?.trim() || '';

const hours: HoursRow[] = [
  { days: 'Monday – Saturday', time: '8:30 AM – 9:30 PM' },
  { days: 'Sunday', time: '9:30 AM – 7:00 PM' },
];

export const pharmacyConfig: PharmacyConfig = {
  isDemoMode: false,

  businessName,
  shortName: businessName,
  tagline,
  establishedNote: 'Independent Neighbourhood Pharmacy',
  footerDescription: `A clean, trustworthy independent pharmacy committed to everyday healthcare essentials, courteous guidance, and convenient local assistance for families in ${areaName}.`,

  websiteUrl,

  theme: {
    navy: '#0B1F3A',
    navyDark: '#071529',
    teal: '#0D7A7E',
    tealHover: '#0A6266',
    tealTint: '#ECF6F6',
  },

  areaName,
  locationShort,
  address,
  phoneDisplay: phone.display,
  phoneHref: phone.href,
  whatsappNumber: phone.whatsapp,
  whatsappPrefill: `Hello ${businessName}, I would like to enquire about pharmacy hours and healthcare essentials.`,
  email,

  hours,
  hoursSummary: `Open Daily • Mon–Sat: ${hours[0].time}`,

  regulatoryInfo: {
    drugLicenceNumber: 'TO BE UPDATED [Retail Drug Licence No.]',
    drugLicenceNote: 'Editable placeholder — replace with verified State Drug Control licence number.',
    pharmacistName: 'TO BE UPDATED [Registered Pharmacist Name]',
    pharmacistRegistrationNumber: 'TO BE UPDATED [State Pharmacy Council Reg. No.]',
    pharmacistNote: 'Editable placeholder — replace with verified pharmacist registration details.',
  },

  maps: {
    embedUrl: `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
    label: locationShort,
  },

  hero: {
    eyebrow: `Neighbourhood Pharmacy • ${areaName}`,
    heading: 'Your Trusted Neighbourhood Pharmacy',
    description:
      'Your health deserves the best care. Discover quality healthcare essentials, friendly assistance and convenient pharmacy services for your entire family.',
    primaryCta: 'Contact Our Pharmacy',
    secondaryCta: 'WhatsApp Us',
    imageAlt: `Friendly Indian pharmacist standing at the clean modern counter of ${businessName}`,
  },

  about: {
    eyebrow: 'About Our Pharmacy',
    heading: 'Your Health Is Our Priority',
    paragraphs: [
      `${businessName} is a welcoming, neighbourhood medical store built around dependable care and human connection. Unlike impersonal online platforms, a local pharmacy knows its community, listens patiently, and offers approachable day-to-day support.`,
      `From everyday healthcare essentials and wellness supplements to personal care staples and home monitoring devices, our clean, well-organized store environment is designed to make every visit calm, clear, and convenient for families across ${areaName}.`,
    ],
    highlights: [
      {
        label: 'Customer-Focused Approach',
        detail: 'Patient, attentive counter assistance tailored to families and senior citizens.',
      },
      {
        label: 'Quality & Trust First',
        detail: 'Clean, organized shelves and transparent pharmacy information you can verify in store.',
      },
      {
        label: 'Convenient Local Assistance',
        detail: 'Simple phone and WhatsApp communication to check store hours and item availability.',
      },
    ],
    imageAlt: `Pharmacist warmly assisting a customer across the clean consultation counter of ${businessName}`,
  },

  servicesHeading: 'Healthcare Services You Can Trust',
  servicesSubheading:
    'Informational categories of everyday products and approachable counter assistance available at our neighbourhood pharmacy.',
  servicesNote:
    'These categories are provided for general information only and do not constitute medical advice or online dispensing.',
  services: [
    {
      id: 'medicine-assistance',
      title: 'Medicine Assistance',
      description:
        'Friendly in-store counter support to help customers locate routine health items and understand label directions clearly.',
      icon: 'pill',
    },
    {
      id: 'healthcare-essentials',
      title: 'Healthcare Essentials',
      description:
        'Everyday household health needs including first-aid kits, bandages, antiseptics, thermometers, and basic wellness supplies.',
      icon: 'heart-pulse',
    },
    {
      id: 'personal-care',
      title: 'Personal Care Products',
      description:
        'Curated skin care, oral hygiene, baby care, and daily hygiene essentials suited for every member of the family.',
      icon: 'sparkles',
    },
    {
      id: 'vitamins-supplements',
      title: 'Vitamins and Supplements',
      description:
        'General wellness vitamins, minerals, protein blends, and daily nutritional support categories stocked neatly on display.',
      icon: 'leaf',
    },
    {
      id: 'medical-equipment',
      title: 'Medical Equipment',
      description:
        'Practical home-care devices such as digital thermometers, BP monitors, pulse oximeters, nebulizers, and mobility aids.',
      icon: 'stethoscope',
    },
    {
      id: 'pharmacist-assistance',
      title: 'Pharmacist Assistance',
      description:
        'Respectful, one-on-one in-store guidance on product selection, storage notes, and general wellness queries.',
      icon: 'user-round-check',
    },
  ],

  whyChooseUsHeading: 'Why Customers Choose Us',
  whyChooseUsSubheading:
    'Practical everyday strengths that make visiting a local independent pharmacy reassuring and effortless.',
  whyChooseUsImageAlt: `Clean modern interior aisle and dispensing counter at ${businessName}`,
  whyChooseUs: [
    {
      id: 'customer-focused',
      title: 'Customer-Focused Assistance',
      description: 'Unhurried, helpful service that prioritizes clarity and comfort for every visitor.',
      icon: 'hand-heart',
    },
    {
      id: 'convenient-location',
      title: 'Convenient Location',
      description: `Easy neighbourhood access in ${areaName} with straightforward directions on Google Maps.`,
      icon: 'map-pin',
    },
    {
      id: 'friendly-service',
      title: 'Friendly Service',
      description: 'Warm, courteous staff ready to assist families, working professionals, and elders.',
      icon: 'smile',
    },
    {
      id: 'essentials',
      title: 'Healthcare Essentials',
      description: 'Thoughtfully arranged everyday care, hygiene, wellness, and home monitoring categories.',
      icon: 'package-check',
    },
    {
      id: 'easy-communication',
      title: 'Easy Communication',
      description: 'Reach out directly via phone call or WhatsApp message for quick store enquiries.',
      icon: 'message-circle',
    },
    {
      id: 'professional-environment',
      title: 'Professional Pharmacy Environment',
      description: 'Spotless counters, organized shelving, and a calm, hygienic healthcare atmosphere.',
      icon: 'shield-check',
    },
  ],

  testimonialsHeading: 'What Our Customers Say',
  testimonialsSubheading:
    'Sample reviews demonstrating how genuine community feedback builds lasting trust for a local pharmacy.',
  testimonialsNote:
    'Fictional sample testimonials for demo purposes — replace with genuine customer reviews before going live.',
  testimonials: [
    {
      id: 'review-1',
      name: 'Rajesh Sharma',
      area: areaName,
      rating: 5,
      quote:
        'A very neat and well-maintained medical store. The staff listens patiently and explains everything politely whenever I stop by for my parents’ healthcare essentials.',
    },
    {
      id: 'review-2',
      name: 'Meenakshi Gupta',
      area: areaName,
      rating: 5,
      quote:
        'Convenient location and courteous service every time. Being able to check store timings and ask a quick question on WhatsApp before visiting saves so much time.',
    },
    {
      id: 'review-3',
      name: 'Vikramjit Singh',
      area: areaName,
      rating: 5,
      quote:
        'Clean counters, calm atmosphere, and genuinely helpful counter assistance. It feels refreshing to visit an organized neighbourhood pharmacy that treats customers with respect.',
    },
  ],

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'Contact', href: '#contact' },
  ],

  socialLinks: [
    { label: 'Facebook (Placeholder)', platform: 'facebook', url: '#contact' },
    { label: 'Instagram (Placeholder)', platform: 'instagram', url: '#contact' },
    { label: 'LinkedIn (Placeholder)', platform: 'linkedin', url: '#contact' },
  ],
};

/** Helper to construct a safe WhatsApp link from central config */
export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage ?? pharmacyConfig.whatsappPrefill);
  return `https://wa.me/${pharmacyConfig.whatsappNumber}?text=${message}`;
}

/** Helper to construct a safe tel: link */
export function getPhoneUrl(): string {
  return `tel:${pharmacyConfig.phoneHref}`;
}

/** Helper to construct a safe mailto: link */
export function getEmailUrl(): string {
  return `mailto:${pharmacyConfig.email}`;
}

/**
 * Resolves the real public URL for QR code generation.
 * Returns null when running on localhost / local file / preview without a configured URL,
 * ensuring we never generate a fake deployment URL.
 */
export function getLiveWebsiteUrl(): string | null {
  const configured = pharmacyConfig.websiteUrl.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured;
  }

  if (typeof window !== 'undefined') {
    const { protocol, hostname, origin } = window.location;
    const isLocalHost =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0' ||
      hostname.endsWith('.local');

    if ((protocol === 'https:' || protocol === 'http:') && !isLocalHost && hostname.includes('.')) {
      return origin;
    }
  }

  return null;
}
