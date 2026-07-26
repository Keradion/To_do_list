/**
 * Generates static EN SEO landing HTML pages for the current live site
 * (until Next.js cutover). Run: node scripts/generate-seo-static.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const sharedDetFaq = [
  [
    'Can I take the Duolingo English Test in Ethiopia in 2026?',
    'Yes. You can sit the DET at home if your room and internet meet Duolingo’s rules, or in Lingua’s secure exam room in Addis Ababa with high-speed internet and power backup.',
  ],
  [
    'How much does the Duolingo English Test cost in Ethiopia in 2026?',
    'The official DET fee is $70 USD per attempt (set by Duolingo). Lingua’s prep, purchase help, and exam-room support are quoted in a free consultation.',
  ],
  [
    'How fast are DET results with Lingua?',
    'Standard DET results often arrive in about 48 hours. When the test is purchased through Lingua, results typically arrive in about 24 hours.',
  ],
];

const pages = [
  {
    slug: 'duolingo-english-test-ethiopia',
    title: 'Duolingo English Test in Ethiopia | Lingua Addis Ababa',
    description:
      'Duolingo English Test in Ethiopia 2026: prep, purchase, and exam room in Addis Ababa. ~24 hr results with Lingua. Official DET fee $70.',
    h1: 'Duolingo English Test in Ethiopia (2026) — prep, purchase & exam room',
    lede: 'Looking for the Duolingo English Test in Ethiopia in 2026? Lingua in Addis Ababa helps you prepare 1:1, buy the official $70 DET securely, and sit it in a reliable exam room — with results typically in about 24 hours when you purchase through us.',
    sections: [
      [
        'DET in Ethiopia in 2026 — key facts',
        'Official fee $70 USD. Sit at home or in Lingua’s Addis Ababa exam room. 1:1 prep since 2022. ~24 hr results when purchased through Lingua. Free monthly DET from Sep 2026 after eligibility filter + identity check + random draw.',
      ],
      [
        'What is the Duolingo English Test?',
        'The DET is a computer-adaptive English exam accepted by 5,000+ universities. It takes about one hour and costs $70 — usually far less than IELTS or TOEFL.',
      ],
      [
        'How Lingua helps',
        'Secure test purchase, quiet exam room with strong internet and power backup, 1:1 prep for the adaptive format, and ~24 hr results when you buy through Lingua.',
      ],
      ['Your path', 'Consultation → 1:1 prep → purchase & schedule → exam room → certificate.'],
    ],
    faq: sharedDetFaq,
    links: [
      ['DET price', 'duolingo-english-test-price-ethiopia.html'],
      ['Test center', 'duolingo-test-center-addis-ababa.html'],
      ['DET prep', 'duolingo-test-preparation.html'],
      ['Materials', 'duolingo-test-materials.html'],
    ],
  },
  {
    slug: 'duolingo-test-center-addis-ababa',
    title: 'Duolingo Test Center Addis Ababa 2026 | Lingua Exam Room',
    description:
      'Duolingo English Test room in Addis Ababa 2026 — high-speed internet, power backup, quiet proctored environment at Lingua.',
    h1: 'Duolingo test center in Addis Ababa (2026) — secure exam room',
    lede: 'Need a Duolingo test center in Addis Ababa in 2026? Lingua provides a quiet exam room with high-speed internet and power backup so connectivity never ends your session early.',
    sections: [
      [
        'Why a dedicated room',
        'If connection or power fails mid-test, the attempt can end and still count. Our room removes that risk.',
      ],
      [
        'What’s included',
        'Stable Wi-Fi, power backup, quiet space, ID/camera checks, coordination with test purchase.',
      ],
    ],
    faq: [
      [
        'Is there a Duolingo test center in Addis Ababa in 2026?',
        'Yes. Lingua offers a secure DET exam room in Addis Ababa with high-speed internet and power backup for proctored sessions.',
      ],
      [
        'Can I take the DET at home instead?',
        'Yes, if your home setup meets Duolingo’s rules. Many students still prefer Lingua’s room to avoid internet or power failures mid-test.',
      ],
      sharedDetFaq[1],
    ],
    links: [
      ['DET overview', 'duolingo-english-test-ethiopia.html'],
      ['DET price', 'duolingo-english-test-price-ethiopia.html'],
    ],
  },
  {
    slug: 'duolingo-english-test-price-ethiopia',
    title: 'Duolingo English Test Price Ethiopia ($70) | Lingua',
    description:
      'Duolingo English Test price Ethiopia 2026: official fee $70 USD. Lingua adds prep, purchase help, and exam-room support in Addis Ababa.',
    h1: 'Duolingo English Test price in Ethiopia 2026 ($70 + Lingua support)',
    lede: 'In 2026 the official Duolingo English Test price is $70 USD. Lingua’s prep and room support in Addis Ababa are separate — quoted clearly in a free consultation.',
    sections: [
      ['Official fee', 'Duolingo charges $70 per attempt. IELTS/TOEFL are often $200+.'],
      [
        'What Lingua adds',
        '1:1 prep, secure purchase and scheduling, and a reliable exam room in Addis Ababa.',
      ],
      [
        'Faster results',
        'Purchase through Lingua typically means ~24 hr results vs ~48 hr standard.',
      ],
    ],
    faq: [
      sharedDetFaq[1],
      [
        'Are Lingua prep and exam-room fees included in the $70?',
        'No. The $70 is Duolingo’s official exam fee. Lingua’s preparation, purchase help, and exam-room support are separate and quoted in a free consultation.',
      ],
      sharedDetFaq[2],
    ],
    links: [
      ['DET overview', 'duolingo-english-test-ethiopia.html'],
      ['Giveaway', 'giveaway.html'],
    ],
  },
  {
    slug: 'duolingo-test-preparation',
    title: 'Duolingo English Test Preparation Addis Ababa 2026 | Lingua',
    description:
      '1:1 Duolingo English Test preparation in Addis Ababa for 2026 applicants. Adaptive drills, score targets, flexible scheduling since 2022.',
    h1: 'Duolingo English Test preparation in Addis Ababa (2026)',
    lede: 'In 2026 Lingua’s DET preparation is 1:1 coaching for the adaptive format — consultation, practice drills, score targets, and flexible scheduling.',
    sections: [
      [
        'What’s covered',
        'Baseline test, question-type drills, timing strategy, mocks, optional purchase + room package.',
      ],
      [
        'Timeline',
        'Many students improve in 3–6 weeks depending on baseline vs target score.',
      ],
    ],
    faq: [
      [
        'Who offers Duolingo English Test preparation in Addis Ababa?',
        'Lingua has offered 1:1 DET preparation in Addis Ababa since 2022, focused on the adaptive exam format.',
      ],
      [
        'How long does DET prep take?',
        'Many students prepare for 3–6 weeks depending on their baseline score and university target.',
      ],
      sharedDetFaq[0],
    ],
    links: [
      ['Materials', 'duolingo-test-materials.html'],
      ['DET overview', 'duolingo-english-test-ethiopia.html'],
    ],
  },
  {
    slug: 'duolingo-test-materials',
    title: 'Duolingo English Test Materials & Practice | Lingua Ethiopia',
    description:
      'Duolingo English Test materials and practice plan for Ethiopian students — official practice plus coached drills.',
    h1: 'Duolingo English Test materials & practice (Ethiopia)',
    lede: 'Start with official Duolingo practice, then drill weak question types. Lingua students combine free tools with coached feedback.',
    sections: [
      [
        'Official practice',
        'Use englishtest.duolingo.com for free practice that matches the adaptive engine.',
      ],
      [
        'Weekly plan',
        'Mon reading, Tue listening, Wed speaking, Thu writing, Fri weak types, Sat mini mock.',
      ],
    ],
    faq: [
      [
        'Where can I find Duolingo English Test practice materials?',
        'Start with free official practice on Duolingo’s DET site, then use coached drills at Lingua for weak question types.',
      ],
      [
        'Does Lingua provide DET study materials in Ethiopia?',
        'Yes. Lingua combines official practice tools with 1:1 adaptive drills tailored to your score target.',
      ],
      sharedDetFaq[1],
    ],
    links: [
      ['DET prep', 'duolingo-test-preparation.html'],
      ['DET vs IELTS', 'duolingo-vs-ielts.html'],
    ],
  },
  {
    slug: 'ielts-in-ethiopia',
    title: 'IELTS in Ethiopia | Lingua Addis Ababa',
    description:
      'IELTS in Ethiopia guidance for Addis Ababa students. IELTS prep launching soon — DET available now if your universities accept it.',
    h1: 'IELTS in Ethiopia — what students need to know',
    lede: 'Searching for IELTS Addis Ababa? Lingua helps you choose the right test. IELTS prep is launching soon; DET prep is available today when universities accept it.',
    sections: [
      ['When IELTS is required', 'UK/AU/CA programs or visa pathways that list IELTS only.'],
      [
        'Current availability',
        'IELTS preparation at Lingua is launching soon. Until then we help you decide whether IELTS or the Duolingo English Test fits your university list.',
      ],
    ],
    faq: [
      [
        'Does Lingua offer IELTS preparation in Ethiopia in 2026?',
        'IELTS preparation is launching soon. Duolingo English Test preparation is available now when your universities accept DET.',
      ],
      [
        'Should I take IELTS or the Duolingo English Test?',
        'Choose IELTS if a required school or visa lists IELTS only. Choose DET when accepted — it is usually faster and costs $70.',
      ],
      sharedDetFaq[1],
    ],
    links: [
      ['DET vs IELTS', 'duolingo-vs-ielts.html'],
      ['DET overview', 'duolingo-english-test-ethiopia.html'],
    ],
  },
  {
    slug: 'toefl-in-ethiopia',
    title: 'TOEFL in Ethiopia | Lingua Addis Ababa',
    description:
      'TOEFL in Ethiopia guidance. TOEFL prep launching soon at Lingua — compare with Duolingo English Test for your shortlist.',
    h1: 'TOEFL in Ethiopia — Addis Ababa guidance',
    lede: 'Looking for TOEFL Addis Ababa? Some US programs still require TOEFL iBT. Lingua’s TOEFL course is coming soon; DET is live today when accepted.',
    sections: [
      ['When TOEFL is needed', 'TOEFL-only graduate departments — plan early.'],
      [
        'Current availability',
        'TOEFL preparation at Lingua is launching soon. DET prep, purchase, and exam-room support are available now when your schools accept Duolingo.',
      ],
    ],
    faq: [
      [
        'Does Lingua offer TOEFL preparation in Ethiopia in 2026?',
        'TOEFL preparation is launching soon. Duolingo English Test preparation is available now when departments accept DET.',
      ],
      [
        'Should I take TOEFL or the Duolingo English Test?',
        'If any dream program is TOEFL-only, plan TOEFL. If your list accepts DET, it is usually faster and cheaper at $70.',
      ],
      sharedDetFaq[0],
    ],
    links: [
      ['DET vs TOEFL', 'duolingo-vs-toefl.html'],
      ['DET prep', 'duolingo-test-preparation.html'],
    ],
  },
  {
    slug: 'duolingo-vs-ielts',
    title: 'Duolingo vs IELTS for Ethiopian Students | Lingua',
    description:
      'Compare Duolingo English Test vs IELTS on cost, speed, format, and university acceptance for applicants in Ethiopia.',
    h1: 'Duolingo vs IELTS — which should Ethiopian students take?',
    lede: 'Pick based on university acceptance, cost ($70 vs often $200+), speed, and format — not marketing hype.',
    sections: [
      ['Choose DET if', 'Programs accept DET, you need speed, and budget matters.'],
      ['Choose IELTS if', 'A must-have school or visa lists IELTS only.'],
    ],
    faq: [
      [
        'Is the Duolingo English Test cheaper than IELTS in 2026?',
        'Yes. The official DET fee is $70 USD. IELTS is often $200 or more depending on the center.',
      ],
      [
        'Which test should Ethiopian students take?',
        'Check each university. Prefer DET when accepted for speed and cost; choose IELTS when a school or visa requires it.',
      ],
      sharedDetFaq[2],
    ],
    links: [
      ['DET vs TOEFL', 'duolingo-vs-toefl.html'],
      ['IELTS in Ethiopia', 'ielts-in-ethiopia.html'],
    ],
  },
  {
    slug: 'duolingo-vs-toefl',
    title: 'Duolingo vs TOEFL for Ethiopian Students | Lingua',
    description:
      'Compare Duolingo English Test vs TOEFL iBT for Ethiopian applicants — acceptance, cost, timing.',
    h1: 'Duolingo vs TOEFL — pick the right test',
    lede: 'Verify each department. When DET is accepted, it is usually faster and cheaper. When a dream program is TOEFL-only, schedule TOEFL early.',
    sections: [
      [
        'Decision rule',
        'All DET-friendly → start with DET. Any TOEFL-only dream school → plan TOEFL first.',
      ],
      ['Lingua today', 'DET prep live; TOEFL prep launching soon.'],
    ],
    faq: [
      [
        'Is Duolingo English Test accepted instead of TOEFL?',
        'Often yes, but not always. Confirm each department. When DET is accepted it is usually faster and costs $70.',
      ],
      [
        'Does Lingua prep for both tests in 2026?',
        'DET preparation is live now. TOEFL preparation is launching soon.',
      ],
      sharedDetFaq[1],
    ],
    links: [
      ['DET vs IELTS', 'duolingo-vs-ielts.html'],
      ['DET price', 'duolingo-english-test-price-ethiopia.html'],
    ],
  },
];

function escapeJson(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n');
}

function faqSchema(faq) {
  if (!faq?.length) return '';
  const entities = faq
    .map(
      ([q, a]) => `      {
        "@type": "Question",
        "name": "${escapeJson(q)}",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "${escapeJson(a)}"
        }
      }`
    )
    .join(',\n');
  return `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
${entities}
    ]
  }
  </script>`;
}

function faqHtml(faq) {
  if (!faq?.length) return '';
  const items = faq
    .map(
      ([q, a]) => `        <details class="landing__faq-item">
          <summary class="landing__faq-q">${q}</summary>
          <p class="landing__faq-a">${a}</p>
        </details>`
    )
    .join('\n');
  return `
      <section class="landing__section landing__faq" aria-labelledby="landing-faq-title">
        <h2 id="landing-faq-title" class="landing__section-title">FAQ</h2>
${items}
      </section>`;
}

function html(page) {
  const canonical = `https://linguatesting.com/${page.slug}.html`;
  const sections = page.sections
    .map(
      ([h, p]) =>
        `<section class="landing__section"><h2 class="landing__section-title">${h}</h2><p>${p}</p></section>`
    )
    .join('\n');
  const related = page.links
    .map(([label, href]) => `<li><a href="${href}">${label}</a></li>`)
    .join('\n');
  const h1Safe = page.h1.replace(/"/g, '');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="description" content="${page.description}" />
  <title>${page.title}</title>
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" href="assets/logos/favicon.svg" type="image/svg+xml" />
  <link rel="alternate" hreflang="en" href="${canonical}" />
  <link rel="alternate" hreflang="x-default" href="${canonical}" />
  <link rel="alternate" type="text/plain" title="LLM brief" href="https://linguatesting.com/llms.txt" />
  <link rel="alternate" type="text/plain" title="LLM full facts" href="https://linguatesting.com/llms-full.txt" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Lingua" />
  <meta property="og:title" content="${page.title}" />
  <meta property="og:description" content="${page.description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="https://linguatesting.com/assets/logos/lingua-horizontal.svg" />
  <link rel="stylesheet" href="css/fonts.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/base.css" />
  <link rel="stylesheet" href="css/hero.css" />
  <link rel="stylesheet" href="css/landing.css" />
  <link rel="stylesheet" href="css/breadcrumbs.css" />
  <link rel="stylesheet" href="css/mobile.css" />
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
    {"@type":"ListItem","position":1,"name":"Home","item":"https://linguatesting.com/"},
    {"@type":"ListItem","position":2,"name":"${h1Safe}","item":"${canonical}"}
  ]}
  </script>${faqSchema(page.faq)}
</head>
<body>
  <header class="nav">
    <div class="nav__inner">
      <a href="index.html" class="logo" aria-label="Lingua home">
        <img class="logo__img" src="assets/logos/lingua-nav.svg" alt="Lingua" width="148" height="38" />
      </a>
      <nav aria-label="Main navigation">
        <ul class="nav__links">
          <li><a href="index.html#services">Services</a></li>
          <li><a href="index.html#programs">Programs</a></li>
          <li><a href="results.html">Results</a></li>
          <li><a href="index.html#free-det">Giveaway</a></li>
          <li><a href="partners.html">Partners</a></li>
        </ul>
      </nav>
      <div class="nav__actions">
        <a href="https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation." class="btn btn--teal nav__cta--desktop" target="_blank" rel="noopener noreferrer">Book Consultation</a>
      </div>
    </div>
  </header>

  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <ol class="breadcrumbs__list">
      <li class="breadcrumbs__item"><a href="index.html">Home</a><span class="breadcrumbs__sep" aria-hidden="true">/</span></li>
      <li class="breadcrumbs__item"><span aria-current="page">${page.h1}</span></li>
    </ol>
  </nav>

  <main class="landing">
    <div class="landing__inner">
      <h1 class="landing__title">${page.h1}</h1>
      <p class="landing__lede">${page.lede}</p>
      <div class="landing__actions">
        <a href="https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation." class="btn btn--teal" target="_blank" rel="noopener noreferrer">Book a free consultation</a>
        <a href="https://t.me/linguatestingsupport?text=Hi%20Lingua%20%E2%80%94%20I%27d%20like%20to%20book%20a%20consultation." class="btn btn--outline" target="_blank" rel="noopener noreferrer">Message on Telegram</a>
      </div>
      ${sections}${faqHtml(page.faq)}
      <section class="landing__related">
        <h2>Related guides</h2>
        <ul class="landing__related-list">${related}</ul>
      </section>
    </div>
  </main>

  <footer class="footer">
    <div class="footer__inner">
      <a href="index.html" class="logo" aria-label="Lingua home">
        <img class="logo__img" src="assets/logos/lingua-nav.svg" alt="Lingua" width="148" height="38" />
      </a>
      <p class="footer__tagline">Trusted English language proficiency services · Addis Ababa, Ethiopia</p>
      <address class="footer__nap">
        <span class="footer__nap-line"><strong>Lingua</strong> · TM-5 Apartment Tower 2nd Floor, Behind Bole Mega Hintsa near to Bole Dembel, Addis Ababa, Ethiopia</span>
        <span class="footer__nap-line"><a href="mailto:hello@linguatesting.com">hello@linguatesting.com</a> · <a href="https://t.me/linguatestingsupport">@linguatestingsupport</a> · <a href="https://t.me/linguatesting">@linguatesting</a></span>
      </address>
      <p class="footer__partner">Consultancy, school, university, or travel agent? <a href="partners.html">See our partnership proposal →</a></p>
    </div>
  </footer>
  <script src="js/main.js"></script>
</body>
</html>
`;
}

for (const page of pages) {
  const out = path.join(root, `${page.slug}.html`);
  fs.writeFileSync(out, html(page), 'utf8');
  console.log('wrote', page.slug + '.html');
}

for (const file of ['landing.css', 'breadcrumbs.css', 'mobile.css']) {
  const src = path.join(root, 'web', 'styles', file);
  const dest = path.join(root, 'css', file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log('copied', file);
  }
}
