import type { Locale } from '@/lib/i18n';
import { detPricing } from '@/lib/site';
import { testimonialsAggregate } from '@/lib/testimonials';

const { testOnlyLabel, packageLabel } = detPricing;
const { ratingValue, reviewCount } = testimonialsAggregate;

export type Dictionary = typeof en;

const en = {
  meta: {
    homeTitle: `Duolingo English Test in Ethiopia: ${testOnlyLabel}, 24h Results`,
    homeDescription: `Official Duolingo partner in Addis Ababa: the test for ${testOnlyLabel}, results in 24 hours, and our Bole test center with backup power. Pay after result.`,
    resultsTitle: 'Duolingo English Test Results: Real Scores from Ethiopia',
    resultsDescription:
      'Official Duolingo English Test certificates from Lingua students in Addis Ababa: scores up to 140, what they mean for admission, and how to get yours.',
    testimonialsTitle: `Lingua Reviews: ${ratingValue}★ from ${reviewCount} Google Reviews (Addis Ababa)`,
    testimonialsDescription:
      `${ratingValue}★ from ${reviewCount} Google reviews: what Lingua students in Addis Ababa say about our Duolingo English Test support, test room and 24-hour results.`,
    faqTitle: 'FAQ — Duolingo English Test Ethiopia 2026 | Lingua',
    faqDescription: `2026 answers: Duolingo English Test price in Ethiopia (${testOnlyLabel}), where to take it, our Bole test center (${packageLabel}), 24-hour results and booking.`,
  },
  nav: {
    ariaMain: 'Main navigation',
    ariaMobile: 'Mobile navigation',
    ariaLang: 'Language',
    homeAria: 'Lingua home',
    openMenu: 'Open menu',
    services: 'Services',
    programs: 'Programs',
    results: 'Results',
    testimonials: 'Reviews',
    book: 'Book Consultation',
  },
  footer: {
    tagline: 'Trusted English language proficiency services · Addis Ababa, Ethiopia',
  },
  hero: {
    badge: 'Official Duolingo English Test Partner ·',
    badgePlace: 'Ethiopia',
    titleBefore: 'Your ',
    titleAccent: 'Duolingo English Test',
    titleAfter: ', fully handled.',
    subtitle:
      'We buy your test in dollars, prepare your room in Bole and keep the power on. You just take it — and get your official result in 24 hours.',
    location: '',
    ctaPrimary: 'Call now',
    ctaNote: '',
    ctaSecondary: 'Call now',
    proof: 'One of only 3 Duolingo Partner-tier members in Africa — verify us →',
    examsAria: 'Exams we prepare for',
    pathLink: 'See results →',
    stats: [
      { strong: `From ${testOnlyLabel}`, text: 'Official $70 test, paid for you' },
      { strong: 'Results in 24 hours', text: 'The standard is 2 days' },
      { strong: '100+ students tested', text: 'Prep and test support since 2022' },
      { strong: 'Pay after result', text: 'For eligible students' },
    ],
  },
  package: {
    label: 'Duolingo English Test price in Ethiopia',
    title: `The Duolingo English Test in Ethiopia: ${testOnlyLabel}`,
    subtitle:
      'We buy your official $70 test in dollars for you — no international card needed. Want a quiet room, a laptop and power that never cuts out? Add our Bole test center.',
    pricesAria: 'Duolingo English Test price options',
    currency: 'birr',
    options: [
      {
        id: 'test-only',
        tag: 'Test only',
        name: 'Duolingo English Test',
        note: 'Take it from home',
        features:
          'Official $70 test, bought in dollars for you; No international card needed; Results in 24 hours (Duolingo charges $39 for its faster-results option)',
      },
      {
        id: 'test-center',
        tag: 'Test + test center',
        name: 'Duolingo English Test + Lingua test center',
        note: `${detPricing.servicesLabel} for our test-center services · no extra fees`,
        features:
          'Everything in Test only; Full-test guarantee: backup power and reliable internet; Prepared test room in Bole; Laptop and camera setup; Setup check and support on test day; Pay after your result (eligible students)',
      },
    ],
    guaranteeTitle: 'Full-test guarantee',
    guaranteeText:
      'At home, one power cut or dropped connection can end your test early — and you may have to pay for a new one. At our Bole test center, backup power and reliable internet keep your test running from the first question to the last.',
    cta: 'Check your eligibility',
    moreLink: 'See full price details',
  },
  services: {
    label: 'Your DET support',
    titleBefore: 'A clear path to the ',
    titleAccent: 'Duolingo English Test',
    titleAfter: ' in Addis Ababa',
    subtitle:
      'Focused DET preparation, reliable test-day support, and clear guidance from booking to result.',
    cta: 'Book a consultation',
    ctaNote: 'Free · Personal guidance',
    cards: [
      {
        kind: 'purchase' as const,
        badge: 'Flexible',
        name: 'Take now, pay after your result',
        hook: 'Take the Duolingo English Test with flexible payment options for eligible students.',
        desc: 'Book with confidence and settle payment after your result is available, with clear terms and local support.',
        features: ['Pay after result', 'Eligible students', 'Terms apply'],
      },
      {
        kind: 'room' as const,
        badge: 'Authorized partner',
        name: 'Testing center in Addis Ababa',
        hook: 'Prepared test space in Addis Ababa with reliable setup and local support.',
        desc: 'A Partner-tier member of the Duolingo English Test Global Partner Network, offering a dependable place to sit your exam in Addis Ababa — with backup power and internet so nothing stops your test.',
        features: ['Duolingo GPN Partner tier', 'Full-test guarantee', 'On-site support'],
      },
      {
        kind: 'prep' as const,
        badge: 'Score-focused',
        name: '1:1 Duolingo English Test preparation',
        hook: '1:1 preparation built around the DET format and your score goals.',
        desc: 'Consultation, targeted practice, and structured feedback so you are ready for your test date with clarity and confidence.',
        features: ['1:1 coaching', 'Score targets', 'Since 2022'],
      },
    ],
  },
  path: {
    label: 'Your path with Lingua',
    titleBefore: 'From first consult to your ',
    titleAccent: 'certificate',
    subtitle: 'Clear stages — consultation, 1:1 prep, digital practice, test purchase, and exam-room support.',
    finish: 'Certificate unlocked',
    ctaPrimary: 'Start stage 1 — Book consultation',
    ctaSecondary: 'See programs',
    stages: [
      { stage: 'Stage 1', title: 'Choose your test', text: 'Consultation to match DET, TOEFL, or IELTS to your goal.' },
      { stage: 'Stage 2', title: 'Train 1:1', text: 'Structured one-to-one prep built for your score target.' },
      { stage: 'Stage 3', title: 'Practice online', text: 'Digital practice platform — drills, timing, real-exam feel.' },
      { stage: 'Stage 4', title: 'Get your test', text: 'We help you purchase and schedule the official exam.' },
      { stage: 'Stage 5 · Finish', title: 'Exam room & certificate', text: 'Take the test with room support — then your proficiency result.' },
    ],
  },
  programs: {
    label: 'Our Programs',
    title: 'Prepare for the exam that fits your goals',
    subtitle: 'Duolingo English Test preparation available now — with TOEFL iBT and IELTS launching soon.',
    prev: 'Previous program',
    next: 'Next program',
    select: 'Select program',
    slides: [
      {
        exam: 'Duolingo English Test',
        examClass: 'duolingo',
        status: 'Since 2022',
        statusKind: 'active' as const,
        logo: '/assets/logos/duolingo.png',
        logoAlt: 'Duolingo English Test logo',
        desc: 'Our flagship program — trusted Duolingo English Test preparation since 2022. Fast, affordable, and accepted by 5,000+ institutions. We guide you through the adaptive format with practice, score support, and flexible scheduling.',
        tags: ['Take from home', 'Quick results', 'Adaptive format'],
        actions: 'active' as const,
      },
      {
        exam: 'TOEFL iBT',
        examClass: 'toefl',
        status: 'Coming Soon',
        statusKind: 'soon' as const,
        logo: '/assets/logos/toefl.svg',
        logoAlt: 'TOEFL iBT logo',
        desc: 'Preferred by thousands of universities worldwide. Our TOEFL program will build academic English skills and test confidence through structured modules, timed practice, and personalized feedback.',
        tags: ['University admissions', 'Academic English', 'Full mock tests'],
        actions: 'interest' as const,
      },
      {
        exam: 'IELTS',
        examClass: 'ielts',
        status: 'Planned',
        statusKind: 'planned' as const,
        logo: '/assets/logos/ielts.svg',
        logoAlt: 'IELTS logo',
        desc: "The world's most popular English test for study, work, and migration. IELTS preparation is on our roadmap — covering listening, reading, writing, and speaking with targeted practice and real exam strategies.",
        tags: ['Academic & General', 'Band score focus', 'Speaking practice'],
        actions: 'planned' as const,
      },
    ],
    winFree: 'See DET price',
    viewPrice: 'See DET price',
    book: 'Book Consultation',
    interest: 'Express Interest',
    planned: 'Planned',
  },
  results: {
    label: 'Student results',
    verified: 'Verified DET certificates · Lingua students',
    titleBefore: 'Real success. ',
    titleAccent: 'Real DET scores',
    titleAfter: '',
    subtitle:
      'Official Duolingo English Test certificates from students who prepared with Lingua in Addis Ababa. Tap a result to enlarge.',
    note: 'Dates of birth and certificate IDs are hidden. Full names appear on certificates with student permission.',
    viewMore: 'View all {count} results',
    book: 'Book consultation',
    view: 'View',
    pageTitleBefore: 'Duolingo English Test ',
    pageTitleAccent: 'results',
    pageTitleAfter: ' from Lingua students',
    back: '← Back to home',
    dialogClose: 'Close',
  },
  testimonials: {
    label: 'Student reviews',
    verified: 'Verified on Google',
    ratingValue: String(ratingValue),
    reviewCountLabel: '{count} reviews',
    titleBefore: 'Real success. ',
    titleAccent: 'Real people',
    titleAfter: '',
    subtitle:
      'Verified Google reviews from students who prepared for the Duolingo English Test with Lingua in Addis Ababa.',
    viewMore: 'View all {count} reviews',
    book: 'Book consultation',
    googleCta: 'Read on Google',
    topReview: 'Top review',
    scoreLabel: 'DET score:',
    starsAria: '{n} out of 5 stars',
    pageTitleBefore: 'Duolingo English Test ',
    pageTitleAccent: 'reviews',
    pageTitleAfter: ' from Lingua students',
    back: '← Back to home',
  },
  faq: {
    label: 'FAQ',
    titleBefore: 'Common ',
    titleAccent: 'questions',
    pageTitleBefore: 'Duolingo English Test in Ethiopia: ',
    pageTitleAccent: 'FAQ',
    subtitle: 'Tap a card to open the answer.',
    more: 'More FAQ questions',
    contactTitle: 'Still have questions?',
    contactText: 'Message us on Telegram or call — we’re happy to help.',
    telegram: 'Message on Telegram',
    callCta: 'Call now',
    items: [
      {
        q: 'How much is the Duolingo English Test in Ethiopia?',
        a: `Through Lingua the Duolingo English Test costs ${testOnlyLabel} — we pay the official $70 fee in dollars for you, so you don’t need an international card. If you want to take it at our Bole test center (prepared room, laptop and camera, backup power and internet, test-day support), it is ${packageLabel} in total. There is nothing else to pay.`,
      },
      {
        q: 'Where can I take the Duolingo English Test in Ethiopia?',
        a: 'The Duolingo English Test is taken online on a computer, so you can take it at home if you have a quiet room, a laptop with a camera, and internet and power that won’t cut out for an hour. If you don’t, take it at Lingua’s test center in Bole, Addis Ababa (TM-5 Apartment Building, 2nd Floor), with everything set up for you and backup power so nothing stops your test.',
      },
      {
        q: 'How long do Duolingo English Test results take?',
        a: 'Duolingo normally sends results within 2 days. Students who book through Lingua get their official result within 24 hours, at no extra cost.',
      },
      {
        q: 'How do I pay for the Duolingo English Test without a dollar card?',
        a: `You don’t need one. Duolingo only accepts payment in dollars, so Lingua buys the official $70 test for you and you pay us ${testOnlyLabel} locally.`,
      },
      {
        q: 'Can I pay after my result?',
        a: 'Yes — eligible students who take the Duolingo English Test at Lingua’s Bole test center can pay after their result is available. Terms and eligibility apply; message us to confirm.',
      },
      {
        q: 'Is Lingua an authorized Duolingo partner?',
        a: 'Yes — Lingua is a Partner-tier member of the Duolingo English Test Global Partner Network (GPN), one of only three in Africa. Students who book through us get their official result within 24 hours instead of the standard 2 days. You can verify us in Duolingo’s official partner directory.',
      },
      {
        q: 'What services does Lingua provide?',
        a: 'In 2026 Lingua covers consultation, 1:1 Duolingo English Test preparation (since 2022), help purchasing your official exam, and testing-center support on test day in Addis Ababa.',
      },
      {
        q: 'Where is Lingua based?',
        a: 'Lingua is in Bole, Addis Ababa — Bole TM-5 Apartment Building, 2nd Floor (right of 3E Real Estate), in the Bole Mega area. Visit us in person or call 09-47-44-84-40. We support students with English proficiency test preparation, test purchase, and a proper testing environment — not just online tips.',
      },
      {
        q: 'How do I book a consultation?',
        a: 'Use the “Book Consultation” button on our homepage or message us on Telegram at @linguatestingsupport. We’ll schedule a short call to understand your goal and recommend the right test and prep plan.',
      },
    ],
  },
  peer: {
    close: 'Close',
    eyebrow: 'Peer path abroad',
    titleBefore: 'Get there with someone who’s ',
    titleAccent: 'already there',
    text: 'Students already studying in the US, Canada, Italy, and more can walk you through the journey — from finding the right program to getting in and settling abroad — while Lingua connects you both so you spend less and feel less alone.',
    steps: ['BSc', 'MSc', 'PhD', 'University discovery', 'Admission guidance', 'Visa application', 'Settling in'],
    cta: 'Express interest on Telegram',
    dismiss: 'Not now',
  },
};

const dictionaries: Record<Locale, Dictionary> = { en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}
