import { Topic } from "@/types/content";

export const culturalRegionsLanguagesLiteracyHdiIndiaWbTopic: Topic = {
  slug: "cultural-regions-languages-literacy-hdi-india-wb",
  title: "Cultural Regions, Languages, Literacy, Health & HDI (India & WB)",
  shortTitle: "Cultural Regions & HDI",
  subtitle:
    "Cultural Regions of India, 22 Scheduled Languages, Age Composition, Health Indicators (IMR, MMR, TFR), Literacy Gender Gap & HDI.",
  status: "ready",
  readTimeMinutes: 13,
  weightage: "Medium",
  chapterRef: "Majid Husain Ch. 13 (pp. 13.28–13.79) • Kartik Chandra Mandal",
  lastUpdated: "2026-12-30",
  seoTitle: "Cultural Regions, Languages, Health Indicators & HDI for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Social Geography notes on India's Cultural Regions, 8th Schedule 22 Languages, Classical Languages, Age Composition, IMR/MMR/TFR & Human Development Index.",
  seoKeywords: [
    "Cultural Regions of India Majid Husain",
    "22 Scheduled Languages Classical Languages India",
    "Human Development Index India West Bengal WBCS",
    "IMR MMR TFR NFHS-5 India",
  ],
  overview:
    "Beyond physical boundaries, India is organized into distinct macro-cultural regions shaped by language, religion, and history. The 8th Schedule recognizes 22 languages (including Bengali, Hindi, Nepali, and Santhali), alongside India's Classical Languages (now including Bengali, Marathi, Pali, Prakrit, Assamese alongside Tamil, Sanskrit, Kannada, Telugu, Malayalam, Odia). Social geography also tracks age pyramids, health indicators (IMR, MMR, TFR per NFHS-5), and Human Development Index (HDI).",
  quickFacts: [
    { label: "8th Schedule Languages", value: "22 Languages (Originally 14; Sindhi 21st, Konkani/Manipuri/Nepali 71st, Bodo/Dogri/Maithili/Santhali 92nd)" },
    { label: "Classical Languages (11)", value: "Tamil (1st, 2004), Sanskrit, Kannada, Telugu, Malayalam, Odia + Bengali, Marathi, Pali, Prakrit, Assamese (2024)" },
    { label: "Most Spoken Languages (2011)", value: "Hindi (43.63%) > Bengali (8.03%, 2nd!) > Marathi > Telugu" },
    { label: "India TFR (NFHS-5)", value: "2.0 (below replacement 2.1); West Bengal TFR: 1.6" },
    { label: "India HDI (UNDP)", value: "Medium Human Development category (~0.644; Kerala #1 among Indian states)" },
  ],
  sections: [
    {
      id: "cultural-regions-languages",
      heading: "1. Cultural Regions & Linguistic Geography of India",
      summary: "Macro cultural regions, 8th Schedule 22 languages & Bengali's #2 rank.",
      paragraphs: [
        "Language is the strongest marker of cultural identity in India, forming the basis of state reorganisation.",
      ],
      bullets: [
        "Top Spoken Languages (Census 2011): Hindi (43.63%), Bengali (8.03% — 2nd most spoken in India), Marathi (6.86%), Telugu (6.70%), Tamil (5.70%).",
        "8th Schedule Amendments: 21st (1967 — Sindhi), 71st (1992 — Konkani, Manipuri, Nepali), 92nd (2003 — Bodo, Dogri, Maithili, Santhali).",
        "Classical Languages: Bengali (alongside Marathi, Pali, Prakrit, Assamese) was accorded Classical Language status in October 2024.",
        "Cultural Regions: Indo-Gangetic Hearth, Lower Ganga/Bengali Culture Region, Dravidian South, Maratha-Deccan, Rajputana-Gujarat, Himalayan/Tibeto-Burman Belt, North-East Tribal Mosaic.",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Bengali is the 2nd most spoken language in India (8.03% per Census 2011) after Hindi, and received Classical Language status in October 2024.",
        tone: "exam",
      },
    },
    {
      id: "age-health-hdi",
      heading: "2. Age Composition, Health Indicators & HDI",
      summary: "Demographic Dividend, IMR, MMR, TFR (NFHS-5) & UNDP HDI dimensions.",
      paragraphs: [
        "Social development is measured through education, health, and income rather than GDP alone.",
      ],
      bullets: [
        "Age Structure: ~62%+ in working age (15–59 yrs — Demographic Dividend); rising elderly share (60+ yrs, ~10%+) in Kerala, Tamil Nadu, and West Bengal.",
        "Health Indicators (NFHS-5 / SRS): India TFR = 2.0 (WB = 1.6); India IMR ~28 per 1,000 live births; MMR ~97 per 1,00,000 live births.",
        "HDI (Human Development Index, Mahbub ul Haq & Amartya Sen, 1990): 3 dimensions — Longevity (Life Expectancy), Knowledge (Mean & Expected Schooling), Standard of Living (GNI per capita PPP).",
      ],
    },
  ],
  memoryTricks: [
    { title: "8th Schedule Amendments", trick: "'21-71-92': 21st (Sindhi) + 71st (K-M-N) = 92nd (B-D-M-S)!" },
  ],
  revisionChecklist: [
    "Bengali is India's 2nd most spoken language (8.03%) and a Classical Language (2024).",
    "21st + 71st + 92nd Amendments expanded the 8th Schedule from 14 to 22 languages.",
    "HDI was pioneered by Mahbub ul Haq and Amartya Sen in 1990.",
  ],
  pyqs: [
    {
      id: "geo-cul-1",
      question: "Which is the second most spoken language in India according to Census 2011?",
      options: ["Marathi", "Telugu", "Bengali", "Tamil"],
      correctIndex: 2,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "Per Census 2011, Bengali (8.03%) is the 2nd most spoken language in India after Hindi (43.63%).",
      difficulty: "Easy",
    },
    {
      id: "geo-cul-2",
      question: "Which Constitutional Amendment added Bodo, Dogri, Maithili, and Santhali to the 8th Schedule?",
      options: ["71st Amendment", "86th Amendment", "92nd Amendment", "96th Amendment"],
      correctIndex: 2,
      examTag: "WBCS Prelims",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "The 92nd Constitutional Amendment Act (2003) added Bodo, Dogri, Maithili, and Santhali to the 8th Schedule.",
      difficulty: "Easy",
    },
  ],
  faqs: [
    {
      question: "Who developed the Human Development Index (HDI)?",
      answer: "Pakistani economist Mahbub ul Haq and Indian Nobel Laureate Amartya Sen developed HDI for the UNDP in 1990.",
    },
  ],
};
