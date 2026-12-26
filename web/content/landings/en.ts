import type { LandingContent } from '@/components/LandingPage';
import { localePath, type Locale } from '@/lib/i18n';
import { courseSchema, packageOfferSchema, aggregateRatingSchema } from '@/components/schema/schemas';
import { siteConfig, detPricing } from '@/lib/site';
import { testimonialsAggregate } from '@/lib/testimonials';

const ratingStat = { strong: `${testimonialsAggregate.ratingValue}★ (${testimonialsAggregate.reviewCount} reviews)`, label: 'Verified Google rating' };

const { testOnlyLabel, packageLabel, servicesLabel, toeflFeeUsd, toeflFeeBirrLabel } = detPricing;

/** Shared wording: lead with the test price, then the test-center option. */
const priceSentence = `Through Lingua the Duolingo English Test costs ${testOnlyLabel} — we pay the official $70 fee in dollars for you, so you don’t need an international card. With our Bole test center (prepared room, laptop and camera, backup power and reliable internet, test-day support) it is ${packageLabel} in total`;

const guaranteeText =
  'At home, one power cut or dropped connection can end your test early — and you may have to pay for a new one. At our Bole test center, backup power and reliable internet keep your test running from the first question to the last.';

const whereToTakeAnswer =
  'The Duolingo English Test is taken online on a computer, so you can take it at home if you have a quiet room, a laptop with a camera, and internet and power that won’t cut out for an hour. If you don’t, take it at Lingua’s test center in Bole, Addis Ababa (TM-5 Apartment Building, 2nd Floor), with everything set up for you and backup power so nothing stops your test.';

const hoursText = siteConfig.business.hours
  .map((h) => `${h.day.length > 1 ? `${h.day[0]}–${h.day[h.day.length - 1]}` : h.day[0]} ${h.opens}–${h.closes}`)
  .join(', ');

export const landingSlugs = [
  'duolingo-english-test-ethiopia',
  'duolingo-test-center-addis-ababa',
  'duolingo-english-test-price-ethiopia',
  'duolingo-test-preparation',
  'duolingo-test-materials',
  'ielts-in-ethiopia',
  'toefl-in-ethiopia',
  'duolingo-vs-ielts',
  'duolingo-vs-toefl',
  'duolingo-vs-ielts-vs-toefl-ethiopia',
] as const;

export type LandingSlug = (typeof landingSlugs)[number];

function crumbs(locale: Locale, name: string, path: string) {
  return [
    { name: 'Home', url: localePath(locale, '/') },
    { name, url: localePath(locale, path) },
  ];
}

