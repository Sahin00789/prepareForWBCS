import { Topic } from "@/types/content";

export const earthSolarSystemLatitudesLongitudesTopic: Topic = {
  slug: "earth-solar-system-latitudes-longitudes",
  title: "The Earth, Solar System, Latitudes, Longitudes & Time Zones",
  shortTitle: "Earth & Solar System",
  subtitle:
    "Origin of the Earth (Big Bang, Nebular Hypothesis), Solar System planets, Latitudes, Longitudes, International Date Line, Seasons & Eclipses.",
  status: "ready",
  readTimeMinutes: 13,
  weightage: "High",
  chapterRef: "PW Geography Ch. 1 (pp. 1–4) • General Physical Geography",
  lastUpdated: "2026-12-30",
  seoTitle: "Earth, Solar System, Latitudes, Longitudes & Time Zones for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Physical Geography notes on Big Bang Theory, Solar System, Latitudes & Longitudes, Prime Meridian, International Date Line, Solstices, Equinoxes & Eclipses.",
  seoKeywords: [
    "Earth and Solar System WBCS",
    "Latitudes Longitudes Time Zones",
    "Solstice Equinox Perihelion Aphelion",
    "PW Geography Chapter 1",
  ],
  overview:
    "Understanding Earth's astronomical setting—its origin (Big Bang Theory by Georges Lemaître; Nebular Hypothesis by Kant & Laplace), planetary motion, and coordinate grid—forms the base of Physical Geography. Key exam concepts include great circles (Equator & all meridians), 15° longitude = 1 hour (4 min per degree), International Date Line (180°), Perihelion/Aphelion, Solstices/Equinoxes, and Solar vs Lunar Eclipses.",
  quickFacts: [
    { label: "Age of Earth / Universe", value: "Universe: ~13.8 billion yrs | Earth: ~4.6 billion yrs" },
    { label: "Earth Shape & Rotation", value: "Geoid / Oblate Spheroid; rotates West to East (23h 56m 4s)" },
    { label: "Longitude to Time", value: "1° = 4 minutes | 15° = 1 hour (East = Gain/Add, West = Lose/Subtract)" },
    { label: "Perihelion & Aphelion", value: "Perihelion (closest): 3 Jan (~147M km) | Aphelion (farthest): 4 Jul (~152M km)" },
    { label: "Solstices & Equinoxes", value: "Summer: 21 Jun | Winter: 22 Dec | Equinoxes: 21 Mar & 23 Sep" },
  ],
  sections: [
    {
      id: "solar-system-origin",
      heading: "1. Origin of the Universe, Earth & Solar System",
      summary: "Nebular Hypothesis, Big Bang, Inner (Terrestrial) vs Outer (Jovian) planets.",
      paragraphs: [
        "Our Solar System consists of the Sun, 8 planets, dwarf planets (Pluto, Ceres, Eris), moons, and the Asteroid Belt between Mars and Jupiter.",
      ],
      bullets: [
        "Theories: Nebular Hypothesis (Immanuel Kant, revised by Pierre-Simon Laplace, 1796); Big Bang Theory / Expanding Universe (Georges Lemaître; Edwin Hubble, 1920).",
        "Inner / Terrestrial Planets (rocky, high density): Mercury (smallest, no moon), Venus ('Earth's Twin', hottest due to CO2, rotates East to West), Earth (densest planet 5.51 g/cm³), Mars ('Red Planet', Olympus Mons).",
        "Outer / Jovian Planets (gaseous, low density, rings): Jupiter (largest, Ganymede largest moon), Saturn (least dense < water, prominent rings), Uranus (tilted ~98°, rotates East to West), Neptune (farthest, coldest).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Venus and Uranus are the only two planets that rotate clockwise (East to West); all other six planets rotate counter-clockwise (West to East).",
        tone: "exam",
      },
    },
    {
      id: "latitudes-longitudes-seasons",
      heading: "2. Latitudes, Longitudes, Time Zones & Eclipses",
      summary: "Great Circles, GMT/IDL, Solstices, Equinoxes, Perigee/Apogee & Eclipses.",
      paragraphs: [
        "Latitudes (parallels) measure angular distance north/south of the Equator (1° ≈ 111 km), while Longitudes (meridians) measure angular distance east/west of the Prime Meridian (0° Greenwich).",
      ],
      bullets: [
        "Great Circles: Equator (0°) and every pair of opposite meridians. Shortest air/sea routes follow Great Circles.",
        "International Date Line (180°): Zig-zags around Bering Strait, Fiji, and Tonga to avoid splitting countries; crossing East to West = gain/add a day; West to East = repeat/subtract a day.",
        "Seasons (23.5° Axial Tilt): 21 June (Summer Solstice — Sun vertical on Tropic of Cancer, longest day in N. Hemisphere); 22 December (Winter Solstice — Sun vertical on Tropic of Capricorn); 21 March (Vernal Equinox) & 23 September (Autumnal Equinox) — equal day & night worldwide.",
        "Eclipses: Solar Eclipse (New Moon — Moon between Sun & Earth; Umbra/Penumbra, Diamond Ring); Lunar Eclipse (Full Moon — Earth between Sun & Moon; 'Blood Moon').",
      ],
    },
  ],
  memoryTricks: [
    { title: "8 Planets (Distance from Sun)", trick: "'My Very Educated Mother Just Served Us Noodles' — Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune." },
  ],
  revisionChecklist: [
    "1° longitude = 4 minutes; India's IST (82°30'E) is +5 hours 30 minutes ahead of GMT.",
    "Perihelion occurs on 3 January; Aphelion on 4 July.",
    "Venus & Uranus rotate East to West (retrograde).",
  ],
  pyqs: [
    {
      id: "geo-sol-1",
      question: "When does the Earth reach its Perihelion (closest position to the Sun)?",
      options: ["January 3", "March 21", "July 4", "December 22"],
      correctIndex: 0,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "Earth is closest to the Sun (Perihelion) around January 3 and farthest (Aphelion) around July 4.",
      difficulty: "Easy",
    },
    {
      id: "geo-sol-2",
      question: "What is the time difference between two longitudes separated by 15 degrees?",
      options: ["15 minutes", "30 minutes", "1 hour", "2 hours"],
      correctIndex: 2,
      examTag: "WBCS Prelims",
      year: "2018",
      sourceNote: "WBCS Archive",
      explanation: "Earth rotates 360° in 24 hours (15° per hour, or 1° every 4 minutes).",
      difficulty: "Easy",
    },
  ],
  faqs: [
    {
      question: "Why doesn't a Solar Eclipse occur on every New Moon?",
      answer: "Because the Moon's orbital plane is tilted by about 5.1° relative to Earth's orbital plane (ecliptic), so the Moon usually passes slightly above or below the Sun's line of sight.",
    },
  ],
};
