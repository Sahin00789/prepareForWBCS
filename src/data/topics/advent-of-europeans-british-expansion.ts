import { Topic } from "@/types/content";

export const adventOfEuropeansBritishExpansionTopic: Topic = {
  slug: "advent-of-europeans-british-expansion",
  title: "Advent of Europeans & British Conquest of India",
  shortTitle: "British Expansion",
  subtitle:
    "Portuguese, Dutch, English, French, Carnatic Wars, Plassey (1757), Buxar (1764), Mysore, Maratha & Sikh Wars, Subsidiary Alliance & Doctrine of Lapse.",
  status: "ready",
  readTimeMinutes: 15,
  weightage: "Very High",
  chapterRef: "Spectrum — Ch. 3–5",
  lastUpdated: "2026-12-29",
  seoTitle: "Advent of Europeans & British Conquest Notes & PYQs for WBCS | PrepareForWBCS",
  seoDescription:
    "WBCS Modern History notes on Portuguese, Dutch, British, French, Battles of Plassey & Buxar, Anglo-Mysore/Maratha/Sikh Wars, Subsidiary Alliance & Doctrine of Lapse.",
  seoKeywords: [
    "Advent of Europeans WBCS",
    "Battle of Plassey 1757 Buxar 1764",
    "Subsidiary Alliance Wellesley",
    "Doctrine of Lapse Dalhousie",
  ],
  overview:
    "Starting with Vasco da Gama's arrival at Calicut in 1498, European trading companies—Portuguese, Dutch, English, Danes, and French—competed fiercely for Indian spices, textiles, and saltpetre. After eliminating the French in the Carnatic Wars (Wandiwash, 1760) and the Dutch at Bedara (1759), the British East India Company conquered Bengal at Plassey (1757) and Buxar (1764), securing Diwani rights in 1765. Over the next century, wars against Mysore, the Marathas, and the Sikhs, paired with Wellesley's Subsidiary Alliance and Dalhousie's Doctrine of Lapse, made the British masters of India.",
  quickFacts: [
    { label: "1498 AD", value: "Vasco da Gama landed at Calicut (welcomed by Zamorin)" },
    { label: "1600 / 1613", value: "English EIC Charter; 1st permanent factory at Surat (1613)" },
    { label: "1757 / 1764", value: "Battles of Plassey (Clive) & Buxar (Hector Munro)" },
    { label: "1765 AD", value: "Treaty of Allahabad — Diwani of Bengal, Bihar & Orissa" },
    { label: "1798 AD", value: "Subsidiary Alliance by Lord Wellesley (Hyderabad 1st)" },
    { label: "1848 AD", value: "Doctrine of Lapse by Lord Dalhousie (Satara 1st)" },
  ],
  timeline: [
    { period: "1498 / 1510", title: "Portuguese Arrival & Goa", detail: "Vasco da Gama reached Calicut (1498); Afonso de Albuquerque captured Goa (1510)." },
    { period: "1600–1690", title: "English Factories & Calcutta", detail: "Surat (1613), Madras (1639), Bombay (1668), Calcutta founded by Job Charnock (1690)." },
    { period: "1746–1763", title: "Three Carnatic Wars", detail: "British defeated French under Count de Lally at Battle of Wandiwash (1760); Treaty of Paris (1763)." },
    { period: "1757–1765", title: "Conquest of Bengal", detail: "Plassey (1757), Bedara (1759 vs Dutch), Buxar (1764), and Treaty of Allahabad (1765)." },
    { period: "1767–1799", title: "Four Anglo-Mysore Wars", detail: "Hyder Ali & Tipu Sultan resisted until Tipu fell at Seringapatam (1799)." },
    { period: "1775–1849", title: "Maratha & Sikh Annexations", detail: "Peshwaship ended (1818); Sindh annexed (1843); Punjab annexed after 2nd Sikh War (1849)." },
  ],
  sections: [
    {
      id: "european-companies",
      heading: "1. Advent of European Trading Companies",
      summary: "Arrival order, headquarters, and decisive elimination of Portuguese, Dutch, and French rivals.",
      paragraphs: [
        "European powers arrived in India in the sequence: Portuguese (1498), Dutch (1602/1605), English (1600/1608), Danes (1616), and French (1664). The Portuguese introduced tobacco, potato, cashew, and the printing press (Goa, 1556), and enforced the Cartaze naval permit system.",
      ],
      bullets: [
        "Portuguese: Francisco de Almeida ('Blue Water Policy'); Afonso de Albuquerque (captured Goa 1510, abolished Sati in Goa); Nino da Cunha shifted capital Cochin → Goa (1530).",
        "Dutch (VOC): 1st factory at Masulipatnam (1605); Chinsurah in Bengal; defeated by British at Battle of Bedara/Chinsurah (1759).",
        "English EIC: Captain Hawkins (1608) & Sir Thomas Roe (1615) at Jahangir's court; Farrukhsiyar's Golden Farman (1717) granted duty-free trade ('Dastak') in Bengal.",
        "French: Colbert founded French EIC (1664); Francois Martin founded Pondicherry (1673); Dupleix pioneered subsidiary-style intervention before losing the Carnatic Wars (Wandiwash, 1760, Eyre Coote vs Lally).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Battle of Bedara (1759) ended Dutch power; Battle of Wandiwash (1760) ended French political power in India.",
        tone: "tip",
      },
    },
    {
      id: "bengal-plassey-buxar",
      heading: "2. Conquest of Bengal: Plassey (1757), Buxar (1764) & Dual Government",
      summary: "How Bengal became the springboard of British Empire in India.",
      paragraphs: [
        "Misuse of duty-free 'Dastaks' and unauthorised fortification of Fort William sparked conflict with Nawab Siraj-ud-Daulah. After Plassey (23 June 1757), Mir Jafar and later Mir Qasim were installed. Mir Qasim shifted his capital from Murshidabad to Munger and forged a triple alliance with Shuja-ud-Daulah (Awadh) and Mughal Emperor Shah Alam II.",
      ],
      bullets: [
        "Battle of Buxar (22 Oct 1764): Major Hector Munro defeated the combined armies, establishing British military supremacy over North India.",
        "Treaty of Allahabad (1765): Clive secured Diwani (revenue) rights of Bengal, Bihar & Orissa from Shah Alam II.",
        "Dual Government (1765–1772): Company held Diwani (revenue) & Nizamat control while Nawab held responsibility without power; ended by Warren Hastings (1772).",
      ],
      highlightBox: {
        title: "WBCS Exam Tip",
        content: "Plassey was a conspiracy victory; Buxar (1764) was the true military foundation of British rule in India.",
        tone: "exam",
      },
    },
    {
      id: "mysore-maratha-sikh-policies",
      heading: "3. Mysore, Maratha & Sikh Wars + Annexation Policies",
      summary: "Tipu Sultan, Peshwas, Maharaja Ranjit Singh, Subsidiary Alliance & Doctrine of Lapse.",
      paragraphs: [
        "Beyond Bengal, the British subjugated Mysore, the Maratha Confederacy, and Punjab through a mix of diplomacy and war, codified into Wellesley's Subsidiary Alliance and Dalhousie's Doctrine of Lapse.",
      ],
      bullets: [
        "Anglo-Mysore Wars: 1st (Treaty of Madras, 1769), 2nd (Treaty of Mangalore, 1784), 3rd (Treaty of Seringapatam, 1792 — Tipu ceded half territory), 4th (1799 — Tipu died defending Seringapatam; planted 'Tree of Liberty').",
        "Anglo-Maratha Wars: 1st (Treaty of Salbai, 1782), 2nd (Treaty of Bassein, 1802), 3rd (1817–18 — Hastings abolished Peshwaship, Baji Rao II pensioned to Bithoor).",
        "Subsidiary Alliance (Lord Wellesley, 1798): Indian ruler accepted British troops & Resident, surrendered foreign policy. Order: Hyderabad (1798, 1st), Mysore (1799), Tanjore, Awadh (1801), Peshwa (1802).",
        "Doctrine of Lapse (Lord Dalhousie, 1848–56): Natural heirless states annexed — Satara (1848, 1st), Jaitpur & Sambalpur (1849), Baghat (1850), Udaipur (1852), Jhansi (1853), Nagpur (1854). Awadh (1856) was annexed for 'misgovernance'.",
      ],
    },
  ],
  memoryTricks: [
    { title: "European Arrival Order", trick: "'P-D-E-Da-F' — Portuguese (1498), Dutch (1602), English (1600/08), Danes (1616), French (1664)." },
    { title: "Doctrine of Lapse Order", trick: "'S-J-S-B-U-J-N' — Satara (1848), Jaitpur, Sambalpur, Baghat, Udaipur, Jhansi (1853), Nagpur (1854)." },
  ],
  revisionChecklist: [
    "Albuquerque captured Goa in 1510 AD; Job Charnock founded Calcutta in 1690.",
    "British defeated Dutch at Bedara (1759) and French at Wandiwash (1760).",
    "Treaty of Allahabad (1765) granted Diwani of Bengal, Bihar & Orissa to EIC.",
    "Hyderabad (1798) was the first state under Wellesley's Subsidiary Alliance.",
    "Satara (1848) was the first state annexed under Dalhousie's Doctrine of Lapse.",
  ],
  pyqs: [
    {
      id: "aebe-pyq-1",
      question: "Which battle decisively ended French political ambitions in India in 1760?",
      options: ["Battle of Plassey", "Battle of Bedara", "Battle of Wandiwash", "Battle of Buxar"],
      correctIndex: 2,
      examTag: "WBCS Prelims",
      year: "2020",
      sourceNote: "WBCS Archive",
      explanation: "Sir Eyre Coote defeated the French under Count de Lally at Wandiwash in 1760.",
      difficulty: "Easy",
    },
    {
      id: "aebe-pyq-2",
      question: "Who was the first Indian ruler to sign the Subsidiary Alliance with Lord Wellesley in 1798?",
      options: ["Nawab of Awadh", "Nizam of Hyderabad", "Peshwa Baji Rao II", "Tipu Sultan"],
      correctIndex: 1,
      examTag: "WBCS Prelims",
      year: "2019",
      sourceNote: "WBCS Archive",
      explanation: "The Nizam of Hyderabad was the first to enter the Subsidiary Alliance in 1798.",
      difficulty: "Easy",
    },
    {
      id: "aebe-pyq-3",
      question: "Which state was the first to be annexed under Lord Dalhousie's Doctrine of Lapse?",
      options: ["Jhansi", "Nagpur", "Satara", "Sambalpur"],
      correctIndex: 2,
      examTag: "WBCS Prelims",
      year: "2021",
      sourceNote: "WBCS Archive",
      explanation: "Satara was the first state annexed under the Doctrine of Lapse in 1848.",
      difficulty: "Easy",
    },
  ],
  faqs: [
    {
      question: "What was the difference between Plassey (1757) and Buxar (1764)?",
      answer:
        "Plassey was won largely through conspiracy with Mir Jafar and Jagat Seth against Bengal's Nawab, whereas Buxar was a pitched military victory over three North Indian powers (Bengal, Awadh, and the Mughal Emperor), yielding the 1765 Diwani rights.",
    },
  ],
};