export function getLandingEn(slug: LandingSlug, locale: Locale): LandingContent {
  const map: Record<LandingSlug, () => LandingContent> = {
    'duolingo-english-test-ethiopia': () => ({
      eyebrow: 'Duolingo English Test · Ethiopia · 2026',
      title: 'How to take the Duolingo English Test in Ethiopia (2026)',
      metaTitle: 'How to Take the Duolingo English Test in Ethiopia (2026)',
      metaDescription: `Take the Duolingo English Test in Ethiopia for ${testOnlyLabel}: 24-hour results, 1:1 prep since 2022 and a Bole test center. Pay after result if eligible.`,
      keywords: [
        'duolingo english test in ethiopia',
        'duolingo english test ethiopia',
        'where can i take the duolingo english test in ethiopia',
        'duolingo english test center',
        'duolingo test center',
        'det center',
      ],
      lede: '',
      primaryCta: { label: 'Book your test room', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20DET%20test%20room.' },
      secondaryCta: { label: 'View package price', href: '/duolingo-english-test-price-ethiopia' },
      breadcrumbs: crumbs(locale, 'DET in Ethiopia', '/duolingo-english-test-ethiopia'),
      stats: [
        { strong: 'Since 2022', label: 'DET prep in Addis Ababa' },
        { strong: testOnlyLabel, label: 'Official $70 test, paid in dollars for you' },
        { strong: packageLabel, label: 'With our Bole test center (pay after result for eligible students)' },
      ],
      sections: [
        {
          heading: 'Duolingo English Test in Ethiopia',
          paragraphs: [
            'The Duolingo English Test (DET) is a one-hour, computer-adaptive online exam accepted by thousands of universities. Confirm your universities accept the DET before you book.',
          ],
        },
        {
          heading: 'Step by step: taking the Duolingo English Test in Ethiopia',
          list: [
            'Check that every university on your list accepts the Duolingo English Test, and note the score each one asks for.',
            `Buy the test: Duolingo only accepts dollar payments, so Lingua buys the official $70 test for you — ${testOnlyLabel}.`,
            'Prepare: practise every question type, or book 1:1 Duolingo English Test prep with Lingua.',
            `Take the test at home, or at our Bole test center with a prepared room, laptop and backup power (${packageLabel} in total).`,
            'Bring your passport or national ID — the name must match your Duolingo account.',
            'Get your official result within 24 hours when you book through Lingua, then send it to your universities from your Duolingo account.',
          ],
        },
        {
          heading: 'Duolingo English Test price in Ethiopia',
          paragraphs: [
            `${priceSentence}, with a full-test guarantee. Eligible test-center students can pay after their result. See the price page for the full breakdown.`,
          ],
        },
        {
          heading: 'Where can I take the Duolingo English Test in Ethiopia?',
          paragraphs: [whereToTakeAnswer],
        },
      ],
      faq: {
        title: 'DET in Ethiopia 2026 — FAQ',
        items: [
          {
            q: 'How much is the Duolingo English Test in Ethiopia?',
            a: `${priceSentence}. There is nothing else to pay.`,
          },
          {
            q: 'Where can I take the Duolingo English Test in Ethiopia?',
            a: whereToTakeAnswer,
          },
          {
            q: 'What do I need to bring to the test?',
            a: 'Bring your passport or national ID. It must match the name on your Duolingo account.',
          },
          {
            q: 'Can I pay after my result?',
            a: 'Eligible students can test at Lingua’s Bole test center and pay after their result is available. Terms and eligibility apply.',
          },
        ],
      },
      ctaCard: {
        title: 'Book your Duolingo English Test',
        text: 'Choose a test time and get a ready Addis Ababa test setup for your official DET.',
        primary: 'Book your test room',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'Duolingo English Test Center', path: '/duolingo-test-center-addis-ababa' },
          { label: 'Duolingo test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'DET preparation', path: '/duolingo-test-preparation' },
          { label: 'DET materials', path: '/duolingo-test-materials' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
          { label: 'Duolingo English Test FAQ', path: '/faq' },
        ],
      },
    }),

    'duolingo-test-center-addis-ababa': () => ({
      eyebrow: 'Duolingo test & exam center · Bole, Addis Ababa · 2026',
      title: 'Duolingo English Test & Exam Center in Addis Ababa',
      metaTitle: 'Duolingo English Test Center in Addis Ababa (Bole) | Lingua',
      metaDescription: `Where to take the Duolingo English Test in Ethiopia: our Bole exam center with laptop, backup power and internet. Test ${testOnlyLabel}; ${packageLabel} with center.`,
      keywords: [
        'duolingo english test center',
        'duolingo test center',
        'duolingo exam center',
        'duolingo exam center addis ababa',
        'duolingo english test center addis ababa',
        'where can i take the duolingo english test in ethiopia',
        'duolingo test room addis ababa',
        'det center',
        'duolingo test center addis ababa',
        'duolingo test center ethiopia',
        'duolingo english test partner addis ababa',
        'duolingo test partner ethiopia',
        'duolingo english test',
      ],
      lede: '',
      primaryCta: { label: 'Book your test room', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20DET%20test%20room.' },
      secondaryCta: { label: 'Register and practice free', href: 'https://englishtest.duolingo.com/' },
      breadcrumbs: crumbs(locale, 'DET center', '/duolingo-test-center-addis-ababa'),
      stats: [
        { strong: packageLabel, label: `Test + test center (test alone: ${testOnlyLabel})` },
        { strong: 'Full-test guarantee', label: 'Backup power and internet' },
        { strong: 'Pay after result', label: 'For eligible students' },
      ],
      sections: [
        {
          heading: 'A Partner-tier Duolingo partner in Addis Ababa',
          paragraphs: [
            'Lingua is a Partner-tier member of the Duolingo English Test Global Partner Network (GPN), one of only three in Africa. Students who book through us get their official result within 24 hours instead of the standard 2 days, in a verified, reliable environment for the exam.',
          ],
        },
        {
          heading: 'Where can I take the Duolingo English Test in Ethiopia?',
          paragraphs: [whereToTakeAnswer],
        },
        {
          heading: 'What is included',
          list: [
            'Full-test guarantee: backup power and reliable internet',
            'Prepared test room in Bole, Addis Ababa',
            'Laptop and camera setup',
            'Pre-test check for your ID, camera, and microphone',
            'Local test-day support',
          ],
        },
        {
          heading: 'Full-test guarantee',
          paragraphs: [guaranteeText],
        },
        {
          heading: 'How to book',
          list: [
            'Call or message us at 09-47-44-84-40 to choose a test time.',
            'We confirm your booking and prepare your test setup.',
            'Bring your passport or national ID on test day.',
          ],
        },
        {
          heading: 'Location',
          paragraphs: [
            `Visit us in person at ${siteConfig.business.streetAddress}, ${siteConfig.business.locality}, Ethiopia. We share arrival instructions after you book.`,
            `Opening hours: ${hoursText}.`,
          ],
          callout: 'Bring a valid government-issued photo ID that matches the name on your Duolingo account.',
        },
      ],
      faq: {
        title: 'Duolingo English Test Center FAQ',
        items: [
          {
            q: 'What does the test center cost?',
            a: `${priceSentence}.`,
          },
          {
            q: 'Is this an official Duolingo exam center?',
            a: 'The Duolingo English Test is an online test, so Duolingo doesn’t run exam halls. Lingua’s Bole test center is a prepared place to take the official online test, run by a Partner-tier member of Duolingo’s Global Partner Network — with your result in 24 hours.',
          },
          {
            q: 'What happens if the power or internet cuts out during my test?',
            a: guaranteeText,
          },
          {
            q: 'Can I pay after my result?',
            a: 'Yes — eligible students can test at the Addis Ababa center and pay after their result is available. Terms and eligibility apply; message us to confirm.',
          },
          {
            q: 'What should I bring?',
            a: 'Bring a valid government-issued photo ID that matches the name on your Duolingo account.',
          },
          {
            q: 'Can I take the test at home instead?',
            a: `Yes — buy just the test from us for ${testOnlyLabel} and take it at home if your internet, room, laptop, camera, and power meet Duolingo’s rules. The test center is for students who want a ready, reliable setup.`,
          },
        ],
      },
      ctaCard: {
        title: 'Book the Duolingo English Test Center',
        text: 'Message us to check eligibility, reserve a test time, and get testing-center support in Addis Ababa.',
        primary: 'Check your eligibility',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'Duolingo English Test in Ethiopia', path: '/duolingo-english-test-ethiopia' },
          { label: 'Duolingo test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'DET prep', path: '/duolingo-test-preparation' },
          { label: 'Duolingo English Test FAQ', path: '/faq' },
          { label: 'Student results', path: '/results' },
        ],
      },
    }),

    'duolingo-english-test-price-ethiopia': () => ({
      eyebrow: 'DET price · Ethiopia · Addis Ababa · 2026',
      title: `Duolingo English Test Price in Ethiopia (2026): ${testOnlyLabel}`,
      metaTitle: `Duolingo English Test Price in Ethiopia: ${testOnlyLabel} (2026)`,
      metaDescription: `Duolingo English Test price in Ethiopia: ${testOnlyLabel}. We pay the $70 in dollars for you. With our Bole test center: ${packageLabel}, results in 24h.`,
      keywords: [
        'duolingo test price in ethiopia',
        'duolingo price in ethiopia',
        'duolingo english test price in ethiopia',
        'duolingo test price in birr',
        'how much is the duolingo test in ethiopia',
        'duolingo english test fee ethiopia',
        'how much is det',
        'duolingo english test price',
        'duolingo english test price ethiopia',
        'duolingo test cost ethiopia',
        'duolingo english test',
      ],
      lede: `The Duolingo English Test costs ${testOnlyLabel} in Ethiopia through Lingua. Duolingo charges $70 and only accepts dollar cards, so we pay it in dollars for you. Add our Bole test center and it is ${packageLabel} in total, with results in 24 hours.`,
      primaryCta: {
        label: 'Check your eligibility',
        href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.',
      },
      secondaryCta: { label: 'View the testing center', href: '/duolingo-test-center-addis-ababa' },
      breadcrumbs: crumbs(locale, 'DET price', '/duolingo-english-test-price-ethiopia'),
      stats: [
        { strong: testOnlyLabel, label: 'Duolingo English Test (official $70 fee)' },
        { strong: packageLabel, label: 'With our Bole test center' },
        { strong: '24-hour results', label: 'The standard is 2 days' },
        ratingStat,
      ],
      sections: [
        {
          heading: 'Duolingo English Test price in birr',
          list: [
            `Duolingo English Test only — ${testOnlyLabel}: the official $70 test, bought in dollars for you. Take it from home.`,
            `Test + Lingua test center — ${packageLabel}: adds ${servicesLabel} of test-center services — a prepared room in Bole, laptop and camera, backup power and reliable internet, setup check and test-day support.`,
            'Results in 24 hours with either option — Duolingo charges $39 for its faster-results option',
            'No extra fees',
          ],
        },
        {
          heading: 'No dollar card? We pay for you',
          paragraphs: [
            `Duolingo only accepts payment in dollars, by international card. Most students in Ethiopia don’t have one, so Lingua buys the official $70 test for you and you pay us ${testOnlyLabel} locally.`,
          ],
        },
        {
          heading: 'Full-test guarantee',
          paragraphs: [guaranteeText],
        },
        {
          heading: 'Pay after your result',
          paragraphs: [
            'Eligible students who take the test at our Bole test center can pay after their result is available — not in full before test day. Terms and eligibility apply; message us to confirm.',
          ],
        },
        {
          heading: 'How to book',
          list: [
            'Call or message us at 09-47-44-84-40 to check eligibility and choose a test time.',
            'We confirm your booking and prepare your test setup.',
            'Bring your passport or national ID that matches your Duolingo account.',
          ],
        },
      ],
      faq: {
        title: 'Duolingo English Test price FAQ',
        items: [
          {
            q: 'How much is the Duolingo English Test in Ethiopia?',
            a: `${priceSentence}. There is nothing else to pay.`,
          },
          {
            q: 'What is the Duolingo test price in birr?',
            a: `${testOnlyLabel} for the official $70 Duolingo English Test, or ${packageLabel} if you take it at our Bole test center.`,
          },
          {
            q: 'How do I pay for the Duolingo English Test without a dollar card?',
            a: `You don’t need one. Lingua buys the official $70 test for you in dollars, and you pay us ${testOnlyLabel} locally.`,
          },
          {
            q: 'Can I pay after my result?',
            a: 'Yes — eligible students who test at our Bole test center can pay after their result is available. Terms and eligibility apply; message us to confirm.',
          },
          {
            q: 'Can I take the test from home?',
            a: `Yes — buy just the test for ${testOnlyLabel} and take it at home if your room, internet, power, and device meet Duolingo’s requirements. Many students choose the test center to avoid setup and connection problems.`,
          },
          {
            q: 'What do I need to bring?',
            a: 'Bring your passport or national ID. It must match the name on your Duolingo account.',
          },
        ],
      },
      ctaCard: {
        title: 'Check your eligibility to pay after your result',
        text: 'Message us to confirm eligibility, choose a test time, and book your Duolingo English Test in Addis Ababa.',
        primary: 'Check your eligibility',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET overview', path: '/duolingo-english-test-ethiopia' },
          { label: 'Duolingo test center', path: '/duolingo-test-center-addis-ababa' },
          { label: 'Duolingo vs IELTS vs TOEFL cost', path: '/duolingo-vs-ielts-vs-toefl-ethiopia' },
          { label: 'TOEFL exam price in Ethiopia', path: '/toefl-in-ethiopia' },
          { label: 'Duolingo English Test preparation', path: '/duolingo-test-preparation' },
          { label: 'Duolingo English Test FAQ', path: '/faq' },
        ],
      },
      schema: [packageOfferSchema(), aggregateRatingSchema()],
    }),

    'duolingo-test-preparation': () => ({
      eyebrow: 'Prep program · Since 2022 · 2026',
      title: 'Duolingo English Test preparation in Addis Ababa (2026)',
      metaTitle: 'Duolingo English Test Preparation in Addis Ababa | Lingua',
      lede:
        'Lingua’s Duolingo English Test preparation is 1:1 coaching for the adaptive DET format — drills, score targets, and flexible scheduling so you walk in ready.',
      primaryCta: { label: 'Start prep consult', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Study materials', href: '/duolingo-test-materials' },
      breadcrumbs: crumbs(locale, 'DET preparation', '/duolingo-test-preparation'),
      stats: [
        { strong: '1:1', label: 'Coaching, not crowded classes' },
        { strong: 'Adaptive', label: 'Drills matched to DET formats' },
        { strong: 'Since 2022', label: 'DET prep trusted in Addis Ababa' },
      ],
      sections: [
        {
          heading: 'What our DET prep covers',
          list: [
            'Baseline practice test and realistic score target for your universities.',
            'Question-type drills: interactive reading/listening, listen-and-type, speaking and writing samples.',
            'Timing strategy for the adaptive engine — when to push, when not to guess.',
            'Mock sessions that feel like exam day.',
            'Optional test purchase + exam-room package when you are ready to sit.',
          ],
        },
        {
          heading: 'The Duolingo English Test question types we train',
          paragraphs: [
            'The DET is adaptive: questions get harder or easier based on your answers, so practising each question type matters more than memorising answers. We work through every type you will see, starting with your weakest:',
          ],
          list: [
            'Reading: Read and Complete, Read and Select, Interactive Reading',
            'Listening: Listen and Type, Interactive Listening',
            'Speaking: Read Aloud, Speak About the Photo, Read Then Speak, Listen Then Speak, and the Speaking Sample',
            'Writing: Write About the Photo, Read Then Write, Interactive Writing, and the Writing Sample',
          ],
        },
        {
          heading: 'How a Lingua prep plan works',
          list: [
            'Free consultation: we look at your target universities and the score they require.',
            'Baseline practice test to see where you start and which skills cost you the most points.',
            '1:1 sessions focused on your weakest question types, scheduled around your classes or work.',
            'Timed mock tests until your practice scores reach your target.',
            `Book the real test with us when you are ready: ${testOnlyLabel} for the test, or ${packageLabel} at our Bole test center — results in 24 hours.`,
          ],
        },
        {
          heading: 'Who it is for',
          paragraphs: [
            'Students aiming for undergraduate or graduate admission abroad who need a DET score on a deadline. Also for applicants who already tried once and need a focused retake plan.',
          ],
        },
        {
          heading: 'How long prep takes',
          paragraphs: [
            'Many students improve meaningfully in 3–6 weeks with consistent practice. Exact length depends on your baseline and target (for example 105 vs 125). We set the plan in the first consultation.',
            'Not sure what score you need? Our Duolingo English Test score chart shows what each score means and how it compares with IELTS and TOEFL levels.',
          ],
        },
        {
          heading: 'Real scores from Lingua students',
          paragraphs: [
            'Lingua students have reached scores up to 140 (CEFR C1, Advanced). Every certificate on our results page is an official Duolingo English Test result from a student who prepared with us.',
          ],
        },
      ],
      faq: {
        title: 'Prep FAQ',
        items: [
          {
            q: 'Is prep only for Duolingo?',
            a: 'DET is our flagship program since 2022. TOEFL iBT and IELTS preparation are launching soon.',
          },
          {
            q: 'How many points can I improve?',
            a: 'It depends on your starting level and how much you practise. Students who prepare properly between attempts often gain 10–20 points; we set a realistic target in your first consultation.',
          },
          {
            q: 'Do I have to buy the test through Lingua?',
            a: `No, but you can: we buy the official $70 test in dollars for you for ${testOnlyLabel}, or ${packageLabel} with our Bole test center.`,
          },
          {
            q: 'Can you help if I already took the test and scored too low?',
            a: 'Yes. Bring your score report and we will build a retake plan around the question types that cost you the most points.',
          },
        ],
      },
      ctaCard: {
        title: 'Build your score plan',
        text: 'Book a free consultation with your target universities and current level — we will outline weeks, focus areas, and exam logistics.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET materials', path: '/duolingo-test-materials' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
          { label: 'How to prepare blog', path: '/blog/how-to-prepare-duolingo-english-test-ethiopia' },
          { label: 'Student results', path: '/results' },
          { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
        ],
      },
      schema: [
        courseSchema({
          name: 'Duolingo English Test Preparation',
          description:
            'One-to-one Duolingo English Test preparation in Addis Ababa, Ethiopia — adaptive format coaching, practice, and score support.',
          urlPath: '/duolingo-test-preparation',
          locale,
        }),
      ],
    }),

    'duolingo-test-materials': () => ({
      eyebrow: 'Study guide · Duolingo English Test',
      title: 'Duolingo English Test materials & practice (Ethiopia)',
      metaTitle: 'Duolingo English Test Practice & Materials | Lingua',
      metaDescription:
        'Free official Duolingo English Test practice, materials for every question type, a weekly study plan and what to avoid, from a Duolingo partner in Addis Ababa.',
      keywords: [
        'duolingo english test materials',
        'duolingo english test practice',
        'duolingo english test practice test',
        'duolingo english test preparation materials',
        'duolingo english test sample questions',
        'det practice test',
      ],
      lede:
        'Use the right Duolingo English Test materials: official practice, question-type drills, and a simple study plan. Lingua students in Ethiopia combine free official tools with coached practice for higher first-attempt scores.',
      primaryCta: { label: 'Get a study plan', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Prep program', href: '/duolingo-test-preparation' },
      breadcrumbs: crumbs(locale, 'DET materials', '/duolingo-test-materials'),
      sections: [
        {
          heading: 'Start with official Duolingo practice',
          paragraphs: [
            'Begin at englishtest.duolingo.com with free practice tests and sample questions. Official materials mirror the adaptive engine better than random third-party dumps.',
            'Take one full practice test before you buy prep — your baseline decides how many weeks you need.',
          ],
        },
        {
          heading: 'Free official Duolingo English Test materials',
          list: [
            'The free practice test on englishtest.duolingo.com — it uses the real question types and gives you an estimated score range.',
            'The Official Guide for test takers — a free guide from Duolingo that explains every question type, the test rules and how scoring works.',
            'Repeat the free practice test every week or two to track your progress.',
            'Your score report after a real attempt — the subscores show which skill to work on next.',
          ],
          callout:
            'The Duolingo language-learning app is not Duolingo English Test practice. It builds general English, but it does not train the timed question types you will see on test day.',
        },
        {
          heading: 'Practice materials for each question type',
          table: {
            headers: ['Question type', 'Skill it tests', 'How to practise'],
            rows: [
              ['Read and Complete', 'Vocabulary and spelling', 'Read short English articles and fill in the missing letters of words'],
              ['Read and Select', 'Recognising real English words', 'Review academic word lists and common spelling patterns'],
              ['Listen and Type', 'Listening and spelling', 'Write out short sentences from English audio, then check them'],
              ['Read Aloud', 'Pronunciation', 'Record yourself reading sentences and compare with a native speaker'],
              ['Write About the Photo', 'Writing', 'Describe everyday photos in full sentences against a 1-minute timer'],
              ['Speak About the Photo, Read Then Speak, Listen Then Speak', 'Speaking', 'Answer prompts aloud for at least 30 seconds and record yourself'],
              ['Read Then Write, Interactive Writing', 'Writing', 'Write 50+ words on a topic in 5 minutes, then edit for grammar'],
              ['Interactive Reading, Interactive Listening', 'Comprehension', 'Read passages and listen to conversations, then answer questions'],
            ],
          },
        },
        {
          heading: 'Sample weekly study plan',
          table: {
            headers: ['Day', 'Focus', 'Time'],
            rows: [
              ['Mon', 'Interactive reading + vocabulary', '45–60 min'],
              ['Tue', 'Listen and type + listen and select', '45 min'],
              ['Wed', 'Speaking samples (record + review)', '45 min'],
              ['Thu', 'Writing samples timed', '45 min'],
              ['Fri', 'Weakest question type drills', '45–60 min'],
              ['Sat', 'Mini mock (selected sections)', '60–90 min'],
              ['Sun', 'Rest or light reading in English', '20 min'],
            ],
          },
        },
        {
          heading: 'How to use practice test scores',
          list: [
            'Take one practice test before you start, and write down your score range.',
            'Retest every one to two weeks. If your range does not move, change the question types you are drilling.',
            'Aim about 10 points above your university’s minimum, because your official score can land at the low end of your practice range.',
            'Book the official test once your practice range sits above your target on two tests in a row.',
          ],
        },
        {
          heading: 'Everyday English that builds your score',
          paragraphs: [
            'Between practice sessions, read and listen to real English for 20–30 minutes a day: news articles, podcasts, lectures and English videos with subtitles. Write down new words with an example sentence, and say your answers out loud. Speaking and writing are where many of our students lose the most points, because they get the least practice.',
          ],
        },
        {
          heading: 'What to avoid',
          paragraphs: [
            'Do not rely only on shared “real test” PDFs. The DET is adaptive; leaked static sets teach the wrong habits. Prefer official practice plus coached feedback on your actual weak types.',
          ],
          callout: 'Need structure? Lingua’s prep program turns this plan into 1:1 sessions with accountability.',
        },
      ],
      faq: {
        title: 'Duolingo English Test materials FAQ',
        items: [
          {
            q: 'Are free DET materials enough?',
            a: 'Free official practice is excellent for familiarity. Students stuck below their target usually need feedback on speaking, writing, and timing.',
          },
          {
            q: 'Is there an official Duolingo English Test guide?',
            a: 'Yes. Duolingo publishes a free Official Guide for test takers that explains every question type and the test rules. Use it together with the free practice test.',
          },
          {
            q: 'How many practice tests should I take?',
            a: 'One at the start to find your baseline, then one every one to two weeks to track progress. Spend most of your time drilling weak question types, not repeating full tests.',
          },
          {
            q: 'Can I use the Duolingo app to prepare?',
            a: 'It helps with general English, but it is not test practice. Use the free official practice test and question-type drills for the Duolingo English Test itself.',
          },
          {
            q: 'Where can I take the test after I practise?',
            a: whereToTakeAnswer,
          },
        ],
      },
      ctaCard: {
        title: 'Practice with a coach',
        text: 'Bring your baseline score to a free consultation — we will prioritise the materials that move your number.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET format explained', path: '/blog/duolingo-english-test-format-explained' },
          { label: 'DET preparation', path: '/duolingo-test-preparation' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
          { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'Duolingo test center Addis Ababa', path: '/duolingo-test-center-addis-ababa' },
          { label: 'DET vs IELTS', path: '/duolingo-vs-ielts' },
        ],
      },
    }),

    'ielts-in-ethiopia': () => ({
      eyebrow: 'IELTS · Ethiopia · 2026',
      title: 'IELTS in Ethiopia — what students need to know',
      metaTitle: 'IELTS in Ethiopia 2026: Format, Results & Alternatives',
      metaDescription: `IELTS in Ethiopia: Academic vs General Training, test format, results and validity — and when the Duolingo English Test (${testOnlyLabel}) is the faster choice.`,
      keywords: [
        'ielts in ethiopia',
        'ielts ethiopia',
        'ielts addis ababa',
        'ielts exam in ethiopia',
        'ielts test ethiopia',
        'ielts or duolingo',
      ],
      lede:
        'Searching for IELTS in Ethiopia? Here is how the test works, how long results take, and when you need it. Lingua’s IELTS prep is launching soon — and if your universities accept the Duolingo English Test, it is usually faster and cheaper.',
      primaryCta: { label: 'Discuss IELTS vs DET', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Compare DET vs IELTS', href: '/duolingo-vs-ielts' },
      breadcrumbs: crumbs(locale, 'IELTS in Ethiopia', '/ielts-in-ethiopia'),
      sections: [
        {
          heading: 'IELTS for Ethiopian applicants',
          paragraphs: [
            'IELTS (Academic) remains widely accepted for UK, Australia, Canada, and many European programs. It tests listening, reading, writing, and speaking, usually over a longer session than the DET, at a higher fee.',
            'In Addis Ababa, students often need IELTS when a target university does not yet accept Duolingo — or when a visa pathway specifically lists IELTS.',
          ],
        },
        {
          heading: 'IELTS Academic or General Training?',
          paragraphs: [
            'IELTS Academic is the version universities ask for. IELTS General Training is mainly for work and migration. Some UK visa routes need a specific version, IELTS for UKVI. Check your university and visa pages before you book, because booking the wrong version means paying again.',
          ],
        },
        {
          heading: 'IELTS test format',
          table: {
            headers: ['Section', 'Time', 'What you do'],
            rows: [
              ['Listening', '30 minutes', 'Answer questions on four recordings'],
              ['Reading', '60 minutes', 'Answer questions on three long passages'],
              ['Writing', '60 minutes', 'Two tasks: describe a chart or diagram, then write an essay'],
              ['Speaking', '11–14 minutes', 'A face-to-face interview with an examiner, sometimes on a different day'],
            ],
          },
          callout:
            'In total IELTS takes about 2 hours 45 minutes, and scores are reported in bands from 0 to 9. The Duolingo English Test takes about 1 hour and is scored from 10 to 160.',
        },
        {
          heading: 'IELTS results and score validity',
          paragraphs: [
            'Computer-delivered IELTS results usually arrive within a few days; paper-based results take about 13 days. Most universities accept IELTS scores for two years.',
            'With Lingua, Duolingo English Test results arrive within 24 hours (the standard is up to 2 days), and the score is also valid for two years.',
          ],
        },
        {
          heading: 'How to book IELTS in Ethiopia',
          list: [
            'Confirm the exact version your university or visa needs: Academic, General Training or IELTS for UKVI.',
            'Book with an official IELTS test centre in Addis Ababa through the official IELTS website.',
            'Check the current fee with the test centre before you pay — it is set by the provider, not by Lingua.',
            'Bring the same passport you used when you booked; the name must match exactly.',
            'Book early: test dates fill up near university deadlines, and you may need time for a retake.',
          ],
        },
        {
          heading: 'Lingua’s IELTS plans',
          paragraphs: [
            'IELTS preparation at Lingua is launching soon, alongside our live Duolingo English Test program. Today we can still advise you on which test fits your shortlist and timeline.',
          ],
          callout:
            'Honest note: we are not claiming an active IELTS course yet. We will not hide keywords or pretend otherwise.',
        },
        {
          heading: 'When to choose DET instead',
          list: [
            'Your universities accept the Duolingo English Test.',
            'You need results within days, not weeks.',
            `Budget matters — the Duolingo English Test is ${testOnlyLabel} through Lingua, while IELTS often costs $200 or more.`,
            'You want prep and a ready test room available now in Addis Ababa.',
          ],
        },
      ],
      faq: {
        title: 'IELTS FAQ',
        items: [
          {
            q: 'Does Lingua offer IELTS classes now?',
            a: 'IELTS prep is launching soon. DET prep, purchase, and exam-room support are available today.',
          },
          {
            q: 'Should I take IELTS or Duolingo?',
            a: 'Check each university. If DET is accepted and deadlines are tight, DET is often the practical choice.',
          },
          {
            q: 'How long does the IELTS test take?',
            a: 'About 2 hours 45 minutes for Listening, Reading and Writing, plus an 11–14 minute Speaking test that may be on a different day. The Duolingo English Test takes about 1 hour in one sitting.',
          },
          {
            q: 'How long are IELTS and Duolingo English Test scores valid?',
            a: 'Most universities accept both for two years from the test date. Check each university’s rules, because some ask for a more recent score.',
          },
          {
            q: 'Do universities accept the Duolingo English Test instead of IELTS?',
            a: 'Thousands of universities do, including many in the USA, Canada and Europe. Visa routes that name IELTS, such as UK visas that need IELTS for UKVI, do not accept it, so check both your university and your visa rules.',
          },
        ],
      },
      ctaCard: {
        title: 'Pick the right test',
        text: 'Share your university list — we will tell you whether IELTS, TOEFL, or DET fits best.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET vs IELTS', path: '/duolingo-vs-ielts' },
          { label: 'Duolingo vs IELTS vs TOEFL in Ethiopia', path: '/duolingo-vs-ielts-vs-toefl-ethiopia' },
          { label: 'TOEFL in Ethiopia', path: '/toefl-in-ethiopia' },
          { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
          { label: 'DET in Ethiopia', path: '/duolingo-english-test-ethiopia' },
        ],
      },
    }),

    'toefl-in-ethiopia': () => ({
      eyebrow: 'TOEFL · Ethiopia · Exam fee 2026',
      title: `TOEFL Exam Price in Ethiopia (2026): ${toeflFeeUsd}`,
      metaTitle: `TOEFL Exam Price & Fee in Ethiopia 2026: ${toeflFeeUsd} | Lingua`,
      metaDescription: `TOEFL iBT exam fee in Ethiopia: ${toeflFeeUsd} (${toeflFeeBirrLabel}). The Duolingo English Test costs ${testOnlyLabel} through Lingua, with results in 24 hours.`,
      keywords: [
        'toefl exam price in ethiopia',
        'toefl exam fee',
        'toefl exam fee in ethiopia',
        'toefl exam in ethiopia',
        'how much is toefl exam in ethiopia',
        'toefl ethiopia',
        'toefl addis ababa',
        'toefl price ethiopia',
      ],
      lede:
        `The TOEFL iBT exam fee in Ethiopia is ${toeflFeeUsd}, paid to ETS in dollars — ${toeflFeeBirrLabel}. If your universities accept the Duolingo English Test, you can take it for ${testOnlyLabel} through Lingua, less than half the price, with results in 24 hours.`,
      primaryCta: { label: 'Discuss TOEFL vs DET', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Compare DET vs TOEFL', href: '/duolingo-vs-toefl' },
      breadcrumbs: crumbs(locale, 'TOEFL in Ethiopia', '/toefl-in-ethiopia'),
      sections: [
        {
          heading: 'TOEFL exam price in Ethiopia',
          paragraphs: [
            `The official TOEFL iBT exam fee in Ethiopia is ${toeflFeeUsd} (ETS fee table, December 2026). ETS charges it in dollars, so in birr it is ${toeflFeeBirrLabel}. Rescheduling and late registration cost extra.`,
            'ETS can change its fees, so confirm the current amount on the official TOEFL site before you pay.',
          ],
        },
        {
          heading: 'TOEFL exam fee vs Duolingo English Test price',
          table: {
            headers: ['', 'TOEFL iBT', 'Duolingo English Test'],
            rows: [
              ['Exam fee in Ethiopia', `${toeflFeeUsd} (${toeflFeeBirrLabel})`, `$70 — ${testOnlyLabel} through Lingua`],
              ['Test length', '~2 hours', '~1 hour'],
              ['Results', 'Often ~4–8 days', '24 hours through Lingua (2 days standard)'],
              ['Where to take it', 'ETS test center or at home', `At home, or Lingua’s Bole test center (${packageLabel})`],
            ],
          },
          callout: 'If every university on your list accepts the Duolingo English Test, you save more than half the exam fee and get your result in a day.',
        },
        {
          heading: 'When Ethiopian students need TOEFL',
          paragraphs: [
            'TOEFL iBT is still required or preferred by some US graduate programs and departments. It is longer and usually more expensive than the Duolingo English Test.',
            'If every school on your list accepts DET, you may not need TOEFL. If even one must-have program requires TOEFL only, plan for that earlier.',
          ],
        },
        {
          heading: 'Lingua TOEFL status',
          paragraphs: [
            'TOEFL iBT preparation is launching soon at Lingua. Our live offering today is Duolingo English Test preparation, secure purchase, and exam-room support in Addis Ababa.',
          ],
          callout:
            'We state this clearly on purpose — no hidden TOEFL tags, only honest pages that still help you choose.',
        },
        {
          heading: 'Practical next step',
          list: [
            'Export your university English requirements into a sheet.',
            'Mark DET-accepted vs TOEFL-only programs.',
            'Book a Lingua consultation to sequence tests around deadlines.',
          ],
        },
      ],
      faq: {
        title: 'TOEFL FAQ',
        items: [
          {
            q: 'What is the TOEFL exam price in Ethiopia?',
            a: `The TOEFL iBT exam fee in Ethiopia is ${toeflFeeUsd}, paid to ETS in dollars (${toeflFeeBirrLabel}). Rescheduling and late registration cost extra. Confirm the current fee on the ETS site before you pay.`,
          },
          {
            q: 'How much is the TOEFL exam fee compared with the Duolingo English Test?',
            a: `TOEFL iBT costs ${toeflFeeUsd} in Ethiopia. The Duolingo English Test costs $70 — ${testOnlyLabel} through Lingua, or ${packageLabel} with our Bole test center — so it is less than half the price if your universities accept it.`,
          },
          {
            q: 'Can I use DET instead of TOEFL?',
            a: 'Only if the university program accepts DET. Never assume — check the admissions page.',
          },
        ],
      },
      ctaCard: {
        title: 'Map your test plan',
        text: 'Bring your shortlist to a free consult. We will flag TOEFL-only schools and DET-friendly ones.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET vs TOEFL', path: '/duolingo-vs-toefl' },
          { label: 'DET price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'IELTS in Ethiopia', path: '/ielts-in-ethiopia' },
          { label: 'DET prep', path: '/duolingo-test-preparation' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
          { label: 'Duolingo English Test FAQ', path: '/faq' },
        ],
      },
    }),

    'duolingo-vs-ielts': () => ({
      eyebrow: 'Comparison · 2026',
      title: 'Duolingo vs IELTS — which should Ethiopian students take?',
      metaTitle: 'Duolingo vs IELTS: Price, Format & Which to Take | Lingua',
      metaDescription: `Duolingo vs IELTS for Ethiopian students: ${testOnlyLabel} vs IELTS fees, 1 hour vs nearly 3, results in 24 hours, acceptance, and which test to take.`,
      keywords: [
        'duolingo vs ielts',
        'duolingo or ielts',
        'duolingo english test vs ielts',
        'is duolingo easier than ielts',
        'duolingo vs ielts ethiopia',
        'duolingo vs ielts price',
      ],
      lede:
        'Duolingo vs IELTS is one of the most common questions for applicants in Ethiopia. Use this comparison to pick based on university acceptance, cost, speed, and format — not marketing hype.',
      primaryCta: { label: 'Get a recommendation', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'DET overview', href: '/duolingo-english-test-ethiopia' },
      breadcrumbs: crumbs(locale, 'DET vs IELTS', '/duolingo-vs-ielts'),
      sections: [
        {
          heading: 'Duolingo vs IELTS side by side',
          table: {
            headers: ['Factor', 'Duolingo English Test', 'IELTS Academic'],
            rows: [
              ['Typical fee', `$70 — ${testOnlyLabel} through Lingua`, 'Often $200+, set by the test centre'],
              ['Length', '~1 hour, one sitting', '~2 hours 45 min, Speaking sometimes on another day'],
              ['Results', '24 hours with Lingua (2 days standard)', 'A few days (computer) to ~13 days (paper)'],
              ['Format', 'Adaptive, online, at home or at a test center', 'Four sections; Speaking face-to-face with an examiner'],
              ['Score scale', '10–160', 'Bands 0–9'],
              ['Valid for', '2 years', '2 years at most universities'],
              ['Best when', 'Universities accept DET; speed/cost matter', 'Required by school or visa pathway'],
            ],
          },
        },
        {
          heading: 'Price in Ethiopia: Duolingo vs IELTS',
          paragraphs: [
            `${priceSentence}. You can send your score to as many universities as you like at no extra cost.`,
            'IELTS fees are set by the official test centre and are usually much higher, often $200 or more, and retaking it means paying again. Confirm the current IELTS fee with the test centre before you budget.',
          ],
        },
        {
          heading: 'Format: what each test feels like',
          paragraphs: [
            'The Duolingo English Test is one hour on a computer. Questions are short and mixed — reading, listening, speaking and writing appear throughout — and they get harder or easier based on your answers. At the end you record a short video answer and a writing sample, which universities receive with your score.',
            'IELTS is four separate sections: Listening, Reading, Writing and a Speaking interview with a real examiner. The tasks are longer, such as a full essay and long reading passages, so stamina and time management matter more.',
          ],
        },
        {
          heading: 'How Duolingo and IELTS scores compare',
          paragraphs: [
            'Both tests map to the CEFR scale. A Duolingo English Test score of 100–125 is B2 (Upper-Intermediate), about IELTS 5.5–6.5; 130–150 is C1 (Advanced), about IELTS 7.0–8.0. This is a level comparison, not an official conversion, so see our score chart for the full table.',
          ],
        },
        {
          heading: 'Choose Duolingo if…',
          list: [
            'Your programs explicitly accept DET.',
            'You need a score quickly for a deadline.',
            'You want lower cost and can prep in Addis Ababa with Lingua now.',
          ],
        },
        {
          heading: 'Choose IELTS if…',
          list: [
            'A must-have university or visa route lists IELTS only.',
            'Your visa route needs a specific test, such as IELTS for UKVI for some UK visas.',
            'You are more comfortable with the longer, traditional four-skill format.',
          ],
          callout:
            'Lingua offers DET prep today; IELTS prep is launching soon. We will still help you decide.',
        },
      ],
      faq: {
        title: 'DET vs IELTS FAQ',
        items: [
          {
            q: 'Is DET easier than IELTS?',
            a: 'Not necessarily — it is different. Adaptive difficulty means hard items appear as you succeed. Prep for the format you will sit.',
          },
          {
            q: 'Which is cheaper in Ethiopia, Duolingo or IELTS?',
            a: `The Duolingo English Test. It costs ${testOnlyLabel} through Lingua (${packageLabel} with our Bole test center), while IELTS often costs $200 or more. Confirm the current IELTS fee with the official test centre.`,
          },
          {
            q: 'Which gives results faster?',
            a: 'The Duolingo English Test: within 24 hours when you book through Lingua, and up to 2 days as standard. Computer-delivered IELTS usually takes a few days, and paper-based IELTS about 13 days.',
          },
          {
            q: 'Do universities accept Duolingo instead of IELTS?',
            a: 'Thousands of universities do, including many in the USA, Canada and Europe. Always confirm on your program’s admissions page, and check your visa rules too.',
          },
          {
            q: 'Can I take the Duolingo English Test at home in Ethiopia?',
            a: whereToTakeAnswer,
          },
        ],
      },
      ctaCard: {
        title: 'Still unsure?',
        text: 'Send your university list on Telegram or book a consult — we will recommend DET or IELTS per school.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET vs TOEFL', path: '/duolingo-vs-toefl' },
          { label: 'Duolingo vs IELTS vs TOEFL in Ethiopia', path: '/duolingo-vs-ielts-vs-toefl-ethiopia' },
          { label: 'IELTS in Ethiopia', path: '/ielts-in-ethiopia' },
          { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
          { label: 'Universities accepting DET', path: '/blog/universities-accept-duolingo-english-test' },
        ],
      },
    }),

    'duolingo-vs-toefl': () => ({
      eyebrow: 'Comparison · 2026',
      title: 'Duolingo vs TOEFL — pick the right test for your applications',
      metaTitle: 'Duolingo vs TOEFL: Price, Results & Which to Take | Lingua',
      metaDescription: `Duolingo vs TOEFL in Ethiopia: ${testOnlyLabel} vs ${toeflFeeUsd}, 1 hour vs 2, results in 24 hours vs days, and how to choose for US universities.`,
      keywords: [
        'duolingo vs toefl',
        'duolingo or toefl',
        'duolingo english test vs toefl',
        'duolingo vs toefl ethiopia',
        'is duolingo accepted instead of toefl',
        'duolingo vs toefl price',
      ],
      lede:
        'Duolingo vs TOEFL comes down to acceptance lists and timelines. Ethiopian students targeting US schools should verify each department — then choose the faster, cheaper option when DET is allowed.',
      primaryCta: { label: 'Get a recommendation', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'TOEFL in Ethiopia', href: '/toefl-in-ethiopia' },
      breadcrumbs: crumbs(locale, 'DET vs TOEFL', '/duolingo-vs-toefl'),
      sections: [
        {
          heading: 'Duolingo vs TOEFL side by side',
          table: {
            headers: ['Factor', 'Duolingo English Test', 'TOEFL iBT'],
            rows: [
              ['Exam fee in Ethiopia', `$70 — ${testOnlyLabel} through Lingua`, `${toeflFeeUsd} (${toeflFeeBirrLabel})`],
              ['Length', '~1 hour', '~2 hours'],
              ['Results', '24 hours with Lingua (2 days standard)', 'Often ~4–8 days'],
              ['Format', 'Adaptive integrated skills', 'Reading, listening, speaking, writing sections'],
              ['Score scale', '10–160', '1–6 bands (0–120 before January 2026)'],
              ['Valid for', '2 years', '2 years'],
              ['Best when', 'DET accepted; need speed/cost', 'Program requires TOEFL specifically'],
            ],
          },
        },
        {
          heading: 'Price: Duolingo vs TOEFL in Ethiopia',
          paragraphs: [
            `The TOEFL iBT exam fee in Ethiopia is ${toeflFeeUsd}, paid to ETS in dollars — ${toeflFeeBirrLabel}. The Duolingo English Test is $70: ${testOnlyLabel} through Lingua, and we pay the dollar fee for you. With our Bole test center it is ${packageLabel} in total.`,
            'So the Duolingo English Test costs less than half as much as TOEFL, and you can send your score to as many universities as you like at no extra cost.',
          ],
        },
        {
          heading: 'What changed with TOEFL in 2026',
          paragraphs: [
            'TOEFL iBT tests taken from 21 January 2026 are scored on a new 1–6 band scale instead of 0–120, so universities now list both. Arizona State University, for example, asks graduate applicants for TOEFL 4 on the new scale (80 on the old one), or 105 on the Duolingo English Test.',
          ],
        },
        {
          heading: 'Duolingo vs TOEFL for US universities',
          paragraphs: [
            'Most Ethiopian students comparing these tests are applying to the USA. Many US universities accept both, but requirements differ by school and sometimes by level of study. The University of Arizona, for example, accepts the Duolingo English Test for undergraduates, but its Graduate College does not, so graduate applicants there need TOEFL or IELTS.',
          ],
          table: {
            headers: ['University', 'Duolingo English Test', 'TOEFL iBT (from Jan 2026)'],
            rows: [
              ['Arizona State University — undergraduate', '95 (most programs)', '3.5 overall, 3.5 per section'],
              ['Arizona State University — graduate', '105', '4'],
              ['University of Arizona — undergraduate', '110', '4'],
              ['University of Arizona — graduate', 'Not accepted', '4.0'],
              ['Northeastern University — undergraduate', '130–140 (middle 50% admitted)', '5.0–5.5 (middle 50% admitted)'],
            ],
          },
          callout:
            'Checked on official admissions pages in December 2026. Requirements change and some programs ask for more, so always confirm your exact program.',
        },
        {
          heading: 'Decision rule for Ethiopian applicants',
          paragraphs: [
            'If every program on your list accepts DET at your target score, DET is usually the practical first move. If a dream program is TOEFL-only, schedule TOEFL early and use DET only for schools that allow it.',
          ],
        },
        {
          heading: 'How Lingua helps',
          paragraphs: [
            'We prepare students for the Duolingo English Test today and can advise on sequencing if you also need TOEFL later. TOEFL prep at Lingua is launching soon.',
          ],
        },
      ],
      faq: {
        title: 'DET vs TOEFL FAQ',
        items: [
          {
            q: 'Do US universities accept DET?',
            a: 'Many do, including Arizona State University, Northeastern University and the University of Arizona (for undergraduates). Requirements differ by program, so always confirm on the admissions page.',
          },
          {
            q: 'Which is cheaper in Ethiopia, Duolingo or TOEFL?',
            a: `The Duolingo English Test: ${testOnlyLabel} through Lingua, compared with ${toeflFeeUsd} (${toeflFeeBirrLabel}) for TOEFL iBT.`,
          },
          {
            q: 'Is the Duolingo English Test easier than TOEFL?',
            a: 'It is shorter and its questions are shorter, but it is not easy. It adapts to your level, so harder questions appear as you answer correctly. Many students find the one-hour format less tiring than two hours of TOEFL.',
          },
          {
            q: 'How do I convert my TOEFL requirement to a Duolingo score?',
            a: 'Don’t convert it yourself. Use the Duolingo score each university publishes, and if a program lists only TOEFL, ask admissions whether it accepts the Duolingo English Test before you book. Our score chart shows how the levels compare.',
          },
        ],
      },
      ctaCard: {
        title: 'Build your testing timeline',
        text: 'We will map DET and/or TOEFL around your application and visa deadlines.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET vs IELTS', path: '/duolingo-vs-ielts' },
          { label: 'Duolingo vs IELTS vs TOEFL in Ethiopia', path: '/duolingo-vs-ielts-vs-toefl-ethiopia' },
          { label: 'TOEFL exam price in Ethiopia', path: '/toefl-in-ethiopia' },
          { label: 'DET price', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'Arizona State University DET requirements', path: '/blog/arizona-state-university-duolingo-english-test-requirements' },
          { label: 'University of Arizona DET requirements', path: '/blog/university-of-arizona-duolingo-english-test-requirements' },
          { label: 'Northeastern University DET requirements', path: '/blog/northeastern-university-duolingo-english-test-requirements' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
        ],
      },
    }),

    'duolingo-vs-ielts-vs-toefl-ethiopia': () => ({
      eyebrow: 'Comparison · Ethiopia · 2026',
      title: 'Duolingo vs IELTS vs TOEFL in Ethiopia (2026): Price, Format & Which Test to Take',
      metaTitle: 'Duolingo vs IELTS vs TOEFL Price Ethiopia | Lingua',
      metaDescription: 'Compare Duolingo, IELTS, and TOEFL prices in Ethiopia for 2026 — fees, length, format, university acceptance, and which test to take.',
      keywords: [
        'duolingo vs ielts vs toefl ethiopia',
        'ielts toefl duolingo price ethiopia',
        'english test comparison ethiopia',
        'which english test to take ethiopia',
        'duolingo vs ielts',
        'duolingo vs toefl',
      ],
      lede:
        'Which English test should you take in Ethiopia? It depends on your universities, budget, and deadline. This 2026 guide compares Duolingo, IELTS, and TOEFL on cost, length, format, and acceptance.',
      primaryCta: {
        label: 'Get a recommendation',
        href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.',
      },
      secondaryCta: { label: 'See DET price', href: '/duolingo-english-test-price-ethiopia' },
      breadcrumbs: crumbs(locale, 'Duolingo vs IELTS vs TOEFL', '/duolingo-vs-ielts-vs-toefl-ethiopia'),
      stats: [ratingStat],
      sections: [
        {
          heading: 'Quick answer: check university acceptance first',
          paragraphs: [
            'Always confirm which test each university on your list accepts before you pay. When the Duolingo English Test is accepted, it is usually the faster and more affordable option for Ethiopian students. Choose IELTS or TOEFL when a specific program or visa route requires it.',
          ],
        },
        {
          heading: 'Duolingo vs IELTS vs TOEFL in Ethiopia (2026)',
          table: {
            headers: ['Test', 'Ethiopia price (typical)', 'Duration', 'Best for'],
            rows: [
              ['Duolingo English Test', `${testOnlyLabel} test fee (${packageLabel} with Lingua test-center services, pay after result)`, '~1 hour', 'Universities that accept DET'],
              ['IELTS', '~19,000 ETB', '~2 hours 45 min', 'UK, visa, or IELTS-required programs'],
              ['TOEFL iBT', `${toeflFeeUsd} (${toeflFeeBirrLabel})`, '~2 hours', 'US programs or TOEFL-required departments'],
            ],
          },
          callout: 'IELTS and TOEFL figures are typical Addis Ababa fees reported by local providers as of 2026 and can change — confirm the exact current fee with the official provider before you budget. Only the Duolingo English Test is a live Lingua service today, with a pay-after-result option for eligible students.',
        },
        {
          heading: 'Duolingo English Test',
          paragraphs: [
            `The DET is a computer-adaptive online test accepted by thousands of universities. Through Lingua the official $70 test is ${testOnlyLabel}, or ${packageLabel} as a full package with a prepared Addis Ababa test center — and eligible students can pay after their result.`,
          ],
        },
        {
          heading: 'IELTS',
          paragraphs: [
            'IELTS (Academic) is widely accepted for the UK, Canada, Australia, and much of Europe, and is sometimes required for visas. It is a longer, four-skill test. Confirm the current fee with the official Ethiopian provider.',
          ],
        },
        {
          heading: 'TOEFL iBT',
          paragraphs: [
            'TOEFL iBT is preferred or required by some US programs and departments. It is longer and usually more expensive than the DET. Confirm the current ETS registration fee before you budget.',
          ],
        },
        {
          heading: 'Which test should you take?',
          list: [
            'All your programs accept DET → the Duolingo English Test is usually the practical, faster, lower-cost choice.',
            'A must-have university or visa route lists IELTS → plan for IELTS.',
            'A dream program is TOEFL-only → schedule TOEFL early and use DET for schools that allow it.',
          ],
        },
      ],
      faq: {
        title: 'Duolingo vs IELTS vs TOEFL FAQ',
        items: [
          {
            q: 'Which English test is cheapest in Ethiopia?',
            a: `The Duolingo English Test is usually the most affordable — the official $70 test is ${testOnlyLabel} through Lingua (${packageLabel} with our test-center services). IELTS and TOEFL fees are typically higher — confirm current fees with the official providers.`,
          },
          {
            q: 'Do universities accept the Duolingo English Test?',
            a: 'Thousands of universities accept the DET, including many popular destinations for Ethiopian students. Always confirm on each program’s admissions page.',
          },
          {
            q: 'Can I pay after my result with Lingua?',
            a: 'Eligible students can take the Duolingo English Test at Lingua’s Addis Ababa center and pay after their result. Terms and eligibility apply.',
          },
        ],
      },
      ctaCard: {
        title: 'Not sure which test to take?',
        text: 'Send your university list — we will tell you whether DET, IELTS, or TOEFL fits best, and how to book.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      schema: [aggregateRatingSchema()],
      related: {
        title: 'Related guides',
        items: [
          { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'Duolingo test center Addis Ababa', path: '/duolingo-test-center-addis-ababa' },
          { label: 'IELTS in Ethiopia', path: '/ielts-in-ethiopia' },
          { label: 'TOEFL in Ethiopia', path: '/toefl-in-ethiopia' },
          { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
        ],
      },
    }),
  };

  return map[slug]();
}



