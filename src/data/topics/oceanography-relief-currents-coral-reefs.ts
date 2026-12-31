import { Topic } from "@/types/content";

export const oceanographyReliefCurrentsCoralReefsTopic: Topic = {
  slug: "oceanography-relief-currents-coral-reefs",
  title: "Oceanography: Ocean Relief, Salinity, Currents, Tides & Coral Reefs",
  shortTitle: "Oceanography",
  subtitle:
    "Continental Shelf/Slope/Abyssal Plain/Trenches, Ocean Salinity, Warm vs Cold Ocean Currents, Spring & Neap Tides, and Coral Bleaching.",
  status: "ready",
  readTimeMinutes: 14,
  weightage: "High",
  chapterRef: "PW Geography Ch. 11–12 (pp. 52–60) • General Physical Geography",
  lastUpdated: "2026-12-30",
  seoTitle: "Oceanography: Ocean Relief, Currents, Tides & Coral Reefs for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Physical Geography notes on Continental Shelf, Mariana Trench, Ocean Salinity, Gulf Stream/Labrador/Kuroshio/Humboldt Currents, Tides & Coral Reefs.",
  seoKeywords: [
    "Oceanography WBCS",
    "Ocean Currents Warm and Cold",
    "Spring Tide Neap Tide",
    "Coral Reefs and Bleaching",
  ],
  overview:
    "Oceans cover 70.8% of Earth's surface. Oceanographers divide the seafloor into Continental Shelf (rich in fisheries & offshore oil), Continental Slope, Abyssal Plain, and Deep Trenches (Mariana Trench ~11,034 m). Ocean circulation (gyres of warm & cold currents), semi-diurnal tides (Spring vs Neap), and fragile Coral Reefs ('Rainforests of the Sea') govern global climate and marine biodiversity.",
  quickFacts: [
    { label: "Deepest Ocean Trench", value: "Mariana Trench / Challenger Deep (Pacific, ~11,034 m)" },
    { label: "Average Ocean Salinity", value: "35‰ (NaCl 77.8%; Lake Van / Dead Sea highest)" },
    { label: "Famous Fishing Grounds", value: "Grand Bank (Gulf Stream + Labrador) & Japan (Kuroshio + Oyashio)" },
    { label: "Spring vs Neap Tides", value: "Spring (Syzygy — Full/New Moon) | Neap (Quadrature — 7th/8th day)" },
    { label: "Coral Reefs in India", value: "Gulf of Mannar, Andaman & Nicobar, Lakshadweep (atolls), Gulf of Kutch" },
  ],
  sections: [
    {
      id: "ocean-relief-salinity-tides",
      heading: "1. Ocean Bottom Relief, Salinity & Tides",
      summary: "Continental Shelf to Trenches, Salinity distribution & Spring/Neap tides.",
      paragraphs: [
        "Continental Shelves (<200 m depth, 1° slope) host ~20% of world petroleum/gas (e.g., Bombay High) and major fishing grounds.",
      ],
      bullets: [
        "Major Trenches: Mariana (Pacific — deepest), Tonga, Puerto Rico (Atlantic), Sunda/Java (Indian Ocean).",
        "Salinity (35‰ avg): Highest in Subtropical High belts (20°–30°N/S) due to high evaporation; lower at Equator (heavy rain) and Poles (ice melt). Highest water bodies: Lake Van (Turkey, ~330‰), Dead Sea (~240‰).",
        "Tides: Caused by Moon's & Sun's gravitational pull + Centrifugal force. Spring Tides (highest, ~20% higher — Sun, Moon & Earth in a line / Syzygy on Full & New Moon); Neap Tides (lowest — Sun & Moon at 90° / Quadrature).",
      ],
    },
    {
      id: "ocean-currents-corals",
      heading: "2. Major Ocean Currents & Coral Reefs",
      summary: "Warm vs Cold currents (Atlantic, Pacific, Indian), Sargasso Sea & Coral Bleaching.",
      paragraphs: [
        "Ocean currents circulate clockwise in the Northern Hemisphere and counter-clockwise in the Southern Hemisphere (Gyres).",
      ],
      bullets: [
        "Atlantic Currents: Warm — Gulf Stream, North Atlantic Drift (keeps Norway ice-free), Brazil Current; Cold — Labrador Current, Canary Current, Benguela Current. Sargasso Sea (North Atlantic gyre — only sea without a land boundary!).",
        "Pacific Currents: Warm — Kuroshio, East Australian; Cold — Oyashio, California, Peru/Humboldt Current (El-Nino disrupts this cold upwelling).",
        "Indian Ocean Currents: Monsoon-reversing (SW & NE Monsoon Currents, Somali Current), Agulhas/Mozambique (Warm), West Australian (Cold).",
        "Coral Reefs: Symbiosis between coral polyps and Zooxanthellae algae; need 20°–25°C, clear shallow saline water. Types: Fringing, Barrier (Great Barrier Reef, Australia), Atoll (Lakshadweep). Ocean warming/acidification causes Coral Bleaching.",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Confluence of warm and cold currents (e.g., Gulf Stream + Labrador at Grand Bank, Kuroshio + Oyashio near Japan) creates dense fog AND the world's richest fishing grounds!",
        tone: "exam",
      },
    },
  ],
  memoryTricks: [
    { title: "Cold Currents (Desert Makers on West Coasts)", trick: "Canary (Sahara), Benguela (Namib), Humboldt/Peru (Atacama), California (Mojave), West Australian." },
  ],
  revisionChecklist: [
    "Sargasso Sea in the North Atlantic has no land coastline.",
    "Spring Tides occur during Syzygy (New Moon & Full Moon); Neap Tides during Quadrature.",
    "Lakshadweep islands are Coral Atolls.",
  ],
  pyqs: [
    {
      id: "geo-ocn-1",
      question: "Which sea in the North Atlantic Ocean has no land boundary?",
      options: ["Baltic Sea", "Sargasso Sea", "Caribbean Sea", "Mediterranean Sea"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "The Sargasso Sea is bounded only by ocean currents (Gulf Stream, North Atlantic, Canary, North Equatorial) in the North Atlantic Gyre.",
      difficulty: "Easy",
    },
    {
      id: "geo-ocn-2",
      question: "The Grand Bank fishing ground off Newfoundland is formed by the confluence of which two currents?",
      options: ["Kuroshio and Oyashio", "Gulf Stream and Labrador Current", "Brazil and Falkland Current", "Canary and Benguela Current"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "The warm Gulf Stream meets the cold Labrador Current at Grand Bank, fostering rich plankton growth.",
      difficulty: "Easy",
    },
  ],
  faqs: [
    {
      question: "Why are tropical deserts often found on the western margins of continents?",
      answer: "Because cold ocean currents (Canary, Benguela, Peru, California, West Australian) flow along tropical western coasts, suppressing convection and rainfall.",
    },
  ],
};
