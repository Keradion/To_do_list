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
      lede:
        'Looking for the Duolingo English Test in Ethiopia in 2026? Lingua in Addis Ababa helps you prepare 1:1, buy the official $70 DET securely, and sit it in a reliable exam room — with results typically in about 24 hours when you purchase through us.',
      primaryCta: { label: 'Book a free consultation', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Win a free DET', href: '/giveaway' },
      breadcrumbs: crumbs(locale, 'DET in Ethiopia', '/duolingo-english-test-ethiopia'),
      stats: [
        { strong: 'Since 2022', label: 'DET prep in Addis Ababa' },
        { strong: '24 hr', label: 'Typical result delivery with Lingua' },
        { strong: '$70', label: 'Official DET fee in 2026' },
      ],
      sections: [
        {
          heading: 'DET in Ethiopia in 2026 — key facts',
          list: [
            'Official exam fee: $70 USD per attempt (set by Duolingo).',
            'Where to sit: at home if you meet Duolingo rules, or in Lingua’s secure exam room in Addis Ababa.',
            'Lingua support: 1:1 adaptive prep since 2022, secure purchase/scheduling, exam room with stable internet and power backup.',
            'Results: often ~48 hours standard; typically ~24 hours when purchased through Lingua.',
            'Free monthly DET: from September 2026 — filtered eligibility, identity verification, then random selection of one winner in Ethiopia.',
          ],
        },
        {
          heading: 'What is the Duolingo English Test?',
          paragraphs: [
            'The Duolingo English Test (DET) is a computer-adaptive English proficiency exam accepted by 5,000+ universities worldwide. It takes about one hour, can be taken online with secure proctoring, and costs $70 — far less than IELTS or TOEFL.',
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
            a: 'The official DET fee is $70 USD. Lingua’s prep, purchase help, and exam-room support are quoted in a free consultation.',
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
          { label: 'DET price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'Test center Addis Ababa', path: '/duolingo-test-center-addis-ababa' },
          { label: 'DET preparation', path: '/duolingo-test-preparation' },
          { label: 'DET materials', path: '/duolingo-test-materials' },
        ],
      },
    }),

    'duolingo-test-center-addis-ababa': () => ({
      eyebrow: 'Exam room · Addis Ababa · 2026',
      title: 'Duolingo test center in Addis Ababa (2026) — secure exam room',
      lede:
        'Need a Duolingo test center in Addis Ababa in 2026? Lingua provides a quiet, proctored exam room with high-speed internet and power backup so connectivity never ends your Duolingo English Test session early.',
      primaryCta: { label: 'Reserve exam room consult', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'See DET overview', href: '/duolingo-english-test-ethiopia' },
      breadcrumbs: crumbs(locale, 'Test center', '/duolingo-test-center-addis-ababa'),
      stats: [
        { strong: 'Stable Wi-Fi', label: 'Built for live proctoring' },
        { strong: 'Power backup', label: 'Keeps your session online' },
        { strong: 'Quiet room', label: 'Exam-day focus' },
      ],
      sections: [
        {
          heading: 'Why a dedicated DET room matters in Ethiopia',
          paragraphs: [
            'The Duolingo English Test is strictly proctored. If your connection drops, power fails, or noise interrupts the session, the attempt can end — and it still counts toward your monthly limit.',
            'Home setups in Addis Ababa are often good enough on paper but fail under exam pressure. A dedicated Duolingo test room removes that risk so you can focus on score, not logistics.',
          ],
        },
        {
          heading: 'What our exam room includes',
          list: [
            'Stable high-speed internet suitable for video proctoring.',
            'Power backup to protect against outages mid-test.',
            'Quiet environment with minimal interruptions.',
            'Help checking your ID, camera, and microphone before you start.',
            'Coordination with secure test purchase and scheduling.',
          ],
        },
        {
          heading: 'How booking works',
          paragraphs: [
            'Book a short consultation. We confirm your preferred test window, purchase and schedule the official DET when you are ready, and reserve the room for exam day.',
            'You do not need to be enrolled in a long prep course to use the room — though most students combine room support with 1:1 preparation for a higher first-attempt score.',
          ],
        },
        {
          heading: 'Location',
          paragraphs: [
            `We are based in ${siteConfig.business.streetAddress}, ${siteConfig.business.locality}, Ethiopia. Exact arrival instructions are shared after you book.`,
          ],
          callout: 'Bring a valid government-issued photo ID that matches the name on your Duolingo account.',
        },
      ],
      faq: {
        title: 'Test center FAQ',
        items: [
          {
            q: 'Is Lingua an official Duolingo test centre?',
            a: 'Lingua provides a secure room and logistics support for students taking the official Duolingo English Test. The exam itself is Duolingo’s online proctored test.',
          },
          {
            q: 'Can I take the test at home instead?',
            a: 'Yes, if your home meets Duolingo’s technical and environment rules. Many students still choose our room to avoid internet and power risk.',
          },
        ],
      },
      ctaCard: {
        title: 'Secure your exam-day setup',
        text: 'Message us to reserve a consultation for test purchase and room support in Addis Ababa.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET in Ethiopia', path: '/duolingo-english-test-ethiopia' },
          { label: 'DET price', path: '/duolingo-english-test-price-ethiopia' },
          { label: 'DET prep', path: '/duolingo-test-preparation' },
        ],
      },
    }),

    'duolingo-english-test-price-ethiopia': () => ({
      eyebrow: 'Pricing · Ethiopia · 2026',
      title: 'Duolingo English Test price in Ethiopia 2026 ($70 + Lingua support)',
      lede:
        'In 2026 the Duolingo English Test price is $70 USD for the official exam. In Ethiopia, Lingua adds prep, secure purchase, and exam-room support in Addis Ababa — quoted clearly in a free consultation.',
      primaryCta: { label: 'Ask about total cost', href: 'https://t.me/linguatesting' },
      secondaryCta: { label: 'Enter free DET giveaway', href: '/giveaway' },
      breadcrumbs: crumbs(locale, 'DET price', '/duolingo-english-test-price-ethiopia'),
      sections: [
        {
          heading: 'Official Duolingo English Test cost',
          paragraphs: [
            'Duolingo charges $70 USD for one official test attempt. That fee is paid to Duolingo (or via a purchase partner) when your test is bought and scheduled.',
            'Compared with IELTS or TOEFL (often around $200+), the DET is usually the most affordable English proficiency option for Ethiopian applicants whose universities accept it.',
          ],
          table: {
            headers: ['Item', 'Typical cost', 'Notes'],
            rows: [
              ['Official DET', '$70 USD', 'Paid when the test is purchased'],
              ['Lingua services', 'Quoted in consult', 'Prep, purchase help, and/or exam room'],
              ['Retake (if needed)', '$70 USD', 'Up to two attempts per 30 days'],
            ],
          },
        },
        {
          heading: 'What Lingua adds beyond the $70 fee',
          paragraphs: [
            'The official exam fee covers the test itself. Lingua layers on 1:1 prep, secure purchase and scheduling, and a reliable exam room in Addis Ababa — so you are not piecing three vendors together alone.',
            'We map the full path in a free consultation: what you need now, what can wait, and how long prep should take for your score target.',
          ],
        },
        {
          heading: 'Faster results when you buy through Lingua',
          paragraphs: [
            'Standard DET result delivery is often about 48 hours. When we purchase and schedule your test, students typically see results in about 24 hours — useful when application deadlines are close.',
          ],
        },
        {
          heading: 'Free DET giveaway',
          paragraphs: [
            'Starting September 2026, Lingua sponsors one student in Ethiopia each month with a full Duolingo English Test, free testing room, and preparation support. We review academic readiness, financial background, exam relevance, and study-abroad status; verify nationality and identity; then randomly select one eligible winner. Entry is open whether or not you are enrolled with us.',
          ],
        },
      ],
      faq: {
        title: 'Price FAQ',
        items: [
          {
            q: 'Is the DET price different in Ethiopia?',
            a: 'The official exam fee is set by Duolingo in USD ($70). Local service fees for prep or a room are separate and quoted in consult.',
          },
          {
            q: 'What does Lingua charge beyond $70?',
            a: 'It depends on whether you need prep, purchase help, exam room, or all three. We quote clearly in a free consultation before you commit.',
          },
        ],
      },
      ctaCard: {
        title: 'Get a clear quote',
        text: 'Tell us whether you need prep, purchase, room, or all three — we will explain the full path and next step.',
        primary: 'Book consultation',
        secondary: 'Message on Telegram',
      },
      related: {
        title: 'Related guides',
        items: [
          { label: 'DET overview', path: '/duolingo-english-test-ethiopia' },
          { label: 'Test center', path: '/duolingo-test-center-addis-ababa' },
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
      eyebrow: 'TOEFL · Ethiopia',
      title: 'TOEFL in Ethiopia — Addis Ababa guidance for applicants',
      lede:
        'Looking for TOEFL in Ethiopia or TOEFL Addis Ababa? Many US universities still prefer TOEFL iBT. Lingua’s TOEFL program is launching soon — meanwhile we help you decide between TOEFL and the Duolingo English Test based on your shortlist.',
      primaryCta: { label: 'Discuss TOEFL vs DET', href: 'https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation.' },
      secondaryCta: { label: 'Compare DET vs TOEFL', href: '/duolingo-vs-toefl' },
      breadcrumbs: crumbs(locale, 'TOEFL in Ethiopia', '/toefl-in-ethiopia'),
      sections: [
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
