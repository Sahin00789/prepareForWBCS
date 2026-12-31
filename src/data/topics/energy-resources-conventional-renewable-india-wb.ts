import { Topic } from "@/types/content";

export const energyResourcesConventionalRenewableIndiaWbTopic: Topic = {
  slug: "energy-resources-conventional-renewable-india-wb",
  title: "Energy Resources: Conventional, Non-Conventional & Energy Security",
  shortTitle: "Energy & Renewables",
  subtitle:
    "Solar (Bhadla, ISA), Wind (Tamil Nadu), Geothermal (Puga), Tidal (Sundarbans/Kutch), Biogas, Green Hydrogen & Energy Conservation.",
  status: "ready",
  readTimeMinutes: 13,
  weightage: "High",
  chapterRef: "Majid Husain Ch. 8 (pp. 8.1–8.30) • Kartik Chandra Mandal",
  lastUpdated: "2026-12-30",
  seoTitle: "Energy Resources & Renewable Energy of India & WB for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Economic Geography notes on Solar, Wind, Geothermal, Tidal, Biomass, Green Hydrogen, International Solar Alliance (ISA) & Energy Conservation.",
  seoKeywords: [
    "Energy Resources Majid Husain",
    "Renewable Energy India West Bengal WBCS",
    "International Solar Alliance Gurugram",
    "Geothermal Tidal Energy India",
  ],
  overview:
    "India is the world's 3rd largest energy consumer and is targeting 500 GW of non-fossil fuel capacity by 2030 (Panchamrit pledge). While coal still provides the base load, India has rapidly scaled Solar (led by Rajasthan & Gujarat), Wind (Tamil Nadu & Gujarat), Small Hydro, Bio-energy, Geothermal (Puga Valley, Ladakh), and Tidal (Gulf of Kutch & Sundarbans Durgaduani), alongside the International Solar Alliance (ISA, HQ Gurugram).",
  quickFacts: [
    { label: "Non-Fossil Target (2030)", value: "500 GW (Net Zero by 2070 — Panchamrit at COP26)" },
    { label: "Leading Solar State", value: "Rajasthan (Bhadla Solar Park — world's largest) > Gujarat" },
    { label: "Leading Wind State", value: "Tamil Nadu (Muppandal) > Gujarat > Maharashtra" },
    { label: "International Solar Alliance", value: "Launched 2015 (India & France); HQ: Gurugram, Haryana" },
    { label: "Geothermal Sites in India", value: "Puga Valley (Ladakh), Manikaran (HP), Tattapani (CG), Bakreswar (WB)" },
  ],
  sections: [
    {
      id: "solar-wind-bio",
      heading: "1. Solar, Wind, Biomass & Green Hydrogen",
      summary: "National Solar Mission, Wind belts, Floating Solar & National Green Hydrogen Mission.",
      paragraphs: [
        "India receives ~5,000 trillion kWh of solar insolation annually with ~300 sunny days in most parts.",
      ],
      bullets: [
        "Solar Energy: Rajasthan (#1), Gujarat, Karnataka. Major parks: Bhadla (Jodhpur), Pavagada (Karnataka), Rewa (MP), Omkareshwar (MP — floating solar), Sagardighi/Durgapur floating solar in WB.",
        "Wind Energy: Tamil Nadu (#1 — Muppandal, Kanyakumari), Gujarat (offshore wind potential), Maharashtra, Karnataka. In WB: Fraserganj & Sagar Island coastal wind pilots.",
        "National Green Hydrogen Mission (2023): Aims for 5 MMT/year green hydrogen production by 2030 using renewable electrolysis.",
      ],
    },
    {
      id: "geothermal-tidal-conservation",
      heading: "2. Geothermal, Tidal, Energy Crisis & Conservation",
      summary: "Puga Valley, Bakreswar hot springs, Sundarbans tidal & Energy Conservation Act 2001.",
      paragraphs: [
        "Energy conservation ('Energy saved is energy generated') is cheaper and cleaner than adding new generation capacity.",
      ],
      bullets: [
        "Geothermal Energy: Puga Valley & Chhumathang (Ladakh — India's 1st geothermal project), Manikaran (HP), Cambay Graben (Gujarat), Bakreswar (Birbhum, WB — hot springs).",
        "Tidal & Wave Energy: Highest potential in Gulf of Khambhat & Gulf of Kutch (Gujarat), and Sundarbans (Durgaduani Creek, South 24 Parganas, WB); Wave energy pilot at Vizhinjam (Kerala).",
        "Energy Conservation: Energy Conservation Act (2001) created BEE (Bureau of Energy Efficiency — Star Labelling); UJALA LED scheme; One Sun One World One Grid (OSOWOG).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "The International Solar Alliance (ISA), co-founded by India and France at COP21 (2015), is headquartered in Gurugram, Haryana.",
        tone: "exam",
      },
    },
  ],
  memoryTricks: [
    { title: "Renewable Leaders", trick: "Solar = Rajasthan (Bhadla) | Wind = Tamil Nadu (Muppandal) | Geothermal = Puga Valley (Ladakh)." },
  ],
  revisionChecklist: [
    "India targets 500 GW non-fossil capacity by 2030 and Net Zero by 2070.",
    "ISA headquarters is in Gurugram, Haryana.",
    "Durgaduani Creek (Sundarbans) and Gulf of Kutch/Khambhat are India's tidal energy sites.",
  ],
  pyqs: [
    {
      id: "geo-ene-1",
      question: "Where is the headquarters of the International Solar Alliance (ISA) located?",
      options: ["New Delhi", "Gurugram", "Bengaluru", "Gandhinagar"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "The International Solar Alliance (ISA) has its headquarters in Gurugram, Haryana.",
      difficulty: "Easy",
    },
    {
      id: "geo-ene-2",
      question: "Puga Valley, famous for geothermal energy potential in India, is located in:",
      options: ["Himachal Pradesh", "Uttarakhand", "Ladakh", "Sikkim"],
      correctIndex: 2,
      examTag: "WBCS Mains",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "Puga Valley in eastern Ladakh is India's premier geothermal energy site.",
      difficulty: "Moderate",
    },
  ],
  faqs: [
    {
      question: "Which state leads India in installed Wind Power capacity?",
      answer: "Tamil Nadu leads India in wind energy capacity (followed by Gujarat), anchored by the Muppandal wind farm.",
    },
  ],
};
