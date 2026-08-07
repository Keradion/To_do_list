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
      metaDescription: 'Take the Duolingo English Test in Ethiopia without the stress. 1:1 prep since 2022, quiet exam room in Addis Ababa. Results in ~24 hrs. Free consultation.',
      keywords: [
        'duolingo english test in ethiopia',
        'duolingo english test ethiopia',
        'duolingo english test center',
        'duolingo test center',
        'det center',
      ],
      lede:
        'Looking for the Duolingo English Test in Ethiopia in 2026? Lingua in Addis Ababa helps you prepare 1:1, buy the DET (~13,500 Birr / $70) securely, and sit it in a reliable exam room — with high-speed internet, pre-exam setup support, 24-hour results, and a free exclusive DET preparation book included.',
      primaryCta: { label: 'Book a free consultation', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Win a free DET', href: '/giveaway' },
      breadcrumbs: crumbs(locale, 'DET in Ethiopia', '/duolingo-english-test-ethiopia'),
      stats: [
        { strong: 'Since 2022', label: 'DET prep in Addis Ababa' },
        { strong: '24 hr', label: 'Result delivery with Lingua' },
        { strong: '13,500 Birr', label: 'DET path with inclusions ($70)' },
      ],
      sections: [
        {
          heading: 'DET in Ethiopia in 2026 — key facts',
          list: [
            'About 13,500 Birr (ETB) / $70 USD through Lingua.',
            'Included: secure exam room, high-speed internet, pre-exam setup support, 24-hour result delivery, and a free exclusive DET preparation book.',
            'Where to sit: Lingua’s secure exam room in Addis Ababa (or at home if you meet Duolingo rules).',
            'Lingua support: 1:1 adaptive prep since 2022, secure purchase/scheduling, and exam-day setup.',
            'Free monthly DET: from September 2026 — filtered eligibility, identity verification, then random selection of one winner in Ethiopia.',
          ],
        },
        {
          heading: 'What is the Duolingo English Test?',
          paragraphs: [
            'The Duolingo English Test (DET) is a computer-adaptive English proficiency exam accepted by 5,000+ universities worldwide. It takes about one hour, can be taken online with secure proctoring, and costs about 13,500 Birr ($70) through Lingua — far less than IELTS or TOEFL.',
            'For Ethiopian students applying abroad in 2026, the DET is often the fastest path to a usable English score: short prep cycles, quick results, and a format you can complete in Addis Ababa without flying to a distant test centre.',
          ],
        },
        {
          heading: 'How Lingua supports DET students in Addis Ababa',
          list: [
            'Secure test purchase and scheduling — we buy and book the official DET for you.',
            'Quiet exam room with strong internet and power backup so connectivity does not cut your session.',
            '1:1 preparation for the adaptive format — practice drills, score targets, flexible scheduling.',
            '~24 hr result delivery when you purchase through Lingua (vs ~48 hr standard).',
          ],
        },
        {
          heading: 'Who should take the DET in Ethiopia?',
          paragraphs: [
            'Choose the Duolingo English Test if your target universities accept it and you need a score within weeks, not months. It is especially practical for undergraduate and graduate applicants who want lower cost and faster turnaround than IELTS or TOEFL.',
            'Always confirm DET acceptance on each program page. If a school only accepts IELTS or TOEFL, we can advise on timelines — IELTS and TOEFL prep at Lingua are launching soon.',
          ],
        },
        {
          heading: 'Your path from consultation to certificate',
          list: [
            'Free consultation — match DET to your university goals and score target.',
            'Structured 1:1 prep and digital practice.',
            'We purchase and schedule your official test.',
            'Sit the exam in our Addis Ababa test room.',
            'Receive your certificate and move your applications forward.',
          ],
        },
      ],
      faq: {
        title: 'DET in Ethiopia 2026 — FAQ',
        items: [
          {
            q: 'Can I take the Duolingo English Test in Addis Ababa in 2026?',
            a: 'Yes. You can take it at home if your internet and room meet Duolingo rules, or in Lingua’s secure test room built for exam-day reliability.',
          },
          {
            q: 'How much does the Duolingo English Test cost in Ethiopia in 2026?',
            a: 'In Ethiopia the Duolingo English Test is about 13,500 Birr (ETB) / $70 USD through Lingua in Addis Ababa. Included: secure exam room, high-speed internet, pre-exam setup support, 24-hour result delivery, and a free exclusive DET preparation book.',
          },
          {
            q: 'How fast are DET results in 2026?',
            a: 'Standard DET results often arrive in about 48 hours. When you purchase through Lingua, we typically deliver results in about 24 hours.',
          },
        ],
      },
      ctaCard: {
        title: 'Start your DET journey in 2026',
        text: 'Book a free consultation and we will map prep, purchase, and exam-room support around your application deadlines.',
        primary: 'Book consultation',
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
      title: 'Duolingo English Test Center in Addis Ababa, Ethiopia (2026)',
      metaTitle: 'Duolingo Test Center Addis Ababa 2026 | Lingua',
      metaDescription: 'Duolingo test center in Addis Ababa — stable internet, power backup & proctor support. Don\'t risk a failed exam at home. Book your DET slot with Lingua.',
      keywords: [
        'duolingo english test center',
        'duolingo test center',
        'duolingo english test center addis ababa',
        'det center',
        'duolingo test center addis ababa',
        'duolingo test center ethiopia',
        'duolingo english test',
      ],
      lede:
        'Duolingo English Test Center in Addis Ababa, Ethiopia — Lingua’s DET center for the Duolingo English Test. Quiet, proctored exam room with high-speed internet and power backup so connectivity never ends your session early. Official DET fee is about 13,500 Birr ($70).',
      primaryCta: { label: 'Reserve exam room consult', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'See DET overview', href: '/duolingo-english-test-ethiopia' },
      breadcrumbs: crumbs(locale, 'DET center', '/duolingo-test-center-addis-ababa'),
      stats: [
        { strong: 'Stable Wi-Fi', label: 'Built for live proctoring' },
        { strong: 'Power backup', label: 'Keeps your session online' },
        { strong: 'Quiet room', label: 'Exam-day focus' },
      ],
      sections: [
        {
          heading: 'Why choose a Duolingo English Test center in Ethiopia',
          paragraphs: [
            'The Duolingo English Test is strictly proctored. If your connection drops, power fails, or noise interrupts the session, the attempt can end — and it still counts toward your monthly limit.',
            'Home setups in Addis Ababa are often good enough on paper but fail under exam pressure. A dedicated DET center removes that risk so you can focus on score, not logistics.',
          ],
        },
        {
          heading: 'What our DET center exam room includes',
          list: [
            'Stable high-speed internet suitable for video proctoring.',
            'Power backup to protect against outages mid-test.',
            'Quiet environment with minimal interruptions.',
            'Help checking your ID, camera, and microphone before you start.',
            'Coordination with secure test purchase and scheduling.',
          ],
        },
        {
          heading: 'How booking a Duolingo test center slot works',
          paragraphs: [
            'Book a short consultation. We confirm your preferred test window, purchase and schedule the official DET when you are ready, and reserve the room for exam day.',
            'You do not need to be enrolled in a long prep course to use the room — though most students combine room support with 1:1 preparation for a higher first-attempt score.',
          ],
        },
        {
          heading: 'Duolingo English Test center location — Addis Ababa',
          paragraphs: [
            `We are based in ${siteConfig.business.streetAddress}, ${siteConfig.business.locality}, Ethiopia. Exact arrival instructions are shared after you book.`,
          ],
          callout: 'Bring a valid government-issued photo ID that matches the name on your Duolingo account.',
        },
      ],
      faq: {
        title: 'Duolingo English Test Center FAQ',
        items: [
          {
            q: 'What is a Duolingo English Test Center?',
            a: 'A Duolingo English Test Center is a place where you can sit the official Duolingo English Test in a secure room built for proctoring. Lingua’s Duolingo English Test Center in Addis Ababa provides high-speed internet, power backup, and pre-exam setup support.',
          },
          {
            q: 'Is there a Duolingo English Test center / DET center in Addis Ababa?',
            a: 'Yes. Lingua operates a Duolingo English Test center (DET center) in Addis Ababa with a secure exam room, high-speed internet, and power backup for proctored sessions.',
          },
          {
            q: 'Is Lingua an official Duolingo test centre?',
            a: 'Lingua provides a secure Duolingo test center room and logistics support for students taking the official Duolingo English Test. The exam itself is Duolingo’s online proctored test.',
          },
          {
            q: 'Can I take the test at home instead?',
            a: 'Yes, if your home meets Duolingo’s technical and environment rules. Many students still choose our DET center to avoid internet and power risk.',
          },
          {
            q: 'How much does the Duolingo English Test cost in Addis Ababa?',
            a: 'The official DET fee is about 13,500 Birr (ETB) / $70 USD. Lingua’s exam-room and prep support in Addis Ababa are quoted in a free consultation.',
          },
        ],
      },
      ctaCard: {
        title: 'Book the Duolingo English Test Center',
        text: 'Message us to reserve a consultation for test purchase and Duolingo English Test Center support in Addis Ababa.',
        primary: 'Book consultation',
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
      metaTitle: 'DET Price in Ethiopia 2026: $70 / 13,500 Birr | Lingua',
      metaDescription: 'How much is the Duolingo English Test in Ethiopia? Official fee: $70 (~13,500 Birr). Lingua Package: prep book, exam room & ~24 hr results. Addis Ababa.',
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
        'Duolingo English Test price in Ethiopia and Duolingo test price in Ethiopia (2026): official fee $70 USD. Lingua Package is 13,500 ETB with 24-hour results, exclusive DET prep material, internet, laptop, secondary camera, pre-test setup, and a secure exam room in Addis Ababa.',
      primaryCta: {
        label: 'Book your DET path',
        href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.',
      },
      secondaryCta: { label: 'Enter free DET giveaway', href: '/giveaway' },
      breadcrumbs: crumbs(locale, 'DET price', '/duolingo-english-test-price-ethiopia'),
      stats: [
        { strong: '$70 USD', label: 'Official Fee' },
        { strong: '13,500 ETB', label: 'Lingua Package' },
        { strong: '1 hour', label: 'Duration' },
        { strong: '24 hours', label: 'Results (vs typical 48)' },
      ],
      sections: [
        {
          heading: 'Duolingo English Test price in Ethiopia — 2026',
          paragraphs: [
            'Official Duolingo English Test fee is $70 USD (~13,500 Birr). The Lingua Package is 13,500 ETB all-in: exam room, devices, internet, prep material, and ~24 hr results in Addis Ababa.',
          ],
          table: {
            headers: ['', 'Standard (at home)', 'Lingua Package · 13,500 ETB'],
            rows: [
              ['Official DET fee', '$70 USD', '$70 USD'],
              ['Exam room', 'Your home', '✓ Quiet room, Addis Ababa'],
              ['Internet', 'Your connection', '✓ Stable, tested Wi-Fi'],
              ['Laptop & camera', 'Your devices', '✓ Provided'],
              ['Result delivery', '~48 hours', '✓ ~24 hours'],
              ['DET prep material', 'Not included', '✓ Free exclusive book'],
              ['Pre-test setup support', 'Not included', '✓ Included'],
            ],
          },
        },
        {
          heading: 'How much is DET in Ethiopia?',
          paragraphs: [
            'How much is DET? The official Duolingo English Test fee is $70 USD. In Ethiopia, students typically budget in Birr — the Lingua Package is 13,500 ETB and covers the full exam-day path in Addis Ababa.',
          ],
        },
        {
          heading: 'What’s included in the Lingua Package',
          paragraphs: [
            'Your Lingua Package includes everything you need for test day in Addis Ababa:',
          ],
          list: [
            '24-hour result delivery (vs typical 48 hours)',
            'Exclusive DET preparation material',
            'High-speed internet',
            'Laptop',
            'Secondary camera',
            'Pre-test setup support',
            'Secure exam room',
          ],
        },
        {
          heading: 'Why students choose the Lingua Package',
          paragraphs: [
            'The official Duolingo fee is $70 USD. The Lingua Package is 13,500 ETB and gives you a smoother, all-in-one path in Addis Ababa: room, devices, internet, setup support, exclusive preparation material, and 24-hour result delivery instead of the typical 48-hour wait.',
          ],
        },
        {
          heading: 'A complete test-day setup in Addis Ababa',
          paragraphs: [
            'With Lingua, the 13,500 ETB package brings everything together in one place: internet, laptop, secondary camera, pre-test setup support, exclusive DET preparation material, and 24-hour results.',
          ],
        },
      ],
      faq: {
        title: 'Duolingo English Test price FAQ',
        items: [
          {
            q: 'How much is DET?',
            a: 'How much is DET in Ethiopia? Official Duolingo English Test fee is $70 USD. The Lingua Package is 13,500 ETB and includes 24-hour results (vs typical 48), exclusive DET preparation material, high-speed internet, laptop, secondary camera, pre-test setup support, and a secure exam room in Addis Ababa.',
          },
          {
            q: 'What is the Duolingo English Test price in Ethiopia in 2026?',
            a: 'Duolingo English Test price in Ethiopia: official fee $70 USD. Lingua Package 13,500 ETB includes 24-hour results (vs typical 48), exclusive DET preparation material, high-speed internet, laptop, secondary camera, pre-test setup support, and a secure exam room in Addis Ababa.',
          },
          {
            q: 'What is the Duolingo test price in Ethiopia?',
            a: 'Duolingo test price in Ethiopia through Lingua is 13,500 ETB for the full package (official DET fee $70 USD), with exam room, devices, internet, setup support, exclusive prep material, and 24-hour results.',
          },
          {
            q: 'How much is the Lingua Package in Birr?',
            a: 'The Lingua Package is 13,500 ETB. The official Duolingo English Test fee is $70 USD. The package includes 24-hour result delivery (vs typical 48 hours), exclusive DET preparation material, high-speed internet, laptop, secondary camera, pre-test setup support, and a secure exam room.',
          },
          {
            q: 'What is included in the 13,500 ETB Lingua Package?',
            a: 'Included: 24-hour result delivery (vs typical 48 hours), exclusive DET preparation material, high-speed internet, laptop, secondary camera, pre-test setup support, and a secure exam room in Addis Ababa.',
          },
          {
            q: 'Are results 24 hours or 48 hours with Lingua?',
            a: 'With the Lingua Package, results are typically delivered in 24 hours — not the typical 48-hour wait.',
          },
        ],
      },
      ctaCard: {
        title: 'Book the Lingua Package',
        text: 'Book your slot with Lingua and get a complete, well-prepared test-day setup in Addis Ababa.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET overview', path: '/duolingo-english-test-ethiopia' },
          { label: 'Duolingo test center', path: '/duolingo-test-center-addis-ababa' },
          { label: 'Free giveaway', path: '/giveaway' },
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
        'Looking for TOEFL exam price in Ethiopia or TOEFL Addis Ababa guidance? TOEFL iBT usually costs more than the Duolingo English Test (~$70 / 13,500 Birr via Lingua). Lingua’s TOEFL program is launching soon — meanwhile we help you compare TOEFL vs DET for your shortlist.',
      primaryCta: { label: 'Discuss TOEFL vs DET', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Compare DET vs TOEFL', href: '/duolingo-vs-toefl' },
      breadcrumbs: crumbs(locale, 'TOEFL in Ethiopia', '/toefl-in-ethiopia'),
      sections: [
        {
          heading: 'TOEFL exam price in Ethiopia',
          paragraphs: [
            'TOEFL exam price in Ethiopia varies with ETS registration fees (typically paid in USD) plus any local logistics. It is almost always higher than the Duolingo English Test path at Lingua (~$70 USD / 13,500 ETB package).',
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
            a: 'TOEFL exam price in Ethiopia follows the official ETS TOEFL iBT fee (USD) plus any local costs. It is typically higher than the Duolingo English Test at Lingua (official DET $70 USD; Lingua Package 13,500 ETB). Check ETS for the current registration fee.',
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
  };

  return map[slug]();
}



