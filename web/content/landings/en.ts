import type { LandingContent } from '@/components/LandingPage';
import { localePath, type Locale } from '@/lib/i18n';
import { courseSchema } from '@/components/schema/schemas';
import { siteConfig } from '@/lib/site';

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
      title: 'Duolingo English Test in Ethiopia (2026) — prep, purchase & exam room',
      metaTitle: 'Duolingo English Test Ethiopia 2026 — Prep & Exam Room | Lingua',
      metaDescription: 'Take the Duolingo English Test in Ethiopia without the stress. 1:1 prep since 2022, a prepared testing center in Addis Ababa, and a pay-after-result option for eligible students. Free consultation.',
      keywords: [
        'duolingo english test in ethiopia',
        'duolingo english test ethiopia',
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
        { strong: '12,999 ETB', label: 'Duolingo English Test' },
        { strong: '14,999 ETB', label: 'Testing center (pay after result for eligible students)' },
      ],
      sections: [
        {
          heading: 'Duolingo English Test in Ethiopia',
          paragraphs: [
            'The Duolingo English Test (DET) is a computer-adaptive English proficiency exam accepted by thousands of universities worldwide. It takes about one hour and is completed online with secure proctoring. Check that each university on your list accepts DET before booking.',
          ],
        },
        {
          heading: 'Duolingo English Test price in Ethiopia',
          list: [
            'Duolingo English Test: 12,999 ETB',
            'Lingua Addis Ababa testing center: 14,999 ETB',
            'Prepared test room, laptop, reliable internet, and power backup',
            'Local test-day support, with a pay-after-result option for eligible students',
          ],
        },
        {
          heading: 'How to book your DET',
          list: [
            'Call or message us at 09-47-44-84-40 to choose a test time.',
            'We confirm your booking and prepare your test setup.',
            'Bring your passport or national ID that matches your Duolingo account.',
          ],
        },
      ],
      faq: {
        title: 'DET in Ethiopia 2026 — FAQ',
        items: [
          {
            q: 'How much is the Duolingo English Test in Ethiopia?',
            a: 'The Duolingo English Test is 12,999 ETB through Lingua. Testing at Lingua’s Addis Ababa center with a prepared test-day setup is 14,999 ETB, and eligible students can pay after their result.',
          },
          {
            q: 'Can I take the Duolingo English Test in Addis Ababa?',
            a: 'Yes. You can take it at home when your room, internet, and equipment meet Duolingo rules, or book Lingua’s prepared test room in Addis Ababa.',
          },
          {
            q: 'What do I need to bring to the test?',
            a: 'Bring your passport or national ID. It must match the name on your Duolingo account.',
          },
          {
            q: 'Can I pay after my result?',
            a: 'Eligible students can test at Lingua’s Addis Ababa center and pay after their result is available. Terms and eligibility apply.',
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
        ],
      },
    }),

    'duolingo-test-center-addis-ababa': () => ({
      eyebrow: 'DET center · Addis Ababa · Ethiopia · 2026',
      title: 'Duolingo Test Center in Addis Ababa',
      metaTitle: 'Duolingo Test Center Addis Ababa 2026 | Lingua',
      metaDescription: 'Duolingo English Test center in Addis Ababa: test with a prepared room, laptop, internet, and power backup for 14,999 ETB. Eligible students can pay after their result.',
      keywords: [
        'duolingo english test center',
        'duolingo test center',
        'duolingo english test center addis ababa',
        'det center',
        'duolingo test center addis ababa',
        'duolingo test center ethiopia',
        'duolingo english test',
      ],
      lede: '',
      primaryCta: { label: 'Book your test room', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20DET%20test%20room.' },
      secondaryCta: { label: 'Register and practice free', href: 'https://englishtest.duolingo.com/' },
      breadcrumbs: crumbs(locale, 'DET center', '/duolingo-test-center-addis-ababa'),
      stats: [
        { strong: '14,999 ETB', label: 'Testing-center option' },
        { strong: 'Pay after result', label: 'For eligible students' },
        { strong: 'Addis Ababa', label: 'Prepared test room' },
      ],
      sections: [
        {
          heading: 'A Duolingo Global Partner Network member in Addis Ababa',
          paragraphs: [
            'Lingua is a member of the Duolingo English Test Global Partner Network (GPN), delivering the Duolingo English Test in Addis Ababa, Ethiopia. Testing with an authorized partner means a verified, reliable environment for your exam.',
          ],
        },
        {
          heading: 'What is included',
          list: [
            'Prepared test room in Addis Ababa',
            'Reliable internet and power backup',
            'Laptop and camera setup',
            'Pre-test check for your ID, camera, and microphone',
            'Local test-day support',
          ],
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
            `${siteConfig.business.streetAddress}, ${siteConfig.business.locality}, Ethiopia. We share arrival instructions after you book.`,
          ],
          callout: 'Bring a valid government-issued photo ID that matches the name on your Duolingo account.',
        },
      ],
      faq: {
        title: 'Duolingo English Test Center FAQ',
        items: [
          {
            q: 'What does the testing-center option cost?',
            a: 'Testing at Lingua’s Addis Ababa center is 14,999 ETB with a prepared test room, laptop, internet, power backup, and local test-day support. The Duolingo English Test on its own is 12,999 ETB.',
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
            a: 'Yes, if your internet, room, laptop, camera, and power meet Duolingo’s rules. The testing center is for students who want a ready, reliable setup.',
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
        ],
      },
    }),

    'duolingo-english-test-price-ethiopia': () => ({
      eyebrow: 'DET price · Ethiopia · Addis Ababa · 2026',
      title: 'Duolingo English Test Price in Ethiopia (2026)',
      metaTitle: 'Duolingo English Test Price in Ethiopia (2026): 12,999 ETB | Test Center 14,999 ETB',
      metaDescription: 'The Duolingo English Test costs 12,999 ETB through Lingua. Use Lingua’s Addis Ababa testing center for 14,999 ETB, with a prepared test-day setup and an eligible pay-after-result option.',
      keywords: [
        'duolingo test price in ethiopia',
        'duolingo english test price in ethiopia',
        'how much is det',
        'duolingo english test price',
        'duolingo english test price ethiopia',
        'duolingo test cost ethiopia',
        'duolingo english test',
      ],
      lede:
        'The Duolingo English Test costs 12,999 ETB through Lingua. Students who use Lingua’s Addis Ababa testing center pay 14,999 ETB. Eligible students can take the test first and pay after their result is available.',
      primaryCta: {
        label: 'Check your eligibility',
        href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.',
      },
      secondaryCta: { label: 'View the testing center', href: '/duolingo-test-center-addis-ababa' },
      breadcrumbs: crumbs(locale, 'DET price', '/duolingo-english-test-price-ethiopia'),
      stats: [
        { strong: '12,999 ETB', label: 'Duolingo English Test' },
        { strong: '14,999 ETB', label: 'Testing center in Addis Ababa' },
        { strong: 'Pay after result', label: 'For eligible students' },
      ],
      sections: [
        {
          heading: 'Duolingo English Test price options',
          paragraphs: [
            'Choose the option that fits how you want to test. The test purchase is for students with a compliant home setup. The testing-center option adds a prepared test-day environment in Addis Ababa.',
          ],
          table: {
            headers: ['Option', 'Price', 'Best for'],
            rows: [
              ['Duolingo English Test purchase', '12,999 ETB', 'Students with a compliant home setup'],
              ['Lingua testing center (Addis Ababa)', '14,999 ETB', 'Students who want a prepared test-day setup'],
            ],
          },
          callout: 'Lingua is a member of the Duolingo English Test Global Partner Network (GPN), delivering the Duolingo English Test in Addis Ababa, Ethiopia.',
        },
        {
          heading: 'Pay after your result',
          paragraphs: [
            'Eligible students can take the Duolingo English Test at Lingua’s Addis Ababa testing center and pay after their result is available. This helps you avoid paying the full amount before you know your test was completed.',
          ],
          callout: 'Pay-after-result is available to eligible students at the testing center. Terms and eligibility apply — message us to confirm before you book.',
        },
        {
          heading: 'What the testing-center option includes',
          list: [
            'Prepared test room in Addis Ababa',
            'Laptop and camera setup',
            'Reliable internet and power backup',
            'Pre-test setup support',
            'Local test-day support',
          ],
        },
        {
          heading: 'Should you test at home or at the center?',
          list: [
            'Choose the 12,999 ETB test purchase if you have a quiet room, stable internet, power backup, and a compatible device.',
            'Choose the 14,999 ETB testing-center option if you want a reliable, prepared setup and local support on test day.',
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
            a: 'The Duolingo English Test is 12,999 ETB through Lingua. Testing at Lingua’s Addis Ababa center with a prepared test-day setup is 14,999 ETB.',
          },
          {
            q: 'Why is the testing-center option 14,999 ETB?',
            a: 'The 14,999 ETB option adds a prepared test room in Addis Ababa with a laptop, camera setup, reliable internet, power backup, and local test-day support.',
          },
          {
            q: 'Can I pay after my result?',
            a: 'Yes — eligible students can test at the Addis Ababa center and pay after their result is available. Terms and eligibility apply; message us to confirm.',
          },
          {
            q: 'Can I take the test from home?',
            a: 'Yes, if your room, internet, power, and device meet Duolingo’s requirements. Many students prefer the testing center to avoid setup and connection problems.',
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
        ],
      },
    }),

    'duolingo-test-preparation': () => ({
      eyebrow: 'Prep program · Since 2022 · 2026',
      title: 'Duolingo English Test preparation in Addis Ababa (2026)',
      lede:
        'In 2026, Lingua’s Duolingo English Test preparation in Ethiopia remains 1:1 coaching for the adaptive DET format — consultation, practice drills, score targets, and flexible scheduling so you walk in ready on test day.',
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
          heading: 'Who it is for',
          paragraphs: [
            'Students aiming for undergraduate or graduate admission abroad who need a DET score on a deadline. Also for applicants who already tried once and need a focused retake plan.',
          ],
        },
        {
          heading: 'How long prep takes',
          paragraphs: [
            'Many students improve meaningfully in 3–6 weeks with consistent practice. Exact length depends on your baseline and target (for example 105 vs 125). We set the plan in the first consultation.',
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
            q: 'Do I have to buy the test through Lingua?',
            a: 'No, but purchase + room support is available if you want end-to-end logistics.',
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
          { label: 'Score chart blog', path: '/blog/duolingo-english-test-score-chart-cefr' },
          { label: 'How to prepare blog', path: '/blog/how-to-prepare-duolingo-english-test-ethiopia' },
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
      eyebrow: 'Study guide',
      title: 'Duolingo English Test materials & practice (Ethiopia)',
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
          heading: 'Core practice areas',
          list: [
            'Literacy — reading passages, fill-ins, vocabulary selection.',
            'Comprehension — listening accuracy and interactive conversations.',
            'Conversation — spoken responses with clear pronunciation and structure.',
            'Production — timed writing with enough words and relevant ideas.',
          ],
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
          heading: 'What to avoid',
          paragraphs: [
            'Do not rely only on shared “real test” PDFs. The DET is adaptive; leaked static sets teach the wrong habits. Prefer official practice plus coached feedback on your actual weak types.',
          ],
          callout: 'Need structure? Lingua’s prep program turns this plan into 1:1 sessions with accountability.',
        },
      ],
      faq: {
        title: 'Materials FAQ',
        items: [
          {
            q: 'Are free DET materials enough?',
            a: 'Free official practice is excellent for familiarity. Students stuck below their target usually need feedback on speaking, writing, and timing.',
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
          { label: 'DET vs IELTS', path: '/duolingo-vs-ielts' },
        ],
      },
    }),

    'ielts-in-ethiopia': () => ({
      eyebrow: 'IELTS · Ethiopia',
      title: 'IELTS in Ethiopia — what students need to know',
      lede:
        'Searching for IELTS in Ethiopia or IELTS Addis Ababa? Lingua helps Ethiopian students choose the right English test. IELTS preparation is launching soon — and if your universities accept the Duolingo English Test, DET may be faster and more affordable right now.',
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
            'Budget matters — DET is typically $70 vs IELTS often $200+.',
            'You want prep + exam-room support available now in Addis Ababa.',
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
          { label: 'TOEFL in Ethiopia', path: '/toefl-in-ethiopia' },
          { label: 'DET in Ethiopia', path: '/duolingo-english-test-ethiopia' },
        ],
      },
    }),

    'toefl-in-ethiopia': () => ({
      eyebrow: 'TOEFL · Ethiopia · Price & guidance',
      title: 'TOEFL in Ethiopia — exam price & Addis Ababa guidance',
      metaTitle: 'TOEFL Exam Price in Ethiopia (2026) | Lingua',
      keywords: [
        'toefl exam price in ethiopia',
        'toefl ethiopia',
        'toefl addis ababa',
        'toefl price ethiopia',
      ],
      lede:
        'Looking for TOEFL exam price in Ethiopia or TOEFL Addis Ababa guidance? TOEFL iBT usually costs more than the Duolingo English Test, which is 12,999 ETB through Lingua (14,999 ETB to test at the Addis Ababa center). Lingua’s TOEFL program is launching soon — meanwhile we help you compare TOEFL vs DET for your shortlist.',
      primaryCta: { label: 'Discuss TOEFL vs DET', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Compare DET vs TOEFL', href: '/duolingo-vs-toefl' },
      breadcrumbs: crumbs(locale, 'TOEFL in Ethiopia', '/toefl-in-ethiopia'),
      sections: [
        {
          heading: 'TOEFL exam price in Ethiopia',
          paragraphs: [
            'TOEFL exam price in Ethiopia varies with ETS registration fees (typically paid in USD) plus any local logistics. It is almost always higher than the Duolingo English Test, which is 12,999 ETB through Lingua (14,999 ETB to test at the Addis Ababa center).',
            'Confirm the live ETS fee on the official TOEFL site before you budget. If every school on your list accepts DET, you may save both money and weeks of prep time.',
          ],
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
            a: 'TOEFL exam price in Ethiopia follows the official ETS TOEFL iBT fee (USD) plus any local costs. It is typically higher than the Duolingo English Test, which is 12,999 ETB through Lingua (14,999 ETB to test at the Addis Ababa center). Check ETS for the current registration fee.',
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
        ],
      },
    }),

    'duolingo-vs-ielts': () => ({
      eyebrow: 'Comparison',
      title: 'Duolingo vs IELTS — which should Ethiopian students take?',
      lede:
        'Duolingo vs IELTS is one of the most common questions for applicants in Ethiopia. Use this comparison to pick based on university acceptance, cost, speed, and format — not marketing hype.',
      primaryCta: { label: 'Get a recommendation', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'DET overview', href: '/duolingo-english-test-ethiopia' },
      breadcrumbs: crumbs(locale, 'DET vs IELTS', '/duolingo-vs-ielts'),
      sections: [
        {
          heading: 'Side-by-side',
          table: {
            headers: ['Factor', 'Duolingo English Test', 'IELTS Academic'],
            rows: [
              ['Typical fee', '$70', 'Often $200+'],
              ['Length', '~1 hour', '~2 hours 45 min'],
              ['Results', '~24–48 hours', 'Often several days'],
              ['Format', 'Adaptive, online', 'Paper or computer; speaking often separate'],
              ['Best when', 'Universities accept DET; speed/cost matter', 'Required by school or visa pathway'],
            ],
          },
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
          { label: 'IELTS in Ethiopia', path: '/ielts-in-ethiopia' },
          { label: 'Universities accepting DET', path: '/blog/universities-accept-duolingo-english-test' },
        ],
      },
    }),

    'duolingo-vs-toefl': () => ({
      eyebrow: 'Comparison',
      title: 'Duolingo vs TOEFL — pick the right test for your applications',
      lede:
        'Duolingo vs TOEFL comes down to acceptance lists and timelines. Ethiopian students targeting US schools should verify each department — then choose the faster, cheaper option when DET is allowed.',
      primaryCta: { label: 'Get a recommendation', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'TOEFL in Ethiopia', href: '/toefl-in-ethiopia' },
      breadcrumbs: crumbs(locale, 'DET vs TOEFL', '/duolingo-vs-toefl'),
      sections: [
        {
          heading: 'Side-by-side',
          table: {
            headers: ['Factor', 'Duolingo English Test', 'TOEFL iBT'],
            rows: [
              ['Typical fee', '$70', 'Often $200+'],
              ['Length', '~1 hour', '~2 hours'],
              ['Results', '~24–48 hours', 'Often ~4–8 days'],
              ['Format', 'Adaptive integrated skills', 'Reading, listening, speaking, writing sections'],
              ['Best when', 'DET accepted; need speed/cost', 'Program requires TOEFL specifically'],
            ],
          },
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
            a: 'Thousands do, including many popular destinations for Ethiopian students — but always confirm the specific program.',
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
          { label: 'DET preparation', path: '/duolingo-test-preparation' },
          { label: 'DET price', path: '/duolingo-english-test-price-ethiopia' },
        ],
      },
    }),

    'duolingo-vs-ielts-vs-toefl-ethiopia': () => ({
      eyebrow: 'Comparison · Ethiopia · 2026',
      title: 'Duolingo vs IELTS vs TOEFL in Ethiopia (2026): Price, Format & Which Test to Take',
      metaTitle: 'Duolingo vs IELTS vs TOEFL in Ethiopia (2026): Prices & Comparison | Lingua',
      metaDescription: 'Compare Duolingo, IELTS, and TOEFL in Ethiopia for 2026: prices, test length, format, university acceptance, results timing, and which English test fits your study-abroad plan.',
      keywords: [
        'duolingo vs ielts vs toefl ethiopia',
        'ielts toefl duolingo price ethiopia',
        'english test comparison ethiopia',
        'which english test to take ethiopia',
        'duolingo vs ielts',
        'duolingo vs toefl',
      ],
      lede:
        'Choosing between the Duolingo English Test, IELTS, and TOEFL in Ethiopia depends on your university list, budget, deadline, and preferred test format. This 2026 comparison explains the cost, duration, format, and acceptance for each test.',
      primaryCta: {
        label: 'Get a recommendation',
        href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.',
      },
      secondaryCta: { label: 'See DET price', href: '/duolingo-english-test-price-ethiopia' },
      breadcrumbs: crumbs(locale, 'Duolingo vs IELTS vs TOEFL', '/duolingo-vs-ielts-vs-toefl-ethiopia'),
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
            headers: ['Test', 'Ethiopia price', 'Duration', 'Best for'],
            rows: [
              ['Duolingo English Test', '12,999 ETB (14,999 ETB at Lingua center)', '~1 hour', 'Universities that accept DET'],
              ['IELTS', 'Confirm with the official Ethiopian provider', '~2 hours 45 min', 'UK, visa, or IELTS-required programs'],
              ['TOEFL iBT', 'Confirm with ETS / the Ethiopian provider', '~2 hours', 'US programs or TOEFL-required departments'],
            ],
          },
          callout: 'We do not publish unverified IELTS or TOEFL fees. Confirm the current price with the official provider before you budget.',
        },
        {
          heading: 'Duolingo English Test',
          paragraphs: [
            'The DET is a computer-adaptive online test accepted by thousands of universities. Through Lingua it is 12,999 ETB, or 14,999 ETB to test at the Addis Ababa center with a prepared setup — and eligible students can pay after their result.',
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
            a: 'The Duolingo English Test is usually the most affordable at 12,999 ETB through Lingua (14,999 ETB to test at the Addis Ababa center). IELTS and TOEFL fees are typically higher — confirm current fees with the official providers.',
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
      related: {
        title: 'Related guides',
        items: [
          { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'Duolingo test center Addis Ababa', path: '/duolingo-test-center-addis-ababa' },
          { label: 'IELTS in Ethiopia', path: '/ielts-in-ethiopia' },
          { label: 'TOEFL in Ethiopia', path: '/toefl-in-ethiopia' },
        ],
      },
    }),
  };

  return map[slug]();
}



