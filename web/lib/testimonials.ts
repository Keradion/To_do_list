import { formatViewAllLabel } from '@/lib/results';

export type Testimonial = {
  id: string;
  name: string;
  /** DET score when the reviewer shared one publicly */
  score?: number;
  rating: number;
  featured?: boolean;
  quoteEn: string;
  quoteAm?: string;
};

/**
 * Verified Google reviews for Duolingo Test Center Addis Ababa
 * (https://share.google/AAtiVL2e7tSXXCpJY → Maps place /g/11mzpdmmbs).
 * Older brand / personal trainer names in quotes replaced with Lingua.
 * Excludes owner-reply scrapes and hostile dispute posts.
 */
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
      'I had an amazing experience using this service! They made the whole process so smooth. The payment was fast, secure, and completely stress-free. Their communication was clear, and they handled everything professionally from start to finish. I’ll definitely be using their service again in the future — highly recommended!',
    quoteAm:
      'ይህን አገልግሎት በመጠቀም አስደናቂ ልምድ ነበረኝ! ሙሉውን ሂደት ለስላሳ አደረጉት። ክፍያው ፈጣን፣ ደህንነቱ የተጠበቀ እና ጭንቀት የሌለው ነበር። ግንኙነታቸው ግልጽ ነበር፣ ከመጀመሪያ እስከ መጨረሻ በሙያዊነት ያስተናገዱ። ወደፊት እንደገና እጠቀማለሁ — በጣም እመክራለሁ!',
  },
  {
    id: 'sumeya',
    name: 'Sumeya Arega',
    rating: 5,
    quoteEn:
      'I had a really positive experience with this service. From the start, he was very humble and easy to talk to, which made me feel comfortable and confident in the process. The support I received was amazing — they were always there to guide me and make sure everything was going smoothly. Thanks to their support, the whole process felt much easier and less stressful than I expected. I’m really grateful for their help and would definitely recommend them to anyone who needs reliable and supportive assistance.',
  },
  {
    id: 'tinbit',
    name: 'Tinbit',
    score: 110,
    rating: 5,
    quoteEn:
      'Before using Lingua, I had taken the Duolingo English Test twice and received similar results. The guidance and support from their team helped me improve my performance and achieve my target DET score of 110. The testing environment was comfortable and well organized, the pricing was fair, and I appreciated that there was no prepayment required. Highly recommended!',
  },
  {
    id: 'abenu',
    name: 'Abenu Gech',
    rating: 5,
    quoteEn:
      'Soooo Great!!! The guidance I received during my online test preparation was excellent. The team was instrumental in helping me focus on my examination — a proper environment that met all the technical and privacy requirements. This personal level of coordination made a stressful process much more manageable. They supported me mentally and made sure I didn’t get interrupted. When I took the test, all I needed to worry about was the test itself. So grateful I found out about you early when I needed it.',
  },
  {
    id: 'elias',
    name: 'Elias Worku',
    rating: 5,
    quoteEn:
      'I’m honestly running out of words to explain what Lingua is doing. You are making the process super easy and accessible. You are truly going the extra mile for the examinees and redeeming technology by using it for something so meaningful.',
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
      'Lingua is excellent! Affordable and the service makes you feel like part of a family… now I’m waiting for my invitation to family dinner. Try it right now!!',
    quoteAm:
      'ሊንጉዋ እጅግ ጥሩ ነው! ተመጣጣኝ ዋጋ ያለው ሲሆን አገልግሎቱም እንደ ቤተሰብ አባል እንዲሰማዎት ያደርጋል… አሁን ይሞክሩ!!',
  },
  {
    id: 'ep-ay',
    name: 'Ep Ay',
    rating: 5,
    quoteEn:
      'I would definitely recommend this test center to anyone planning to take the Duolingo English Test. They offer a reliable, stress-free experience and excellent service.',
  },
  {
    id: 'bereket',
    name: 'Bereket Gashu',
    rating: 5,
    quoteEn:
      'I really love the hospitality and kindness I received at Lingua. The cooperation that I got was nice. Simple but really nice setup they have for the test. Thank you.',
  },
  {
    id: 'gedion',
    name: 'Gedion Hailekiros',
    rating: 5,
    quoteEn:
      'I strongly recommend taking the test with Lingua. They really helped me as much as they can.',
  },
  {
    id: 'meseret',
    name: 'Meseret Sileshi',
    rating: 5,
    quoteEn: 'A very polite person and his service is reliable. I would recommend him happily.',
    quoteAm: 'በጣም ጨዋ ሰው እና አገልግሎቱ አስተማማኝ ነው። በደስታ እመክረዋለሁ።',
  },
  {
    id: 'mikias',
    name: 'Mikias Nigussie',
    rating: 5,
    quoteEn:
      'The way you communicate is in a smart and a good way. I thank you for that. And also your valid response made me want to work with you in the future.',
  },
  {
    id: 'mihret',
    name: 'Mihret Terefe',
    rating: 5,
    quoteEn: 'It was very nice and the pricing was fair. I highly recommend you to get your test here.',
  },
  {
    id: 'nefa',
    name: 'NEFA. JR',
    rating: 5,
    quoteEn: 'They were fast and polite, totally recommend!',
  },
  {
    id: 'bethlehem',
    name: 'Bethlehem Solomon',
    rating: 5,
    quoteEn: "Really helpful and easy to follow. I'm really satisfied.",
  },
  {
    id: 'bemnet',
    name: 'Bemnet Seifu',
    rating: 5,
    quoteEn: 'Speedy and seamless service!',
  },
  {
    id: 'yanik',
    name: 'Yanik Wondu',
    rating: 5,
    quoteEn: '100% Recommended!',
  },
  {
    id: 'duniya',
    name: 'Duniya Mesfin',
    rating: 5,
    quoteEn: 'Reliable and trustworthy',
  },
  {
    id: 'kibru',
    name: 'Kibru Fiseha',
    rating: 5,
    quoteEn:
      'He gave me wonderful service. Trust him — he will serve you as he says. Thank you very much.',
  },
  {
    id: 'gg',
    name: 'gg',
    rating: 5,
    quoteEn: 'Amazing Service. Thank you.',
  },
  {
    id: 'yordanos',
    name: 'Yordanos Esrael',
    rating: 5,
    quoteEn: 'Thank you!',
  },
];

/** How many reviews to preview on the homepage. */
export const HOME_TESTIMONIALS_LIMIT = 2;

export const homeTestimonials = allTestimonials.slice(0, HOME_TESTIMONIALS_LIMIT);

/** Matches the Google Business Profile aggregate (Maps). */
export const testimonialsAggregate = {
  ratingValue: 4.9,
  reviewCount: 25,
  bestRating: 5,
  worstRating: 1,
};

/** Google share / Maps listing for Duolingo Test Center Addis Ababa. */
export const googleReviewsUrl = 'https://share.google/AAtiVL2e7tSXXCpJY';

export { formatViewAllLabel };
