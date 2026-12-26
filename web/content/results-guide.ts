import type { LandingContent } from '@/components/LandingPage';
import { allResults } from '@/lib/results';
import { detPricing } from '@/lib/site';

/**
 * Text shown below the certificate grid on /results. Score summaries are computed
 * from the certificates; university examples were checked on official admissions
 * pages in December 2026 (see the university guides on the blog).
 */
const scores = allResults.map((r) => r.score);
const top = Math.max(...scores);
const low = Math.min(...scores);
const at105 = scores.filter((s) => s >= 105).length;

const examples: [number, string][] = [
  [130, 'Within the 130–140 range of admitted undergraduates at Northeastern University'],
  [115, 'Above Arizona State University’s 105 graduate minimum and the University of Arizona’s 110 undergraduate minimum'],
  [110, 'Meets the University of Arizona’s 110 undergraduate minimum'],
  [105, 'Meets Arizona State University’s 105 minimum for graduate study'],
  [95, 'Meets Arizona State University’s 95 minimum for most undergraduate programs'],
  [0, 'Below most university minimums — a focused retake plan helps'],
];

const scoreRows = [...new Set(scores)]
  .sort((a, b) => b - a)
  .map((score) => {
    const sample = allResults.find((r) => r.score === score)!;
    const count = scores.filter((s) => s === score).length;
    const example = examples.find(([min]) => score >= min)![1];
    return [
      String(score),
      `${sample.cefr.replace('CEFR ', '')} · ${sample.level}`,
      String(count),
      example,
    ];
  });

export const resultsGuide: Pick<LandingContent, 'sections' | 'faq' | 'related'> = {
  sections: [
    {
      heading: 'Lingua student results at a glance',
      paragraphs: [
        `This page shows ${allResults.length} official Duolingo English Test certificates from Lingua students in Addis Ababa, with scores from ${low} to ${top} out of 160. ${at105} of the ${allResults.length} students scored 105 or higher, and the top result, ${top}, is a C1 (Advanced) score.`,
        'Every student prepared with Lingua before taking the official test. The scores below show what each result means for university admission.',
      ],
    },
    {
      heading: 'What these Duolingo English Test scores mean',
      table: {
        headers: ['Score', 'CEFR level', 'Lingua students', 'Example requirement it meets'],
        rows: scoreRows,
      },
      callout:
        'University requirements were checked on official admissions pages in December 2026. Programs can set higher scores, so always confirm the requirement for your exact program.',
    },
    {
      heading: 'How Lingua students reach these scores',
      list: [
        'Take an official practice test first, so the plan starts from a real baseline score.',
        'Practise every question type, starting with the weakest — usually speaking and writing.',
        'Use timed practice in the final week, so the one-hour adaptive format feels normal.',
        'Take the official test in a quiet, prepared room with backup power, so a power cut cannot end it early.',
        'Get the official result within 24 hours through Lingua and send it to universities for free.',
      ],
    },
    {
      heading: 'Are these results real?',
      paragraphs: [
        'Yes. Each certificate is an official Duolingo English Test result shared by the student. We hide dates of birth and certificate IDs to protect their privacy, and names appear only with permission. Universities receive and check every result directly from Duolingo.',
      ],
    },
  ],
  faq: {
    title: 'Duolingo English Test results FAQ',
    items: [
      {
        q: 'What is a good Duolingo English Test score?',
        a: 'It depends on your program. Arizona State University asks for 95 for most undergraduate programs and 105 for graduate study, the University of Arizona asks for 110 for undergraduates, and admitted undergraduates at Northeastern University typically score 130–140. A score of 100–125 is B2 (Upper-Intermediate) on the CEFR scale.',
      },
      {
        q: 'How fast do Lingua students get their results?',
        a: 'Within 24 hours when they book through Lingua. The standard for the Duolingo English Test is up to 2 days.',
      },
      {
        q: 'How much does it cost to take the test with Lingua?',
        a: `The official Duolingo English Test is ${detPricing.testOnlyLabel} through Lingua — we pay the $70 fee in dollars for you. With our Bole test center it is ${detPricing.packageLabel} in total.`,
      },
      {
        q: 'Can I improve my score if I retake the test?',
        a: 'Yes. Bring your score report and we will build a retake plan around the question types that cost you the most points.',
      },
    ],
  },
  related: {
    title: 'Related guides',
    items: [
      { label: 'Duolingo English Test score chart', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'Duolingo English Test preparation', path: '/duolingo-test-preparation' },
      { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
      { label: 'Universities that accept the Duolingo English Test', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'Student reviews', path: '/testimonials' },
    ],
  },
};
