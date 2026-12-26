const publicPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+251947448440';

const STREET =
  process.env.NEXT_PUBLIC_BUSINESS_STREET ||
  'Bole TM-5 Apartment Building - 2nd Floor (right of 3E Real Estate), Bole Mega Area';

/** Book consultation / contact messaging */
const TELEGRAM_CONSULT =
  process.env.NEXT_PUBLIC_TELEGRAM_CONSULT ||
  'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.';

/** Brand / channel (public profile) */
const TELEGRAM_CHANNEL =
  process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL || 'https://t.me/linguatesting';

export const siteConfig = {
  name: 'Lingua Proficiency Testing Ethiopia',
  legalName: 'Lingua Proficiency Testing Ethiopia',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.linguatesting.com',
  formEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || '',
  /** Primary contact CTA — book consultation & contact us */
  telegram: TELEGRAM_CONSULT,
  telegramHandle: '@linguatestingsupport',
  telegramChannel: TELEGRAM_CHANNEL,
  telegramChannelHandle: '@linguatesting',
  /** Peer / study-abroad support (same support account, different prefills) */
  telegramSupport:
    process.env.NEXT_PUBLIC_TELEGRAM_SUPPORT ||
    'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27m%20interested%20in%20peer%20support%20for%20study%20abroad%20(BSc%2C%20MSc%2C%20PhD%20%E2%80%94%20university%2C%20admission%2C%20visa).',
  gscVerification:
    process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
    'CllrIT6HTQX1einKO1lJUbFbAbTdslexg1-ZxtltnDM',
  gaId: process.env.NEXT_PUBLIC_GA_ID || '',
  business: {
    /** Empty until a real number is set — never expose placeholder phones to AI/schema. */
    phone: publicPhone,
    phoneHref: publicPhone.replace(/\s+/g, ''),
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'hello@linguatesting.com',
    streetAddress: STREET,
    locality: 'Addis Ababa',
    country: 'ET',
    countryName: 'Ethiopia',
    latitude: Number(process.env.NEXT_PUBLIC_BUSINESS_LAT || '8.9981697'),
    longitude: Number(process.env.NEXT_PUBLIC_BUSINESS_LON || '38.7695152'),
    priceRange: '$$',
    hours: [
      { day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
      { day: ['Saturday'], opens: '09:00', closes: '13:00' },
    ],
    gbpUrl: process.env.NEXT_PUBLIC_GBP_URL || 'https://www.google.com/search?kgmid=/g/11mzpdmmbs',
  },
};

/** Single source of truth for DET pricing and payment policy. Update here only. */
export const detPricing = {
  /** Test only: we buy the official $70 test for the student, who takes it at home. Lead with this price. */
  testOnlyEtb: 13000,
  testOnlyLabel: '13,000 birr',
  /** Test + Lingua test center (room, laptop, backup power, support). */
  packageEtb: 16000,
  packageLabel: '16,000 birr',
  servicesLabel: '3,000 birr',
  officialFeeUsd: '$70',
  /** ETS TOEFL iBT fee for Ethiopia (ets.org fee table), for comparison copy. */
  toeflFeeUsd: '$185',
  toeflFeeBirrLabel: 'over 30,000 birr',
  paymentPolicy: 'Pay after your result for eligible test-center students. Terms apply.',
  lastVerified: '2026-12-26',
  /** What the test-center package adds on top of the test. */
  inclusions: [
    'Official $70 Duolingo English Test, paid in dollars for you',
    'Full-test guarantee: backup power and reliable internet',
    'Prepared test room in Bole, Addis Ababa',
    'Laptop and camera setup',
    'Pre-test setup support',
    'Local test-day support',
    '24-hour results',
  ],
};

/** Duolingo English Test Global Partner Network (GPN) membership — single source of truth. */
export const partnerNetwork = {
  name: 'Duolingo English Test Global Partner Network',
  shortName: 'GPN',
  statement:
    'Lingua is a Partner-tier member of the Duolingo English Test Global Partner Network (GPN), one of three in Africa, delivering the Duolingo English Test in Addis Ababa, Ethiopia.',
  proofLine: 'Duolingo English Test Global Partner Network (GPN) · Partner tier · Addis Ababa, Ethiopia',
  profileUrl: 'https://gpn.duolingo.com/partners',
};

/** Priority order mirrors GSC demand (highest volume / gaps first). */
export const targetKeywords = [
  'duolingo english test price in ethiopia',
  'duolingo english test in ethiopia',
  'duolingo test price in ethiopia',
  'duolingo english test center',
  'duolingo test center',
  'duolingo english test',
  'duolingo english test center addis ababa',
  'det center',
  'how much is det',
  'toefl exam price in ethiopia',
  'duolingo english test ethiopia 2026',
  'duolingo english test ethiopia',
  'duolingo test addis ababa',
  'duolingo english test price',
  'duolingo english test price ethiopia',
  'duolingo english test price in birr',
  'duolingo test price birr',
  'duolingo test cost ethiopia birr',
  'duolingo english test price addis ababa',
  'duolingo test cost ethiopia 2026',
  'duolingo test center addis ababa',
  'duolingo test center ethiopia',
  'duolingo test room addis ababa',
  'duolingo english test addis ababa',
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
