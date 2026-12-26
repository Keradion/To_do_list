import { formatViewAllLabel } from '@/lib/results';

export type Testimonial = {
  id: string;
  name: string;
  /** DET score when the reviewer shared one publicly */
  score?: number;
  rating: number;
  featured?: boolean;
  quoteEn: string;
};

/**
 * Google reviews for Lingua - Duolingo Test Center Addis Ababa
 * (https://share.google/AAtiVL2e7tSXXCpJY → Maps place /g/11mzpdmmbs), newest first.
 * Copied from the listing on 2026-12-26. Quotes are the reviewers' own words; the old
 * brand name (PremiumDET) and unclear words are replaced in [brackets], and emoji are
 * removed. Excludes rating-only reviews, owner replies, near-duplicate texts and
 * reviews about other services.
 */
export const allTestimonials: Testimonial[] = [
  {
    id: 'biruk',
    name: 'Biruk',
    rating: 5,
    featured: true,
    quoteEn:
      'Great experience, most duolingo testing centers told me the delivery time for results was two days but I got results from [Lingua] in a day and the [Lingua] team helps gives you good advice on the test throughout the test, overall 10/10.',
  },
  {
    id: 'helina-belachew',
    name: 'Helina Belachew',
    rating: 5,
    quoteEn:
      'Lingua provides an excellent testing space for anyone looking for a quiet place with a stable internet connection and reliable electricity, with no power interruptions. Highly recommended for exams or anyone who needs a distraction-free environment!',
  },
  {
    id: 'surafel',
    name: 'Surafel Adane',
    rating: 5,
    quoteEn:
      'Excellent service and very helpful staff Lingua provided clear guidance and great support throughout the Duolingo English Test process. They were professional friendly and always ready to help. I really appreciate their assistance and highly recommend Lingua to anyone preparing for the Duolingo English Test',
  },
  {
    id: 'abiy',
    name: 'Abiy Fiseha',
    rating: 5,
    quoteEn: 'Great place n smooth testing experience 10/10!',
  },
  {
    id: 'the-dog',
    name: 'The Dog',
    rating: 5,
    quoteEn:
      'I had a wonderful experience on preparing for my test with Lingua they have been extremely helpful from start to finish by making the payment and sending me materials to help me prepare I highly recommend that you work with them.',
  },
  {
    id: 'fev',
    name: 'Fev K',
    rating: 5,
    quoteEn: 'Actually, they are very good and they make my life so much easier',
  },
  {
    id: 'edel',
    name: 'Edel Worku',
    rating: 5,
    quoteEn:
      'Excellent service and a peaceful, comfortable environment. The staff were very welcoming, supportive, and professional, making the entire exam experience smooth and stress-free. Highly recommended!',
  },
  {
    id: 'kalkidan-keno',
    name: 'Kalkidan Keno',
    rating: 5,
    quoteEn:
      'Overall really nice service. I’m really happy with everything. They were really patient showing me all the steps and making sure that I understood everything.',
  },
  {
    id: 'samuel',
    name: 'Samuel Lire Follambo',
    rating: 5,
    quoteEn:
      'I took the test in very comfortable place and if anyone wants to take the test I recommend this place.',
  },
  {
    id: 'qaz',
    name: 'Qaz',
    rating: 5,
    quoteEn:
      'Really nice service with an exceptional guidance. In my case, I had an urgent deadline and they helped with quick tips before taking the test.',
  },
  {
    id: 'bereket-teshome',
    name: 'Bereket Teshome',
    rating: 5,
    quoteEn:
      'My experience at Lingua was really good and memorable. The environment was welcoming, and the staff were supportive and helpful throughout the process. They provided clear instructions and made sure I understood what to do before taking the Duolingo English Test. Although I felt a little nervous at first, the overall experience was smooth and comfortable. I appreciate their professionalism and the assistance they provided. Thank you, Lingua, for making my testing experience a positive one.',
  },
  {
    id: 'yabsra',
    name: 'Yabsra Fekadu',
    rating: 5,
    quoteEn:
      'The testing environment was comfortable, well-organized, and provided me a guidance for the setup procedure and testing process.',
  },
  {
    id: 'bekele',
    name: 'Bekele Areda',
    rating: 5,
    quoteEn:
      'It was a good service, their internet was stable and fast. The room was [quiet] and comfortable.',
  },
  {
    id: 'antu',
    name: 'Antu Fantahun',
    rating: 5,
    quoteEn:
      'It was a really great experience The guidance was very clear the Wi-Fi connection was stable and fast, and overall I’m very satisfied with the service.',
  },
  {
    id: 'rodas',
    name: 'Rodas Alemayehu',
    rating: 5,
    quoteEn:
      'It was a good experience without connection problem, brief explanation and quiet place',
  },
  {
    id: 'amanuel-kassahun',
    name: 'Amanuel Kassahun',
    rating: 5,
    quoteEn:
      'Excellent exam center! The staff were very friendly and supportive, and the environment was comfortable and well-organized. I really appreciate their professionalism and support. Thank you for a great experience!',
  },
  {
    id: 'elshalom',
    name: 'Elshalom',
    rating: 5,
    quoteEn:
      'I had a great experience with their service! Since I am located outside of Addis Ababa, I was really struggling to secure a spot for my exam. Thankfully, they stepped in and handled my pre-registration smoothly without any hassle. Once I confirmed everything was set, I easily completed my payment to them. Highly recommended for anyone outside AA! Completely trustworthy.',
  },
  {
    id: 'furious',
    name: 'Furious',
    rating: 5,
    quoteEn:
      'I had a wonderful experience with the service provided by Lingua Duo Test Center. From the moment I arrived, it felt like being welcomed into a place I had known for a long time. Their excellent communication, friendly approach, and professionalism made the entire experience comfortable and enjoyable. A special thanks to Daniel, who was incredibly helpful throughout the process and even shared some valuable tips that made the experience even better. I highly recommend Lingua Test Center, especially for those facing challenges with foreign currency payments for the test, those who struggle to find a quiet environment, or anyone who needs a proper setup to take the test comfortably. They have the necessary tools and facilities to provide exactly that. Honestly, I believe they are among the very few centers offering such a valuable service. Overall, it was a genuinely enjoyable experience. Thank you, Lingua and especially Daniel, for making the process so smooth, welcoming, and memorable. I truly appreciate your service and wish you continued success...',
  },
  {
    id: 'biniam',
    name: 'Biniam Meskele',
    rating: 5,
    quoteEn: 'It was very nice and the service is number 1',
  },
  {
    id: 'nehimia',
    name: 'Nehimia',
    rating: 5,
    quoteEn: 'From the start till the end they will guide you and the setup is also good.',
  },
  {
    id: 'f0',
    name: 'F 0',
    rating: 5,
    quoteEn:
      'It was a great day. They have supporting me with information about the exam and giving me tips. Lastly I appreciate your help and support.',
  },
  {
    id: 'gebremedhin',
    name: 'Gebremedhin Asmamaw',
    rating: 5,
    quoteEn:
      'It is very impressive and I really appreciate your assistantship throughout taking my examination',
  },
  {
    id: 'yosef',
    name: 'Yosef',
    rating: 5,
    quoteEn:
      'I yosef, Had an incredible experience taking my Duolingo English Test at Lingua. The team guided me step-by-step from start to finish. The test room was top quality, its soo quiet, and almost free from distraction, which helped me stay focused and score my best result. On top of that, their prices are certified and super affordable. Thank you, Lingua!',
  },
  {
    id: 'rinat',
    name: 'Rinat Samson',
    rating: 5,
    quoteEn: 'It was an amazing experience and they’re trustworthy',
  },
  {
    id: 'elawit',
    name: 'Elawit Migbar',
    rating: 5,
    quoteEn:
      'The exam center was very nice. The staff kindly assisted me before my exam and gave me tips regarding speaking which positively impacted my score.',
  },
  {
    id: 'meklit',
    name: 'Meklit Shewangizaw',
    rating: 5,
    quoteEn:
      'Thank you so much for your service! It was truly amazing, and I really appreciate all your help.',
  },
  {
    id: 'mikiyas-negash',
    name: 'Mikiyas Negash Tadesse',
    rating: 5,
    quoteEn:
      'The best place to take duolingo test the place is comfortable and there is no voice entrapping and also they guide you for your exam well so I really recommend this place to take the exam',
  },
  {
    id: 'bitaniya',
    name: 'Bitaniya Solomon',
    rating: 5,
    quoteEn:
      'I had an excellent experience at Lingua – Duolingo Test Center in Addis Ababa! The overall experience was smooth, comfortable, and well organized. I really appreciated the service and the support provided throughout the process. The price was also fair and reasonable. I’m very satisfied with my experience and would definitely recommend this test center to anyone planning to take the Duolingo English Test. Thank you for making the experience a positive one!',
  },
  {
    id: 'jonathan',
    name: 'Jonathan Nigusie',
    rating: 5,
    quoteEn:
      'This is a great place to take the Duolingo English Test. Their customer service is excellent, and the staff are very supportive and helpful throughout the process. Highly recommended!',
  },
  {
    id: 'naol',
    name: 'Naol Daniel',
    rating: 5,
    quoteEn: 'Great service',
  },
  {
    id: 'abenezer',
    name: 'Abenezer Tefera',
    rating: 5,
    quoteEn: 'It was a great experience to be served by you',
  },
  {
    id: 'helina',
    name: 'Helina',
    rating: 5,
    quoteEn:
      'I had a wonderful experience at Lingua - Duolingo Test Center, Addis Ababa. The place was very clean, comfortable, and quiet, making it a perfect environment to take my test without distractions. The person who assisted me was also very kind, polite, and welcoming, which made me feel relaxed and comfortable throughout the process. Overall, everything was well organized, and I highly recommend this test center to anyone planning to take the Duolingo English Test!',
  },
  {
    id: 'nuhamin',
    name: 'Nuhamin Shiferaw',
    rating: 5,
    quoteEn:
      'I had a great experience at the Duolingo Test Center. The staff were very friendly, professional, and helpful throughout the whole process. They made me feel comfortable and supported. I’m truly grateful for their kindness and assistance. Highly recommended!',
  },
  {
    id: 'alita',
    name: 'Alita Getaneh',
    rating: 5,
    quoteEn:
      'I take doulingo English test with Lingua-Doulingo test center, they are very friendly and supportive.',
  },
  {
    id: 'eldana',
    name: 'Eldana Tesfaye',
    rating: 5,
    quoteEn:
      'I had a wonderful experience, the room was quiet and decent for taking the test. The service and all was great as well.',
  },
  {
    id: 'zeru',
    name: 'Zeru Chine',
    rating: 5,
    quoteEn:
      'It’s very difficult to take the duolingo test in home, because the camera setting and angle lead to disqualifed the test. So that the best solution is visit lingua with affordable price. I really recommened to everyone to take the test in lingua with quite, gudiance and stable network. It’s was a great time and Mr.Daniel Assist me very well and gave some addtional tip and explanation about the duolingo test. He commitment and dedication is exceptional.',
  },
  {
    id: 'venesia',
    name: 'Venesia Kassa',
    rating: 5,
    quoteEn: 'The service provided was exceptional and quick. It was really admirable. Thank you.',
  },
  {
    id: 'minase',
    name: 'Minase Adisu',
    rating: 5,
    quoteEn:
      'Great service and a professional environment. The staff were very helpful and friendly, and the testing process was well organized. I had a very good experience. Highly recommended!',
  },
  {
    id: 'oliyad',
    name: 'Oliyad Misgana',
    rating: 5,
    quoteEn: 'Their service was great they where very helpful',
  },
  {
    id: 'kalkidan-belay',
    name: 'Kalkidan Belay',
    rating: 5,
    quoteEn: 'Great customer service, I had a very good experience!!',
  },
  {
    id: 'alfadel',
    name: 'Alfadel Mahamed',
    rating: 5,
    quoteEn:
      'Great place to take the Duolingo English Test. The staff were helpful and professional, and the whole process was smooth and comfortable. Highly recommended!',
  },
  {
    id: 'dagmawi',
    name: 'Dagmawi Yared',
    rating: 5,
    quoteEn:
      'Taking the Duolingo English Test can be challenging, especially because of the strict test requirements, technical setup, and the pressure of completing everything within a limited time. However, the test center made the process much easier by providing a quiet and suitable testing environment, clear instructions, and support whenever we faced difficulties. The staff were helpful and professional, and they made sure we understood the procedures before starting the test. This helped reduce stress and allowed us to focus properly on the exam. For future test takers, my advice is to prepare well in advance, familiarize yourself with the Duolingo test format, manage your time carefully, and arrive prepared and relaxed. Most importantly, follow the test center’s instructions carefully and don’t hesitate to ask for help if you face any technical or procedural difficulties. Overall, it was a good experience, and I appreciate the support provided by the test center.',
  },
  {
    id: 'nitsuh',
    name: 'Nitsuh Godahegn E.',
    rating: 5,
    quoteEn:
      'Thank you so much for your amazing support! I really appreciate your help and guidance throughout the process. You were very kind, patient, and easy to talk to. I’m truly grateful for everything you did for me. Highly recommended',
  },
  {
    id: 'hayat',
    name: 'Hayat J.',
    rating: 5,
    quoteEn:
      'I had an excellent experience at Lingua! The place was very comfortable, peaceful, and well organized, which created a great environment for taking the Duolingo English Test. Everything felt smooth and easy from the moment I arrived. The person who guided me was extremely kind, welcoming, and helpful. He explained everything clearly and made me feel comfortable and confident throughout the process. I really appreciated his support and professionalism. The test itself was not as difficult as I expected. My biggest advice to future test takers is to practice the speaking and writing section more and become comfortable answering naturally and confidently. Overall, I’m very happy with my experience at Lingua. I really appreciate the welcoming environment and the helpful guidance, and I would definitely recommend Lingua to anyone planning to take the Duolingo English Test!',
  },
  {
    id: 'bethany',
    name: 'Bethany Workneh',
    rating: 5,
    quoteEn:
      'I had a great experience, the staff were friendly and professional, and the Env’t was quite and comfortable.Everything was well organized .Highly recommended!',
  },
  {
    id: 'alex',
    name: 'Alex Alemayehu',
    rating: 5,
    quoteEn:
      'It is the best experience overall, I actually love it... all the support and the place is just awsome and well manage I truly appreciate it',
  },
  {
    id: 'mikiyas-mulu',
    name: 'Mikiyas Mulu',
    rating: 5,
    quoteEn:
      'This is by far the best Duolingo test center, I had a little trouble with internet and finding a quite place for the exam. There price is fare and I suggest others to take this exam if you don’t have the above resources at hand.',
  },
  {
    id: 'kibru',
    name: 'Kibru Fiseha',
    rating: 5,
    quoteEn:
      'He gave me wonderful service. Trust him — he will serve you as he says. Thank you very much.',
  },
  {
    id: 'meseret',
    name: 'Meseret Sileshi',
    rating: 5,
    quoteEn: 'A very polite person and his service is reliable. I would recommend him happily.',
  },
  {
    id: 'gedion',
    name: 'Gedion Hailekiros',
    rating: 5,
    quoteEn:
      'I strongly recommend to take a test via Daniel Shitaye…. He really help me as much as he can',
  },
  {
    id: 'tinbit',
    name: 'Tinbit',
    score: 110,
    rating: 5,
    quoteEn:
      'Before using [Lingua], I had taken the Duolingo English Test twice and received similar results. The guidance and support from their team helped me improve my performance and achieve my target DET score of 110. The testing environment was comfortable and well organized, the pricing was fair, and I appreciated that there was no prepayment required. Highly recommended!',
  },
  {
    id: 'bemnet',
    name: 'Bemnet Seifu',
    rating: 5,
    quoteEn: 'Speedy and seamless service!',
  },
  {
    id: 'ep-ay',
    name: 'Ep Ay',
    rating: 5,
    quoteEn:
      'I would definitely recommend this test center to anyone planning to take the Duolingo English Test. They offers a reliable, stress-free experience and excellent service.',
  },
  {
    id: 'kirubel',
    name: 'Kirubel Addisu',
    score: 110,
    rating: 5,
    quoteEn:
      'I had a very interesting training session, and it helped me a lot to perform well on the exam. It was also flexible and based on the client’s interests, which made it even better. The trainer had a friendly vibe and always tried his best.',
  },
  {
    id: 'misgana',
    name: 'Misgana Aweke',
    score: 105,
    rating: 5,
    quoteEn:
      '[Lingua] Center is excellent! Affordable and the service makes you feel like part of a family… now I’m waiting for my invitation to family dinner. Try right now !!',
  },
  {
    id: 'bereket',
    name: 'Bereket Gashu',
    rating: 5,
    quoteEn:
      'I really love the [hospitality] and kindness, I received at [Lingua]. The cooperation that get was nice. Simple but really nice setup they have for the test. Thank you.',
  },
  {
    id: 'nefa',
    name: 'NEFA. JR',
    rating: 5,
    quoteEn: 'They were fast and polite, totally recommend',
  },
  {
    id: 'sumeya',
    name: 'Sumeya Arega',
    rating: 5,
    quoteEn:
      'I had a really positive experience with this service. From the start, he was very humble and easy to talk to, which made me feel comfortable and confident in the process. The support I received was amazing — they were always there to guide me and make sure everything was going smoothly. Thanks to their support, the whole process felt much easier and less stressful than I expected. I’m really grateful for their help and would definitely recommend them to anyone who needs reliable and supportive assistance.',
  },
  {
    id: 'mikias',
    name: 'Mikias Nigussie',
    rating: 5,
    quoteEn:
      'The way you communicate is in a smart and a good way. I thank you for that. And also your valid response made me to work with you in the future.',
  },
  // Older reviews, carried over from the previous copy of the listing.
  {
    id: 'kaleb',
    name: 'Kaleb Bekabil',
    score: 120,
    rating: 5,
    quoteEn:
      'I had an amazing experience using this service! They made the whole process so smooth. The payment was fast, secure, and completely stress-free. Their communication was clear, and they handled everything professionally from start to finish. I’ll definitely be using their service again in the future — highly recommended!',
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
  },
  {
    id: 'mihret',
    name: 'Mihret Terefe',
    rating: 5,
    quoteEn: 'It was very nice and the pricing was fair. I highly recommend you to get your test here.',
  },
  {
    id: 'bethlehem',
    name: 'Bethlehem Solomon',
    rating: 5,
    quoteEn: "Really helpful and easy to follow. I'm really satisfied.",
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
    id: 'gg',
    name: 'gg',
    rating: 5,
    quoteEn: 'Amazing Service. Thank you.',
  },
];

/** How many reviews to preview on the homepage. */
export const HOME_TESTIMONIALS_LIMIT = 2;

export const homeTestimonials = allTestimonials.slice(0, HOME_TESTIMONIALS_LIMIT);

/** Matches the Google Business Profile aggregate (Maps), checked 2026-12-26. */
export const testimonialsAggregate = {
  ratingValue: 4.9,
  reviewCount: 96,
  bestRating: 5,
  worstRating: 1,
};

/** Google share / Maps listing for Duolingo Test Center Addis Ababa. */
export const googleReviewsUrl = 'https://share.google/AAtiVL2e7tSXXCpJY';

export { formatViewAllLabel };
