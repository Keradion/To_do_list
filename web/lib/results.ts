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
];

export const homeResults = allResults.slice(0, 3);
