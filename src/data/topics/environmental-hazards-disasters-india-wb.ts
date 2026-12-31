import { Topic } from "@/types/content";

export const environmentalHazardsDisastersIndiaWbTopic: Topic = {
  slug: "environmental-hazards-disasters-india-wb",
  title: "Natural Disasters, Environmental Hazards & Contemporary Issues",
  shortTitle: "Hazards & Environment",
  subtitle:
    "Seismic Zones of India & WB, Tropical Cyclones, Floods & Droughts, Pollution, EIA, Climate Change & Sustainable Development.",
  status: "ready",
  readTimeMinutes: 14,
  weightage: "High",
  chapterRef: "Majid Husain Ch. 2 (2.42) & Ch. 17 • Kartik Chandra Mandal",
  lastUpdated: "2026-12-30",
  seoTitle: "Natural Disasters, Seismic Zones & Environmental Issues for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Geography notes on Seismic Zones of India & West Bengal, NDMA, Floods, Droughts, Environmental Impact Assessment (EIA), Pollution & Sustainable Development.",
  seoKeywords: [
    "Contemporary Issues Majid Husain",
    "Seismic Zones of India West Bengal WBCS",
    "Disaster Management NDMA India",
    "Environmental Impact Assessment EIA India",
  ],
  overview:
    "India's diverse physiography and monsoon extremes expose ~58.6% of its landmass to earthquakes, >12% to floods, and ~68% of cultivable area to droughts. Contemporary environmental geography also addresses air/water pollution, groundwater arsenic and fluoride contamination in West Bengal, Environmental Impact Assessment (EIA), and Sustainable Development Goals (SDGs).",
  quickFacts: [
    { label: "Seismic Zones in India (BIS)", value: "4 Zones: II, III, IV, V (Zone V highest risk — Himalayas, NE, Kutch)" },
    { label: "WB Seismic Zones", value: "Darjeeling-Jalpaiguri (IV), Kolkata-Sundarbans (III/IV boundary), Purulia-Bankura (II)" },
    { label: "Disaster Management Act", value: "2005 (NDMA chaired by PM; SDMA by CM; NDRF)" },
    { label: "EIA Notification in India", value: "1994 (revised 2006 under Environment Protection Act, 1986)" },
    { label: "Bhopal Gas Tragedy", value: "2–3 Dec 1984 (Methyl Isocyanate — MIC gas leak)" },
  ],
  sections: [
    {
      id: "earthquakes-cyclones-floods",
      heading: "1. Earthquakes, Cyclones, Floods, Droughts & Landslides",
      summary: "BIS Seismic Zones, Bay of Bengal cyclones, NDMA 2005 & WB vulnerability.",
      paragraphs: [
        "India's Disaster Management paradigm shifted from relief-centric to proactive mitigation after the Disaster Management Act, 2005.",
      ],
      bullets: [
        "Seismic Zones (BIS): Zone I merged into Zone II. Zone V (Very High Risk): Entire NE India, J&K, Ladakh, Himachal, Uttarakhand, Kutch (Gujarat), A&N Islands. Zone IV (High): Delhi, Indo-Gangetic plain, North Bengal (Darjeeling, Jalpaiguri, Cooch Behar). Zone III (Moderate): Kolkata, Sundarbans, Murshidabad. Zone II (Low): Purulia, Bankura.",
        "Tropical Cyclones: Bay of Bengal experiences ~4x more cyclones than the Arabian Sea due to higher SST (~28°C+) and inflow of Pacific typhoons. Coastal WB (South 24 Parganas, Purba Medinipur) is highly vulnerable.",
        "Floods & Droughts: 40 million hectares flood-prone (Rashtriya Barh Ayog); Meteorological Drought = rainfall deficit >25% (Severe >50%). Purulia, Bankura, Jhargram are drought-prone in WB.",
      ],
    },
    {
      id: "pollution-eia-sdg",
      heading: "2. Environmental Pollution, EIA & Sustainable Development",
      summary: "Air/Water pollution, Arsenic/Fluoride in WB, Chipko/Silent Valley, EIA & SDGs.",
      paragraphs: [
        "Rapid industrialisation and urbanisation have intensified air pollution (PM2.5), river eutrophication, and e-waste.",
      ],
      bullets: [
        "Key Acts: Water Act (1974), Air Act (1981), Environment Protection Act (1986 — umbrella act post-Bhopal 1984), Biological Diversity Act (2002), NGT Act (2010).",
        "EIA (Environmental Impact Assessment): Mandatory screening, scoping, public hearing, and appraisal for major industrial/infrastructure projects under EPA 1986.",
        "Eco-Movements: Chipko Movement (1973, Uttarakhand — Sunderlal Bahuguna, Gaura Devi), Appiko Movement (Karnataka), Silent Valley Movement (1978, Kerala — Kunthipuzha river), Narmada Bachao Andolan (Medha Patkar).",
        "Sustainable Development: Brundtland Report (1987, 'Our Common Future'), Rio Earth Summit (1992, Agenda 21), Paris Agreement (2015), 17 UN SDGs (2015–2030).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "The Environment (Protection) Act, 1986 is known as the 'Umbrella Legislation' enacted in the aftermath of the 1984 Bhopal Gas Tragedy (MIC leak).",
        tone: "exam",
      },
    },
  ],
  memoryTricks: [
    { title: "Green Acts Timeline", trick: "Wildlife (1972) → Water (1974) → Forest Cons. (1980) → Air (1981) → EPA Umbrella (1986) → NGT (2010)." },
  ],
  revisionChecklist: [
    "India has 4 Seismic Zones (II, III, IV, V); North Bengal is in Zone IV, Purulia in Zone II.",
    "Disaster Management Act was enacted in 2005 (NDMA chaired by Prime Minister).",
    "Environment Protection Act (1986) is the parent law for EIA in India.",
  ],
  pyqs: [
    {
      id: "geo-haz-1",
      question: "Under the Bureau of Indian Standards (BIS) seismic zoning map, India is divided into how many seismic zones?",
      options: ["Three", "Four", "Five", "Six"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "BIS consolidated Zone I into Zone II, leaving 4 active seismic zones in India: Zone II, III, IV, and V.",
      difficulty: "Moderate",
    },
    {
      id: "geo-haz-2",
      question: "Which Act is known as the 'Umbrella Legislation' for environmental protection in India?",
      options: ["Water Act, 1974", "Air Act, 1981", "Environment (Protection) Act, 1986", "Wildlife Protection Act, 1972"],
      correctIndex: 2,
      examTag: "WBCS Mains",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "The Environment (Protection) Act, 1986 was enacted under Article 253 as an umbrella framework after the Bhopal Gas Tragedy.",
      difficulty: "Easy",
    },
  ],
  faqs: [
    {
      question: "Why does the Bay of Bengal get more cyclones than the Arabian Sea?",
      answer: "Higher sea surface temperatures, lower vertical wind shear, and remnant low-pressure systems arriving from the Western Pacific / South China Sea make the Bay of Bengal ~4 times more cyclone-prone.",
    },
  ],
};
