import { Topic } from "@/types/content";

export const plateTectonicsContinentalDriftLandformsTopic: Topic = {
  slug: "plate-tectonics-continental-drift-landforms",
  title: "Plate Tectonics, Continental Drift & Geomorphic Landforms",
  shortTitle: "Plates & Landforms",
  subtitle:
    "Wegener's Continental Drift, Seafloor Spreading, Plate Boundaries (Divergent, Convergent, Transform), Weathering & Fluvial/Glacial/Aeolian/Karst Landforms.",
  status: "ready",
  readTimeMinutes: 15,
  weightage: "High",
  chapterRef: "PW Geography Ch. 3–6 (pp. 12–34) • General Physical Geography",
  lastUpdated: "2026-12-30",
  seoTitle: "Plate Tectonics, Continental Drift & Landforms for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Physical Geography notes on Wegener's Pangaea, Hess Seafloor Spreading, Plate Boundaries, and River, Glacier, Wind, Karst & Coastal Landforms.",
  seoKeywords: [
    "Plate Tectonics Continental Drift WBCS",
    "Fluvial Glacial Aeolian Karst Landforms",
    "Pangaea Panthalassa Wegener",
    "PW Geography Ch 3 to 6",
  ],
  overview:
    "Earth's crust is sculpted by endogenic forces (Alfred Wegener's 1912 Continental Drift, Arthur Holmes' Convection Currents, Harry Hess's Seafloor Spreading, and Plate Tectonics) and exogenic forces (weathering, mass wasting, and erosion/deposition by rivers, glaciers, wind, groundwater/karst, and sea waves).",
  quickFacts: [
    { label: "Continental Drift (1912)", value: "Alfred Wegener — Pangaea (land) & Panthalassa (ocean), Laurasia & Gondwanaland" },
    { label: "7 Major Tectonic Plates", value: "Pacific, North American, South American, Eurasian, African, Indo-Australian, Antarctic" },
    { label: "3 Plate Boundaries", value: "Divergent (Constructive), Convergent (Destructive/Subduction), Transform (Conservative)" },
    { label: "Fluvial Landforms", value: "Erosional: V-valley, Gorge, Waterfall, Pothole | Depositional: Meander, Ox-bow, Delta" },
    { label: "Glacial Landforms", value: "Erosional: Cirque, Arete, Horn, U-valley | Depositional: Moraine, Drumlin, Esker" },
  ],
  sections: [
    {
      id: "drift-seafloor-plates",
      heading: "1. Continental Drift, Seafloor Spreading & Plate Tectonics",
      summary: "Wegener's evidences, Mid-Oceanic Ridges, and 3 Plate Boundary types.",
      paragraphs: [
        "Plate Tectonics (1967, McKenzie, Parker & Morgan) unified Continental Drift and Seafloor Spreading by showing rigid lithospheric plates move over the plastic asthenosphere.",
      ],
      bullets: [
        "Wegener's Evidences: Jig-saw fit (S. America & Africa), identical fossils (Mesosaurus, Glossopteris), tillite & placer gold deposits.",
        "Divergent Boundary (Constructive): Plates pull apart; forms Mid-Atlantic Ridge & East African Rift Valley.",
        "Convergent Boundary (Destructive): Ocean–Continent (Andes), Ocean–Ocean (Mariana Trench, Japan), Continent–Continent (Himalayas & Alps — no active volcanism).",
        "Transform Boundary (Conservative): Plates slide horizontally (San Andreas Fault, California).",
      ],
    },
    {
      id: "exogenic-landforms",
      heading: "2. Weathering & Landforms (Fluvial, Glacial, Aeolian, Karst & Coastal)",
      summary: "Erosional vs Depositional landforms across all 5 geomorphic agents.",
      paragraphs: [
        "Exogenic agents wear down highlands (degradation) and fill lowlands (aggradation) to achieve base level.",
      ],
      bullets: [
        "Fluvial (River): Erosional — V-shaped valley, Gorge, Canyon, Potholes, Waterfalls, River Terraces; Depositional — Alluvial Fans, Natural Levees, Meanders, Ox-bow Lakes, Deltas (Arcuate: Ganga/Nile; Bird's foot: Mississippi).",
        "Glacial (Ice): Erosional — Cirque/Corrie, Arete, Pyramidal Peak/Horn (Matterhorn), U-shaped valley, Hanging Valley, Fjord; Depositional — Moraines, Drumlins ('Basket of Eggs' topography), Eskers, Outwash Plains.",
        "Aeolian (Wind/Desert): Erosional — Mushroom/Gara rocks, Yardangs, Zeugens, Inselbergs; Depositional — Sand Dunes (Barchans, Seif), Loess Plains.",
        "Karst (Limestone/Groundwater): Erosional — Sinkholes, Doline, Uvala, Polje, Lapies; Depositional — Stalactites (ceiling), Stalagmites (floor), Pillars.",
        "Coastal (Sea Waves): Erosional — Sea Cliff, Wave-cut Platform, Sea Cave, Arch, Stack; Depositional — Beaches, Spits, Bars, Tombolo.",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Stalactites hang tight from the cave ceiling ('C' for Ceiling), while Stalagmites grow up from the cave ground ('G' for Ground). Drumlins create 'Basket of Eggs' topography.",
        tone: "tip",
      },
    },
  ],
  memoryTricks: [
    { title: "Stalactite vs Stalagmite", trick: "Stalac-T-ite (Top/Ceiling) vs Stala-G-mite (Ground)." },
  ],
  revisionChecklist: [
    "Himalayas formed at a Continent–Continent convergent boundary (Indian + Eurasian plates).",
    "Mid-Atlantic Ridge is a Divergent plate boundary; San Andreas Fault is a Transform boundary.",
    "Barchans are crescent-shaped sand dunes; Drumlins are glacial depositional landforms.",
  ],
  pyqs: [
    {
      id: "geo-plt-1",
      question: "Which type of plate boundary is responsible for the formation of the Mid-Atlantic Ridge?",
      options: ["Convergent boundary", "Divergent boundary", "Transform boundary", "Subduction zone"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "Divergent (constructive) plate boundaries pull apart, allowing magma to upwell and form mid-oceanic ridges.",
      difficulty: "Easy",
    },
    {
      id: "geo-plt-2",
      question: "Which of the following is a depositional landform created by glaciers?",
      options: ["Cirque", "Arete", "Drumlin", "Yardang"],
      correctIndex: 2,
      examTag: "WBCS Prelims",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "Drumlins are inverted boat-shaped glacial till deposits; Cirque and Arete are glacial erosional forms, and Yardang is aeolian.",
      difficulty: "Moderate",
    },
  ],
  faqs: [
    {
      question: "What are Barchans?",
      answer: "Crescent-shaped sand dunes with two horns pointing downwind, formed by wind deposition in desert areas like the Thar Desert.",
    },
  ],
};
