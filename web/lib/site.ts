const PLACEHOLDER_PHONE = '+251 900 000 000';
const configuredPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE || '';
const publicPhone =
  configuredPhone && configuredPhone !== PLACEHOLDER_PHONE ? configuredPhone : '';

export const siteConfig = {
  name: 'Lingua',
  legalName: 'Lingua English Proficiency Testing',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://linguatesting.com',
  formEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || '',
  telegram: 'https://t.me/linguatesting',
  telegramSupport:
    'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27m%20interested%20in%20peer%20support%20for%20study%20abroad%20(BSc%2C%20MSc%2C%20PhD%20%E2%80%94%20university%2C%20admission%2C%20visa).',
  telegramChannel: 'https://t.me/linguatesting',
  telegramHandle: '@linguatesting',
  gscVerification:
    process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
    'CllrIT6HTQX1einKO1lJUbFbAbTdslexg1-ZxtltnDM',
  gaId: process.env.NEXT_PUBLIC_GA_ID || '',
  business: {
    /** Empty until a real number is set — never expose placeholder phones to AI/schema. */
    phone: publicPhone,
    phoneHref: publicPhone.replace(/\s+/g, ''),
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'hello@linguatesting.com',
    streetAddress:
      process.env.NEXT_PUBLIC_BUSINESS_STREET || 'Bole Sub-city, Addis Ababa',
    locality: 'Addis Ababa',
    country: 'ET',
    countryName: 'Ethiopia',
    latitude: Number(process.env.NEXT_PUBLIC_BUSINESS_LAT || '9.0192'),
    longitude: Number(process.env.NEXT_PUBLIC_BUSINESS_LON || '38.7525'),
    priceRange: '$$',
    hours: [
      { day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
      { day: ['Saturday'], opens: '09:00', closes: '13:00' },
    ],
    gbpUrl: process.env.NEXT_PUBLIC_GBP_URL || '',
  },
};

export const targetKeywords = [
  'duolingo english test ethiopia 2026',
  'duolingo english test',
  'duolingo english test ethiopia',
  'duolingo test addis ababa',
  'duolingo english test price',
  'duolingo english test price ethiopia',
  'duolingo test cost ethiopia 2026',
  'duolingo test center addis ababa',
  'duolingo test center ethiopia',
  'duolingo test room addis ababa',
  'duolingo english test preparation',
  'duolingo test preparation ethiopia',
  'duolingo test course addis ababa',
  'duolingo english test materials',
  'duolingo test practice ethiopia',
  'duolingo test sample questions',
  'free duolingo english test ethiopia',
  'ielts addis ababa',
  'ielts ethiopia',
  'ielts preparation ethiopia',
  'toefl addis ababa',
  'toefl ethiopia',
  'duolingo vs ielts',
  'duolingo vs toefl',
  'duolingo english test score chart',
  'universities accept duolingo english test',
];
