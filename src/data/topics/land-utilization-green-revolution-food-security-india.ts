import { Topic } from "@/types/content";

export const landUtilizationGreenRevolutionFoodSecurityIndiaTopic: Topic = {
  slug: "land-utilization-green-revolution-food-security-india",
  title: "Land Utilization, Green Revolution & Food Security in India",
  shortTitle: "Land Use & Green Revolution",
  subtitle:
    "9-fold Land Use Classification, Net Sown Area, First & Second Green Revolution, MSP, Buffer Stocks, PDS & National Food Security Act (2013).",
  status: "ready",
  readTimeMinutes: 13,
  weightage: "High",
  chapterRef: "D.R. Khullar Ch. 19 & 21 • Majid Husain Ch. 9 & 17",
  lastUpdated: "2026-12-30",
  seoTitle: "Land Utilization, Green Revolution & Food Security for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Economic Geography notes on 9-fold Land Use Classification, IADP, Green Revolution (M.S. Swaminathan & Norman Borlaug), Second Green Revolution & NFSA 2013.",
  seoKeywords: [
    "Land Utilization D.R. Khullar",
    "Green Revolution India WBCS",
    "Second Green Revolution Eastern India",
    "National Food Security Act 2013",
  ],
  overview:
    "India's 328.7 million hectares are classified into 9 official land-use categories, with Net Sown Area (~42.5%) and Forests (~24%) forming the largest shares. The First Green Revolution (1966–67, preceded by IADP 1960–61) made India food self-sufficient using HYV seeds, fertilizers, and irrigation in Punjab-Haryana-Western UP. Today, policy focuses on the Second / Evergreen Revolution in Eastern India (including West Bengal) and food security via MSP and NFSA 2013.",
  quickFacts: [
    { label: "Total Geographical Area", value: "328.73 Mha (Reporting area ~306 Mha; Net Sown Area ~140 Mha)" },
    { label: "IADP (Package Programme)", value: "1960–61 (7 districts — precursor to Green Revolution)" },
    { label: "Green Revolution (1966–67)", value: "Global: Norman Borlaug | India: M.S. Swaminathan (HYV Wheat/Rice)" },
    { label: "Second Green Revolution", value: "Evergreen Revolution — Eastern India (BGREI), pulses, water-efficient" },
    { label: "Food Security & MSP", value: "FCI (1965) • CACP recommends MSP (22+1 crops) • NFSA (2013)" },
  ],
  sections: [
    {
      id: "land-utilization",
      heading: "1. Land Utilization & Wasteland Reclamation",
      summary: "9-fold land use categories, Fallow lands, Net Sown Area & Marginal holdings.",
      paragraphs: [
        "India's per capita agricultural land availability has shrunk to ~0.12 ha due to population growth and diversion to non-agricultural uses.",
      ],
      bullets: [
        "9-Fold Land Use Categories: (1) Forests, (2) Land put to non-agri uses (buildings, roads), (3) Barren & unculturable land (deserts, mountains), (4) Permanent pastures & grazing lands, (5) Land under miscellaneous tree crops, (6) Culturable wasteland (left uncultivated >5 years), (7) Current fallow (uncultivated <1 year), (8) Fallow other than current fallow (1–5 years), (9) Net Sown Area.",
        "Operational Holdings (Agri Census): Marginal (<1 ha) & Small (1–2 ha) holdings together account for >86% of total holdings in India (and >95% in West Bengal).",
      ],
    },
    {
      id: "green-revolution-food-security",
      heading: "2. Green Revolution (I & II) & Food Security",
      summary: "HYV seeds, ecological impacts, BGREI & NFSA 2013.",
      paragraphs: [
        "While the First Green Revolution eliminated PL-480 food imports, it created regional disparities (favoring NW India) and ecological stress (water-table depletion, salinity, stubble burning).",
      ],
      bullets: [
        "First Green Revolution: Mexican dwarf wheat (Lerma Rojo, Sonora-64) & IR-8 rice; supported by IADP (1960–61) & IAAP (1964–65).",
        "Ecological Demerits: Groundwater depletion in Punjab-Haryana, soil salinization ('Kallar'), loss of crop biodiversity, eutrophication.",
        "Second Green Revolution ('Evergreen Revolution'): Focuses on Eastern India (Bringing Green Revolution to Eastern India — BGREI, covering West Bengal, Bihar, Odisha, Assam), soil health cards, organic farming, and pulses/oilseeds.",
        "Food Security Architecture: FCI (Food Corporation of India, 1965) procures at MSP (recommended by CACP for 22 mandated crops + FRP for sugarcane) and distributes via PDS under NFSA (2013 — covers 75% rural & 50% urban population).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "CACP (Commission for Agricultural Costs and Prices) recommends Minimum Support Prices (MSP), while the Cabinet Committee on Economic Affairs (CCEA) gives final approval.",
        tone: "exam",
      },
    },
  ],
  memoryTricks: [
    { title: "Fallow Land Thresholds", trick: "Current Fallow = <1 yr | Other Fallow = 1–5 yrs | Culturable Wasteland = >5 yrs." },
  ],
  revisionChecklist: [
    "Current fallow is uncultivated for ≤1 year; Culturable wasteland is >5 years.",
    "M.S. Swaminathan is the Father of India's Green Revolution; Norman Borlaug globally.",
    "NFSA (2013) covers up to 75% rural and 50% urban population.",
  ],
  pyqs: [
    {
      id: "geo-lnd-1",
      question: "Which body recommends the Minimum Support Price (MSP) for crops in India?",
      options: ["NABARD", "FCI", "CACP", "NITI Aayog"],
      correctIndex: 2,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "The Commission for Agricultural Costs and Prices (CACP) recommends MSPs to the Government of India.",
      difficulty: "Easy",
    },
    {
      id: "geo-lnd-2",
      question: "Land left uncultivated for more than five agricultural years is classified as:",
      options: ["Current Fallow", "Other Fallow", "Culturable Wasteland", "Barren Land"],
      correctIndex: 2,
      examTag: "WBCS Mains",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "Under the 9-fold land use classification, land available for cultivation but left uncultivated for >5 years is Culturable Wasteland.",
      difficulty: "Moderate",
    },
  ],
  faqs: [
    {
      question: "What is BGREI?",
      answer: "Bringing Green Revolution to Eastern India (BGREI) is a programme launched in 2010–11 to boost rice and wheat productivity in 7 eastern states including West Bengal.",
    },
  ],
};
