export type ResultItem = {
  id: string;
  score: number;
  cefr: string;
  level: string;
  name: string;
  exam: string;
  dateEn: string;
  dateAm: string;
  image: string;
  captionEn: string;
  captionAm: string;
};

/** Full gallery — sorted highest score first (home preview takes the top slice). */
export const allResults: ResultItem[] = [
  {
    id: 'det-5',
    score: 140,
    cefr: 'CEFR C1',
    level: 'Advanced',
    name: 'Bement K.',
    exam: 'Duolingo English Test',
    dateEn: 'June 2026',
    dateAm: 'ሰኔ 2026',
    image: 'det-5',
    captionEn: 'Bement K. · DET 140 · Advanced C1 · June 2026',
    captionAm: 'Bement K. · DET 140 · Advanced C1 · ሰኔ 2026',
  },
  {
    id: 'det-3',
    score: 115,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Samuel G.',
    exam: 'DET',
    dateEn: 'June 2026',
    dateAm: 'ሰኔ 2026',
    image: 'det-3',
    captionEn: 'Samuel G. · DET 115 · Upper Intermediate B2 · June 2026',
    captionAm: 'Samuel G. · DET 115 · Upper Intermediate B2 · ሰኔ 2026',
  },
  {
    id: 'det-7',
    score: 115,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Nftalem T.',
    exam: 'DET',
    dateEn: 'April 2026',
    dateAm: 'ሚያዝያ 2026',
    image: 'det-7',
    captionEn: 'Nftalem T. · DET 115 · Upper Intermediate B2 · April 2026',
    captionAm: 'Nftalem T. · DET 115 · Upper Intermediate B2 · ሚያዝያ 2026',
  },
  {
    id: 'det-11',
    score: 115,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Hilina M.',
    exam: 'DET',
    dateEn: 'April 2026',
    dateAm: 'ሚያዝያ 2026',
    image: 'det-11',
    captionEn: 'Hilina M. · DET 115 · Upper Intermediate B2 · April 2026',
    captionAm: 'Hilina M. · DET 115 · Upper Intermediate B2 · ሚያዝያ 2026',
  },
  {
    id: 'det-0',
    score: 110,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Tinbite A.',
    exam: 'DET',
    dateEn: 'June 2026',
    dateAm: 'ሰኔ 2026',
    image: 'det-0',
    captionEn: 'Tinbite A. · DET 110 · Upper Intermediate B2 · June 2026',
    captionAm: 'Tinbite A. · DET 110 · Upper Intermediate B2 · ሰኔ 2026',
  },
  {
    id: 'det-6',
    score: 110,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Gedion H.',
    exam: 'DET',
    dateEn: 'June 2026',
    dateAm: 'ሰኔ 2026',
    image: 'det-6',
    captionEn: 'Gedion H. · DET 110 · Upper Intermediate B2 · June 2026',
    captionAm: 'Gedion H. · DET 110 · Upper Intermediate B2 · ሰኔ 2026',
  },
  {
    id: 'det-8',
    score: 110,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Kirubel S.',
    exam: 'DET',
    dateEn: 'April 2026',
    dateAm: 'ሚያዝያ 2026',
    image: 'det-8',
    captionEn: 'Kirubel S. · DET 110 · Upper Intermediate B2 · April 2026',
    captionAm: 'Kirubel S. · DET 110 · Upper Intermediate B2 · ሚያዝያ 2026',
  },
  {
    id: 'det-9',
    score: 110,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Bereket D.',
    exam: 'DET',
    dateEn: 'April 2026',
    dateAm: 'ሚያዝያ 2026',
    image: 'det-9',
    captionEn: 'Bereket D. · DET 110 · Upper Intermediate B2 · April 2026',
    captionAm: 'Bereket D. · DET 110 · Upper Intermediate B2 · ሚያዝያ 2026',
  },
  {
    id: 'det-1',
    score: 105,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Saron L.',
    exam: 'DET',
    dateEn: 'June 2026',
    dateAm: 'ሰኔ 2026',
    image: 'det-1',
    captionEn: 'Saron L. · DET 105 · Upper Intermediate B2 · June 2026',
    captionAm: 'Saron L. · DET 105 · Upper Intermediate B2 · ሰኔ 2026',
  },
  {
    id: 'det-2',
    score: 105,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Abenezer L.',
    exam: 'DET',
    dateEn: 'June 2026',
    dateAm: 'ሰኔ 2026',
    image: 'det-2',
    captionEn: 'Abenezer L. · DET 105 · Upper Intermediate B2 · June 2026',
    captionAm: 'Abenezer L. · DET 105 · Upper Intermediate B2 · ሰኔ 2026',
  },
  {
    id: 'det-10',
    score: 105,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Misgana W.',
    exam: 'DET',
    dateEn: 'April 2026',
    dateAm: 'ሚያዝያ 2026',
    image: 'det-10',
    captionEn: 'Misgana W. · DET 105 · Upper Intermediate B2 · April 2026',
    captionAm: 'Misgana W. · DET 105 · Upper Intermediate B2 · ሚያዝያ 2026',
  },
  {
    id: 'det-4',
    score: 95,
    cefr: 'CEFR B2',
    level: 'Upper Intermediate',
    name: 'Betewoin A.',
    exam: 'DET',
    dateEn: 'June 2026',
    dateAm: 'ሰኔ 2026',
    image: 'det-4',
    captionEn: 'Betewoin A. · DET 95 · Upper Intermediate B2 · June 2026',
    captionAm: 'Betewoin A. · DET 95 · Upper Intermediate B2 · ሰኔ 2026',
  },
];

/** How many DET results to show on the homepage (top scores). */
export const HOME_RESULTS_LIMIT = 4;

export const homeResults = allResults.slice(0, HOME_RESULTS_LIMIT);

export function formatViewAllLabel(template: string, total: number) {
  return template.replace(/\{count\}/g, String(total));
}
