import { detPricing } from '@/lib/site';
import type { BlogPost } from './registry';

export const blogEn: BlogPost[] = [
  {
    slug: 'how-to-prepare-duolingo-english-test-ethiopia',
    topic: 'prepare',
    title: 'Duolingo English Test Preparation in Ethiopia',
    description:
      'Duolingo English Test preparation in Ethiopia: a four-week study plan, free practice resources, score planning, and Addis Ababa test-day advice.',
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
      { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
    ],
  },

  {
    slug: 'duolingo-english-test-score-chart-cefr',
    topic: 'prepare',
    title: 'Duolingo English Test Score Chart for Ethiopian Students',
    metaTitle: 'Duolingo English Test Score Chart: CEFR, IELTS & TOEFL',
    description:
      'Duolingo English Test score chart: DET 10–160 to CEFR levels, how DET compares with IELTS and TOEFL, and the scores universities ask for.',
    datePublished: '2026-08-11',
    dateModified: '2026-12-26',
    readingMinutes: 8,
    eyebrow: 'Score guide',
    intro:
      'For Ethiopian students applying abroad, Duolingo English Test scores run from 10 to 160 in 5-point increments. This guide shows the current Duolingo CEFR alignment; always confirm the required score for your exact university program.',
    sections: [
      {
        heading: 'DET score to CEFR mapping',
        table: {
          headers: ['DET Score', 'CEFR', 'Descriptor', 'What it means'],
          rows: [
            ['10–55', 'A1 / A2', 'Basic', 'Can understand and use simple English.'],
            ['60–95', 'B1', 'Intermediate', 'Can communicate on familiar topics.'],
            ['100–125', 'B2', 'Upper-Intermediate', 'Can work and study in English with confidence.'],
            ['130–150', 'C1', 'Advanced', 'Can use English effectively for demanding academic work.'],
            ['155–160', 'C2', 'Proficient', 'Can understand and express complex ideas with high precision.'],
          ],
        },
      },
      {
        heading: 'How DET levels compare with IELTS and TOEFL',
        paragraphs: [
          'All three tests report against the same CEFR levels, so you can compare them level by level:',
        ],
        table: {
          headers: ['CEFR level', 'Duolingo English Test', 'IELTS band', 'TOEFL iBT (1–6 scale)'],
          rows: [
            ['B1 · Intermediate', '60–95', '4.0–5.0', '3'],
            ['B2 · Upper-Intermediate', '100–125', '5.5–6.5', '4'],
            ['C1 · Advanced', '130–150', '7.0–8.0', '5'],
            ['C2 · Proficient', '155–160', '8.5–9.0', '6'],
          ],
        },
        callout:
          'This is a level-to-level comparison through the CEFR, not an official score conversion. Duolingo publishes its own concordance tables with IELTS and TOEFL, and every university sets its own minimum for each test.',
      },
      {
        heading: 'What DET score do universities ask for?',
        paragraphs: [
          'Requirements vary widely. Arizona State University asks for 95 for most undergraduate programs and 105 for graduate study, the University of Arizona asks for 110 for undergraduates, and admitted undergraduates at Northeastern University typically score 130–140. Some programs also set a minimum for each subscore.',
          'See our guides to the requirements at Arizona State University, the University of Arizona and Northeastern University, or check the official admissions page for your exact program.',
        ],
      },
      {
        heading: 'Choose your target score',
        paragraphs: [
          'Universities set their own DET minimums. Use the official admissions page for your exact undergraduate or master’s program, then aim above the minimum to give your application room for error.',
        ],
      },
      {
        heading: 'What Lingua students score',
        paragraphs: [
          'Recent Lingua students have scored 140 (C1, Advanced) and 115 (B2, Upper-Intermediate) on the Duolingo English Test. Every certificate on our results page is an official result.',
        ],
      },
      {
        heading: 'How the DET subscores work',
        paragraphs: [
          'The current DET score report includes four individual subscores: Reading, Writing, Listening, and Speaking, alongside your overall score.',
          'Most programs focus on the overall score, but some may also set requirements for an individual skill. Check the official program page before sending your result.',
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
      { label: 'Arizona State University DET requirements', path: '/blog/arizona-state-university-duolingo-english-test-requirements' },
      { label: 'University of Arizona DET requirements', path: '/blog/university-of-arizona-duolingo-english-test-requirements' },
      { label: 'Northeastern University DET requirements', path: '/blog/northeastern-university-duolingo-english-test-requirements' },
      { label: 'Duolingo English Test preparation', path: '/duolingo-test-preparation' },
      { label: 'Student results', path: '/results' },
      { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
      { label: 'DET vs IELTS', path: '/duolingo-vs-ielts' },
      { label: 'DET vs TOEFL', path: '/duolingo-vs-toefl' },
    ],
  },

  {
    slug: 'universities-accept-duolingo-english-test',
    topic: 'universities',
    title: 'Universities Accepting Duolingo English Test for Ethiopian Students',
    metaTitle: 'Universities That Accept the Duolingo English Test (2026)',
    description:
      'Find universities in the USA, Canada, and Europe that accept the Duolingo English Test for undergraduate and master’s applicants from Ethiopia.',
    datePublished: '2026-07-10',
    dateModified: '2026-12-26',
    readingMinutes: 5,
    eyebrow: 'Admissions',
    intro:
      'Planning a bachelor’s or master’s degree from Ethiopia? Many universities in the USA, Canada, and Europe accept the Duolingo English Test (DET). Always check your exact degree and intake before booking, because score requirements can differ by program.',
    sourceLink: {
      label: 'Find accepting institutions on Duolingo',
      href: 'https://englishtest.duolingo.com/test_takers/accepting_institutions',
    },
    sections: [
      {
        heading: 'USA universities accepting the DET',
        paragraphs: [
          'The USA has the broadest DET acceptance. It can be a practical option for Ethiopian students applying to undergraduate or master’s programs when a university lists DET as an accepted English-proficiency test.',
        ],
      },
      {
        heading: 'Canada universities accepting the DET',
        paragraphs: [
          'Some Canadian universities and colleges accept DET for undergraduate and graduate admission. Requirements are commonly set by faculty or program, so confirm the test and score on the official admissions page.',
        ],
      },
      {
        heading: 'Europe universities accepting the DET',
        paragraphs: [
          'DET acceptance in Europe varies more widely. Check English-taught bachelor’s and master’s programs in the UK, Ireland, the Netherlands, Italy, and other destinations individually before relying on the test.',
        ],
      },
      {
        heading: 'Example: what three US universities ask for',
        table: {
          headers: ['University', 'Undergraduate', 'Graduate'],
          rows: [
            ['Arizona State University', '95 for most programs (up to 120 for some majors)', '105 minimum'],
            ['University of Arizona', '110 minimum', 'Not accepted by the Graduate College'],
            ['Northeastern University', 'No minimum; admitted students typically score 130–140', 'Varies by college'],
          ],
        },
        callout:
          'Checked on official admissions pages in December 2026. Requirements differ even within one university, which is why you must check your exact program.',
      },
      {
        heading: 'Undergraduate vs master’s requirements',
        paragraphs: [
          'Graduate programs usually ask for a higher Duolingo English Test score than undergraduate programs at the same university: Arizona State University asks for 95 for most bachelor’s programs and 105 for graduate study. Some graduate schools do not accept the test at all, like the University of Arizona’s Graduate College, so always check at the level you are applying for.',
        ],
      },
      {
        heading: 'If a university on your list does not accept the DET',
        paragraphs: [
          'You will need TOEFL or IELTS for that university. Before you book, check whether the other universities on your list accept the Duolingo English Test: if most do, it can still be cheaper to take the Duolingo English Test for them and a second test only where it is required.',
        ],
      },
      {
        heading: 'Sending your score to universities',
        paragraphs: [
          'After the test, you send your result from your Duolingo account to as many universities as you like, at no extra cost. Through Lingua, results arrive within 24 hours, so you can send them quickly when a deadline is close.',
        ],
      },
      {
        heading: 'How to check your university requirement',
        list: [
          'Search the official Duolingo accepting-institutions directory.',
          'Open the admissions page for your exact bachelor’s or master’s program.',
          'Confirm that DET is accepted, the minimum score, and the score deadline.',
          'Book your test early enough to receive and send your result before the deadline.',
        ],
        callout:
          'The university and program admissions page is the final source for DET acceptance and score requirements.',
      },
    ],
    ctaCard: {
      title: 'Planning university applications from Ethiopia?',
      text: 'Bring your shortlist and we will help you plan your DET preparation and test date.',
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
    topic: 'prepare',
    title: 'Duolingo English Test Format for Ethiopian Students',
    description:
      'Duolingo English Test format explained for Ethiopian students: question types, timing, adaptive scoring, and test-day requirements.',
    datePublished: '2026-07-15',
    readingMinutes: 9,
    eyebrow: 'Format guide',
    intro:
      'Taking the Duolingo English Test from Ethiopia? This guide explains the computer-adaptive format, question types, timing, and test-day rules so you can prepare with confidence.',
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
    topic: 'study-abroad',
    title: 'Study Abroad Checklist for Ethiopian Students',
    description:
      'Study abroad checklist for Ethiopian students applying to the USA, Canada, or Europe: university shortlist, English test, applications, visa, and departure.',
    datePublished: '2026-07-20',
    readingMinutes: 10,
    eyebrow: 'Study abroad',
    intro:
      'Applying from Ethiopia to universities in the USA, Canada, or Europe can take 12 to 18 months. Use this checklist to plan your university shortlist, English test, applications, visa, and travel in the right order.',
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
    topic: 'universities',
    title: 'Arizona State University DET Requirements for Ethiopian Students',
    metaTitle: 'Arizona State University Duolingo Score Requirements',
    description:
      'Arizona State University Duolingo English Test minimums: 95 for most undergraduate programs, up to 120 for some majors, and 105 for graduate study.',
    datePublished: '2026-08-11',
    dateModified: '2026-12-26',
    readingMinutes: 5,
    eyebrow: 'University guide',
    intro:
      'Arizona State University (ASU) accepts the Duolingo English Test for international undergraduate and graduate applicants. The minimum is 95 for most undergraduate programs and 105 for graduate study, but some majors and graduate programs ask for more. Here is what Ethiopian students should check before booking a test.',
    sections: [
      {
        heading: 'ASU Duolingo English Test minimum scores',
        table: {
          headers: ['Level', 'Duolingo English Test', 'TOEFL iBT (from 21 Jan 2026)', 'TOEFL iBT (before)', 'IELTS Academic'],
          rows: [
            ['Undergraduate (most programs)', '95', '3.5, with 3.5 in each section', '61', '6.0'],
            ['Graduate (minimum)', '105', '4', '80', '6.5'],
          ],
        },
        callout:
          'From ASU’s official undergraduate and graduate English proficiency pages, checked in December 2026. Individual programs may set higher requirements.',
      },
      {
        heading: 'Undergraduate programs with higher DET requirements',
        paragraphs: [
          'Some ASU undergraduate programs ask for more than 95 on the Duolingo English Test:',
        ],
        list: [
          'Bachelor of Science in Nursing: 100.',
          'Ira A. Fulton Schools of Engineering (higher admission requirement programs): 105.',
          'Walter Cronkite School of Journalism and Mass Communication (higher admission requirement programs): 120.',
        ],
        callout:
          'ASU notes that individual academic units may have higher English requirements, so check your major’s page as well as the general admissions page.',
      },
      {
        heading: 'Graduate applicants',
        paragraphs: [
          'ASU’s graduate minimum is 105 on the Duolingo English Test. ASU also says some graduate programs have higher requirements or do not accept every type of test, so confirm on your program’s own page that the Duolingo English Test is accepted and note the score it asks for.',
        ],
      },
      {
        heading: 'Score validity and timing',
        paragraphs: [
          'ASU accepts English test scores taken no more than two years before the start of your program. Duolingo English Test results through Lingua arrive within 24 hours, so you can test close to a deadline, but leave time for a retake in case your first score falls short.',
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
        heading: 'What score should you aim for?',
        paragraphs: [
          'Aim 5–10 points above the minimum. For most ASU undergraduate programs that means preparing for 100–105; for graduate study, 110–115. A score of 115, which three Lingua students reached in 2026, meets every ASU requirement above except Cronkite’s 120.',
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
      { label: 'ASU undergraduate English requirements (official)', href: 'https://admission.asu.edu/apply/international/undergrad/english-proficiency' },
      { label: 'ASU graduate English requirements (official)', href: 'https://admission.asu.edu/apply/international/graduate/english-proficiency' },
      { label: 'University of Arizona DET requirements', path: '/blog/university-of-arizona-duolingo-english-test-requirements' },
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'How to prepare for the DET', path: '/blog/how-to-prepare-duolingo-english-test-ethiopia' },
      { label: 'Duolingo English Test price in Ethiopia', path: '/duolingo-english-test-price-ethiopia' },
    ],
  },
  {
    slug: 'university-of-arizona-duolingo-english-test-requirements',
    topic: 'universities',
    title: 'University of Arizona DET Requirements for Ethiopian Students',
    metaTitle: 'University of Arizona Duolingo Requirement: 110 (2026)',
    description:
      'University of Arizona Duolingo English Test minimum: 110 for undergraduates. The Graduate College does not accept DET scores. A guide for Ethiopian students.',
    datePublished: '2026-08-11',
    dateModified: '2026-12-26',
    readingMinutes: 5,
    eyebrow: 'University guide',
    intro:
      'The University of Arizona accepts the Duolingo English Test for international undergraduate applicants, with a minimum score of 110. Its Graduate College does not accept Duolingo English Test scores, so master’s and PhD applicants need TOEFL, IELTS or another accepted test. Here is what Ethiopian students should check before booking.',
    sections: [
      {
        heading: 'Does the University of Arizona accept the DET?',
        paragraphs: [
          'Yes for undergraduates: the University of Arizona lists a Duolingo English Test minimum of 110 for international undergraduate admission. No for graduate study: the Graduate College states that it does not accept Duolingo scores to demonstrate English proficiency.',
        ],
      },
      {
        heading: 'University of Arizona English test minimums',
        table: {
          headers: ['Test', 'Undergraduate', 'Graduate'],
          rows: [
            ['Duolingo English Test', '110', 'Not accepted'],
            ['TOEFL iBT (from 21 January 2026)', '4', '4.0'],
            ['TOEFL iBT (before 21 January 2026)', '79', '79'],
            ['IELTS Academic', '6.5', '7, with no section below 6'],
            ['PTE Academic', '60', '60'],
          ],
        },
        callout:
          'From the University of Arizona’s official international admissions page and Graduate College international applicant page, checked in December 2026. Departments may require higher scores.',
      },
      {
        heading: 'Undergraduate applicants: plan for 110 or more',
        paragraphs: [
          'A score of 110 is B2 (Upper-Intermediate) on the CEFR scale. Aim a little higher: 115 gives you room in case your official score lands below your practice tests. Scores must be dated within two years of the date you submit your application.',
          'The university also accepts other proof of English, such as qualifying English coursework at an accredited American or IB high school, so check whether you need a test at all.',
        ],
      },
      {
        heading: 'Graduate applicants: you need a different test',
        paragraphs: [
          'Because the Graduate College does not accept the Duolingo English Test, graduate applicants need TOEFL iBT (4.0 on the new scale), IELTS (7 with no section below 6) or PTE Academic (60). Individual departments can ask for more, and they can recommend conditional admission when English is the only missing requirement.',
          `If other universities on your list accept the Duolingo English Test, compare costs before you decide: TOEFL iBT is ${detPricing.toeflFeeUsd} in Ethiopia, while the Duolingo English Test is ${detPricing.testOnlyLabel} through Lingua.`,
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
      { label: 'University of Arizona undergraduate requirements (official)', href: 'https://www.arizona.edu/admissions/undergraduate/international' },
      { label: 'University of Arizona graduate requirements (official)', href: 'https://grad.arizona.edu/admissions/requirements/international-applicants' },
      { label: 'Arizona State University DET requirements', path: '/blog/arizona-state-university-duolingo-english-test-requirements' },
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'TOEFL exam price in Ethiopia', path: '/toefl-in-ethiopia' },
      { label: 'DET vs TOEFL', path: '/duolingo-vs-toefl' },
    ],
  },
  {
    slug: 'northeastern-university-duolingo-english-test-requirements',
    topic: 'universities',
    title: 'Northeastern University DET Requirements for Ethiopian Students',
    metaTitle: 'Northeastern University Duolingo Score Requirements',
    description:
      'Northeastern University has no minimum Duolingo English Test score: admitted undergraduates typically score 130–140. What Ethiopian students should aim for.',
    datePublished: '2026-08-11',
    dateModified: '2026-12-26',
    readingMinutes: 5,
    eyebrow: 'University guide',
    intro:
      'Northeastern University accepts the Duolingo English Test, but it does not publish a minimum score for undergraduates. Instead it shares the middle 50% range of admitted students: 130 to 140. Graduate requirements are set by each college. Here is how Ethiopian students should read those numbers.',
    sections: [
      {
        heading: 'Does Northeastern University accept the DET?',
        paragraphs: [
          'Yes. Northeastern lists the Duolingo English Test among its accepted English tests for international undergraduate applicants, and its graduate admissions accept TOEFL, IELTS, PTE or Duolingo scores for most programs. Results must be no more than two years old.',
        ],
      },
      {
        heading: 'Northeastern undergraduate score ranges',
        table: {
          headers: ['Test', 'Middle 50% of admitted students'],
          rows: [
            ['Duolingo English Test', '130–140'],
            ['IELTS Academic', '7.5–8.0'],
            ['TOEFL iBT (from 21 January 2026)', '5.0–5.5 (overall and subscores)'],
            ['TOEFL iBT (on or before 20 January 2026)', '102–110'],
            ['PTE Academic', '79–86'],
          ],
        },
        callout:
          'From Northeastern’s official international applicants page, checked in December 2026. These are not cut-off scores: a quarter of admitted students scored higher and a quarter scored lower.',
      },
      {
        heading: 'What a middle 50% range means',
        paragraphs: [
          'Northeastern does not have minimum score requirements. A range of 130–140 means half of admitted students scored between 130 and 140, a quarter scored above 140 and a quarter below 130. A score below 130 does not rule you out, but a score inside or above the range makes English one less concern in a competitive application.',
          'On the CEFR scale, 130–150 is C1 (Advanced). That is a high target, so most students need focused preparation on speaking and writing to reach it.',
        ],
      },
      {
        heading: 'Graduate programs',
        paragraphs: [
          'Northeastern’s graduate admissions say preferred minimum scores and accepted tests vary by college. Find your program’s college admissions page, confirm that the Duolingo English Test is accepted, and note the score it prefers.',
        ],
      },
      {
        heading: 'What to verify before you book',
        list: [
          'Your degree, campus, and admission term.',
          'Whether your program accepts DET for applicants educated outside an English-medium system.',
          'The published score range or preferred minimum, and any required subscores.',
          'The score-report deadline and any rules for combining results.',
        ],
      },
      {
        heading: 'English proficiency waiver',
        paragraphs: [
          'Northeastern can waive the English test for undergraduate applicants who complete four consecutive full-time academic years at schools where English is the main language of instruction. You request it through the Application Status Check.',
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
      { label: 'Northeastern international applicants (official)', href: 'https://admissions.northeastern.edu/application-information/international-applicants/' },
      { label: 'Universities that accept the DET', path: '/blog/universities-accept-duolingo-english-test' },
      { label: 'University of Arizona DET requirements', path: '/blog/university-of-arizona-duolingo-english-test-requirements' },
      { label: 'DET score chart and CEFR guide', path: '/blog/duolingo-english-test-score-chart-cefr' },
      { label: 'How to prepare for the DET', path: '/blog/how-to-prepare-duolingo-english-test-ethiopia' },
      { label: 'Duolingo English Test preparation', path: '/duolingo-test-preparation' },
    ],
  },
];
