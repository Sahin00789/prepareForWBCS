import { Topic } from "@/types/content";

export const interiorOfEarthRocksEarthquakesVolcanoesTopic: Topic = {
  slug: "interior-of-earth-rocks-earthquakes-volcanoes",
  title: "Interior of the Earth, Rocks, Earthquakes & Volcanoes",
  shortTitle: "Earth Interior & Rocks",
  subtitle:
    "Crust-Mantle-Core & Discontinuities (Mohorovicic, Gutenberg), Igneous-Sedimentary-Metamorphic Rocks, P/S/L Seismic Waves & Volcanic Landforms.",
  status: "ready",
  readTimeMinutes: 14,
  weightage: "High",
  chapterRef: "PW Geography Ch. 2 (pp. 5–11) • General Physical Geography",
  lastUpdated: "2026-12-30",
  seoTitle: "Interior of Earth, Rocks, Earthquakes & Volcanoes for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Physical Geography notes on Crust-Mantle-Core, Conrad/Moho/Repetti/Gutenberg/Lehmann discontinuities, Rock Cycle, P/S/L waves, Shadow Zone & Volcanoes.",
  seoKeywords: [
    "Interior of the Earth WBCS",
    "Mohorovicic Gutenberg Discontinuity",
    "Types of Rocks Igneous Sedimentary Metamorphic",
    "Earthquake P and S waves Shadow Zone",
  ],
  overview:
    "Earth's interior is layered into the Crust (SiAl & SiMa), Mantle (Asthenosphere magma source), and Core (NiFe), separated by five seismic discontinuities. Surface rocks continuously transform through the Rock Cycle across Igneous (primary rocks), Sedimentary (fossil-bearing), and Metamorphic forms. Seismic waves (P, S, L) and volcanic eruptions (Ring of Fire) reveal this dynamic interior.",
  quickFacts: [
    { label: "Most Abundant Crust Elements", value: "Oxygen (46.6%) > Silicon (27.7%) > Aluminium (8.1%) > Iron (5%)" },
    { label: "5 Seismic Discontinuities", value: "Conrad, Mohorovicic (Crust–Mantle), Repetti, Gutenberg (Mantle–Core), Lehmann" },
    { label: "S-Wave Shadow Zone", value: "Beyond 103° (proves Outer Core is liquid)" },
    { label: "Primary Rocks", value: "Igneous Rocks (Granite, Basalt, Gabbro — no fossils)" },
    { label: "Pacific Ring of Fire", value: "Hosts ~75% of world's active volcanoes & ~90% of earthquakes" },
  ],
  sections: [
    {
      id: "earth-interior-discontinuities",
      heading: "1. Structure of Earth's Interior & Discontinuities",
      summary: "Crust, Mantle, Core (SiAl, SiMa, NiFe) and 5 seismic discontinuities.",
      paragraphs: [
        "Lithosphere (~10–200 km thick) comprises the Crust + Uppermost solid Mantle, floating over the semi-molten Asthenosphere.",
      ],
      bullets: [
        "Crust: Continental (SiAl — granitic, lighter ~2.7 g/cm³) & Oceanic (SiMa — basaltic, denser ~3.0 g/cm³).",
        "Mantle (2,900 km): Upper Mantle contains the ductile Asthenosphere (magma source); Lower Mantle is solid.",
        "Core (NiFe — Nickel & Iron): Outer Core is liquid (generates Earth's geomagnetic field via geodynamo); Inner Core is solid due to immense pressure.",
        "5 Discontinuities (Top to Bottom): (1) Conrad (Upper–Lower Crust), (2) Mohorovicic / Moho (Crust–Mantle), (3) Repetti (Upper–Lower Mantle), (4) Gutenberg (Mantle–Outer Core), (5) Lehmann (Outer–Inner Core).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Remember 'C-M-R-G-L' from top to bottom: Conrad, Moho, Repetti, Gutenberg, Lehmann!",
        tone: "tip",
      },
    },
    {
      id: "rocks-earthquakes-volcanoes",
      heading: "2. Rocks, Earthquakes & Volcanic Landforms",
      summary: "Igneous, Sedimentary & Metamorphic examples; P, S & L waves; Shield vs Composite volcanoes.",
      paragraphs: [
        "Rocks are aggregates of minerals; common rock-forming minerals include Feldspar, Quartz, Pyroxene, Amphibole, and Mica.",
      ],
      bullets: [
        "3 Rock Types: (1) Igneous (Granite — intrusive; Basalt — extrusive, Deccan Trap), (2) Sedimentary (Sandstone, Limestone, Shale, Coal — stratified & contain fossils), (3) Metamorphic (Granite → Gneiss; Limestone → Marble; Sandstone → Quartzite; Shale → Slate; Coal → Graphite/Diamond).",
        "Earthquake Waves: Body Waves — P-waves (fastest, longitudinal, pass through solid/liquid/gas) & S-waves (transverse, pass ONLY through solids — absent beyond 103°); Surface Waves — L-waves (Love & Rayleigh, slowest & most destructive). Richter Scale (magnitude, 0–10) vs Mercalli Scale (intensity, I–XII).",
        "Volcanoes: Active (Barren Island in India, Etna, Stromboli 'Lighthouse of Mediterranean'), Dormant (Vesuvius, Narcondam in India), Extinct. Intrusive landforms: Batholith, Laccolith, Sill, Dyke.",
      ],
    },
  ],
  memoryTricks: [
    { title: "5 Discontinuities (Top to Bottom)", trick: "'C-M-R-G-L' — Conrad, Moho, Repetti, Gutenberg, Lehmann." },
    { title: "Metamorphic Transformations", trick: "Limestone → Marble | Sandstone → Quartzite | Granite → Gneiss | Shale → Slate." },
  ],
  revisionChecklist: [
    "Mohorovicic Discontinuity separates Crust and Mantle; Gutenberg separates Mantle and Core.",
    "S-waves cannot travel through liquids, proving the Outer Core is liquid.",
    "Barren Island (Andaman) is India's only active volcano.",
  ],
  pyqs: [
    {
      id: "geo-int-1",
      question: "The Mohorovicic Discontinuity separates which two layers of the Earth?",
      options: ["Upper and Lower Crust", "Crust and Mantle", "Mantle and Core", "Outer and Inner Core"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "The Mohorovicic (Moho) Discontinuity marks the boundary between Earth's Crust and Mantle.",
      difficulty: "Easy",
    },
    {
      id: "geo-int-2",
      question: "Which seismic waves can travel ONLY through solid media?",
      options: ["P-waves", "S-waves", "L-waves", "Rayleigh waves"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "S-waves (Secondary/Shear waves) cannot propagate through fluids (liquids/gases), which revealed that Earth's outer core is liquid.",
      difficulty: "Easy",
    },
  ],
  faqs: [
    {
      question: "Which is the most abundant element in the Earth's crust?",
      answer: "Oxygen (~46.6% by weight), followed by Silicon (~27.7%) and Aluminium (~8.1%).",
    },
  ],
};
