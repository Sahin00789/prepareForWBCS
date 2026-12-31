import { Topic } from "@/types/content";

export const atmospherePressureWindsCyclonesTopic: Topic = {
  slug: "atmosphere-pressure-winds-cyclones",
  title: "Atmosphere, Pressure Belts, Winds, Clouds & Cyclones",
  shortTitle: "Atmosphere & Winds",
  subtitle:
    "Layers of Atmosphere (Troposphere to Exosphere), Heat Budget, Pressure Belts, Planetary & Local Winds, Clouds, and Tropical vs Temperate Cyclones.",
  status: "ready",
  readTimeMinutes: 15,
  weightage: "High",
  chapterRef: "PW Geography Ch. 7–10 (pp. 35–51) • General Climatology",
  lastUpdated: "2026-12-30",
  seoTitle: "Atmosphere, Pressure Belts, Planetary Winds & Cyclones for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Physical Geography notes on Atmospheric Layers (Ozone in Stratosphere), Coriolis Force, Trade/Westerly/Polar Winds, Clouds & Tropical vs Temperate Cyclones.",
  seoKeywords: [
    "Layers of Atmosphere WBCS",
    "Pressure Belts and Planetary Winds",
    "Tropical vs Temperate Cyclones",
    "PW Geography Climatology",
  ],
  overview:
    "Earth's atmosphere (78% N₂, 21% O₂, 0.93% Ar, 0.04% CO₂) is stratified into five thermal layers—Troposphere (weather), Stratosphere (Ozone layer), Mesosphere (coldest), Thermosphere/Ionosphere (radio waves & aurora), and Exosphere. Global circulation is driven by differential solar heating, 7 pressure belts, Coriolis force (Ferrel's Law), and three-cell circulation (Hadley, Ferrel, Polar cells).",
  quickFacts: [
    { label: "Weather Layer", value: "Troposphere (Normal Lapse Rate: 6.5°C per 1,000 m)" },
    { label: "Ozone Layer", value: "Stratosphere (~15–35 km; absorbs UV-B/UV-C radiation)" },
    { label: "Coldest Layer", value: "Mesosphere (-90°C to -100°C; meteors burn up here)" },
    { label: "Earth's Albedo", value: "~35% (fresh snow has highest albedo ~80–90%)" },
    { label: "Coriolis Force", value: "Zero at Equator, maximum at Poles; deflects winds right in N. Hemisphere" },
  ],
  sections: [
    {
      id: "atmosphere-layers-heat",
      heading: "1. Composition, Layers of Atmosphere & Heat Budget",
      summary: "Troposphere, Stratosphere, Mesosphere, Thermosphere, Albedo & Inversion.",
      paragraphs: [
        "Earth maintains thermal equilibrium by radiating back the exact amount of solar energy it absorbs (65 units absorbed out of 100 incoming; 35 units reflected as Albedo).",
      ],
      bullets: [
        "Troposphere (8 km at poles, 18 km at equator): Contains ~75% of air mass & all weather phenomena (clouds, storms).",
        "Stratosphere (up to 50 km): Temperature rises due to Ozone absorption of UV; ideal for jet aircraft.",
        "Mesosphere (50–80 km): Coldest layer; meteors burn up here.",
        "Thermosphere / Ionosphere (80–400 km): Reflects radio waves back to Earth; Auroras (Borealis/Australis).",
        "Temperature Inversion: Temperature increases with height (common in winter nights & mountain valleys, trapping fog/smog).",
      ],
    },
    {
      id: "winds-clouds-cyclones",
      heading: "2. Pressure Belts, Planetary Winds, Clouds & Cyclones",
      summary: "Trade winds, Roaring Forties, Local winds, Cloud types & Cyclones.",
      paragraphs: [
        "Air moves from High Pressure to Low Pressure, deflected by the Coriolis force (right in N. Hemisphere, left in S. Hemisphere).",
      ],
      bullets: [
        "7 Pressure Belts: Equatorial Low (Doldrums, 0°–5°), Subtropical High (Horse Latitudes, 30°–35°), Subpolar Low (60°–65°), Polar High (90°).",
        "Planetary Winds: Trade Winds (Easterlies), Westerlies ('Roaring Forties', 'Furious Fifties', 'Shrieking Sixties' in S. Hemisphere), Polar Easterlies.",
        "Famous Local Winds: Warm — Chinook ('Snow Eater', Rockies), Foehn (Alps), Loo (India), Sirocco (Sahara); Cold — Mistral (Rhone), Bora (Adriatic), Blizzard.",
        "Clouds: Cirrus (highest, feathery ice crystals), Cumulonimbus (thunderstorm/rain-bearing anvil cloud), Nimbostratus (continuous rain).",
        "Tropical vs Temperate Cyclones: Tropical (warm oceans >27°C, no fronts, eye of storm, east-to-west via trade winds — Hurricanes/Typhoons/Cyclones) vs Temperate/Extratropical (35°–65° latitudes, formed by fronts, west-to-east via Westerlies).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Tropical cyclones do NOT form near the Equator (0°–5°) because the Coriolis force is zero/negligible there.",
        tone: "exam",
      },
    },
  ],
  memoryTricks: [
    { title: "5 Atmospheric Layers (Bottom to Top)", trick: "'Tr-St-Me-Th-Ex' — Troposphere, Stratosphere, Mesosphere, Thermosphere, Exosphere." },
  ],
  revisionChecklist: [
    "Ozone layer is in the Stratosphere; Radio waves reflect from the Ionosphere.",
    "Normal Lapse Rate in Troposphere is 6.5°C per 1 km.",
    "Coriolis force is zero at the Equator and maximum at the Poles.",
  ],
  pyqs: [
    {
      id: "geo-atm-1",
      question: "Which layer of the atmosphere reflects radio waves back to the Earth?",
      options: ["Troposphere", "Stratosphere", "Mesosphere", "Ionosphere (Thermosphere)"],
      correctIndex: 3,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "Electrically charged ions in the Ionosphere (part of Thermosphere) reflect radio waves back to Earth.",
      difficulty: "Easy",
    },
    {
      id: "geo-atm-2",
      question: "Why do tropical cyclones not form at the Equator?",
      options: ["Sea temperature is too low", "Coriolis force is zero", "Pressure is too high", "Winds are too fast"],
      correctIndex: 1,
      examTag: "WBCS Mains",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "Coriolis force is zero at the Equator, preventing the cyclonic spin needed to form a tropical cyclone.",
      difficulty: "Moderate",
    },
  ],
  faqs: [
    {
      question: "What are 'Roaring Forties'?",
      answer: "Strong, persistent Westerly winds found between 40°S and 50°S latitudes in the Southern Hemisphere due to minimal landmass obstruction.",
    },
  ],
};
