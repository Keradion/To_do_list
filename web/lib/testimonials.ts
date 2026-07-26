import { formatViewAllLabel } from '@/lib/results';

export type Testimonial = {
  id: string;
  name: string;
  score: number;
  rating: number;
  /** Featured / top review badge */
  featured?: boolean;
  quoteEn: string;
  quoteAm: string;
};

/** Student reviews from the Duolingo Test Center Addis Ababa Google listing — Lingua branding only. */
export const allTestimonials: Testimonial[] = [
  {
    id: 'kirubel',
    name: 'Kirubel Addisu',
    score: 110,
    rating: 5,
    featured: true,
    quoteEn:
      'I had a very interesting training session, and it helped me a lot to perform well on the exam. It was also flexible and based on the client’s interests, which made it even better. The trainer had a friendly vibe and always tried his best.',
    quoteAm:
      'በጣም አስደሳች የሆነ የስልጠና ክፍለ ጊዜ ነበረኝ፣ በፈተናው ላይ በደንብ ለመስራት በጣም ረድቶኛል። ተለዋዋጭ ነበር እና በደንበኛው ፍላጎት ላይ የተመሰረተ — ይህም የበለጠ አሳደገው። አሰልጣኙ ወዳጃዊ ነበር እና ሁልጊዜ ምርጡን ይሞክር ነበር።',
  },
  {
    id: 'kaleb',
    name: 'Kaleb Bekabil',
    score: 120,
    rating: 5,
    quoteEn:
      'I had an amazing experience using this service! They made the whole process so smooth. The payment was fast, secure, and completely stress-free. Their communication was clear, and they handled everything professionally from start to finish. Highly recommended!',
    quoteAm:
      'ይህን አገልግሎት በመጠቀም አስደናቂ ልምድ ነበረኝ! ሙሉውን ሂደት ለስላሳ አደረጉት። ክፍያው ፈጣን፣ ደህንነቱ የተጠበቀ እና ጭንቀት የሌለው ነበር። ግንኙነታቸው ግልጽ ነበር፣ ከመጀመሪያ እስከ መጨረሻ በሙያዊነት ያስተናገዱ። በጣም እመክራለሁ!',
  },
  {
    id: 'tilahun',
    name: 'Tilahun Ayele',
    score: 115,
    rating: 5,
    quoteEn:
      'This is one of the best test centers for Duolingo English Test preparation. It has real exam-style questions, good explanations, and helps a lot with speaking and writing. I improved fast after using it. Worth it!',
    quoteAm:
      'ይህ ለዱኦሊንጎ እንግሊዝኛ ፈተና ዝግጅት ከምርጥ የፈተና ማዕከላት አንዱ ነው። እውነተኛ የፈተና ቅርጸት ጥያቄዎች፣ ጥሩ ማብራሪያዎች አሉት፣ በንግግርና በጽሁፍም በጣም ይረዳል። ከተጠቀምኩ በኋላ በፍጥነት ተሻሻልኩ። ዋጋው አለው!',
  },
  {
    id: 'misgana',
    name: 'Misgana Aweke',
    score: 105,
    rating: 5,
    quoteEn:
      'Lingua is excellent! Affordable and the service makes you feel like part of a family… Try it right now!!',
    quoteAm:
      'ሊንጉዋ እጅግ ጥሩ ነው! ተመጣጣኝ ዋጋ ያለው ሲሆን አገልግሎቱም እንደ ቤተሰብ አባል እንዲሰማዎት ያደርጋል… አሁን ይሞክሩ!!',
  },
];

/** How many reviews to preview on the homepage. */
export const HOME_TESTIMONIALS_LIMIT = 2;

export const homeTestimonials = allTestimonials.slice(0, HOME_TESTIMONIALS_LIMIT);

export const testimonialsAggregate = {
  ratingValue: 5,
  reviewCount: allTestimonials.length,
  bestRating: 5,
  worstRating: 1,
};

/** Google share / Maps listing for Duolingo Test Center Addis Ababa reviews. */
export const googleReviewsUrl = 'https://share.google/AAtiVL2e7tSXXCpJY';

export { formatViewAllLabel };
