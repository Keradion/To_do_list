import type { BlogPost } from './registry';

export const blogEn: BlogPost[] = [
  {
    slug: 'how-to-prepare-duolingo-english-test-ethiopia',
    title: 'How to prepare for the Duolingo English Test from Ethiopia',
    description:
      'A step-by-step guide to preparing for the Duolingo English Test in Ethiopia — study plan, practice resources, score targets, test-day logistics.',
    datePublished: '2026-07-01',
    readingMinutes: 8,
    eyebrow: 'Preparation guide',
    intro:
      'If you are studying abroad from Ethiopia, the Duolingo English Test (DET) is one of the fastest and most affordable ways to prove your English proficiency. This guide walks you through a realistic four-week plan built for students in Addis Ababa — from your first practice session to the day you sit the exam.',
    sections: [
      {
        heading: 'Understand the test before you study',
        paragraphs: [
          'The Duolingo English Test is a computer-adaptive test that takes about an hour to complete. It measures reading, writing, listening, and speaking in a single session, and the questions get harder or easier depending on how you answer. Because it is adaptive, spamming easy questions will not raise your score — you need to genuinely handle the harder items.',
          'Scores range from 10 to 160, mapped to the CEFR scale (A1 to C2). Most universities that accept the DET want 105+ for undergraduate programs and 115+ for graduate programs. Some competitive programs ask for 120 or 125.',
        ],
      },
      {
        heading: 'Week 1 — Baseline and question familiarity',
        list: [
          'Take one official practice test at englishtest.duolingo.com to get a rough baseline score.',
          'Identify which of the 10+ question types cost you the most points (typically: interactive reading, listen and type, speaking sample).',
          'Set a target score based on the university programs on your shortlist — write it down and post it where you study.',
          'Sign up for a consultation at Lingua if you want a coach to build the rest of your plan around your baseline.',
        ],
      },
      {
        heading: 'Weeks 2 to 3 — Targeted drills',
        paragraphs: [
          'Now that you know your weak question types, drill them one at a time. Do not spread yourself across all 10 formats — pick the two lowest-scoring types and work on those for a week each.',
          'Aim for 45 minutes a day, six days a week. Consistency beats marathon sessions. Keep a spreadsheet of your practice-test scores so you can see the trend.',
        ],
        list: [
          'Read and Complete: read Ethiopian and international English news dailies (Addis Standard, BBC, The Guardian) to widen vocabulary.',
          'Listen and Type: listen to English podcasts at 1x speed, then 1.25x — dictate short sentences to yourself.',
          'Speaking Sample: record yourself for 90 seconds on random prompts, then listen back and note filler words.',
          'Interactive Writing: practice writing 100 words in 5 minutes on generic prompts — the DET rewards volume plus coherence.',
        ],
      },
      {
        heading: 'Week 4 — Mock tests and rest',
        paragraphs: [
          'Take three full mock tests spaced two days apart. Do not do more than that in the last week — you want your brain fresh.',
          'The day before the exam, sleep at least eight hours. Do not review new material. Confirm your test environment: strong internet, quiet room, government-issued ID ready.',
        ],
        quote:
          'The DET is not just an English test — it is a focus test. Students who nail the last week of prep almost always nail the score.',
      },
      {
        heading: 'Test-day logistics for Ethiopian students',
        paragraphs: [
          'If you are taking the test from home in Ethiopia, connectivity is the biggest risk. Power interruptions and slow internet will end your test session and count as a completed attempt.',
          'Lingua operates a dedicated exam room in Addis Ababa with fast internet, power backup, and a quiet, proctored environment — so you can focus only on the questions.',
        ],
        list: [
          'Have a government-issued ID (passport, national ID, or driver license) with your legal full name.',
          'No paper, no phones, no headphones, no earbuds.',
          'Camera and microphone must be enabled the entire time.',
          'Results normally arrive in 48 hours. Through Lingua we deliver in about 24 hours.',
        ],
      },
    ],
    ctaCard: {
      title: 'Ready to start your DET prep?',
      text: 'Book a free consultation at Lingua and we will build your study plan and reserve you an exam room in Addis Ababa.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      {
        label: 'Duolingo English Test prep course',
        path: '/duolingo-test-preparation',
      },
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'Duolingo English Test materials', path: '/duolingo-test-materials' },
      { label: 'Test center in Addis Ababa', path: '/duolingo-test-center-addis-ababa' },
    ],
  },

  {
    slug: 'duolingo-english-test-score-chart-cefr',
    title: 'Duolingo English Test score chart and CEFR guide',
    description:
      'A clear map of Duolingo English Test scores (10–160) to CEFR levels (A1–C2), plus which score you need for major universities.',
    datePublished: '2026-07-05',
    readingMinutes: 6,
    eyebrow: 'Score guide',
    intro:
      'Duolingo English Test scores run from 10 to 160 in 5-point increments. This is a look-up guide for what each range means, what CEFR level it maps to, and which score is realistically needed for university admissions abroad.',
    sections: [
      {
        heading: 'DET score to CEFR mapping',
        table: {
          headers: ['DET Score', 'CEFR', 'Descriptor', 'What it means'],
          rows: [
            ['10–55', 'A1 / A2', 'Beginner to Elementary', 'Can handle very simple exchanges. Not enough for most universities.'],
            ['60–85', 'B1', 'Intermediate', 'Can hold conversations on familiar topics. Accepted by some pathway programs.'],
            ['90–115', 'B2', 'Upper Intermediate', 'Can study and work in English. Accepted by most undergraduate programs.'],
            ['120–145', 'C1', 'Advanced', 'Can study at postgraduate level. Accepted by top universities.'],
            ['150–160', 'C2', 'Proficient', 'Near-native — competitive scholarships and top graduate programs.'],
          ],
        },
      },
      {
        heading: 'Score needed for common admission targets',
        list: [
          'US community colleges and pathway programs: 85–100.',
          'US undergraduate (mid-tier universities): 105–115.',
          'US undergraduate (top 50 universities): 120–125.',
          'US graduate programs (masters): 115–125.',
          'US graduate programs (PhD, top 20): 125+.',
          'Canadian universities: 105–120 depending on institution.',
          'European universities that accept DET: 100–115 for most programs.',
        ],
      },
      {
        heading: 'How the DET subscores work',
        paragraphs: [
          'Your overall score comes from four subscores: Literacy (reading + writing), Comprehension (reading + listening), Conversation (listening + speaking), and Production (writing + speaking).',
          'Universities look mostly at the overall score. A few programs — especially journalism, medicine, and law — will look at subscores too, particularly Production. Aim for balance within 15 points of your overall.',
        ],
      },
      {
        heading: 'Do you need to retake the test?',
        paragraphs: [
          'You can take the DET twice every 30 days. Most students see a 10–20 point jump between attempts if they prep properly in between — cramming a retake in 3 days rarely helps.',
          'If your score is within 5 points of your target university, it is often faster to prep for 3–4 weeks with a coach and re-sit, rather than gamble on a stretch program that expects a higher score.',
        ],
      },
    ],
    ctaCard: {
      title: 'Not sure what score you need?',
      text: 'Share your target universities and current level — we will map out the score you need and how long it should take.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'DET vs IELTS', path: '/duolingo-vs-ielts' },
      { label: 'DET vs TOEFL', path: '/duolingo-vs-toefl' },
    ],
  },

  {
    slug: 'universities-accept-duolingo-english-test',
    title: 'Universities accepting the Duolingo English Test',
    description:
      'A starting point for Ethiopian applicants researching universities that accept the Duolingo English Test, with university-specific requirement guides.',
    datePublished: '2026-07-10',
    readingMinutes: 7,
    eyebrow: 'Admissions',
    intro:
      'Many universities accept the Duolingo English Test, but each degree controls its own English-proficiency policy. Start with the university guides below, then verify the current requirement for your exact program and intake on the official admissions page.',
    sections: [
      {
        heading: 'University-specific DET guides',
        list: [
          'Arizona State University Duolingo English Test requirements.',
          'University of Arizona Duolingo English Test requirements.',
          'Northeastern University Duolingo English Test requirements.',
        ],
        callout:
          'A university accepting DET does not mean every program has the same score requirement. Check the official program page before booking.',
      },
      {
        heading: 'United States',
        paragraphs: [
          'Almost every US university that Ethiopian students apply to accepts the DET as of 2026. Because visa officers still ask about English proficiency at the embassy interview, having a DET score also strengthens your visa file.',
        ],
        table: {
          headers: ['Institution type', 'Typical minimum DET score'],
          rows: [
            ['Community colleges', '85–100'],
            ['State universities (undergrad)', '105–115'],
            ['Private universities (undergrad, top 100)', '115–125'],
            ['Ivy League and top 20 (undergrad)', '125–140'],
            ['Masters programs (mid-tier)', '115–125'],
            ['Masters programs (top 20)', '125–140'],
            ['PhD programs (top 20)', '130+'],
          ],
        },
      },
      {
        heading: 'Canada',
        list: [
          'University of Toronto, McGill, UBC: 120+.',
          'University of Alberta, Waterloo, McMaster: 115+.',
          'York, Concordia, Ottawa: 110+.',
          'Most colleges (2-year programs and pathway): 100–110.',
        ],
      },
      {
        heading: 'Europe',
        paragraphs: [
          'European acceptance is more mixed than in North America. UK universities largely accept DET post-2023; German public universities still prefer IELTS or TOEFL for taught masters. Italy, Poland, Hungary, and the Netherlands have wide DET acceptance at private and English-taught programs.',
        ],
        list: [
          'UK Russell Group universities: 120+ (check each program).',
          'UK post-92 universities: 105–115.',
          'Italian universities (English-taught): 105–115.',
          'Dutch universities of applied sciences: 110–120.',
        ],
      },
      {
        heading: 'Scholarships that accept the DET',
        paragraphs: [
          'A growing number of scholarships accept the DET score as proof of English. This matters for Ethiopian students specifically because turnaround time is fast — scholarship deadlines often fall inside 8-week windows.',
        ],
        list: [
          'MasterCard Foundation Scholars Program (some partner universities).',
          'Fulbright Foreign Student Program (some placements accept DET).',
          'Chevening Scholarships (UK, at some partner universities).',
          'Erasmus Mundus (varies by consortium).',
        ],
      },
      {
        heading: 'Always verify with the program directly',
        paragraphs: [
          'This list is a starting point, not a substitute for the university admissions page. Program requirements change each cycle and departments within the same university can differ.',
        ],
      },
    ],
    ctaCard: {
      title: 'Applying this cycle?',
      text: 'Share your shortlist and target scores with us — we will confirm DET acceptance and map out your prep timeline.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      { label: 'Official Duolingo accepting institutions list', href: 'https://englishtest.duolingo.com/institutions' },
      { label: 'Arizona State University DET requirements', path: '/blog/arizona-state-university-duolingo-english-test-requirements' },
      { label: 'University of Arizona DET requirements', path: '/blog/university-of-arizona-duolingo-english-test-requirements' },
      { label: 'Northeastern University DET requirements', path: '/blog/northeastern-university-duolingo-english-test-requirements' },
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'Study abroad checklist for Ethiopian students', path: '/blog/study-abroad-checklist-ethiopian-students' },
      { label: 'DET prep course', path: '/duolingo-test-preparation' },
    ],
  },

  {
    slug: 'duolingo-english-test-format-explained',
    title: 'Duolingo English Test format explained (adaptive questions, timing)',
    description:
      'Every question type on the Duolingo English Test, how the adaptive engine picks difficulty, and how to spend your minutes.',
    datePublished: '2026-07-15',
    readingMinutes: 9,
    eyebrow: 'Format guide',
    intro:
      'The Duolingo English Test is a computer-adaptive exam — meaning the questions you see depend on how you answered the previous ones. This guide breaks down every question type, how much they contribute to your final score, and what a passing test session actually feels like.',
    sections: [
      {
        heading: 'Overall structure',
        paragraphs: [
          'The test is split into three phases: setup and ID verification (about 5 minutes), the graded section (about 45 minutes of adaptive questions), and the video interview + writing sample (about 10 minutes, ungraded by the adaptive engine but reviewed by universities).',
          'You cannot pause the test once you start. If you close the browser or lose connection, the test ends and counts as one of your two attempts in the 30-day window.',
        ],
      },
      {
        heading: 'Question types (graded)',
        list: [
          'Read and Complete — fill missing letters in a passage. Tests reading, spelling, grammar.',
          'Read and Select — identify real English words from a mixed list. Tests vocabulary breadth.',
          'Listen and Type — type an audio sentence exactly. Tests listening + writing accuracy.',
          'Listen and Select — identify real English words spoken aloud. Tests listening + vocabulary.',
          'Read Aloud — read a sentence out loud to the mic. Tests pronunciation.',
          'Speaking Sample — respond to a prompt for 30–90 seconds. Tests fluency + coherence.',
          'Writing Sample — write about a prompt for 3–5 minutes. Tests grammar + volume + relevance.',
          'Interactive Listening — join a conversation and pick the correct next line. Tests real-time comprehension.',
          'Interactive Reading — read a passage then answer 6 questions of mixed types. Tests deep comprehension.',
          'Interactive Writing — write short responses to prompts inside a scenario. Tests structured writing.',
        ],
      },
      {
        heading: 'How the adaptive engine works',
        paragraphs: [
          'You start with medium-difficulty questions. Get one right, and the next is harder. Miss one, and the next is easier. Your score is a function of the difficulty of the questions you consistently answered correctly, not the raw count of right answers.',
          'Practical consequence: on hard questions, take the extra time. A 30% chance of getting a hard one right will lift your score more than answering three easy ones quickly.',
        ],
        callout:
          'Tip: never guess randomly on Read and Select. Wrong picks penalize you more than skipping.',
      },
      {
        heading: 'Timing per question type',
        table: {
          headers: ['Question type', 'Time limit', 'How to spend it'],
          rows: [
            ['Read and Complete', '3 minutes', 'Skim once, fill obvious letters, then scan again.'],
            ['Read and Select', '60 seconds', 'Pick the ones you know. Do not force it.'],
            ['Listen and Type', '1 minute', 'Play the audio at least twice. Punctuation counts.'],
            ['Listen and Select', '90 seconds', 'Same as Read and Select — do not guess.'],
            ['Read Aloud', '20 seconds', 'Speak clearly. Do not rush.'],
            ['Speaking Sample', '30–90 seconds', 'Fill the full time. Coherence over vocabulary.'],
            ['Writing Sample', '3 or 5 minutes', 'Aim for 90+ words in 3 min, 140+ in 5 min.'],
            ['Interactive Listening', '~5 minutes', 'Read all replies before choosing.'],
            ['Interactive Reading', '~7 minutes', 'Read passage twice. Answer with quotes in mind.'],
            ['Interactive Writing', '~5 minutes', 'One or two full sentences per box, not fragments.'],
          ],
        },
      },
      {
        heading: 'Video interview and writing sample (ungraded, but visible)',
        paragraphs: [
          'At the end of the graded section, you get two open prompts — one spoken (30 seconds to 3 minutes) and one written (5 minutes). These do not change your overall score, but universities see them alongside your certificate.',
          'Treat them like a personal statement. Universities compare your video answer to your speaking subscore — a huge gap looks suspicious.',
        ],
      },
    ],
    ctaCard: {
      title: 'Want a coach for each question type?',
      text: 'Lingua prep breaks the test down type by type so you know exactly what to do on every question. Book a free consultation to see the curriculum.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'How to prepare for the DET', path: '/blog/how-to-prepare-duolingo-english-test-ethiopia' },
      { label: 'DET materials and practice', path: '/duolingo-test-materials' },
    ],
  },

  {
    slug: 'study-abroad-checklist-ethiopian-students',
    title: 'Study abroad checklist for Ethiopian students (with English proficiency)',
    description:
      'A month-by-month checklist for Ethiopian students planning to study abroad — university shortlisting, English proficiency, applications, visa, departure.',
    datePublished: '2026-07-20',
    readingMinutes: 10,
    eyebrow: 'Study abroad',
    intro:
      'Applying to a foreign university from Ethiopia is a project that runs 12 to 18 months. This checklist lays out what to do each month — from picking programs to landing in your new country — with a specific focus on where English proficiency fits into the timeline.',
    sections: [
      {
        heading: '12 months before intake — Shortlist and self-assessment',
        list: [
          'Pick 8–15 target universities across a spread of selectivity: 3 stretch, 6 match, 3 safety.',
          'For each program, note: tuition, English requirement, application deadline, required test scores (DET, IELTS, TOEFL, SAT, GRE).',
          'Take one free DET practice test to know where you stand.',
          'Open a spreadsheet — you will use it every week for the next year.',
        ],
      },
      {
        heading: '9–11 months before — English proficiency',
        paragraphs: [
          'This is the right window to lock in your English proficiency score. If you leave it too late, a bad first attempt has no room for a retake, and it delays every downstream step.',
        ],
        list: [
          'Choose your test — DET is fastest and cheapest ($70), TOEFL and IELTS take longer and cost more (~$220).',
          'Book a consultation with Lingua to plan your prep and reserve your exam session.',
          'Do 4–6 weeks of structured prep before you sit the exam.',
          'Sit the test — if your score is within 10 points of target, you are done. If not, retake 30 days later after focused prep.',
        ],
      },
      {
        heading: '7–8 months before — Documents',
        list: [
          'Transcripts from every school since grade 9 — order official copies now, they can take 4–6 weeks in Ethiopia.',
          'Recommendation letters — ask 3 professors/teachers in person. Give them your CV and a draft to work from.',
          'Statement of purpose / personal statement — first draft. Then rewrite three times.',
          'CV/resume in the format expected by your target country.',
          'Financial documents — bank statements showing at least one year of program fees + living costs.',
        ],
      },
      {
        heading: '5–6 months before — Applications',
        list: [
          'Submit applications in the priority order of your shortlist. Do not batch-submit at the last minute — errors get through.',
          'Pay application fees using an international card or the university\'s bank transfer option.',
          'Send your DET/IELTS/TOEFL score directly through the platform to each university.',
        ],
      },
      {
        heading: '2–4 months before — Decisions and visa',
        paragraphs: [
          'Admission decisions typically arrive between 6 and 12 weeks after submission. Once you have your acceptance letter, the clock starts on the visa process.',
        ],
        list: [
          'Pay your enrollment deposit to secure your place.',
          'Prepare your visa file — I-20 or CAS or DS-2019, sponsor documents, health insurance, English test certificate.',
          'Book your visa interview.',
          'Prepare answers about the program, funding, and post-graduation plans.',
        ],
      },
      {
        heading: '1 month before — Departure',
        list: [
          'Book flights early — Addis to major US/EU hubs get expensive fast in August.',
          'Arrange initial housing — universities often have booking deadlines for on-campus dorms.',
          'Health check-ups and vaccines required by your host country.',
          'Currency exchange strategy — do not carry more than a few hundred dollars in cash.',
          'Notify Ethio-Telecom and your bank about international use.',
        ],
      },
    ],
    ctaCard: {
      title: 'One step at a time',
      text: 'Start with your English proficiency — the earlier you have your score, the easier every other step becomes. Book a free consultation and we will map it out with you.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'DET vs IELTS', path: '/duolingo-vs-ielts' },
      { label: 'DET prep course', path: '/duolingo-test-preparation' },
    ],
  },
  {
    slug: 'arizona-state-university-duolingo-english-test-requirements',
    title: 'Arizona State University Duolingo English Test requirements',
    description:
      'Does Arizona State University accept the Duolingo English Test? A practical guide for Ethiopian applicants on checking current ASU program requirements.',
    datePublished: '2026-08-11',
    readingMinutes: 4,
    eyebrow: 'University guide',
    intro:
      'Arizona State University accepts the Duolingo English Test for eligible applicants, but the required score and whether DET is accepted can vary by degree, campus, and intake. Use this guide to check the right requirement before you book your test.',
    sections: [
      {
        heading: 'Does Arizona State University accept the DET?',
        paragraphs: [
          'Arizona State University lists the Duolingo English Test among the English-proficiency options for eligible applicants. Acceptance is not a guarantee for every program: the admissions page for your exact degree is the source that controls your application.',
        ],
      },
      {
        heading: 'How to check your ASU requirement',
        listOrdered: true,
        list: [
          'Open the official Arizona State University admissions page for your degree and intake.',
          'Confirm that the page lists Duolingo English Test as an accepted English-proficiency test.',
          'Record the required overall DET score and any section or subscore requirement.',
          'Check the application deadline and the latest date ASU will accept your score.',
          'Send your official score only after your result meets the published requirement.',
        ],
      },
      {
        heading: 'Plan your DET score safely',
        paragraphs: [
          'Do not prepare only for the published minimum. Aim above it, especially when your program is competitive or your score report may take time to reach the university. Keep a copy of the requirement and its date because university policies can change between admission cycles.',
        ],
        callout:
          'Before paying for a test, verify the current requirement directly with Arizona State University and confirm that it applies to your program.',
      },
    ],
    ctaCard: {
      title: 'Preparing for Arizona State University?',
      text: 'Bring your program requirement to Lingua and we will help you plan your DET preparation and test date.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'How to prepare for the DET', path: '/blog/how-to-prepare-duolingo-english-test-ethiopia' },
    ],
  },
  {
    slug: 'university-of-arizona-duolingo-english-test-requirements',
    title: 'University of Arizona Duolingo English Test requirements',
    description:
      'Does the University of Arizona accept the Duolingo English Test? Learn how Ethiopian applicants can check the current requirement for their program.',
    datePublished: '2026-08-11',
    readingMinutes: 4,
    eyebrow: 'University guide',
    intro:
      'The University of Arizona accepts the Duolingo English Test for eligible applicants. Because minimum scores and test options can differ by degree and admission type, confirm the policy for your exact program before you register.',
    sections: [
      {
        heading: 'Does the University of Arizona accept the DET?',
        paragraphs: [
          'The University of Arizona includes the Duolingo English Test among English-proficiency options for eligible applicants. Your program may set its own minimum score, deadline, or additional requirement, so use the official program admissions page as the final authority.',
        ],
      },
      {
        heading: 'Check your University of Arizona program',
        listOrdered: true,
        list: [
          'Find the official University of Arizona admissions page for your degree and intended intake.',
          'Confirm that the Duolingo English Test is listed as an accepted test for that program.',
          'Write down the required overall DET score and any subscore requirement.',
          'Confirm the test-score submission deadline before choosing your DET date.',
        ],
      },
      {
        heading: 'Choose a test date with room for a retake',
        paragraphs: [
          'Schedule early enough to receive your result, send it to the university, and prepare again if your first score is short of the requirement. A score above the minimum gives your application more flexibility than aiming exactly at the cutoff.',
        ],
        callout:
          'Requirements can change by admission cycle. Verify the current University of Arizona policy directly before you pay for a DET attempt.',
      },
    ],
    ctaCard: {
      title: 'Applying to the University of Arizona?',
      text: 'Share your program requirement with Lingua and we will help you choose a realistic DET target and test date.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'Arizona State University DET requirements', path: '/blog/arizona-state-university-duolingo-english-test-requirements' },
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
    ],
  },
  {
    slug: 'northeastern-university-duolingo-english-test-requirements',
    title: 'Northeastern University Duolingo English Test requirements',
    description:
      'Does Northeastern University accept the Duolingo English Test? A guide for Ethiopian applicants to verify current program-level DET requirements.',
    datePublished: '2026-08-11',
    readingMinutes: 4,
    eyebrow: 'University guide',
    intro:
      'Northeastern University accepts the Duolingo English Test for eligible applicants. Test requirements can differ across undergraduate, graduate, and campus-specific programs, so confirm the policy for your intended degree before planning your score.',
    sections: [
      {
        heading: 'Does Northeastern University accept the DET?',
        paragraphs: [
          'Northeastern University lists the Duolingo English Test as an English-proficiency option for eligible applicants. The relevant requirement is the one published for your specific program, not a general score mentioned on another school or degree page.',
        ],
      },
      {
        heading: 'What to verify before you book',
        list: [
          'Your degree, campus, and admission term.',
          'Whether your program accepts DET for applicants educated outside an English-medium system.',
          'The published overall score and any required subscores.',
          'The score-report deadline and any rules for combining results.',
        ],
      },
      {
        heading: 'Prepare for the score your program needs',
        paragraphs: [
          'A general university acceptance statement is only the first step. Build your preparation plan around the score for your program, leave time for a retake, and send your official result through the required process before the deadline.',
        ],
        callout:
          'Use Northeastern University’s official admissions page for the current policy. Lingua does not set university score requirements.',
      },
    ],
    ctaCard: {
      title: 'Planning a Northeastern application?',
      text: 'Bring the current program requirement to Lingua for help planning your DET score target and exam date.',
      primary: 'Book a consultation',
      secondary: 'Message on Telegram',
    },
    related: [
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'University of Arizona DET requirements', path: '/blog/university-of-arizona-duolingo-english-test-requirements' },
      { label: 'How to prepare for the DET', path: '/blog/how-to-prepare-duolingo-english-test-ethiopia' },
    ],
  },
];
