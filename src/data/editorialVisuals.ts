import type { InteractiveEditorialStageProps } from "@/components/InteractiveEditorialStage";

export const EDITORIAL_VISUALS = {
  ivcTimeline: {
    title: "Indus Valley Civilization Timeline",
    imageSrc: "/images/ivc-timeline-infographic.jpg",
    imageAlt:
      "Indus Valley Civilization Timeline showing Early Harappan, Mature Harappan, and Late Harappan phases",
    hotspots: [
      {
        id: "early-harappan",
        label: "Early Harappan",
        x: 20,
        y: 59,
        badge: "c. 3300–2600 BCE",
        description:
          "Formative village-farming phase with mud-brick huts, wheel-made pottery, and regional trade networks across the Indus basin.",
        examTip: "Key sites: Amri, Kot Diji, Kalibangan I, Mehrgarh.",
        svgRegion: { type: "rect", x: 60, y: 265, w: 460, h: 490 },
        svgFlowPath: "M 90 545 L 330 545",
      },
      {
        id: "mature-harappan",
        label: "Mature Harappan",
        x: 50,
        y: 59,
        badge: "c. 2500–1900 BCE",
        description:
          "Peak urban phase marked by fortified citadels, grid town planning, 1:2:4 baked bricks, standardized chert weights, and maritime trade.",
        examTip:
          "Radio-carbon dating places the Mature urban peak around 2500–1900 BCE (D.P. Agrawal).",
        svgRegion: { type: "rect", x: 540, y: 235, w: 520, h: 520 },
        svgFlowPath: "M 330 545 L 800 545",
      },
      {
        id: "late-harappan",
        label: "Late Harappan",
        x: 80,
        y: 59,
        badge: "c. 1900–1300 BCE",
        description:
          "Post-urban de-urbanization phase driven by river shifts (Ghaggar-Hakra drying), trade decline, and migration into rural settlements.",
        examTip: "Key sites: Rangpur, Rojdi, Alamgirpur, Daimabad.",
        svgRegion: { type: "rect", x: 1080, y: 265, w: 460, h: 490 },
        svgFlowPath: "M 800 545 L 1490 545",
      },
    ],
  },

  ivcTownPlanning: {
    title: "Harappan Town Planning (Cutaway)",
    imageSrc: "/images/ivc-town-planning.jpg",
    imageAlt:
      "Harappan Town Planning cutaway showing Citadel, Great Bath, Granary, Lower Town, and covered underground drains",
    hotspots: [
      {
        id: "citadel",
        label: "Citadel (West)",
        x: 20,
        y: 74,
        badge: "Raised Fortified Platform",
        description:
          "Built on a high mud-brick platform on the western edge with thick defensive walls, housing administrative and ceremonial buildings.",
        examTip:
          "Exception: Chanhudaro had NO citadel; Dholavira had 3 divisions (Citadel, Middle & Lower Town).",
        svgRegion: { type: "polygon", points: "80,500 530,220 940,390 480,730" },
      },
      {
        id: "great-bath",
        label: "Great Bath",
        x: 34,
        y: 52,
        badge: "Mohenjo-daro",
        description:
          "Stepped rectangular tank waterproofed with gypsum mortar and bitumen, fed by a well and drained via a corbelled outlet.",
        examTip: "Used for ritual purification; iconic structure of Mohenjo-daro.",
        svgRegion: { type: "polygon", points: "365,455 540,370 690,445 520,535" },
      },
      {
        id: "granary",
        label: "Great Granary",
        x: 50,
        y: 32,
        badge: "Surplus Storage",
        description:
          "Massive brick-platform warehouse with raised ventilation ducts to keep state grain reserves dry and pest-free.",
        examTip:
          "Largest building at Mohenjo-daro; 6 granaries in a row found at Harappa.",
        svgRegion: { type: "polygon", points: "470,295 660,210 830,280 640,370" },
      },
      {
        id: "lower-town",
        label: "Lower Town (East)",
        x: 75,
        y: 44,
        badge: "Grid Street Layout",
        description:
          "Larger residential sector east of the Citadel with streets intersecting at 90° right angles and courtyard houses.",
        examTip:
          "Houses opened onto side lanes (not main streets) to keep out dust and noise.",
        svgRegion: { type: "polygon", points: "610,590 1120,330 1480,480 960,770" },
      },
      {
        id: "drains",
        label: "Covered Underground Drains",
        x: 72,
        y: 78,
        badge: "Civic Sanitation",
        description:
          "House bathrooms connected to street brick drains covered with removable stone slabs and fitted with inspection manholes.",
        examTip: "Unique feature among Bronze Age civilizations (unmatched in Egypt/Mesopotamia).",
        svgRegion: { type: "polygon", points: "930,720 1230,545 1410,635 1110,825" },
        svgFlowPath: "M 1340 605 L 1040 770",
      },
    ],
  },

  ivcTradeEconomy: {
    title: "Economy, Trade & 1:2:4 Bricks",
    imageSrc: "/images/ivc-trade-economy.jpg",
    imageAlt:
      "Harappan Economy, Trade & Bricks showing agriculture, 1:2:4 bricks, crafts, and Lothal maritime trade",
    hotspots: [
      {
        id: "agriculture",
        label: "Agriculture & Cotton",
        x: 26,
        y: 35,
        badge: "First Cotton Growers",
        description:
          "Furrowed fields (Kalibangan) grew wheat, barley, sesame, and cotton—called 'Sindon' by the Greeks.",
        examTip:
          "Ploughed field evidence at Kalibangan; terracotta plough model at Banawali.",
        svgRegion: { type: "rect", x: 95, y: 155, w: 660, h: 330 },
      },
      {
        id: "bricks-weights",
        label: "1:2:4 Bricks & Weights",
        x: 73,
        y: 35,
        badge: "Standardized Ratio",
        description:
          "Kiln-baked bricks followed a strict 1:2:4 (thickness:width:length) ratio; cubical chert weights followed binary & decimal multiples.",
        examTip: "16 was the basic unit of Harappan weight (later linked to 16 annas).",
        svgRegion: { type: "rect", x: 845, y: 155, w: 660, h: 330 },
      },
      {
        id: "crafts",
        label: "Crafts, Beads & Bronze",
        x: 26,
        y: 74,
        badge: "Chanhudaro & Lothal",
        description:
          "Mastery in carnelian bead-making, lost-wax bronze casting (Dancing Girl), and wheel-turned red-and-black pottery.",
        examTip: "Bead-making factories excavated at Chanhudaro and Lothal.",
        svgRegion: { type: "rect", x: 95, y: 525, w: 660, h: 315 },
      },
      {
        id: "maritime-trade",
        label: "Lothal & Maritime Trade",
        x: 73,
        y: 74,
        badge: "Meluhha ↔ Mesopotamia",
        description:
          "Brick-built tidal dockyard at Lothal enabled sea trade via Dilmun (Bahrain) and Makan (Oman) to Mesopotamia.",
        examTip: "Mesopotamian cuneiform texts refer to the Indus region as 'Meluhha'.",
        svgRegion: { type: "rect", x: 845, y: 525, w: 660, h: 315 },
        svgFlowPath: "M 1190 735 Q 1290 660 1370 670",
      },
    ],
  },

  ivcPashupatiSeal: {
    title: "Seals, Script & Religion",
    imageSrc: "/images/ivc-pashupati-seal.jpg",
    imageAlt:
      "Indus Seals, Script & Religion featuring Pashupati Seal, Pictographic Script, Unicorn Seal and Mother Goddess",
    hotspots: [
      {
        id: "pashupati",
        label: "Pashupati Mahadeva Seal",
        x: 28,
        y: 52,
        badge: "Mohenjo-daro (Steatite)",
        description:
          "Horned yogic figure seated in padmasana surrounded by 4 large animals (Elephant, Tiger, Rhino, Buffalo) and 2 deer beneath the throne.",
        examTip:
          "Remember the 4+2 animals: Elephant, Tiger, Rhino, Buffalo + 2 Deer (NOT Lion or Cow!).",
        svgRegion: { type: "rect", x: 90, y: 170, w: 640, h: 630 },
      },
      {
        id: "script",
        label: "Boustrophedon Script",
        x: 72,
        y: 34,
        badge: "Undeciphered Pictographs",
        description:
          "~400 pictographic signs (fish, jar, man motifs) written right-to-left on the first line and left-to-right on the next (boustrophedon).",
        examTip: "Longest inscription has ~26 signs; Dholavira signboard has 10 large signs.",
        svgRegion: { type: "rect", x: 830, y: 165, w: 680, h: 275 },
        svgFlowPath: "M 1360 275 L 960 275 L 960 345 L 1360 345",
      },
      {
        id: "unicorn-goddess",
        label: "Unicorn Seal & Mother Goddess",
        x: 72,
        y: 72,
        badge: "Popular Cult & Trade Seals",
        description:
          "The one-horned bull ('Unicorn') is the most frequent seal motif; terracotta Mother Goddess figurines reflect fertility worship.",
        examTip: "No monumental temples have been found in the Indus Valley Civilization.",
        svgRegion: { type: "rect", x: 830, y: 475, w: 680, h: 330 },
      },
    ],
  },

  ivcDecline: {
    title: "Decline of the Indus Civilization",
    imageSrc: "/images/ivc-decline-theories.jpg",
    imageAlt:
      "Decline of the Indus Civilization showing Drying Rivers, Tectonic Floods, Trade Collapse, and Rural Transition",
    hotspots: [
      {
        id: "drying-rivers",
        label: "Drying Ghaggar-Hakra",
        x: 27,
        y: 35,
        badge: "Ecological Shift",
        description:
          "Tectonic shifts diverted Sutlej & Yamuna tributaries away from the Ghaggar-Hakra (Saraswati) channel, collapsing Kalibangan & Banawali.",
        examTip: "Leading modern consensus: hydrological & monsoon aridification around 1900 BCE.",
        svgRegion: { type: "rect", x: 95, y: 155, w: 660, h: 325 },
      },
      {
        id: "floods",
        label: "Tectonic Floods",
        x: 73,
        y: 35,
        badge: "Mohenjo-daro",
        description:
          "Repeated silt deposits and Indus river damming (G.F. Dales & M.R. Sahni) inundated lower urban quarters multiple times.",
        examTip: "Marshall & Mackay also cited recurrent flooding at Mohenjo-daro.",
        svgRegion: { type: "rect", x: 845, y: 155, w: 660, h: 325 },
      },
      {
        id: "trade-collapse",
        label: "Mesopotamian Trade Collapse",
        x: 27,
        y: 73,
        badge: "Economic Contraction",
        description:
          "Loss of long-distance lapis lazuli, tin, and carnelian markets weakened urban craft guilds and civic administration.",
        examTip: "Uniform 1:2:4 bricks, chert weights, and steatite seals disappeared.",
        svgRegion: { type: "rect", x: 95, y: 520, w: 660, h: 320 },
      },
      {
        id: "rural-transition",
        label: "Transition to Rural Life",
        x: 73,
        y: 73,
        badge: "Late Harappan",
        description:
          "Rather than sudden 'Aryan massacre', populations migrated east and south into smaller agricultural villages (Upper Doab, Gujarat, Deccan).",
        examTip: "Mortimer Wheeler's 'Aryan invasion' theory is largely rejected by modern archaeology.",
        svgRegion: { type: "rect", x: 845, y: 520, w: 660, h: 320 },
        svgFlowPath: "M 1020 710 Q 1200 650 1370 675",
      },
    ],
  },

  oldStoneEvolution: {
    title: "Human Evolution Timeline",
    imageSrc: "/images/old-stone-evolution.jpg",
    imageAlt:
      "Human Evolution Timeline from Australopithecus to Homo habilis, Homo erectus, and Homo sapiens",
    hotspots: [
      {
        id: "australopithecus",
        label: "Australopithecus",
        x: 18,
        y: 52,
        badge: "c. 4–2 Mya • 400–500 cc",
        description:
          "Earliest bipedal hominin ('Southern Ape', e.g., Lucy) living in African savannas; walked upright but did not make formal stone tools.",
        examTip: "Bipedalism freed the hands long before brain expansion.",
        svgRegion: { type: "rect", x: 80, y: 200, w: 330, h: 560 },
        svgFlowPath: "M 90 500 L 340 500",
      },
      {
        id: "homo-habilis",
        label: "Homo habilis",
        x: 39,
        y: 52,
        badge: "c. 2.4–1.4 Mya • 600–800 cc",
        description:
          "'Handy Man'—first hominin to flake simple Oldowan pebble tools to crack bones and scrape hides.",
        examTip: "First tool-maker in human prehistory (Olduvai Gorge, Tanzania).",
        svgRegion: { type: "rect", x: 430, y: 200, w: 330, h: 560 },
        svgFlowPath: "M 340 500 L 670 500",
      },
      {
        id: "homo-erectus",
        label: "Homo erectus",
        x: 61,
        y: 52,
        badge: "c. 1.9 Mya–100 kya • 900–1100 cc",
        description:
          "Upright-striding pioneer who left Africa, crafted symmetrical Acheulian handaxes, and mastered controlled fire.",
        examTip: "Hathnora (Narmada Valley) skullcap in India is linked to archaic Homo erectus / early H. sapiens.",
        svgRegion: { type: "rect", x: 785, y: 200, w: 340, h: 560 },
        svgFlowPath: "M 670 500 L 1010 500",
      },
      {
        id: "homo-sapiens",
        label: "Homo sapiens",
        x: 82,
        y: 52,
        badge: "c. 300 kya–Present • 1350 cc",
        description:
          "Anatomically modern humans with complex language, composite spears, bone needles, and symbolic cave art.",
        examTip: "Upper Palaeolithic & Mesolithic rock paintings at Bhimbetka (MP).",
        svgRegion: { type: "rect", x: 1145, y: 200, w: 375, h: 560 },
        svgFlowPath: "M 1010 500 L 1490 500",
      },
    ],
  },

  oldStoneTools: {
    title: "Stone Age Tools & Rock Art",
    imageSrc: "/images/old-stone-tools.jpg",
    imageAlt:
      "Stone Age Tools & Rock Art across Lower, Middle, Upper Palaeolithic and Mesolithic stages",
    hotspots: [
      {
        id: "lower-palaeo",
        label: "Lower Palaeolithic",
        x: 16,
        y: 50,
        badge: "Handaxes & Cleavers",
        description:
          "Core tools (choppers, Acheulian handaxes, cleavers) made from hard quartzite; used for chopping, digging, and butchering.",
        examTip: "Robert Bruce Foote discovered the first Palaeolithic handaxe in India at Pallavaram (1863).",
        svgRegion: { type: "rect", x: 75, y: 185, w: 340, h: 580 },
      },
      {
        id: "middle-palaeo",
        label: "Middle Palaeolithic",
        x: 38,
        y: 50,
        badge: "Flake Scrapers & Points",
        description:
          "Shift from heavy core tools to lighter flake tools (scrapers, borers, points) struck from prepared cores.",
        examTip: "Called the 'Nevasian' industry in India (H.D. Sankalia, Pravara basin).",
        svgRegion: { type: "rect", x: 435, y: 185, w: 340, h: 580 },
      },
      {
        id: "upper-palaeo",
        label: "Upper Palaeolithic",
        x: 61,
        y: 50,
        badge: "Blades & Burins",
        description:
          "Long parallel-sided flint blades and chisel-like bone burins coinciding with the emergence of Homo sapiens.",
        examTip: "Bone tools & ostrich eggshell beads found at Kurnool Caves & Patne.",
        svgRegion: { type: "rect", x: 795, y: 185, w: 340, h: 580 },
      },
      {
        id: "mesolithic",
        label: "Mesolithic Microliths",
        x: 84,
        y: 50,
        badge: "Microliths & Bhimbetka Art",
        description:
          "Tiny geometric microliths (crescents, triangles, trapezes) hafted onto wooden shafts, plus vibrant red-and-white cave hunting paintings.",
        examTip: "Earliest animal domestication in India: Bagor (Rajasthan) & Adamgarh (MP).",
        svgRegion: { type: "rect", x: 1155, y: 185, w: 375, h: 580 },
      },
    ],
  },

  neolithicAxesLiving: {
    title: "Neolithic Tools, Dwellings & Ash Mounds",
    imageSrc: "/images/neolithic-axes-living.jpg",
    imageAlt:
      "Neolithic Tools, Dwellings and Ash Mounds showing 3 Regional Stone Axes, Burzahom Pit-Dwelling, Chirand Bone Tools, and Ash Mounds",
    hotspots: [
      {
        id: "three-axes",
        label: "3 Regional Stone Axes",
        x: 27,
        y: 35,
        badge: "NW • NE • South",
        description:
          "Three distinct polished stone axe traditions: curved-edge NW axes, shouldered NE celts (Daojali Hading), and pointed-butt Southern axes.",
        examTip: "Shouldered celts in Assam/NE show cultural links with Southeast Asia.",
        svgRegion: { type: "rect", x: 95, y: 155, w: 660, h: 325 },
      },
      {
        id: "burzahom",
        label: "Burzahom Pit-Dwelling",
        x: 73,
        y: 35,
        badge: "Kashmir (c. 2700 BCE)",
        description:
          "Underground circular/oval pit houses dug into karewa soil for warmth, with steps, hearths, and unique domestic dog burials with masters.",
        examTip: "Burzahom & Gufkral are the classic Kashmir Neolithic pit-dwelling sites.",
        svgRegion: { type: "rect", x: 845, y: 155, w: 660, h: 325 },
      },
      {
        id: "chirand",
        label: "Chirand Bone Tools",
        x: 27,
        y: 73,
        badge: "Saran, Bihar",
        description:
          "Alluvial Ganga plain lacked stone, so Chirand artisans crafted an extraordinary range of antler harpoons, needles, and bone arrowheads.",
        examTip: "Chirand yielded the richest Neolithic bone-tool assemblage in India (second only to Burzahom).",
        svgRegion: { type: "rect", x: 95, y: 520, w: 660, h: 320 },
      },
      {
        id: "ash-mounds",
        label: "South Indian Ash Mounds",
        x: 73,
        y: 73,
        badge: "Piklihal • Utnur • Kodekal",
        description:
          "Seasonal cattle herders penned herds in circular enclosures and periodically burned accumulated cow dung, creating stratified ash mounds.",
        examTip: "Ash mounds + millet (ragi) cultivation characterize South Indian Neolithic.",
        svgRegion: { type: "rect", x: 845, y: 520, w: 660, h: 320 },
      },
    ],
  },

  neolithicSitesMap: {
    title: "Neolithic Sites of India",
    imageSrc: "/images/neolithic-sites-map.jpg",
    imageAlt:
      "Map of Neolithic Sites of India including Mehrgarh, Burzahom, Koldihwa, Chirand, Daojali Hading, and Piklihal",
    hotspots: [
      {
        id: "mehrgarh",
        label: "Mehrgarh",
        x: 34,
        y: 41,
        badge: "c. 7000 BCE (Baluchistan)",
        description:
          "Oldest Neolithic farming village in the Indian subcontinent—earliest wheat, barley, cotton, and mud-brick granaries.",
        examTip: "Bolan Pass gateway; precursor to the Indus Valley Civilization.",
        svgRegion: { type: "circle", cx: 540, cy: 365, r: 65 },
      },
      {
        id: "kashmir",
        label: "Burzahom & Gufkral",
        x: 43,
        y: 28,
        badge: "Kashmir Valley",
        description:
          "Pit-dwellings, coarse grey pottery, bone tools, and dog-with-master burials.",
        examTip: "Gufkral literally means 'cave of the potter'.",
        svgRegion: { type: "circle", cx: 680, cy: 255, r: 65 },
      },
      {
        id: "vindhya-ganga",
        label: "Koldihwa & Chirand",
        x: 54,
        y: 50,
        badge: "Belan & Middle Ganga",
        description:
          "Koldihwa & Mahagara (UP) yielded early domesticated rice; Chirand (Bihar) is famous for antler & bone tools.",
        examTip: "Koldihwa/Lahuradewa are key for earliest rice cultivation in India.",
        svgRegion: { type: "circle", cx: 865, cy: 455, r: 75 },
      },
      {
        id: "northeast",
        label: "Daojali Hading",
        x: 68,
        y: 50,
        badge: "Assam (North Cachar)",
        description:
          "Cord-impressed pottery, jadeite tools, and shouldered stone celts linking NE India with East/SE Asia.",
        examTip: "Most frequently asked Northeast Neolithic site in UPSC/WBCS.",
        svgRegion: { type: "circle", cx: 1090, cy: 450, r: 65 },
      },
      {
        id: "south-india",
        label: "Piklihal, Maski & Hallur",
        x: 45,
        y: 75,
        badge: "Karnataka & Tamil Nadu",
        description:
          "Granite hill-top settlements with cattle-pen ash mounds (Piklihal, Utnur), pointed-butt axes, and ragi/horsegram.",
        examTip: "Paiyampalli (TN) and Hallur (Karnataka) mark the southern Neolithic-Megalithic transition.",
        svgRegion: { type: "circle", cx: 725, cy: 675, r: 85 },
      },
    ],
  },

  chalcolithicSitesMap: {
    title: "Chalcolithic Cultures of India",
    imageSrc: "/images/chalcolithic-sites-map.jpg",
    imageAlt:
      "Map of Chalcolithic Cultures of India showing Ahar-Banas, Kayatha, Malwa, Jorwe, Chirand, and Pandu Rajar Dhibi",
    hotspots: [
      {
        id: "ahar-banas",
        label: "Ahar-Banas (Rajasthan)",
        x: 38,
        y: 44,
        badge: "c. 2100–1500 BCE",
        description:
          "Copper-smelting center ('Tambavati' = city of copper) using local Khetri/Aravalli copper; stone houses & Black-and-Red Ware.",
        examTip: "Ahar had almost NO microliths; Gilund used baked bricks.",
        svgRegion: { type: "circle", cx: 610, cy: 400, r: 70 },
      },
      {
        id: "malwa-kayatha",
        label: "Kayatha & Malwa (MP)",
        x: 46,
        y: 53,
        badge: "Navdatoli • Eran",
        description:
          "Malwa culture produced the richest painted Chalcolithic pottery; Navdatoli (on Narmada) grew almost all food grains.",
        examTip: "Kayatha (c. 2000–1800 BCE) is the earliest Chalcolithic culture of Malwa.",
        svgRegion: { type: "circle", cx: 735, cy: 475, r: 75 },
      },
      {
        id: "jorwe",
        label: "Jorwe (Maharashtra)",
        x: 43,
        y: 66,
        badge: "Daimabad • Inamgaon",
        description:
          "Longest-surviving Chalcolithic culture (c. 1400–700 BCE) with Daimabad bronze hoard and Inamgaon's irrigation channels.",
        examTip: "Daimabad yielded the famous heavy bronze chariot, elephant, rhino & buffalo.",
        svgRegion: { type: "circle", cx: 685, cy: 595, r: 80 },
      },
      {
        id: "eastern-chalco",
        label: "Chirand & Pandu Rajar Dhibi",
        x: 63,
        y: 53,
        badge: "Bihar & West Bengal",
        description:
          "Rice-and-fish Chalcolithic villages of the eastern plains; Pandu Rajar Dhibi (Ajay Valley, Bardhaman) is West Bengal's flagship site.",
        examTip: "WBCS favorite: Pandu Rajar Dhibi (West Bengal) & Mahisdal (Birbhum).",
        svgRegion: { type: "circle", cx: 1005, cy: 475, r: 85 },
      },
    ],
  },

  chalcolithicPotteryHoards: {
    title: "Chalcolithic Pottery & Copper Hoards",
    imageSrc: "/images/chalcolithic-pottery-hoards.jpg",
    imageAlt:
      "Chalcolithic Pottery and Copper Hoards showing Black-and-Red Ware, Malwa & Jorwe Ware, Copper Hoards, and OCP",
    hotspots: [
      {
        id: "brw",
        label: "Black-and-Red Ware",
        x: 27,
        y: 35,
        badge: "Inverted Firing",
        description:
          "Distinctive pottery with black interior/rim and terracotta red exterior, often painted with crisp white linear motifs.",
        examTip: "Characteristic pottery of Ahar-Banas and Eastern Chalcolithic (Bengal/Bihar).",
        svgRegion: { type: "rect", x: 95, y: 155, w: 660, h: 325 },
      },
      {
        id: "malwa-jorwe-ware",
        label: "Malwa & Jorwe Ware",
        x: 73,
        y: 35,
        badge: "Spouted & Carinated",
        description:
          "Wheel-turned fine terracotta jars with long tubular spouts (Jorwe) and geometric black-on-buff/red bands (Malwa).",
        examTip: "Malwa ware is considered the finest of all Chalcolithic potteries.",
        svgRegion: { type: "rect", x: 845, y: 155, w: 660, h: 325 },
      },
      {
        id: "copper-hoards",
        label: "Copper Hoards",
        x: 27,
        y: 73,
        badge: "Ganga-Yamuna Doab",
        description:
          "Caches of pure copper barbed harpoons, shouldered celts, antennae swords, and ritual anthropomorphic figures.",
        examTip: "Largest Copper Hoard found at Gungeria (MP)—424 copper objects!",
        svgRegion: { type: "rect", x: 95, y: 520, w: 660, h: 320 },
      },
      {
        id: "ocp",
        label: "Ochre-Coloured Pottery (OCP)",
        x: 73,
        y: 73,
        badge: "Upper Ganga Doab",
        description:
          "Ill-fired, rolled-rim orange-ochre jars that rub off easily when touched; closely associated with Copper Hoard sites.",
        examTip: "Jodhpura & Ganeshwar (Rajasthan) supplied copper to Harappans and OCP folk.",
        svgRegion: { type: "rect", x: 845, y: 520, w: 660, h: 320 },
      },
    ],
  },

  chalcolithicBurialsLimits: {
    title: "Chalcolithic Burials & Limitations",
    imageSrc: "/images/chalcolithic-burials-limits.jpg",
    imageAlt:
      "Chalcolithic Burials and Limitations showing Maharashtra burials, South India urn burials, Mother Goddess, and 4 Limitations",
    hotspots: [
      {
        id: "maha-burials",
        label: "Maharashtra N–S Burials",
        x: 27,
        y: 35,
        badge: "North–South Orientation",
        description:
          "Adults buried under house floors in North–South orientation with copper ornaments and spouted pots for the afterlife.",
        examTip: "In Jorwe culture, adults' feet were often chopped off before burial (fear of ghosts?).",
        svgRegion: { type: "rect", x: 95, y: 155, w: 660, h: 325 },
      },
      {
        id: "south-urns",
        label: "South India & Urn Burials",
        x: 73,
        y: 35,
        badge: "East–West & Urns",
        description:
          "South Indian burials followed East–West orientation; children across Maharashtra were buried in mouth-to-mouth terracotta urns.",
        examTip: "Nevasa & Inamgaon yielded numerous twin-urn child burials.",
        svgRegion: { type: "rect", x: 845, y: 155, w: 660, h: 325 },
      },
      {
        id: "religion",
        label: "Mother Goddess & Bull",
        x: 27,
        y: 73,
        badge: "Terracotta Cults",
        description:
          "Unbaked/baked terracotta Mother Goddess figurines (Inamgaon) and stylized bull idols (Malwa/Kayatha) point to fertility cults.",
        examTip: "Headless Mother Goddess figurine from Inamgaon is a classic exam question.",
        svgRegion: { type: "rect", x: 95, y: 520, w: 660, h: 320 },
      },
      {
        id: "limitations",
        label: "4 Key Limitations",
        x: 73,
        y: 73,
        badge: "Why Not Urban?",
        description:
          "High infant mortality, no knowledge of writing, scarce tin (so few true bronze tools), and rural wattle-and-daub huts.",
        examTip: "Chalcolithic cultures remained rural—true second urbanization came only with Iron (600 BCE).",
        svgRegion: { type: "rect", x: 845, y: 520, w: 660, h: 320 },
      },
    ],
  },

  vedicExpansionMap: {
    title: "Vedic Expansion: Sapta Sindhu to Ganga",
    imageSrc: "/images/vedic-expansion-map.jpg",
    imageAlt:
      "Map of Vedic Expansion from Sapta Sindhu eastward into Kuru-Panchala Upper Doab and Kosala-Videha",
    hotspots: [
      {
        id: "sapta-sindhu",
        label: "Sapta Sindhu (Rig Vedic)",
        x: 34,
        y: 44,
        badge: "1500–1000 BCE",
        description:
          "Land of the Seven Rivers (Indus, Jhelum/Vitasta, Chenab/Asikni, Ravi/Parushni, Beas/Vipasa, Sutlej/Shutudri, Saraswati).",
        examTip: "Battle of Ten Kings (Dasharajna) was fought on the Ravi (Parushni).",
        svgRegion: { type: "circle", cx: 540, cy: 395, r: 105 },
        svgFlowPath: "M 420 350 Q 540 420 690 450",
      },
      {
        id: "kuru-panchala",
        label: "Kuru-Panchala (PGW)",
        x: 52,
        y: 50,
        badge: "1000–600 BCE (Upper Doab)",
        description:
          "Center of Later Vedic culture in the Ganga-Yamuna Doab, marked by Painted Grey Ware (PGW) at Hastinapura and Atranjikhera.",
        examTip: "Atranjikhera (UP) yielded early iron implements alongside PGW pottery.",
        svgRegion: { type: "circle", cx: 830, cy: 455, r: 95 },
        svgFlowPath: "M 690 450 Q 820 475 960 515",
      },
      {
        id: "kosala-videha",
        label: "Kosala & Videha",
        x: 69,
        y: 56,
        badge: "Eastward Iron Expansion",
        description:
          "Using iron axes and fire, Vedic tribes cleared dense monsoon forests eastward into Kosala (Ayodhya) and Videha (North Bihar).",
        examTip: "Shatapatha Brahmana narrates Videgha Madhava's eastward fire-clearing legend up to Sadanira (Gandak).",
        svgRegion: { type: "circle", cx: 1110, cy: 505, r: 95 },
        svgFlowPath: "M 960 515 Q 1060 530 1160 545",
      },
    ],
  },

  vedicChariotPGW: {
    title: "Chariot, PGW Pottery & Shyama Ayas",
    imageSrc: "/images/vedic-chariot-pgw.jpg",
    imageAlt:
      "Vedic Spoked-Wheel Chariot, Painted Grey Ware Pottery, and Shyama Ayas Iron Plough",
    hotspots: [
      {
        id: "ratha",
        label: "Spoked-Wheel Chariot (Ratha)",
        x: 20,
        y: 52,
        badge: "Rig Vedic Mobility",
        description:
          "Light two-wheeled wooden horse chariot with spoked wheels gave Indo-Aryan warriors decisive speed over solid-wheel carts.",
        examTip: "Chariot-maker (Rathakara) enjoyed high social status in Vedic society.",
        svgRegion: { type: "rect", x: 65, y: 210, w: 460, h: 540 },
      },
      {
        id: "pgw",
        label: "Painted Grey Ware (PGW)",
        x: 50,
        y: 52,
        badge: "c. 1000–600 BCE",
        description:
          "Fine, smooth slate-grey wheel-turned bowls and dishes painted with crisp geometric black/dark motifs; hallmark of Later Vedic sites.",
        examTip: "Found at Hastinapura, Ahichchhatra, Bhagwanpura, and Atranjikhera.",
        svgRegion: { type: "rect", x: 550, y: 210, w: 460, h: 540 },
      },
      {
        id: "shyama-ayas",
        label: "Shyama Ayas (Iron) & Plough",
        x: 80,
        y: 52,
        badge: "Agricultural Revolution",
        description:
          "Dark metal ('Shyama/Krishna Ayas') enabled iron-tipped ploughs, axes, and arrowheads to clear and farm the heavy alluvial Ganga plains.",
        examTip: "Rigveda knew copper/bronze ('Ayas'), while Later Vedic texts mention Iron ('Shyama Ayas').",
        svgRegion: { type: "rect", x: 1035, y: 210, w: 500, h: 540 },
      },
    ],
  },

  vedicSocietyPolity: {
    title: "Rig Vedic vs Later Vedic Transition",
    imageSrc: "/images/vedic-society-polity.jpg",
    imageAlt:
      "Comparison of Rig Vedic and Later Vedic Polity, Economy, and Varna & Family",
    hotspots: [
      {
        id: "polity",
        label: "Polity & Assemblies",
        x: 12,
        y: 34,
        badge: "Jana → Janapada",
        description:
          "Tribal chief Rajan guided by Sabha, Samiti & Vidatha transformed into hereditary territorial kings performing Ashvamedha & Rajasuya sacrifices.",
        examTip: "'Jana' occurs 275 times in Rigveda; Vidatha disappears in the Later Vedic age.",
        svgRegion: { type: "rect", x: 65, y: 212, w: 1470, h: 196 },
      },
      {
        id: "economy",
        label: "Economy & Crops",
        x: 12,
        y: 58,
        badge: "Pastoral → Agrarian",
        description:
          "Pastoral cattle economy ('Gavishti' = search for cows; barley 'Yava') shifted to settled iron-plough agriculture growing rice ('Vrihi') & wheat.",
        examTip: "Bali changed from voluntary offering to compulsory royal tax.",
        svgRegion: { type: "rect", x: 65, y: 426, w: 1470, h: 196 },
      },
      {
        id: "varna",
        label: "Varna & Family",
        x: 12,
        y: 82,
        badge: "Flexible → Rigid 4-Varna",
        description:
          "Occupation-based fluid kinship gave way to birth-based 4 Varnas, Gotra exogamy, 4 Ashramas, and denial of Upanayana to Shudras & women.",
        examTip: "Shudra appears only once in the Rigveda—in the late Purusha Sukta (Mandala X).",
        svgRegion: { type: "rect", x: 65, y: 640, w: 1470, h: 205 },
      },
    ],
  },

  vedicGodsTexts: {
    title: "Vedic Pantheon & Sacred Literature",
    imageSrc: "/images/vedic-gods-texts.jpg",
    imageAlt:
      "Vedic Pantheon of Indra, Agni, Varuna, Later Vedic Trimurti and the 4 Vedas, Brahmanas, Aranyakas & Upanishads",
    hotspots: [
      {
        id: "indra-agni",
        label: "Indra, Agni & Varuna",
        x: 11,
        y: 44,
        badge: "Rig Vedic Deities",
        description:
          "Indra (250 hymns, Purandara), Agni (200 hymns, fire intermediary), and Varuna (guardian of cosmic order Rta) dominated early hymns.",
        examTip: "Mandala IX of the Rigveda is dedicated entirely to Soma.",
        svgRegion: { type: "rect", x: 90, y: 230, w: 660, h: 460 },
      },
      {
        id: "later-gods",
        label: "Later Vedic Trimurti",
        x: 11,
        y: 84,
        badge: "Prajapati • Vishnu • Rudra",
        description:
          "In the Later Vedic period, Prajapati became the supreme creator alongside Vishnu and Rudra, while Pushan protected Shudras & cattle.",
        examTip: "Sacrificial ritualism grew complex, paving the way for Upanishadic philosophy.",
        svgRegion: { type: "rect", x: 90, y: 700, w: 660, h: 128 },
      },
      {
        id: "four-vedas",
        label: "4 Vedas (Samhitas)",
        x: 56,
        y: 36,
        badge: "Shruti Literature",
        description:
          "Rigveda (1028 hymns), Samaveda (musical chants), Yajurveda (sacrificial prose), and Atharvaveda (charms, folk medicine & spells).",
        examTip: "Rig, Sama & Yajur together form the 'Vedatrayi' (Triple Knowledge).",
        svgRegion: { type: "rect", x: 850, y: 225, w: 660, h: 195 },
      },
      {
        id: "upanishads",
        label: "Brahmanas → Upanishads",
        x: 56,
        y: 72,
        badge: "Vedanta Philosophy",
        description:
          "Brahmanas explain rituals, Aranyakas bridge to forest meditation, and Upanishads ('Vedanta') teach Atman–Brahman unity.",
        examTip: "'Satyameva Jayate' comes from the Mundaka Upanishad.",
        svgRegion: { type: "rect", x: 850, y: 480, w: 660, h: 350 },
        svgFlowPath: "M 1180 428 L 1180 480",
      },
    ],
  },

  neolithicRevolution: {
    title: "The Neolithic Revolution (Mehrgarh)",
    imageSrc: "/images/neolithic-revolution.jpg",
    imageAlt:
      "The Neolithic Revolution showing Early Farming, Mud-Brick Granaries at Mehrgarh, and Pottery & Ground Axes",
    hotspots: [
      {
        id: "early-farming",
        label: "Early Farming (c. 7000 BCE)",
        x: 19,
        y: 61,
        badge: "Wheat, Barley & Goat",
        description:
          "Earliest transition to food production in the Indian subcontinent at Mehrgarh (Baluchistan), cultivating wheat & six-row barley.",
        examTip: "Aceramic (pre-pottery) levels at Mehrgarh date back to c. 7000 BCE.",
        svgRegion: { type: "rect", x: 75, y: 190, w: 450, h: 610 },
        svgFlowPath: "M 90 545 L 300 545",
      },
      {
        id: "granaries",
        label: "Mud-Brick Granaries",
        x: 50,
        y: 61,
        badge: "Mehrgarh (Bolan Pass)",
        description:
          "Compartmentalized mud-brick storage houses, earliest cotton evidence in the Old World, and red-ochre burials with lapis lazuli.",
        examTip: "Mehrgarh lies on the Kacchi plain near the Bolan Pass.",
        svgRegion: { type: "rect", x: 560, y: 190, w: 480, h: 610 },
        svgFlowPath: "M 300 545 L 800 545",
      },
      {
        id: "pottery-axes",
        label: "Pottery & Ground Axes",
        x: 81,
        y: 61,
        badge: "c. 4500–2000 BCE",
        description:
          "Shift from handmade to wheel-turned pottery alongside ground and polished stone celts across Kashmir, Belan Valley, and the Deccan.",
        examTip: "Gordon Childe coined the term 'Neolithic Revolution'.",
        svgRegion: { type: "rect", x: 1065, y: 190, w: 465, h: 610 },
        svgFlowPath: "M 800 545 L 1500 545",
      },
    ],
  },

  oldStoneSitesMap: {
    title: "Prehistoric India: Palaeolithic & Mesolithic Sites",
    imageSrc: "/images/old-stone-sites-map.jpg",
    imageAlt:
      "Map of Prehistoric India showing Sohan Valley, Bagor, Belan Valley, Bhimbetka, Adamgarh, Hathnora, Kurnool Caves, and Attirampakkam",
    hotspots: [
      {
        id: "sohan-bagor",
        label: "Sohan Valley & Bagor",
        x: 38,
        y: 41,
        badge: "NW & Rajasthan",
        description:
          "Sohan Valley (Punjab) is famous for Lower Palaeolithic pebble choppers; Bagor (Rajasthan) is India's largest Mesolithic site with early herding.",
        examTip: "Bagor & Adamgarh provide the earliest evidence of animal domestication (c. 5000 BCE).",
        svgRegion: { type: "circle", cx: 615, cy: 365, r: 65 },
      },
      {
        id: "bhimbetka-hathnora",
        label: "Bhimbetka & Hathnora",
        x: 45,
        y: 48,
        badge: "Narmada Basin (MP)",
        description:
          "Bhimbetka rock shelters preserve 500+ Palaeolithic–Mesolithic paintings; Hathnora yielded India's only archaic Homo erectus/sapiens skullcap.",
        examTip: "Hathnora fossil was discovered by Arun Sonakia (1982); Bhimbetka by V.S. Wakankar (1957).",
        svgRegion: { type: "circle", cx: 730, cy: 450, r: 70 },
      },
      {
        id: "belan",
        label: "Belan Valley (UP)",
        x: 54,
        y: 43,
        badge: "All 3 Stone Ages",
        description:
          "Continuous stratigraphic sequence from Lower Palaeolithic through Mesolithic to Neolithic on the northern Vindhyan fringe.",
        examTip: "Chopani Mando in Belan Valley shows Mesolithic-to-Neolithic transition.",
        svgRegion: { type: "circle", cx: 865, cy: 385, r: 60 },
      },
      {
        id: "kurnool-attirampakkam",
        label: "Kurnool & Attirampakkam",
        x: 48,
        y: 77,
        badge: "South India",
        description:
          "Kurnool Caves (AP) yielded Upper Palaeolithic bone tools & ash; Attirampakkam (TN) near Pallavaram is a premier Acheulian handaxe site.",
        examTip: "Robert Bruce Foote found the first Indian handaxe at Pallavaram (1863).",
        svgRegion: { type: "circle", cx: 765, cy: 690, r: 80 },
      },
    ],
  },

  buddhismJainismCauses: {
    title: "6th Century BCE: Causes & Comparison",
    imageSrc: "/images/buddhism-jainism-causes.jpg",
    imageAlt:
      "Causes of Rise of Jainism and Buddhism in 6th Century BCE and Comparison",
    hotspots: [
      {
        id: "iron-plough",
        label: "Iron Plough & Cattle",
        x: 19,
        y: 32,
        badge: "Primary Economic Root",
        description:
          "Wet-rice cultivation in the middle Ganga plains needed bullocks for ploughing, creating conflict with expensive Vedic animal sacrifices.",
        examTip: "R.S. Sharma identifies cattle preservation as the core economic cause.",
        svgRegion: { type: "rect", x: 65, y: 148, w: 470, h: 290 },
      },
      {
        id: "urban-trade",
        label: "Urban Trade & Coins",
        x: 50,
        y: 32,
        badge: "Vaishya Patronage",
        description:
          "Punch-marked coins and urban centers elevated Vaishya 'Setthis', who patronized non-Vedic sanghas.",
        examTip: "Buddhism & Jainism did not condemn money-lending or maritime trade.",
        svgRegion: { type: "rect", x: 565, y: 148, w: 470, h: 290 },
      },
      {
        id: "languages",
        label: "Pali & Prakrit Languages",
        x: 81,
        y: 32,
        badge: "Social Accessibility",
        description:
          "Kshatriya founders preached in vernacular Pali and Ardhamagadhi Prakrit, opening doors to all 4 varnas and women.",
        examTip: "Vedic rituals were restricted to elite Sanskrit.",
        svgRegion: { type: "rect", x: 1065, y: 148, w: 470, h: 290 },
      },
      {
        id: "jain-vs-buddha",
        label: "Jainism vs Buddhism",
        x: 50,
        y: 72,
        badge: "Key Contrast",
        description:
          "Jainism taught extreme Ahimsa and Jiva in all objects; Buddhism taught the Middle Path (Madhyama Pratipada) and Anatta.",
        examTip: "Buddhism spread across Asia; Jainism endured strongly within India.",
        svgRegion: { type: "rect", x: 65, y: 468, w: 1470, h: 378 },
      },
    ],
  },

  jainismTirthankarasCouncils: {
    title: "Jainism: Tirthankaras, Vows & Councils",
    imageSrc: "/images/jainism-tirthankaras-councils.jpg",
    imageAlt:
      "Jainism 24 Tirthankaras, Five Mahavratas, Triratnas, Digambara vs Shvetambara, and 2 Jain Councils",
    hotspots: [
      {
        id: "tirthankaras",
        label: "24 Tirthankaras & Emblems",
        x: 26,
        y: 35,
        badge: "1st • 23rd • 24th",
        description:
          "1st Rishabhanatha (Bull), 23rd Parshvanatha (Serpent, 4 vows), and 24th Vardhamana Mahavira (Lion, added Brahmacharya).",
        examTip: "Rishabhanatha and Arishtanemi are mentioned in the Rigveda.",
        svgRegion: { type: "rect", x: 65, y: 148, w: 710, h: 335 },
      },
      {
        id: "vows-triratnas",
        label: "5 Mahavratas & Triratnas",
        x: 73,
        y: 35,
        badge: "Moksha Path",
        description:
          "Five vows (Ahimsa, Satya, Asteya, Aparigraha, Brahmacharya) paired with Triratnas: Right Faith, Knowledge & Conduct.",
        examTip: "Syadvada & Anekantavada define Jainism's relativistic logic.",
        svgRegion: { type: "rect", x: 825, y: 148, w: 710, h: 335 },
      },
      {
        id: "sects",
        label: "Digambara vs Shvetambara",
        x: 26,
        y: 74,
        badge: "Bhadrabahu vs Sthulabhadra",
        description:
          "During the 12-year Magadha famine, Bhadrabahu led Digambaras south to Shravanabelagola while Sthulabhadra led Shvetambaras.",
        examTip: "Digambaras practice complete nudity; Shvetambaras wear white robes.",
        svgRegion: { type: "rect", x: 65, y: 512, w: 710, h: 335 },
      },
      {
        id: "jain-councils",
        label: "2 Jain Councils & Sallekhana",
        x: 73,
        y: 74,
        badge: "Pataliputra & Valabhi",
        description:
          "1st Council at Pataliputra (~300 BC) compiled 12 Angas; 2nd Council at Valabhi (512 AD) finalized the Shvetambara canon.",
        examTip: "Chandragupta Maurya performed Sallekhana at Shravanabelagola.",
        svgRegion: { type: "rect", x: 825, y: 512, w: 710, h: 335 },
      },
    ],
  },

  buddhaLifeDoctrines: {
    title: "Gautama Buddha: Life & Doctrines",
    imageSrc: "/images/buddha-life-doctrines.jpg",
    imageAlt:
      "Gautama Buddha 4 Great Life Events and Symbols, Four Noble Truths, and Eightfold Path",
    hotspots: [
      {
        id: "birth-nirvana",
        label: "Birth & Enlightenment",
        x: 27,
        y: 31,
        badge: "Lumbini • Bodh Gaya",
        description:
          "Born at Lumbini (563 BC, Lotus & Bull), renounced home at 29 (Horse), and attained Nirvana at 35 beneath the Bodhi Tree at Bodh Gaya.",
        examTip: "Lumbini's Rummindei Pillar by Ashoka confirms Buddha's birthplace.",
        svgRegion: { type: "rect", x: 110, y: 145, w: 660, h: 275 },
        svgFlowPath: "M 140 315 L 615 315",
      },
      {
        id: "sermon-parinirvana",
        label: "First Sermon & Parinirvana",
        x: 73,
        y: 31,
        badge: "Sarnath • Kushinagar",
        description:
          "Delivered first sermon at Sarnath (Dharmachakrapravartana, Wheel) and passed away at Kushinagar in 483 BC (Mahaparinirvana, Stupa).",
        examTip: "Five symbols: Lotus, Horse, Bodhi Tree, Wheel, Stupa.",
        svgRegion: { type: "rect", x: 825, y: 145, w: 675, h: 275 },
        svgFlowPath: "M 615 315 L 1475 315",
      },
      {
        id: "noble-truths",
        label: "Four Noble Truths",
        x: 26,
        y: 72,
        badge: "Arya Satyas",
        description:
          "Life is suffering (Dukkha), desire (Tanha) is its cause, ending desire brings Nirvana, and the Eightfold Path is the way.",
        examTip: "Buddhism's Triratna = Buddha, Dhamma, Sangha.",
        svgRegion: { type: "rect", x: 65, y: 450, w: 710, h: 398 },
      },
      {
        id: "eightfold-path",
        label: "Eightfold & Middle Path",
        x: 73,
        y: 72,
        badge: "Ashtangika Marga",
        description:
          "Eight ethical & meditative practices guiding laypeople and monks along the Middle Path between luxury and self-torture.",
        examTip: "Pratityasamutpada = Doctrine of Dependent Origination.",
        svgRegion: { type: "rect", x: 825, y: 450, w: 710, h: 398 },
      },
    ],
  },

  buddhistCouncilsSitesMap: {
    title: "Four Buddhist Councils & Sacred Sites",
    imageSrc: "/images/buddhist-councils-sites-map.jpg",
    imageAlt:
      "Map of Sacred Buddhist and Jain Sites and Chronology of the Four Buddhist Councils",
    hotspots: [
      {
        id: "sacred-map",
        label: "Sacred Sites Map",
        x: 29,
        y: 52,
        badge: "Lumbini to Shravanabelagola",
        description:
          "Core Buddhist heartland in Bihar–UP (Lumbini, Bodh Gaya, Sarnath, Kushinagar, Rajgriha, Vaishali, Pataliputra) plus Valabhi & Shravanabelagola.",
        examTip: "All first 3 Buddhist Councils were held in Bihar (Magadha).",
        svgRegion: { type: "rect", x: 100, y: 155, w: 690, h: 650 },
      },
      {
        id: "council-1-2",
        label: "1st & 2nd Councils",
        x: 73,
        y: 35,
        badge: "483 BC & 383 BC",
        description:
          "1st at Rajgriha (Ajatashatru, Mahakassapa) compiled Sutta & Vinaya Pitakas; 2nd at Vaishali (Kalasoka, Sabakami) saw the first schism.",
        examTip: "Ananda recited Sutta Pitaka; Upali recited Vinaya Pitaka.",
        svgRegion: { type: "rect", x: 820, y: 152, w: 715, h: 332 },
      },
      {
        id: "council-3-4",
        label: "3rd & 4th Councils",
        x: 73,
        y: 74,
        badge: "250 BC & 72 AD",
        description:
          "3rd at Pataliputra (Ashoka, Moggaliputta Tissa) added Abhidhamma Pitaka; 4th in Kashmir (Kanishka, Vasumitra) formalized Hinayana vs Mahayana.",
        examTip: "Ashvaghosha (author of Buddhacharita) was Vice-President of the 4th Council.",
        svgRegion: { type: "rect", x: 820, y: 504, w: 715, h: 332 },
      },
    ],
  },

  mauryanRulersSources: {
    title: "Mauryan Rulers & Literary Sources",
    imageSrc: "/images/mauryan-rulers-sources.jpg",
    imageAlt:
      "Mauryan Dynasty Timeline (322-185 BC), Kautilya's Arthashastra Saptanga Theory, and Megasthenes' Indica",
    hotspots: [
      {
        id: "dynasty-timeline",
        label: "322–185 BC Timeline",
        x: 50,
        y: 30,
        badge: "Chandragupta → Ashoka",
        description:
          "Chandragupta (322–298 BC) overthrew the Nandas & defeated Seleucus (305 BC); Bindusara expanded south; Ashoka (269–232 BC) championed Dhamma.",
        examTip: "Pushyamitra Shunga assassinated last Mauryan ruler Brihadratha in 185 BC.",
        svgRegion: { type: "rect", x: 75, y: 170, w: 1450, h: 205 },
        svgFlowPath: "M 110 295 L 1485 295",
      },
      {
        id: "arthashastra",
        label: "Kautilya's Arthashastra",
        x: 26,
        y: 70,
        badge: "Saptanga (15 Books)",
        description:
          "Formulated the 7 limbs of state (Swami, Amatya, Janapada, Durga, Kosha, Danda, Mitra); rediscovered by R. Shamasastry in 1905.",
        examTip: "Vishakhadatta's Sanskrit drama 'Mudrarakshasa' narrates Chandragupta's rise.",
        svgRegion: { type: "rect", x: 65, y: 400, w: 710, h: 448 },
      },
      {
        id: "indica",
        label: "Megasthenes' Indica",
        x: 73,
        y: 70,
        badge: "Pataliputra Admin",
        description:
          "Greek envoy of Seleucus described Pataliputra's 6 municipal committees (30 members) and 6 military boards (30 members).",
        examTip: "William Jones identified Greek 'Sandrocottus' as Chandragupta Maurya.",
        svgRegion: { type: "rect", x: 825, y: 400, w: 710, h: 448 },
      },
    ],
  },

  mauryanEmpireMap: {
    title: "Mauryan Empire & Ashokan Edicts Map",
    imageSrc: "/images/mauryan-empire-map.jpg",
    imageAlt:
      "Map of the Mauryan Empire, Four Scripts of Ashokan Inscriptions, 5 Provinces, and Bengal Link",
    hotspots: [
      {
        id: "edict-map",
        label: "Ashokan Edicts Map",
        x: 28,
        y: 55,
        badge: "Afghanistan to Karnataka",
        description:
          "Real-coastline map showing Kandahar, Shahbazgarhi, Topra, Pataliputra, Sarnath, Mahasthangarh (Bengal), Girnar, Dhauli, and Maski.",
        examTip: "Cholas & Pandyas in the deep south were independent friendly neighbors (RE II).",
        svgRegion: { type: "rect", x: 65, y: 148, w: 720, h: 700 },
      },
      {
        id: "four-scripts",
        label: "4 Inscription Scripts",
        x: 73,
        y: 28,
        badge: "James Prinsep (1837)",
        description:
          "Brahmi (left-to-right) across India, Kharoshthi (right-to-left) at Shahbazgarhi/Mansehra, and Greek & Aramaic at Kandahar.",
        examTip: "James Prinsep deciphered Brahmi in 1837 at the Calcutta Mint.",
        svgRegion: { type: "rect", x: 820, y: 148, w: 715, h: 215 },
      },
      {
        id: "provinces",
        label: "5 Provinces & Bengal Link",
        x: 73,
        y: 68,
        badge: "Taxila • Pataliputra • Tosali",
        description:
          "Five provinces governed by Kumaras, plus Mahasthangarh (Bogra)—the earliest Brahmi inscription of Bengal.",
        examTip: "Maski, Gujarra, Nittur & Udegolam (M-G-N-U) explicitly name 'Ashoka'.",
        svgRegion: { type: "rect", x: 820, y: 388, w: 715, h: 460 },
      },
    ],
  },

  ashokanEdictsDhamma: {
    title: "Ashokan Edicts & Policy of Dhamma",
    imageSrc: "/images/ashokan-edicts-dhamma.jpg",
    imageAlt:
      "Kalinga War 261 BC, Major Rock Edicts, Minor Rock Edicts, and Pillar Edicts",
    hotspots: [
      {
        id: "kalinga-dhamma",
        label: "Kalinga War & Dhamma",
        x: 26,
        y: 35,
        badge: "261 BC (RE XIII)",
        description:
          "After 100,000 slain in Kalinga (8th year), Ashoka shifted from Bherighosha to Dhammaghosha and appointed Dhamma-Mahamatras (13th year).",
        examTip: "Dhauli & Jaugada Separate Edicts: 'All men are my children'.",
        svgRegion: { type: "rect", x: 65, y: 148, w: 710, h: 335 },
      },
      {
        id: "major-re",
        label: "14 Major Rock Edicts",
        x: 73,
        y: 35,
        badge: "RE I, II, VII, XII, XIII",
        description:
          "RE I bans animal sacrifice; RE II covers medical care & southern kingdoms; RE VII/XII preach tolerance; RE XIII records Kalinga & 5 Greek kings.",
        examTip: "RE XIII is the longest Major Rock Edict.",
        svgRegion: { type: "rect", x: 825, y: 148, w: 710, h: 335 },
      },
      {
        id: "minor-pillar",
        label: "Minor & Pillar Edicts",
        x: 50,
        y: 74,
        badge: "Maski • Rummindei",
        description:
          "M-G-N-U edicts name 'Ashoka'; Bhabru affirms faith in Triratna; Rummindei Pillar reduces Lumbini's Bhaga tax to 1/8th.",
        examTip: "Allahabad-Kosam Pillar bears Queen Karuvaki's edict + Samudragupta's Prayag Prashasti.",
        svgRegion: { type: "rect", x: 65, y: 512, w: 1470, h: 335 },
      },
    ],
  },

  mauryanAdminArt: {
    title: "Mauryan Administration & Art",
    imageSrc: "/images/mauryan-admin-art.jpg",
    imageAlt:
      "Mauryan Centralized Administration, Adhyakshas, Famine Granaries, Chunar Pillars & Barabar Caves",
    hotspots: [
      {
        id: "admin-economy",
        label: "Adhyakshas & Famine Relief",
        x: 26,
        y: 52,
        badge: "Sita • Karshapana",
        description:
          "Samaharta (collector), Sannidhata (treasurer), Sitadhyaksha (crown lands), and Sohgaura/Mahasthangarh famine granaries.",
        examTip: "Standard Mauryan land tax (Bhaga) was 1/6th; silver coins = Pana/Karshapana.",
        svgRegion: { type: "rect", x: 65, y: 148, w: 710, h: 700 },
      },
      {
        id: "mauryan-art",
        label: "Chunar Pillars & Barabar Caves",
        x: 73,
        y: 52,
        badge: "Mauryan Polish",
        description:
          "Monolithic Chunar sandstone pillars (Sarnath 4-Lion Capital), Barabar caves donated to Ajivikas, and Didarganj Yakshi.",
        examTip: "Lomash Rishi Cave (Barabar) features the earliest rock-cut chaitya arch.",
        svgRegion: { type: "rect", x: 825, y: 148, w: 710, h: 700 },
      },
    ],
  },

  guptaRulersTimeline: {
    title: "Gupta Rulers (319–550 AD)",
    imageSrc: "/images/gupta-rulers-timeline.jpg",
    imageAlt:
      "Gupta Dynasty Timeline from Chandragupta I to Skandagupta, Samudragupta & Fa-Hien",
    hotspots: [
      {
        id: "dynasty-line",
        label: "319–550 AD Timeline",
        x: 50,
        y: 28,
        badge: "5 Major Emperors",
        description:
          "Chandragupta I (319 AD Era) → Samudragupta (335–375) → Chandragupta II (375–415) → Kumaragupta I (Nalanda) → Skandagupta (Hunas).",
        examTip: "Sri Gupta founded the dynasty; Vishnugupta was the last ruler (~550 AD).",
        svgRegion: { type: "rect", x: 65, y: 135, w: 1470, h: 210 },
        svgFlowPath: "M 90 255 L 1500 255",
      },
      {
        id: "samudra-chandra2",
        label: "Samudragupta & Vikramaditya",
        x: 26,
        y: 70,
        badge: "Navaratnas & Mehrauli",
        description:
          "Samudragupta issued Veena coins; Chandragupta II defeated Shakas, made Ujjain 2nd capital, and erected the rustless Mehrauli Iron Pillar.",
        examTip: "Licchavi alliance (Kumaradevi) is depicted on Chandragupta I's gold coins.",
        svgRegion: { type: "rect", x: 55, y: 375, w: 725, h: 485 },
      },
      {
        id: "fahien-hunas",
        label: "Fa-Hien & Huna Invasions",
        x: 73,
        y: 70,
        badge: "399–414 AD • Hunas",
        description:
          "Fa-Hien wrote Fo-Kwo-Ki praising peaceful rule and noting cowrie shells; Skandagupta repelled Hunas (Bhitari Pillar) before Toramana & Mihirakula.",
        examTip: "Fa-Hien never mentioned Chandragupta II by name.",
        svgRegion: { type: "rect", x: 820, y: 375, w: 725, h: 485 },
      },
    ],
  },

  guptaEmpireMap: {
    title: "Gupta Empire & Key Sites",
    imageSrc: "/images/gupta-empire-map.jpg",
    imageAlt:
      "Map of the Gupta Empire, Samudragupta's 3-Zone Policy, and Bengal Copper Plates",
    hotspots: [
      {
        id: "gupta-map",
        label: "Core Empire & Sites",
        x: 27,
        y: 54,
        badge: "Prayag to Damodarpur",
        description:
          "Real-coastline map showing Mehrauli, Prayag, Deogarh, Eran, Ujjain, Nalanda, Pataliputra, Damodarpur (Bengal), and Ajanta.",
        examTip: "Prayag Prashasti by Harishena is on Ashoka's Allahabad Pillar.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "three-zones",
        label: "Samudragupta's 3 Zones",
        x: 73,
        y: 26,
        badge: "Digvijaya vs Grahana-Moksha",
        description:
          "Uprooted 9 Aryavarta kings directly; captured & freed 12 Dakshinapatha rulers; received tributes from Samatata & Kamarupa.",
        examTip: "V.A. Smith called Samudragupta the 'Napoleon of India'.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 730, h: 245 },
      },
      {
        id: "bengal-inscriptions",
        label: "Bengal & Inscriptions",
        x: 73,
        y: 68,
        badge: "Pundravardhana Bhukti",
        description:
          "North Bengal formed Pundravardhana Bhukti (Damodarpur & Paharpur plates); Eran (510 AD) records first Sati.",
        examTip: "Junagadh Rock carries Ashoka, Rudradaman I, and Skandagupta.",
        svgRegion: { type: "rect", x: 815, y: 382, w: 730, h: 478 },
      },
    ],
  },

  guptaAdminSociety: {
    title: "Gupta Admin, Coins & Society",
    imageSrc: "/images/gupta-admin-society.jpg",
    imageAlt:
      "Gupta Decentralized Bhukti-Vishaya-Grama Hierarchy, Dinaras, and Social Changes",
    hotspots: [
      {
        id: "bhukti-hierarchy",
        label: "Bhukti → Vishaya → Grama",
        x: 26,
        y: 48,
        badge: "Decentralized Rule",
        description:
          "Provinces (Bhukti, Uparika) → Districts (Vishaya, Vishayapati) → Vithi → Village (Gramika), with elite Kumaramatyas & feudal Samantas.",
        examTip: "Gold coins = Dinaras; Silver coins = Rupakas.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "society-religion",
        label: "Kayasthas, Sati & Puranas",
        x: 73,
        y: 48,
        badge: "Eran 510 AD",
        description:
          "Rise of Kayastha scribes for land grants, first Sati record at Eran (510 AD), Bhagavatism, and final compilation of Ramayana, Mahabharata & Puranas.",
        examTip: "Chandalas were segregated outside towns (noted by Fa-Hien).",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 745 },
      },
    ],
  },

  guptaGoldenAgeCulture: {
    title: "Golden Age: Science, Lit & Art",
    imageSrc: "/images/gupta-golden-age-culture.jpg",
    imageAlt:
      "Gupta Golden Age Achievements in Science (Aryabhata), Sanskrit Literature (Kalidasa), and Nagara Temple Art (Deogarh)",
    hotspots: [
      {
        id: "science-math",
        label: "Science & Mathematics",
        x: 26,
        y: 32,
        badge: "Aryabhata • Varahamihira",
        description:
          "Aryabhata (Aryabhatiya, 499 AD) explained eclipses, Earth's rotation, π ≈ 3.1416, and zero/decimal system; Brahmagupta formalized zero rules.",
        examTip: "Vagbhata authored Ashtanga Hridaya on Ayurveda.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 360 },
      },
      {
        id: "literature",
        label: "Sanskrit Literature",
        x: 73,
        y: 32,
        badge: "Kalidasa • Shudraka",
        description:
          "Kalidasa (Abhijnanashakuntalam, Meghaduta), Shudraka (Mrichchhakatika), Vishakhadatta (Mudrarakshasa), and Amarasimha (Amarakosha).",
        examTip: "Mrichchhakatika ('Little Clay Cart') depicts urban life.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 360 },
      },
      {
        id: "temple-art",
        label: "Nagara Temples & Ajanta",
        x: 50,
        y: 74,
        badge: "Deogarh & Bhitargaon",
        description:
          "Dashavatara Temple at Deogarh introduced the stone Nagara Shikhara; Bhitargaon is the oldest brick temple; Ajanta Caves 16, 17, 19.",
        examTip: "Udayagiri Caves (Vidisha) feature the famous Varaha (Boar) relief.",
        svgRegion: { type: "rect", x: 55, y: 500, w: 1490, h: 360 },
      },
    ],
  },

  sultanateDynastiesTimeline: {
    title: "Delhi Sultanate: 5 Dynasties",
    imageSrc: "/images/sultanate-dynasties-timeline.jpg",
    imageAlt:
      "Delhi Sultanate Five Dynasties Timeline (1206-1526 AD): Slave, Khilji, Tughlaq, Sayyid, and Lodi",
    hotspots: [
      {
        id: "five-dynasties",
        label: "1206–1526 AD Timeline",
        x: 50,
        y: 28,
        badge: "S-K-T-S-L",
        description:
          "Slave (1206–90) → Khilji (1290–1320, shortest 30 yrs) → Tughlaq (1320–1414, longest 94 yrs) → Sayyid (1414–51) → Lodi (1451–1526).",
        examTip: "Babur defeated Ibrahim Lodi at the First Battle of Panipat (1526).",
        svgRegion: { type: "rect", x: 65, y: 135, w: 1470, h: 210 },
        svgFlowPath: "M 90 255 L 1500 255",
      },
      {
        id: "slave-dynasty",
        label: "Slave / Mamluk Dynasty",
        x: 26,
        y: 70,
        badge: "Aibak • Iltutmish • Balban",
        description:
          "Aibak ('Lakh Baksh') began Qutub Minar; Iltutmish introduced Iqta, Tanka/Jital & Chahalgani; Razia was the only woman Sultan; Balban enforced Sijda & Paibos.",
        examTip: "Balban created Diwan-i-Arz and called the Sultan 'Zil-i-Ilahi'.",
        svgRegion: { type: "rect", x: 55, y: 375, w: 725, h: 485 },
      },
      {
        id: "sayyid-lodi",
        label: "Sayyids, Lodis & Panipat",
        x: 73,
        y: 70,
        badge: "Agra 1504 • Panipat 1526",
        description:
          "After Timur's 1398 sack, Khizr Khan founded Sayyid rule; Bahlul Lodi began Afghan rule; Sikandar Lodi founded Agra (1504) & Gaz-i-Sikandari.",
        examTip: "Babur used artillery and Tulughma tactics at Panipat (April 21, 1526).",
        svgRegion: { type: "rect", x: 820, y: 375, w: 725, h: 485 },
      },
    ],
  },

  alauddinTughlaqReforms: {
    title: "Khilji & Tughlaq Reforms",
    imageSrc: "/images/alauddin-tughlaq-reforms.jpg",
    imageAlt:
      "Alauddin Khilji Market & Military Reforms vs Muhammad bin Tughlaq & Firoz Shah Tughlaq",
    hotspots: [
      {
        id: "alauddin",
        label: "Alauddin Khilji Reforms",
        x: 26,
        y: 50,
        badge: "Market • Dagh & Chehra",
        description:
          "Regulated 3 Delhi markets (Shahna-i-Mandi, Diwan-i-Riyasat), measured land (Biswa) for 50% Kharaj, paid cash salaries, and introduced Dagh & Chehra.",
        examTip: "Malik Kafur led Deccan campaigns to Devagiri, Warangal & Madurai.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "tughlaqs",
        label: "Tughlaq Experiments & Welfare",
        x: 73,
        y: 50,
        badge: "MBT & Firoz Shah",
        description:
          "Muhammad bin Tughlaq's 5 moves (Doab tax, Daulatabad, Token currency) + Ibn Battuta; Firoz Shah built canals, Diwan-i-Khairat & taxed Brahmanas with Jizya.",
        examTip: "Firoz Shah brought Ashokan pillars from Topra & Meerut to Delhi.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 745 },
      },
    ],
  },

  sultanateEmpireBengalMap: {
    title: "Sultanate & Bengal Map",
    imageSrc: "/images/sultanate-empire-bengal-map.jpg",
    imageAlt:
      "Map of Delhi Sultanate Centers and Independent Bengal Sultanate (Gaur & Pandua)",
    hotspots: [
      {
        id: "sultanate-map",
        label: "Empire & Deccan Sites",
        x: 27,
        y: 54,
        badge: "Panipat to Madurai",
        description:
          "Real-coastline map showing Panipat, Delhi, Agra, Ajmer, Gaur & Pandua (Bengal), Daulatabad, Warangal, and Madurai.",
        examTip: "Daulatabad (Devagiri) was Muhammad bin Tughlaq's temporary capital.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "bengal-sultanate",
        label: "Independent Bengal Sultanate",
        x: 73,
        y: 30,
        badge: "Ilyas Shah & Husain Shah",
        description:
          "Ilyas Shah (1342) united Bengal; Sikandar Shah built Pandua's Adina Mosque; Alauddin Husain Shah ('Akbar of Bengal') patronized Sri Chaitanya.",
        examTip: "Bengal was nicknamed 'Bulghakpur' (City of Rebellions) by Delhi.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 730, h: 340 },
      },
      {
        id: "key-centers",
        label: "Key Centers & Campaigns",
        x: 73,
        y: 72,
        badge: "Delhi • Agra • Gaur",
        description:
          "Delhi's 7 cities (Qutub, Siri, Tughlaqabad, Kotla), Sikandar Lodi's Agra (1504), and Gaur–Pandua terracotta-brick monuments.",
        examTip: "Adina Mosque (1375) at Pandua was the largest mosque of medieval India.",
        svgRegion: { type: "rect", x: 815, y: 480, w: 730, h: 380 },
      },
    ],
  },

  sultanateAdminArchitecture: {
    title: "Admin, Taxes & Architecture",
    imageSrc: "/images/sultanate-admin-architecture.jpg",
    imageAlt:
      "Four Central Diwans, Taxes, Provincial Hierarchy, and Indo-Islamic Architecture",
    hotspots: [
      {
        id: "diwans-taxes",
        label: "4 Central Diwans & Taxes",
        x: 26,
        y: 50,
        badge: "W-A-I-R • 4 Taxes",
        description:
          "Diwan-i-Wizarat (Finance), Arz (Military), Insha (Correspondence), Risalat (Foreign); taxes: Kharaj, Khams, Zakat, Jizya.",
        examTip: "Provincial hierarchy: Iqta (Muqti) → Shiq (Shiqdar) → Pargana (Amil).",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "architecture",
        label: "Indo-Islamic Architecture",
        x: 73,
        y: 50,
        badge: "True Arch & Double Dome",
        description:
          "Alai Darwaza (1311) introduced true arch & dome; Tughlaqs used battered walls; Lodis introduced the Double Dome; Amir Khusrau enriched music & literature.",
        examTip: "Amir Khusrau ('Tuti-i-Hind') is credited with Sitar, Tabla & Qawwali.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 745 },
      },
    ],
  },

  revolt1857Causes: {
    title: "Revolt of 1857: Causes & Timeline",
    imageSrc: "/images/revolt-1857-causes.jpg",
    imageAlt:
      "Revolt of 1857 Timeline and Political, Economic, Military & Enfield Cartridge Causes",
    hotspots: [
      {
        id: "revolt-timeline",
        label: "1857–1858 Timeline",
        x: 50,
        y: 26,
        badge: "Mar 29, 1857 → Nov 1, 1858",
        description:
          "Mangal Pandey at Barrackpore (Mar 29) → Meerut outbreak (May 10) → Rani Lakshmibai falls (June 1858) → Queen's Proclamation (Nov 1, 1858).",
        examTip: "Lord Canning was Governor-General in 1857 and first Viceroy in 1858.",
        svgRegion: { type: "rect", x: 65, y: 120, w: 1470, h: 195 },
        svgFlowPath: "M 90 240 L 1500 240",
      },
      {
        id: "doctrine-lapse",
        label: "Doctrine of Lapse & Causes",
        x: 26,
        y: 52,
        badge: "Satara 1848 • Awadh 1856",
        description:
          "Dalhousie annexed Satara (1848), Jhansi (1853), Nagpur (1854) via Lapse, and Awadh (1856) for misgovernance, alienating 75,000 Awadh sepoys.",
        examTip: "Satara was FIRST under Lapse; Awadh was annexed for maladministration.",
        svgRegion: { type: "rect", x: 55, y: 345, w: 725, h: 515 },
      },
      {
        id: "enfield-spark",
        label: "Enfield P-53 Spark",
        x: 73,
        y: 72,
        badge: "Immediate Trigger",
        description:
          "Cartridges rumored to be greased with beef and pig fat had to be bitten before loading, uniting Hindu and Muslim sepoys in rebellion.",
        examTip: "General Service Enlistment Act (1856) also mandated overseas service.",
        svgRegion: { type: "rect", x: 820, y: 615, w: 725, h: 245 },
      },
    ],
  },

  revolt1857CentersMap: {
    title: "Centers, Leaders & Suppressors",
    imageSrc: "/images/revolt-1857-centers-map.jpg",
    imageAlt:
      "Map of Revolt of 1857 Centers, Indian Leaders, British Suppressors, and Bengal's Response",
    hotspots: [
      {
        id: "centers-map",
        label: "1857 Centers Map",
        x: 27,
        y: 54,
        badge: "Delhi to Barrackpore",
        description:
          "Real-coastline map showing Delhi, Meerut, Bareilly, Lucknow, Kanpur, Jhansi, Allahabad, Arrah (Bihar), and Barrackpore (Bengal).",
        examTip: "The revolt remained largely confined to North and Central India.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "leaders-suppressors",
        label: "Leaders & Suppressors",
        x: 73,
        y: 38,
        badge: "High-Yield Pairs",
        description:
          "Delhi (Bakht Khan / Nicholson), Kanpur (Nana Saheb / Campbell), Lucknow (Hazrat Mahal / Campbell), Jhansi (Lakshmibai / Hugh Rose), Arrah (Kunwar Singh).",
        examTip: "Sir Hugh Rose called Rani Lakshmibai 'the only man among the mutineers'.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 730, h: 475 },
      },
      {
        id: "bengal-response",
        label: "Bengal's Response",
        x: 73,
        y: 78,
        badge: "Hindoo Patriot",
        description:
          "While sepoys revolted at Barrackpore & Chittagong, the Western-educated bhadralok stayed aloof; Harish Chandra Mukherjee backed peasants & rebels.",
        examTip: "Harish Chandra Mukherjee edited the 'Hindoo Patriot'.",
        svgRegion: { type: "rect", x: 815, y: 615, w: 730, h: 245 },
      },
    ],
  },

  revolt1857NatureFailure: {
    title: "Nature & Causes of Failure",
    imageSrc: "/images/revolt-1857-nature-failure.jpg",
    imageAlt:
      "Historiography of 1857 (Savarkar, R.C. Majumdar, S.N. Sen) and Causes of Failure",
    hotspots: [
      {
        id: "historiography",
        label: "Historians' Views",
        x: 26,
        y: 50,
        badge: "Savarkar • Majumdar • Sen",
        description:
          "Savarkar called it 'Indian War of Independence'; R.C. Majumdar said 'neither first, nor national...'; S.N. Sen & Disraeli/Marx offered key perspectives.",
        examTip: "S.N. Sen authored 'Eighteen Fifty-Seven' as official historian.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "failure-causes",
        label: "4 Reasons for Failure",
        x: 73,
        y: 50,
        badge: "Telegraph & Princes",
        description:
          "Limited geographical spread, active princely support for British (Scindia, Holkar, Nizam), inferior arms, and the British electric telegraph.",
        examTip: "Lord Canning called loyal princes 'breakwaters in the storm'.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 745 },
      },
    ],
  },

  revolt1857Act1858: {
    title: "Consequences & GOI Act 1858",
    imageSrc: "/images/revolt-1857-act-1858.jpg",
    imageAlt:
      "Government of India Act 1858, Queen Victoria's Proclamation at Allahabad, and Peel Commission",
    hotspots: [
      {
        id: "crown-rule",
        label: "Company → Crown (1858)",
        x: 26,
        y: 32,
        badge: "Lord Canning 1st Viceroy",
        description:
          "Abolished East India Company; created Secretary of State for India (Lord Stanley) + 15-member Council; Governor-General became Viceroy.",
        examTip: "GOI Act 1858 was called the 'Act for the Better Government of India'.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 360 },
      },
      {
        id: "proclamation",
        label: "Queen's Proclamation",
        x: 73,
        y: 32,
        badge: "Allahabad (Nov 1, 1858)",
        description:
          "Read by Lord Canning at Allahabad: abolished Doctrine of Lapse, assured princely rights, and promised religious non-interference.",
        examTip: "Known as the 'Magna Carta of Indian Liberties' in British India.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 360 },
      },
      {
        id: "peel-commission",
        label: "Peel Commission & Army",
        x: 50,
        y: 74,
        badge: "1:2 Ratio • Divide & Rule",
        description:
          "Raised European troop ratio (1:2 in Bengal, 1:3 in Madras/Bombay), kept artillery European-only, and favored 'martial' castes.",
        examTip: "Peel Commission reorganized the Indian Army after 1857.",
        svgRegion: { type: "rect", x: 55, y: 500, w: 1490, h: 360 },
      },
    ],
  },

  mahajanapadasMap: {
    title: "16 Mahajanapadas (6th c. BCE)",
    imageSrc: "/images/mahajanapadas-map.jpg",
    imageAlt:
      "Map of 16 Mahajanapadas, 4 Rival Monarchies, and Republican Ganasanghas",
    hotspots: [
      {
        id: "mahaj-map",
        label: "16 Mahajanapadas Map",
        x: 27,
        y: 54,
        badge: "Gandhara to Assaka",
        description:
          "Real-coastline map showing Gandhara, Kosala, Vajji, Magadha, Anga, Vatsa, Avanti, and Assaka (Godavari).",
        examTip: "Listed in Buddhist Anguttara Nikaya & Jain Bhagavati Sutra.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "monarchies-republics",
        label: "Monarchies vs Republics",
        x: 73,
        y: 48,
        badge: "M-K-V-A • Vajji & Malla",
        description:
          "4 Great Monarchies (Magadha, Kosala, Vatsa, Avanti) vs oligarchic Ganasanghas (Vajji of Vaishali, Malla of Kushinagara).",
        examTip: "Assaka (Potana) was the only Mahajanapada in South India.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 730, h: 745 },
      },
    ],
  },

  magadhaDynastiesRise: {
    title: "Rise of Magadha (544–321 BC)",
    imageSrc: "/images/magadha-dynasties-rise.jpg",
    imageAlt:
      "Haryanka, Shishunaga, and Nanda Dynasties and Causes of Magadha's Success",
    hotspots: [
      {
        id: "hsn-timeline",
        label: "Haryanka → Shishunaga → Nanda",
        x: 50,
        y: 26,
        badge: "544–321 BC",
        description:
          "Bimbisara & Ajatashatru (Haryanka) → Shishunaga (defeated Avanti) → Mahapadma & Dhana Nanda.",
        examTip: "Udayin founded Pataliputra at the Ganga–Son confluence.",
        svgRegion: { type: "rect", x: 75, y: 120, w: 1450, h: 215 },
        svgFlowPath: "M 110 245 L 1485 245",
      },
      {
        id: "rulers-success",
        label: "Rulers & Causes of Success",
        x: 50,
        y: 68,
        badge: "Iron • Elephants • Jaladurga",
        description:
          "South Bihar iron ore, forest war elephants, hill-ringed Rajgriha, and river-girt Pataliputra ('Jaladurga').",
        examTip: "Mahapadma Nanda ('Ekrat') conquered Kalinga.",
        svgRegion: { type: "rect", x: 55, y: 365, w: 1490, h: 495 },
      },
    ],
  },

  alexanderIranianInvasions: {
    title: "Iranian & Alexander's Invasions",
    imageSrc: "/images/alexander-iranian-invasions.jpg",
    imageAlt:
      "Darius I Iranian Invasion (516 BC) and Alexander's Invasion & Battle of Hydaspes (326 BC)",
    hotspots: [
      {
        id: "iranian-516",
        label: "Iranian Invasion (516 BC)",
        x: 26,
        y: 50,
        badge: "Darius I • Kharoshthi",
        description:
          "Achaemenid Darius I annexed Gandhara/Punjab as 20th Satrapy, introducing right-to-left Kharoshthi script.",
        examTip: "Influenced Ashoka's bell capitals & stone edicts.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "alexander-326",
        label: "Alexander (326 BC)",
        x: 73,
        y: 50,
        badge: "Hydaspes • Beas",
        description:
          "Defeated Porus at Hydaspes (Jhelum); troops refused to cross Beas (Hyphasis) fearing the Nanda army.",
        examTip: "326 BC provides the firm chronological anchor for Ancient Indian history.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 745 },
      },
    ],
  },

  ancientSourcesArchCoins: {
    title: "Archaeology, Coins & Epigraphy",
    imageSrc: "/images/ancient-sources-archaeology-coins.jpg",
    imageAlt:
      "Material Remains & C14 Dating, Numismatics (Coins), and Epigraphy (Inscriptions)",
    hotspots: [
      {
        id: "material-c14",
        label: "Material Remains & C14",
        x: 19,
        y: 50,
        badge: "Half-Life 5,568 yrs",
        description:
          "Vertical vs horizontal excavation, pollen analysis (7000–6000 BC), and Radiocarbon C14 dating up to 70,000 years.",
        examTip: "Proto-history = Harappa (writing exists, undeciphered).",
        svgRegion: { type: "rect", x: 55, y: 115, w: 475, h: 745 },
      },
      {
        id: "numismatics",
        label: "Numismatics (Coins)",
        x: 50,
        y: 50,
        badge: "Punch-Marked → Dinaras",
        description:
          "Punch-marked symbols → Indo-Greek portraits/names → Kushana pure gold → Gupta maximum gold Dinaras.",
        examTip: "Post-Gupta paucity of coins & cowrie shells indicate trade decline.",
        svgRegion: { type: "rect", x: 562, y: 115, w: 475, h: 745 },
      },
      {
        id: "epigraphy",
        label: "Epigraphy & Palaeography",
        x: 81,
        y: 50,
        badge: "Prinsep 1837",
        description:
          "James Prinsep deciphered Ashokan Brahmi (1837); Rudradaman's Junagadh (150 AD) is the first chaste Sanskrit epigraph.",
        examTip: "Epigraphy = study of inscriptions; Palaeography = study of old scripts.",
        svgRegion: { type: "rect", x: 1070, y: 115, w: 475, h: 745 },
      },
    ],
  },

  ancientLitForeignAccounts: {
    title: "Literary & Foreign Sources",
    imageSrc: "/images/ancient-literature-foreign-accounts.jpg",
    imageAlt:
      "Indigenous Literature (Vedangas, Sangam, Rajatarangini, Ramacharita) and Foreign Accounts",
    hotspots: [
      {
        id: "indigenous-lit",
        label: "Indigenous Literature",
        x: 26,
        y: 50,
        badge: "Vedas • Sangam • Charitas",
        description:
          "6 Vedangas, Mahabharata (100k verses), Panini, Sangam Tamil, Banabhatta's Harshacharita, Sandhyakara Nandi's Ramacharita, and Kalhana's Rajatarangini.",
        examTip: "Ramacharita (12th c.) covers Bengal's Kaivarta peasant revolt.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "foreign-accounts",
        label: "Foreign Accounts",
        x: 73,
        y: 50,
        badge: "Greek • Roman • Chinese",
        description:
          "Megasthenes (Indica), Periplus (80–115 AD), Ptolemy (150 AD), Pliny's Naturalis Historia, Fa-Hien (5th c.) & Hiuen Tsang (7th c.).",
        examTip: "Greek 'Sandrocottus' = Chandragupta Maurya (322 BC anchor).",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 745 },
      },
    ],
  },

  indianLinguisticFamiliesMap: {
    title: "India's 4 Language Families",
    imageSrc: "/images/indian-linguistic-families-map.jpg",
    imageAlt:
      "Map of India's 4 Language Families: Austro-Asiatic, Tibeto-Burman, Dravidian, and Indo-Aryan",
    hotspots: [
      {
        id: "lang-map",
        label: "Language Distribution Map",
        x: 27,
        y: 54,
        badge: "4 Families",
        description:
          "Real-coastline map showing Indo-Aryan, Austro-Asiatic (Munda/Santhali), Tibeto-Burman (NE/Darjeeling), Dravidian (South), and Brahui (Baluchistan).",
        examTip: "West Bengal hosts 3 language families: Indo-Aryan, Austro-Asiatic & Tibeto-Burman.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "lang-details",
        label: "Grierson's Survey",
        x: 73,
        y: 50,
        badge: "180 Languages • 550 Dialects",
        description:
          "Austro-Asiatic (oldest in India) → Tibeto-Burman (116 dialects) → Dravidian (20+ languages) → Indo-Aryan (500 languages).",
        examTip: "Brahui in Baluchistan is the oldest surviving northern Dravidian speech.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 730, h: 745 },
      },
    ],
  },

  postMauryanCentralAsians: {
    title: "Post-Mauryan Invaders & Art",
    imageSrc: "/images/post-mauryan-central-asians.jpg",
    imageAlt:
      "Indo-Greeks (Menander), Shakas (Rudradaman I), Kushanas (Kanishka 78 AD), and Gandhara-Mathura-Amaravati Art",
    hotspots: [
      {
        id: "greeks-shakas",
        label: "Indo-Greeks & Shakas",
        x: 26,
        y: 32,
        badge: "Menander • Rudradaman I",
        description:
          "Menander (Milindapanho), Heliodorus Garuda Pillar (Vidisha), and Rudradaman I's Junagadh Sanskrit inscription (150 AD).",
        examTip: "Indo-Greeks were first to issue portrait & named gold coins in India.",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 360 },
      },
      {
        id: "kushanas",
        label: "Kushanas & Kanishka",
        x: 73,
        y: 32,
        badge: "Shaka Era 78 AD",
        description:
          "Kanishka controlled the Silk Route from Peshawar & Mathura, launched the Shaka Era (78 AD), and patronized Ashvaghosha & Charaka.",
        examTip: "Kushanas issued the purest gold coins in ancient India.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 360 },
      },
      {
        id: "three-art-schools",
        label: "Gandhara, Mathura & Amaravati",
        x: 50,
        y: 74,
        badge: "3 Sculpture Schools",
        description:
          "Gandhara (Greco-Roman grey schist), Mathura (indigenous red sandstone, Kanishka statue), and Amaravati (white marble).",
        examTip: "Both Mahayana Buddha images & Jain Tirthankara images flourished at Mathura.",
        svgRegion: { type: "rect", x: 55, y: 500, w: 1490, h: 360 },
      },
    ],
  },

  satavahanaDeccanArt: {
    title: "Satavahanas in the Deccan",
    imageSrc: "/images/satavahana-deccan-art.jpg",
    imageAlt:
      "Satavahana Rulers (Gautamiputra Satakarni), Lead Coins, Tax-Free Land Grants & Karle-Amaravati Art",
    hotspots: [
      {
        id: "satavahana-rulers",
        label: "Rulers & Coinage",
        x: 26,
        y: 50,
        badge: "Nashik Prashasti",
        description:
          "Gautamiputra Satakarni defeated Shaka Nahapana; Vashishthiputra Pulumayi ruled from Paithan; Yajna Sri issued ship-motif coins.",
        examTip: "Official language was Prakrit (King Hala composed Gathasattasai).",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "land-grants-art",
        label: "Land Grants & Chaityas",
        x: 73,
        y: 50,
        badge: "First Tax-Free Grants",
        description:
          "First rulers to grant tax-free villages to Brahmanas & Buddhist monks; built Karle Chaitya, Nasik Viharas & Amaravati Stupa.",
        examTip: "Satavahanas issued mostly lead, potin & copper coins.",
        svgRegion: { type: "rect", x: 820, y: 115, w: 725, h: 745 },
      },
    ],
  },

  sangamAgeSouthMap: {
    title: "Sangam Age & Deccan Map",
    imageSrc: "/images/sangam-age-south-map.jpg",
    imageAlt:
      "Map of Post-Mauryan & Sangam Age Sites, Chera-Chola-Pandya Kingdoms, and Sangam Literature",
    hotspots: [
      {
        id: "sangam-map",
        label: "Deccan & South Map",
        x: 27,
        y: 54,
        badge: "Taxila to Madurai",
        description:
          "Real-coastline map showing Taxila, Mathura, Vidisha, Paithan, Amaravati, Arikamedu (Roman port), Puhar, Madurai & Muziris.",
        examTip: "Arikamedu (Puducherry) was excavated by Mortimer Wheeler (1945).",
        svgRegion: { type: "rect", x: 55, y: 115, w: 725, h: 745 },
      },
      {
        id: "muvendar-lit",
        label: "Muvendar & Sangam Texts",
        x: 73,
        y: 50,
        badge: "Chola • Pandya • Chera",
        description:
          "Three crowned kings (Tiger, Fish, Bow emblems) + Tolkappiyam, Ettuttokai, Tirukkural, Silappadikaram & Manimekalai.",
        examTip: "Roman trade brought gold for South Indian pepper ('Yavanapriya').",
        svgRegion: { type: "rect", x: 815, y: 115, w: 730, h: 745 },
      },
    ],
  },
  ancientBengalPalasSenasMap: {
    imageSrc: "/images/ancient-bengal-palas-senas-map.jpg",
    imageAlt: "Ancient Bengal Map: Shashanka of Gauda, Pala Empire and Sena Dynasty",
    title: "Ancient Bengal: Shashanka, Palas & Senas",
    hotspots: [
      {
        id: "bengal-shashanka",
        label: "Shashanka of Gauda",
        x: 24,
        y: 42,
        badge: "c. 590–637 AD",
        description:
          "First sovereign king of Bengal with capital at Karnasuvarna (Murshidabad). Contemporary of Harsha; allied with Devagupta.",
        examTip: "Matsyanyaya (anarchy) followed his death until Gopala was elected (c. 750 AD).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 750, h: 745 },
      },
      {
        id: "bengal-palas-senas",
        label: "Palas & Senas of Bengal",
        x: 73,
        y: 50,
        badge: "750–1204 AD",
        description:
          "Dharmapala founded Vikramashila & Somapura; Kaivarta Revolt (Divya/Bhima) suppressed by Ramapala; Senas (Vijayasena, Ballalasena, Lakshmanasena) patronised Gita Govinda.",
        examTip: "Atisha Dipankara Srijnana was born at Bikrampur (Vikramapura) in Bengal.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  harshaPallavaChalukya: {
    imageSrc: "/images/harsha-pallava-chalukya.jpg",
    imageAlt: "Harshavardhana, Pallavas of Kanchi and Chalukyas of Badami",
    title: "Harsha, Pallavas & Chalukyas",
    hotspots: [
      {
        id: "harsha-kanauj",
        label: "Harsha & Hiuen Tsang",
        x: 26,
        y: 50,
        badge: "606–647 AD",
        description:
          "Shifted capital from Thanesar to Kanauj; defeated on the Narmada by Pulakesin II. Hiuen Tsang wrote Si-Yu-Ki; Banabhatta wrote Harshacharita.",
        examTip: "Harsha himself authored three Sanskrit plays: Nagananda, Ratnavali & Priyadarshika.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "pallava-chalukya",
        label: "Pallavas & Chalukyas",
        x: 73,
        y: 50,
        badge: "Badami & Kanchi",
        description:
          "Pulakesin II (Aihole Inscription by Ravikirti) defeated Harsha; Narasimhavarman I ('Vatapikonda') built Mahabalipuram Rathas.",
        examTip: "Chalukyas pioneered Vesara style at Pattadakal, Aihole & Badami.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  shadDarshanaPhilosophy: {
    imageSrc: "/images/shad-darshana-philosophy.jpg",
    imageAlt: "Six Orthodox Schools of Indian Philosophy and Heterodox Charvaka",
    title: "Shad-Darshana & Charvaka",
    hotspots: [
      {
        id: "darshana-early",
        label: "Samkhya, Yoga & Nyaya",
        x: 26,
        y: 50,
        badge: "Kapila • Patanjali • Gautama",
        description:
          "Samkhya (Prakriti–Purusha dualism), Yoga (Ashtanga control of mind), and Nyaya (logic & valid knowledge/pramana).",
        examTip: "Samkhya is the oldest of the six orthodox (Astika) schools.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "darshana-later",
        label: "Vaisheshika, Mimamsa, Vedanta & Charvaka",
        x: 73,
        y: 50,
        badge: "Kanada • Jaimini • Badarayana",
        description:
          "Vaisheshika (Anu/atomic theory), Purva Mimamsa (Vedic rituals), Vedanta (Shankara's Advaita & Ramanuja's Vishishtadvaita), plus Charvaka (Lokayata materialism).",
        examTip: "Adi Shankaracharya established 4 Mathas: Sringeri, Puri, Dwarka & Badrinath.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  asianCulturalScienceLegacy: {
    imageSrc: "/images/asian-cultural-science-legacy.jpg",
    imageAlt: "India's Cultural Contacts in Asia and Ancient Scientific Legacy",
    title: "Asian Contacts & Science Legacy",
    hotspots: [
      {
        id: "asian-contacts",
        label: "Southeast & Central Asia",
        x: 26,
        y: 50,
        badge: "Suvarnabhumi & Silk Road",
        description:
          "Srivijaya & Shailendra dynasty built Borobudur (Java); Suryavarman II built Angkor Wat (Cambodia); Kashyapa Matanga & Kumarajiva spread Buddhism to China.",
        examTip: "Angkor Wat (12th c. AD) was originally built as a Vishnu temple by Suryavarman II.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "science-legacy",
        label: "Math, Astronomy & Medicine",
        x: 73,
        y: 50,
        badge: "Sulvasutras • Aryabhata • Sushruta",
        description:
          "Sulvasutras (geometry), Zero & decimal system, Aryabhatiya (Earth's rotation), Varahamihira (Brihat Samhita), Charaka Samhita & Sushruta Samhita (surgery).",
        examTip: "Charaka (medicine) & Sushruta (surgery) are the twin pillars of ancient Ayurveda.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  tripartiteCholaEmpireMap: {
    imageSrc: "/images/tripartite-chola-empire-map.jpg",
    imageAlt: "Map of Tripartite Struggle for Kanauj and Imperial Chola Empire",
    title: "Tripartite Struggle & Chola Empire",
    hotspots: [
      {
        id: "tripartite-kanauj",
        label: "Tripartite Struggle for Kanauj",
        x: 26,
        y: 45,
        badge: "8th–10th Century AD",
        description:
          "Palas (Bengal/Bihar), Gurjara-Pratiharas (Malwa/Rajasthan) & Rashtrakutas (Manyakheta) fought ~200 years for Kanauj.",
        examTip: "Rashtrakuta King Krishna I built the monolithic Kailasa Temple at Ellora.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "chola-imperial-map",
        label: "Imperial Cholas (Tanjore)",
        x: 73,
        y: 50,
        badge: "Rajaraja I & Rajendra I",
        description:
          "Rajaraja I built Brihadishwara Temple (1010 AD); Rajendra I defeated Mahipala I of Bengal (1022 AD, 'Gangaikondachola') and sent naval expedition to Srivijaya.",
        examTip: "The Chola navy turned the Bay of Bengal into a 'Chola Lake'.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  cholaAdminTurkishConquest: {
    imageSrc: "/images/chola-admin-turkish-conquest.jpg",
    imageAlt: "Chola Village Self-Government and Turkish Conquests of Ghazni and Ghori",
    title: "Chola Polity & Turkish Conquests",
    hotspots: [
      {
        id: "chola-uttaramerur",
        label: "Chola Village Assemblies",
        x: 26,
        y: 50,
        badge: "Uttaramerur Inscription",
        description:
          "Parantaka I's Uttaramerur inscription details Ur (general), Sabha/Mahasabha (Agrahara), and Nagaram (merchants) with Kudavolai (pot-ticket) committee elections.",
        examTip: "Chola bronze Nataraja is a masterpiece of lost-wax (cire perdue) casting.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "turkish-tarain",
        label: "Ghazni & Muhammad Ghori",
        x: 73,
        y: 50,
        badge: "1000–1194 AD",
        description:
          "Mahmud of Ghazni raided 17 times (Somnath 1025 AD; Al-Biruni wrote Kitab-ul-Hind). Muhammad Ghori lost 1st Tarain (1191) but defeated Prithviraj Chauhan at 2nd Tarain (1192).",
        examTip: "Ghori defeated Jaichand at Chandawar (1194), opening the Ganga valley to Delhi Sultanate.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  bengalSultanateNawabsMap: {
    imageSrc: "/images/bengal-sultanate-nawabs-map.jpg",
    imageAlt: "Map of Medieval and Nawabi Bengal: Gaur, Pandua, Sonargaon, Murshidabad, Plassey",
    title: "Medieval & Nawabi Bengal (1204–1757)",
    hotspots: [
      {
        id: "bsn-map",
        label: "Bengal Heritage Map",
        x: 26,
        y: 50,
        badge: "Gaur • Pandua • Murshidabad",
        description:
          "Capital shifts across medieval Bengal: Nadia → Gaur/Pandua → Rajmahal → Dhaka (Islam Khan) → Murshidabad (Murshid Quli Khan) → Plassey (1757).",
        examTip: "Shamsuddin Ilyas Shah (1342) was the first to unite Bengal as 'Bangalah'.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "bsn-rulers",
        label: "Sultans, Baro-Bhuyans & Nawabs",
        x: 73,
        y: 50,
        badge: "1204–1757 AD",
        description:
          "Bakhtiyar Khilji (1204), Husain Shah ('Akbar of Bengal'), Isa Khan's Baro-Bhuyans, Murshid Quli's Mal Zamini, and Siraj-ud-Daulah at Plassey (23 June 1757).",
        examTip: "Alauddin Husain Shah appointed Rup & Sanatan Goswami to high posts.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  bengalArchitectureCulture: {
    imageSrc: "/images/bengal-architecture-culture.jpg",
    imageAlt: "Bengal Sultanate Architecture and Bengali Literary Synthesis",
    title: "Bengal Architecture & Culture",
    hotspots: [
      {
        id: "bsn-arch",
        label: "Gaur & Pandua Monuments",
        x: 26,
        y: 50,
        badge: "Adina • Dakhil • Eklakhi",
        description:
          "Sikandar Shah's Adina Mosque (1373), Barbak Shah's Dakhil Darwaza, Eklakhi Mausoleum, and Husain Shahi Bara/Chota Sona Mosques.",
        examTip: "Curved Bengali 'chala' cornices and terracotta brickwork defined Bengal Sultanate style.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "bsn-lit",
        label: "Bangla Literature & Chaitanya",
        x: 73,
        y: 50,
        badge: "Krittibas • Maladhar • Chaitanya",
        description:
          "Krittibas Ojha (Bengali Ramayana), Maladhar Basu ('Gunaraj Khan'), Sri Chaitanya's Gaudiya Vaishnavism, and Alivardi Khan's Bargi defence.",
        examTip: "Krishnadasa Kaviraja authored Chaitanya Charitamrita.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  vijayanagaraBahmaniMap: {
    imageSrc: "/images/vijayanagara-bahmani-map.jpg",
    imageAlt: "Map of Vijayanagara Empire and Bahmani Sultanate",
    title: "Vijayanagara & Bahmani Atlas",
    hotspots: [
      {
        id: "vb-map",
        label: "Raichur Doab & Deccan",
        x: 26,
        y: 50,
        badge: "Hampi • Gulbarga • Bidar",
        description:
          "Vijayanagara on the Tungabhadra contested the fertile Raichur Doab against Bahmani (Gulbarga/Bidar) and its 5 successor Sultanates.",
        examTip: "Berar did NOT join the 1565 Battle of Talikota coalition.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "vb-dynasties",
        label: "4 Dynasties & Bahmani",
        x: 73,
        y: 50,
        badge: "SSTA & 1347 AD",
        description:
          "Sangama (Harihara & Bukka, 1336), Saluva, Tuluva (Krishnadevaraya), Aravidu vs Hasan Gangu's Bahmani Sultanate (1347).",
        examTip: "Travellers: Nicolo Conti, Abdur Razzaq, Domingo Paes & Nuniz.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  krishnadevarayaGawanTalikota: {
    imageSrc: "/images/krishnadevaraya-gawan-talikota.jpg",
    imageAlt: "Krishnadevaraya, Mahmud Gawan and Battle of Talikota 1565",
    title: "Krishnadevaraya, Gawan & Talikota",
    hotspots: [
      {
        id: "vb-kdr",
        label: "Krishnadevaraya & Nayankara",
        x: 26,
        y: 50,
        badge: "Andhra Bhoja (1509–29)",
        description:
          "Wrote Amuktamalyada (Telugu); patronised 8 Ashtadiggajas; built Vitthala Temple at Hampi; governed via Amara-nayakas.",
        examTip: "Allasani Peddana was the foremost poet among the Ashtadiggajas.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "vb-gawan",
        label: "Mahmud Gawan & Talikota",
        x: 73,
        y: 50,
        badge: "Bidar Madrasa • 1565 AD",
        description:
          "Mahmud Gawan divided Bahmani into 8 tarafs and built Bidar Madrasa; Battle of Talikota (1565) ended Vijayanagara's imperial power.",
        examTip: "Gol Gumbaz (Bijapur) & Charminar (Golconda) were built by Bahmani successor states.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  bhaktiSufiSaintsMap: {
    imageSrc: "/images/bhakti-sufi-saints-map.jpg",
    imageAlt: "Map of Bhakti and Sufi Centres Across India",
    title: "Bhakti & Sufi Sacred Geography",
    hotspots: [
      {
        id: "bs-map",
        label: "Pan-Indian Centres",
        x: 26,
        y: 50,
        badge: "Nabadwip • Ajmer • Varanasi",
        description:
          "Major hubs: Ajmer (Muinuddin Chishti), Delhi (Nizamuddin Auliya), Varanasi (Kabir), Nabadwip (Chaitanya), Pandharpur (Vithoba).",
        examTip: "Srimanta Sankardev founded Ekasarana Dharma & Satras in Assam.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "bs-roots",
        label: "South Indian & Bengal Bhakti",
        x: 73,
        y: 50,
        badge: "Alvars • Shankara • Chaitanya",
        description:
          "Alvars & Nayanars, Shankaracharya (Advaita), Ramanuja (Vishishtadvaita), Madhva (Dvaita), and Chaitanya (Achintya Bhedabheda).",
        examTip: "Basavanna led the Virashaiva / Lingayat movement in Karnataka.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  nirgunaSagunaSufiSilsilas: {
    imageSrc: "/images/nirguna-saguna-sufi-silsilas.jpg",
    imageAlt: "Nirguna vs Saguna Bhakti and Sufi Silsilas",
    title: "Nirguna, Saguna & Sufi Orders",
    hotspots: [
      {
        id: "bs-nirguna-saguna",
        label: "Nirguna vs Saguna Saints",
        x: 26,
        y: 50,
        badge: "Kabir • Nanak • Tulsidas",
        description:
          "Nirguna (Kabir, Guru Nanak, Dadu) worshipped a formless God; Saguna (Tulsidas, Surdas, Mirabai, Chaitanya) worshipped personal forms.",
        examTip: "Kabir's verses are preserved in Bijak and Guru Granth Sahib.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "bs-silsilas",
        label: "Chishti, Suhrawardi & Naqshbandi",
        x: 73,
        y: 50,
        badge: "Auliya • Khusrau • Sirhindi",
        description:
          "Chishtis (Muinuddin, Baba Farid, Nizamuddin Auliya, Amir Khusrau) practiced Sama and avoided courts; Naqshbandi Shaikh Ahmad Sirhindi opposed syncretism.",
        examTip: "Nizamuddin Auliya was titled 'Mahbub-i-Ilahi' (Beloved of God).",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  mughalBaburAkbarMap: {
    imageSrc: "/images/mughal-babur-akbar-map.jpg",
    imageAlt: "Map of Mughal Campaigns from Babur to Akbar",
    title: "Mughal Campaigns: Babur to Akbar",
    hotspots: [
      {
        id: "mba-map",
        label: "Panipat to Haldighati",
        x: 26,
        y: 50,
        badge: "1526–1576 AD",
        description:
          "Key battlegrounds: Panipat (1526, 1556), Khanwa (1527), Fatehpur Sikri, Sasaram (Sher Shah), Haldighati (1576), and Gaur (1576).",
        examTip: "Sher Shah Suri's mausoleum is located at Sasaram, Bihar.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "mba-foundation",
        label: "Babur, Sher Shah & Akbar",
        x: 73,
        y: 50,
        badge: "Rupiya • GT Road • Bairam Khan",
        description:
          "Babur used artillery & Tulughma; Sher Shah introduced Rupiya, GT Road & Dag-Chehra; Akbar consolidated power after 2nd Panipat (1556).",
        examTip: "Babur wrote Tuzuk-i-Baburi in Chagatai Turkish.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  akbarMansabdariSulhIKul: {
    imageSrc: "/images/akbar-mansabdari-sulh-i-kul.jpg",
    imageAlt: "Akbar's Mansabdari, Todar Mal's Dahsala and Sulh-i-Kul",
    title: "Mansabdari, Dahsala & Sulh-i-Kul",
    hotspots: [
      {
        id: "mba-admin",
        label: "Mansabdari & Dahsala",
        x: 26,
        y: 50,
        badge: "Zat/Sawar • Todar Mal (1580)",
        description:
          "Dual Mansab rank (Zat = personal status/pay, Sawar = cavalry quota); Todar Mal's 10-year Dahsala/Zabti system across Polaj, Parauti, Chachar, Banjar.",
        examTip: "1/3rd of average produce was fixed as state revenue under Zabti.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "mba-sulh",
        label: "Sulh-i-Kul & Navratnas",
        x: 73,
        y: 50,
        badge: "Jizya 1564 • Din-i-Ilahi 1582",
        description:
          "Abolished Jizya (1564), opened Ibadat Khana (1575), issued Mahzar (1579), founded Din-i-Ilahi (Birbal sole Hindu), and patronised 9 Jewels.",
        examTip: "Abul Fazl authored Akbarnama and Ain-i-Akbari.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  mughalClimaxAurangzebMap: {
    imageSrc: "/images/mughal-climax-aurangzeb-map.jpg",
    imageAlt: "Map of Mughal Empire at Climax under Aurangzeb 1700 AD",
    title: "Mughal Climax: Jahangir to Aurangzeb",
    hotspots: [
      {
        id: "mja-map",
        label: "Kashmir to Jinji (1700 AD)",
        x: 26,
        y: 50,
        badge: "Greatest Territorial Extent",
        description:
          "Mughal borders stretched from Kashmir/Kabul to Jinji in the south and Chittagong (annexed by Shaista Khan in 1666) in the east.",
        examTip: "Bijapur (1686) and Golconda (1687) were annexed by Aurangzeb.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "mja-rulers",
        label: "17th Century Emperors",
        x: 73,
        y: 50,
        badge: "1605–1707 AD",
        description:
          "Jahangir (Thomas Roe 1615, Nur Jahan), Shah Jahan (Taj Mahal, Red Fort), and Aurangzeb (Samugarh 1658, Chittagong 1666, Deccan wars).",
        examTip: "Aurangzeb died at Ahmadnagar in 1707 AD.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  shahJahanAurangzebCrisis: {
    imageSrc: "/images/shah-jahan-aurangzeb-crisis.jpg",
    imageAlt: "Mughal Painting, Taj Mahal, Dara Shikoh and Jagirdari Crisis",
    title: "Mughal Culture & Jagirdari Crisis",
    hotspots: [
      {
        id: "mja-culture",
        label: "Painting, Pietra Dura & Dara",
        x: 26,
        y: 50,
        badge: "Mansur • Taj • Sirr-i-Akbar",
        description:
          "Jahangir's painter Ustad Mansur, Shah Jahan's Pietra Dura marble architecture, and Dara Shikoh's Persian translation of 52 Upanishads.",
        examTip: "Dara Shikoh also wrote Majma-ul-Bahrain ('Mingling of Two Oceans').",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "mja-crisis",
        label: "Orthodoxy & Be-Jagiri Crisis",
        x: 73,
        y: 50,
        badge: "Jizya 1679 • Deccan Ulcer",
        description:
          "Re-imposition of Jizya (1679), Guru Tegh Bahadur's execution (1675), Khalsa (1699), Jat/Rajput/Maratha revolts, and paibaqi jagir shortage.",
        examTip: "The 26-year Deccan war exhausted Mughal finances ('Deccan Ulcer').",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  marathaSwarajyaMap: {
    imageSrc: "/images/maratha-swarajya-map.jpg",
    imageAlt: "Map of Maratha Swarajya Forts and Peshwa Expansion to Panipat",
    title: "Maratha Swarajya & Peshwas",
    hotspots: [
      {
        id: "mes-map",
        label: "Sahyadri Forts to Panipat",
        x: 26,
        y: 50,
        badge: "Raigad • Purandar • Surat",
        description:
          "From Pune, Torna, Raigad (1674 coronation), Purandar (1665 treaty) & Surat (sacked 1664, 1670) up to Panipat (1761).",
        examTip: "Rajaram took refuge at Jinji fort against Aurangzeb.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "mes-rise",
        label: "Shivaji to 3rd Panipat",
        x: 73,
        y: 50,
        badge: "1646–1761 AD",
        description:
          "Shivaji killed Afzal Khan (1659), raided Shaista Khan (1663), escaped Agra (1666); Peshwas expanded Attock-to-Cuttack until Panipat (1761).",
        examTip: "Gaga Bhatta officiated Shivaji's 1674 coronation at Raigad.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  shivajiAshtapradhanChauth: {
    imageSrc: "/images/shivaji-ashtapradhan-chauth.jpg",
    imageAlt: "Shivaji's Ashtapradhan Eight Ministers, Chauth and Sardeshmukhi",
    title: "Ashtapradhan, Chauth & Army",
    hotspots: [
      {
        id: "mes-ashta",
        label: "Ashtapradhan (8 Ministers)",
        x: 26,
        y: 50,
        badge: "Peshwa • Amatya • Sumant",
        description:
          "Eight ministers directly responsible to Shivaji: Peshwa (PM), Amatya (Finance), Sar-i-Naubat (Army), Mantri, Sachiv, Sumant (Foreign), Nyayadhish, Panditrao.",
        examTip: "Only Nyayadhish and Panditrao had no military duties.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "mes-chauth",
        label: "Kathi, Chauth & Bargirs",
        x: 73,
        y: 50,
        badge: "25% Chauth • 10% Sardeshmukhi",
        description:
          "Annaji Datto's Kathi land survey (1679), Chauth (1/4th) & Sardeshmukhi (1/10th) levies, plus Bargir (state cavalry) vs Silahdar troops.",
        examTip: "Chauth was paid by neighbouring non-Maratha states to avoid raids.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  europeanTradingPostsMap: {
    imageSrc: "/images/european-trading-posts-map.jpg",
    imageAlt: "Map of European Trading Settlements in India",
    title: "European Trading Settlements",
    hotspots: [
      {
        id: "aebe-map",
        label: "Coastal Factories & Bengal",
        x: 26,
        y: 50,
        badge: "Calicut • Goa • Surat • Pondicherry",
        description:
          "Portuguese (Goa 1510), Dutch (Masulipatnam, Chinsurah), English (Surat 1613, Madras 1639, Calcutta 1690), French (Pondicherry 1673).",
        examTip: "Battle of Bedara (1759) ended Dutch ambitions; Wandiwash (1760) ended French power.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "aebe-order",
        label: "Arrival & Eliminations",
        x: 73,
        y: 50,
        badge: "P-D-E-Da-F",
        description:
          "Portuguese (1498), Dutch (1602), English (1600), Danes (1616), French (1664). Farrukhsiyar's 1717 Farman granted EIC duty-free Dastaks.",
        examTip: "Job Charnock founded Calcutta in 1690 (Sutanuti, Gobindapur, Kalikata).",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  britishConquestWarsPolicies: {
    imageSrc: "/images/british-conquest-wars-policies.jpg",
    imageAlt: "British Conquest Wars and Annexation Policies",
    title: "Wars & Annexation Policies",
    hotspots: [
      {
        id: "aebe-wars",
        label: "Plassey, Buxar & Regional Wars",
        x: 26,
        y: 50,
        badge: "1757 • 1764 • 1799 • 1849",
        description:
          "Plassey (1757), Buxar (1764 → Treaty of Allahabad 1765), 4 Mysore Wars (Tipu died 1799), 3 Maratha Wars (1818), 2 Sikh Wars (1849).",
        examTip: "Hector Munro commanded the British force at the Battle of Buxar (1764).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "aebe-policies",
        label: "Subsidiary Alliance & Lapse",
        x: 73,
        y: 50,
        badge: "Wellesley 1798 • Dalhousie 1848",
        description:
          "Dual Government (1765–72), Wellesley's Subsidiary Alliance (Hyderabad 1st, 1798), Dalhousie's Doctrine of Lapse (Satara 1st, 1848; Jhansi 1853).",
        examTip: "Awadh (1856) was annexed on the pretext of 'maladministration', not Lapse.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  landRevenueSystemsMap: {
    imageSrc: "/images/land-revenue-systems-map.jpg",
    imageAlt: "Map of Permanent, Ryotwari and Mahalwari Land Revenue Systems",
    title: "Colonial Land Revenue Map",
    hotspots: [
      {
        id: "eilr-map",
        label: "Regional Coverage (19% / 51% / 30%)",
        x: 26,
        y: 50,
        badge: "Bengal • Madras/Bombay • NWFP",
        description:
          "Permanent Settlement (19% — Bengal, Bihar, Orissa), Ryotwari (51% — Madras, Bombay, Assam), Mahalwari (30% — Ganga valley, NWFP, Punjab).",
        examTip: "Ryotwari covered the largest area of British India (~51%).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "eilr-terms",
        label: "Cornwallis, Munro & Mackenzie",
        x: 73,
        y: 50,
        badge: "1793 • 1820 • 1822",
        description:
          "Permanent Settlement (1793, Sunset Law, 10/11th to EIC); Ryotwari (Munro & Read); Mahalwari (Holt Mackenzie & Martin Bird).",
        examTip: "Sir John Shore helped Cornwallis draft the 1793 Permanent Settlement.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  drainOfWealthDeindustrialisation: {
    imageSrc: "/images/drain-of-wealth-deindustrialisation.jpg",
    imageAlt: "Drain of Wealth Theory and Deindustrialisation",
    title: "Drain of Wealth & Deindustrialisation",
    hotspots: [
      {
        id: "eilr-drain",
        label: "Dadabhai Naoroji & R.C. Dutt",
        x: 26,
        y: 50,
        badge: "Poverty & Un-British Rule (1901)",
        description:
          "Unrequited transfer of Indian surplus via Home Charges, EIC/Crown salaries, military bills & 5% guaranteed railway interest.",
        examTip: "R.C. Dutt authored 'The Economic History of India' (1901).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "eilr-deind",
        label: "Charter 1813 & Ruralisation",
        x: 73,
        y: 50,
        badge: "Muslin Collapse • Cash Crops",
        description:
          "Charter Act 1813 flooded India with duty-free Lancashire cloth, ruining Dacca muslin and forcing artisans onto agriculture.",
        examTip: "First railway (Bombay–Thane, 1853) had a 5% guaranteed return for British capital.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  bengalTribalPeasantRevoltsMap: {
    imageSrc: "/images/bengal-tribal-peasant-revolts-map.jpg",
    imageAlt: "Map of Bengal Tribal and Peasant Uprisings 1763 to 1947",
    title: "Bengal & Tribal Revolts Atlas",
    hotspots: [
      {
        id: "prb-map",
        label: "Epicentres in Bengal & Chotanagpur",
        x: 26,
        y: 50,
        badge: "1763–1947 AD",
        description:
          "Rangpur (1783), Midnapore Chuar, Barasat Titumir (1831), Faridpur Faraizi, Rajmahal Santhal Hul (1855), Nadia Indigo (1859), Ranchi Munda (1899).",
        examTip: "Damin-i-Koh (Rajmahal hills) was the heartland of the 1855 Santhal Hul.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "prb-early",
        label: "Sanyasi, Titumir & Faraizi",
        x: 73,
        y: 50,
        badge: "Anandamath • Bansher Kella",
        description:
          "Sanyasi–Fakir (Majnu Shah, Devi Chaudhurani), Titumir's Bamboo Fort (1831), and Faraizi (Haji Shariatullah & Dudu Mian).",
        examTip: "Bankim Chandra's 'Anandamath' is based on the Sanyasi Rebellion.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  indigoSanthalTebhagaLeaders: {
    imageSrc: "/images/indigo-santhal-tebhaga-leaders.jpg",
    imageAlt: "Santhal Hul, Birsa Munda, Indigo Revolt and Tebhaga Movement",
    title: "Hul, Ulgulan, Indigo & Tebhaga",
    hotspots: [
      {
        id: "prb-tribal",
        label: "Santhal Hul & Birsa Munda",
        x: 26,
        y: 50,
        badge: "Sidhu–Kanhu • Dharti Aba",
        description:
          "Sidhu & Kanhu led Santhal Hul (1855–56); Birsa Munda led Ulgulan (1899–1900) for Khuntkatti rights → Chotanagpur Tenancy Act (1908).",
        examTip: "Paika Rebellion (1817, Odisha) was led by Bakshi Jagabandhu.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "prb-peasant",
        label: "Indigo, Pabna & Tebhaga",
        x: 73,
        y: 50,
        badge: "Nil Darpan • 2/3rd Share",
        description:
          "Indigo Revolt (1859, Biswas brothers, Nil Darpan), Pabna League (1873 → Bengal Tenancy Act 1885), Tebhaga (1946–47, Floud Commission, Ila Mitra).",
        examTip: "Michael Madhusudan Dutt translated Dinabandhu Mitra's 'Nil Darpan' into English.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  bengalRenaissanceReformers: {
    imageSrc: "/images/bengal-renaissance-reformers.jpg",
    imageAlt: "Bengal Renaissance Pioneers: Rammohan, Derozio, Vidyasagar, Vivekananda",
    title: "Bengal Renaissance Reformers",
    hotspots: [
      {
        id: "srrm-bengal-1",
        label: "Rammohan, Young Bengal & Vidyasagar",
        x: 26,
        y: 50,
        badge: "Sati 1829 • Widow Remarriage 1856",
        description:
          "Rammohan Roy (Atmiya Sabha 1815, Brahmo Samaj 1828, Sati ban 1829), Derozio's Young Bengal, and Vidyasagar (1856 Act, Bethune School, Somprakash).",
        examTip: "Radhakant Deb's Dharma Sabha (1830) opposed the abolition of Sati.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "srrm-bengal-2",
        label: "Brahmo Split & Vivekananda",
        x: 73,
        y: 50,
        badge: "Tattvabodhini • Belur Math 1897",
        description:
          "Debendranath Tagore (Tattvabodhini Sabha 1839), Keshab Chandra Sen (1866), Sadharan Brahmo Samaj (1878), and Vivekananda's Ramakrishna Mission (1897).",
        examTip: "Vivekananda addressed the Chicago Parliament of Religions in 1893.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  panIndiaSocioReligiousReforms: {
    imageSrc: "/images/pan-india-socio-religious-reforms.jpg",
    imageAlt: "Pan-India Socio-Religious Reform Movements",
    title: "Pan-India Reform Movements",
    hotspots: [
      {
        id: "srrm-west",
        label: "Arya Samaj, Prarthana & Phule",
        x: 26,
        y: 50,
        badge: "1867 • 1873 • 1875",
        description:
          "Prarthana Samaj (1867, Ranade), Satyashodhak Samaj (1873, Jyotiba Phule's Gulamgiri), Arya Samaj (1875, Dayananda's Satyarth Prakash), Gokhale (1905).",
        examTip: "Jyotiba & Savitribai Phule opened India's 1st girls' school in Pune (1848).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "srrm-south",
        label: "Aligarh, Deoband, SNDP & Periyar",
        x: 73,
        y: 50,
        badge: "Syed Ahmed • Narayana Guru",
        description:
          "Aligarh (1875) vs Deoband (1866), Theosophical Society (Adyar 1882), Sree Narayana Guru's SNDP (1903), and Periyar's Self-Respect (1925).",
        examTip: "Vaikom Satyagraha (1924) in Kerala fought for temple road entry.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  preCongressToInc1885: {
    imageSrc: "/images/pre-congress-to-inc-1885.jpg",
    imageAlt: "Pre-Congress Political Associations to INC Foundation 1885",
    title: "Pre-Congress to INC (1885)",
    hotspots: [
      {
        id: "incm-pre",
        label: "Pre-Congress Bodies (Bengal Leads)",
        x: 26,
        y: 50,
        badge: "1838 • 1851 • 1876",
        description:
          "Landholders' Society (1838), British Indian Assoc. (1851), Indian League (1875), and Surendranath Banerjea's Indian Association (1876).",
        examTip: "Indian Association convened the 1st Indian National Conference in 1883.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "incm-1885",
        label: "Birth of INC (Bombay, Dec 1885)",
        x: 73,
        y: 50,
        badge: "A.O. Hume • W.C. Bonnerjee",
        description:
          "72 delegates at Gokuldas Tejpal College; W.C. Bonnerjee (1st Pres), Tyabji (1st Muslim 1887), George Yule (1st English 1888); Safety Valve vs Lightning Conductor.",
        examTip: "Lala Lajpat Rai popularized the Safety Valve theory; Gokhale the Lightning Conductor.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  moderatesEconomicCritique: {
    imageSrc: "/images/moderates-economic-critique.jpg",
    imageAlt: "Moderate Phase Methodology and 1892 Councils Act",
    title: "Moderate Phase (1885–1905)",
    hotspots: [
      {
        id: "incm-method",
        label: "3-P Methodology & Hostility",
        x: 26,
        y: 50,
        badge: "Prayer • Petition • Protest",
        description:
          "Dadabhai Naoroji, Mehta, Surendranath & Gokhale practiced constitutional agitation; British Committee in London (1889); Curzon wished INC a 'peaceful demise'.",
        examTip: "Dufferin dismissed INC as representing a 'microscopic minority'.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "incm-1892",
        label: "Economic Critique & 1892 Act",
        x: 73,
        y: 50,
        badge: "Drain Theory • Budget Debate",
        description:
          "Exposed Drain of Wealth; Indian Councils Act 1892 introduced indirect elections and allowed budget discussion (without vote).",
        examTip: "No taxation without representation became the Moderate legislative slogan.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  swadeshiPartitionBengal1905: {
    imageSrc: "/images/swadeshi-partition-bengal-1905.jpg",
    imageAlt: "Partition of Bengal 1905, Swadeshi Movement and Surat Split 1907",
    title: "Partition of Bengal & Swadeshi",
    hotspots: [
      {
        id: "serp-1905",
        label: "16 Oct 1905 & Swadeshi",
        x: 26,
        y: 50,
        badge: "Raksha Bandhan • Town Hall",
        description:
          "Boycott resolution (7 Aug), Partition enforced (16 Oct), Tagore's Raksha Bandhan, Ashwini Kumar Dutta's Swadeshi Bandhab Samiti, National Council of Education (1906).",
        examTip: "Krishna Kumar Mitra first proposed Boycott in 'Sanjibani' (July 1905).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "serp-1907",
        label: "Extremists, Surat 1907 & 1911",
        x: 73,
        y: 50,
        badge: "Lal-Bal-Pal • 1909 Act",
        description:
          "Calcutta 1906 ('Swaraj'), Surat Split 1907 (Rashbehari Ghosh), Morley-Minto 1909 (S.P. Sinha), and 1911 Delhi Durbar annulment.",
        examTip: "Partition of Bengal was annulled in 1911 and capital moved to Delhi.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  revolutionaryPhase1GhadarHomerule: {
    imageSrc: "/images/revolutionary-phase1-ghadar-homerule.jpg",
    imageAlt: "First Revolutionary Phase, Ghadar Party, Home Rule and Lucknow Pact",
    title: "Revolutionaries, Ghadar & Home Rule",
    hotspots: [
      {
        id: "serp-rev1",
        label: "Anushilan, Jugantar & Ghadar",
        x: 26,
        y: 50,
        badge: "1902–1915 AD",
        description:
          "Anushilan Samiti (1902, P. Mitra / Pulin Das), Jugantar (1906), Khudiram Bose (1908), Alipore Case (C.R. Das), Bagha Jatin (1915), Ghadar Party (1913).",
        examTip: "Madam Bhikaji Cama hoisted the 1st Indian tricolour at Stuttgart in 1907.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "serp-1916",
        label: "Home Rule & Lucknow Pact (1916)",
        x: 73,
        y: 50,
        badge: "Tilak • Besant • A.C. Mazumdar",
        description:
          "Tilak (Apr 1916) & Annie Besant (Sep 1916) led Home Rule; Lucknow INC (1916) reunited Moderates–Extremists & signed INC–Muslim League Pact.",
        examTip: "Annie Besant edited 'New India' and 'Commonweal'.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  gandhiEarlySatyagrahas1915: {
    imageSrc: "/images/gandhi-early-satyagrahas-1915-22.jpg",
    imageAlt: "Gandhi's Champaran, Ahmedabad, Kheda Satyagrahas and Rowlatt/Jallianwala Bagh 1919",
    title: "Gandhi's Early Satyagrahas & 1919",
    hotspots: [
      {
        id: "gern-cak",
        label: "CAK: Champaran, Ahmedabad, Kheda",
        x: 26,
        y: 50,
        badge: "1917–1918 AD",
        description:
          "Champaran (1917, 1st Civil Disobedience vs Tinkathia), Ahmedabad Mill Strike (1918, 1st Hunger Strike), Kheda (1918, 1st Non-Cooperation).",
        examTip: "Rajkumar Shukla invited Gandhi to Champaran; G.K. Gokhale was Gandhi's political guru.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "gern-1919",
        label: "Rowlatt Act & Jallianwala Bagh",
        x: 73,
        y: 50,
        badge: "13 April 1919 • Amritsar",
        description:
          "Rowlatt Satyagraha (6 Apr 1919); Gen. Dyer fired at Jallianwala Bagh (13 Apr); Rabindranath Tagore renounced Knighthood.",
        examTip: "Udham Singh assassinated Michael O'Dwyer in London in 1940.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  gandhianMethodsNcmChauriChaura: {
    imageSrc: "/images/gandhian-methods-ncm-chauri-chaura.jpg",
    imageAlt: "Khilafat and Non-Cooperation Movement 1920 to Chauri Chaura 1922",
    title: "Khilafat & Non-Cooperation (1920–22)",
    hotspots: [
      {
        id: "gern-khilafat",
        label: "Khilafat–NCM Convergence",
        x: 26,
        y: 50,
        badge: "Nagpur INC (Dec 1920)",
        description:
          "Ali Brothers & Gandhi forged Hindu–Muslim unity; Nagpur INC endorsed NCM & linguistic PCCs; C.R. Das & Subhas Bose led Bengal.",
        examTip: "Tilak Swaraj Fund raised Rs 1 crore during NCM.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "gern-chauri",
        label: "Boycott & Chauri Chaura (1922)",
        x: 73,
        y: 50,
        badge: "5 Feb 1922 • Gorakhpur",
        description:
          "Boycott of schools, courts & foreign cloth; after 22 policemen died at Chauri Chaura (5 Feb 1922), Gandhi halted NCM via Bardoli Resolution (12 Feb).",
        examTip: "Jamia Millia Islamia & Kashi Vidyapeeth were founded during NCM.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  swarajistsHsra1920s: {
    imageSrc: "/images/swarajists-hsra-1920s.jpg",
    imageAlt: "Swaraj Party 1923 and Bhagat Singh HSRA Revolutionaries",
    title: "Swarajists & Bhagat Singh (HSRA)",
    hotspots: [
      {
        id: "swr-party",
        label: "Swaraj Party (1 Jan 1923)",
        x: 26,
        y: 50,
        badge: "C.R. Das & Motilal Nehru",
        description:
          "Pro-Changers entered councils to 'mend or end' them; Vithalbhai Patel elected 1st Indian Speaker (1925); C.R. Das signed Bengal Pact (1923).",
        examTip: "No-Changers included Patel, Rajendra Prasad & C. Rajagopalachari.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "swr-hsra",
        label: "HRA, Kakori & HSRA",
        x: 73,
        y: 50,
        badge: "23 March 1931 • Inquilab Zindabad",
        description:
          "HRA (1924, Kakori 1925), HSRA (1928, Azad & Bhagat Singh), Assembly Bomb (1929), Jatin Das's 63-day fast; Bhagat Singh, Rajguru & Sukhdev martyred.",
        examTip: "Sachindranath Sanyal authored 'Bandi Jiwan'.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  bengalRevolutionariesSuryaSen: {
    imageSrc: "/images/bengal-revolutionaries-surya-sen.jpg",
    imageAlt: "Masterda Surya Sen, Chittagong Armoury Raid, Pritilata and BBD",
    title: "Bengal Revolutionaries (1930–34)",
    hotspots: [
      {
        id: "swr-chittagong",
        label: "Chittagong Armoury Raid (18 Apr 1930)",
        x: 26,
        y: 50,
        badge: "Masterda Surya Sen",
        description:
          "Indian Republican Army captured armouries, fought at Jalalabad Hills (22 Apr), and Pritilata Waddedar led Pahartali Club raid (1932).",
        examTip: "Surya Sen was executed on 12 January 1934.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "swr-bbd",
        label: "Writers' Buildings & Women Heroes",
        x: 73,
        y: 50,
        badge: "8 Dec 1930 • Bina Das (1932)",
        description:
          "Benoy–Badal–Dinesh stormed Writers' Buildings (1930); Santi & Suniti shot Comilla DM (1931); Bina Das fired at Governor Stanley Jackson (1932).",
        examTip: "Dalhousie Square in Kolkata is named BBD Bagh after Benoy, Badal & Dinesh.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  simonLahoreDandi1927: {
    imageSrc: "/images/simon-lahore-dandi-1927-34.jpg",
    imageAlt: "Simon Commission 1927, Lahore Purna Swaraj 1929 and Dandi March 1930",
    title: "Simon, Lahore & Dandi March",
    hotspots: [
      {
        id: "sccd-lahore",
        label: "Simon (1927) to Purna Swaraj (1929)",
        x: 26,
        y: 50,
        badge: "Nehru Report • River Ravi",
        description:
          "All-white Simon Commission boycotted (Lajpat Rai martyred 1928); Nehru Report (1928); Lahore INC (Dec 1929) declared Purna Swaraj.",
        examTip: "26 January 1930 was observed as India's first Independence Day.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "sccd-dandi",
        label: "Dandi March (12 Mar–6 Apr 1930)",
        x: 73,
        y: 50,
        badge: "241 Miles • 78 Followers",
        description:
          "Sabarmati to Dandi Salt Satyagraha; Rajaji (Vedaranyam), Sarojini Naidu (Dharasana), Frontier Gandhi (Red Shirts) & Rani Gaidinliu.",
        examTip: "Midnapore, Contai & Tamluk were major Bengal CDM hubs.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  rtcGandhiIrwinPoonaPact: {
    imageSrc: "/images/rtc-gandhi-irwin-poona-pact.jpg",
    imageAlt: "Gandhi-Irwin Pact 1931, Round Table Conferences and Poona Pact 1932",
    title: "RTCs, Gandhi–Irwin & Poona Pact",
    hotspots: [
      {
        id: "sccd-rtc",
        label: "Gandhi–Irwin & 3 RTCs",
        x: 26,
        y: 50,
        badge: "5 March 1931 • Karachi INC",
        description:
          "Gandhi–Irwin Pact suspended CDM for 2nd RTC; Karachi INC (Patel) passed Fundamental Rights; Dr. B.R. Ambedkar attended all 3 RTCs.",
        examTip: "Gandhi was the sole INC representative at the 2nd RTC (1931).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "sccd-poona",
        label: "Communal Award & Poona Pact",
        x: 73,
        y: 50,
        badge: "24 Sep 1932 • Yerwada Jail",
        description:
          "MacDonald's Communal Award (Aug 1932) triggered Gandhi's fast; Poona Pact (Ambedkar & Malaviya) gave 148 reserved seats in joint electorate.",
        examTip: "Poona Pact raised Depressed Class reserved seats from 71 to 148.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  quitIndia1942ParallelGovts: {
    imageSrc: "/images/quit-india-1942-parallel-govts.jpg",
    imageAlt: "Cripps Mission 1942, Quit India Movement and Tamralipta Jatiya Sarkar",
    title: "Quit India (1942) & Tamluk",
    hotspots: [
      {
        id: "qi-cripps",
        label: "1937 Ministries to Cripps (1942)",
        x: 26,
        y: 50,
        badge: "August Offer • Individual Satyagraha",
        description:
          "INC resigned ministries (Oct 1939); Vinoba Bhave 1st Individual Satyagrahi (1940); Cripps Mission (1942) rejected as 'post-dated cheque'.",
        examTip: "Jawaharlal Nehru was the 2nd Individual Satyagrahi (1940).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "qi-tamluk",
        label: "'Do or Die' & Tamralipta Jatiya Sarkar",
        x: 73,
        y: 50,
        badge: "8 Aug 1942 • Matangini Hazra",
        description:
          "Gowalia Tank Quit India call; Aruna Asaf Ali, Usha Mehta Radio; parallel govts at Ballia, Satara & Tamluk (Satish Samanta, Matangini Hazra).",
        examTip: "Tamralipta Jatiya Sarkar functioned in Midnapore from Dec 1942 to Sep 1944.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  subhasBoseInaAzadHind: {
    imageSrc: "/images/subhas-bose-ina-azad-hind.jpg",
    imageAlt: "Netaji Subhas Chandra Bose, Forward Bloc and Azad Hind Fauj",
    title: "Netaji Subhas Bose & INA",
    hotspots: [
      {
        id: "qi-bose",
        label: "Haripura, Tripuri & Forward Bloc",
        x: 26,
        y: 50,
        badge: "1938–1941 • Great Escape",
        description:
          "Haripura (1938, Planning Committee), Tripuri (1939, beat Sitaramayya), Forward Bloc (May 1939), Great Escape from Calcutta (Jan 1941).",
        examTip: "Subhas Bose was given the title 'Netaji' in Germany (1941–42).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "qi-ina",
        label: "Azad Hind Govt & INA (1943–45)",
        x: 73,
        y: 50,
        badge: "21 Oct 1943 • Singapore",
        description:
          "Provisional Azad Hind Govt (21 Oct 1943), Rani Jhansi Regiment (Capt. Lakshmi Sahgal), Shaheed & Swaraj islands, Imphal–Kohima march.",
        examTip: "Netaji called Gandhi 'Father of the Nation' on 6 July 1944 from Singapore.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  inaTrialsRinCabinetMission: {
    imageSrc: "/images/ina-trials-rin-cabinet-mission.jpg",
    imageAlt: "INA Red Fort Trials 1945, RIN Mutiny 1946 and Cabinet Mission",
    title: "INA Trials, RIN & Cabinet Mission",
    hotspots: [
      {
        id: "iap-rin",
        label: "INA Trials & RIN Mutiny (1945–46)",
        x: 26,
        y: 50,
        badge: "Red Fort • HMIS Talwar",
        description:
          "Bhulabhai Desai defended Sahgal, Dhillon & Shah Nawaz; 1,100 RIN ratings of HMIS Talwar struck (18 Feb 1946) before Patel & Jinnah mediated.",
        examTip: "The INA Trials united Congress, League & Communists in Calcutta protests.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "iap-cabinet",
        label: "Cabinet Mission & Direct Action",
        x: 73,
        y: 50,
        badge: "Pethick-Lawrence • 16 Aug 1946",
        description:
          "Cabinet Mission (Mar 1946) rejected Pakistan, proposed Groups A/B/C (Bengal–Assam in C); Direct Action Day (16 Aug); Nehru's Interim Govt (2 Sep).",
        examTip: "Constituent Assembly had 389 seats (292 Provinces + 4 CC + 93 States).",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  mountbattenPlanPartition1947: {
    imageSrc: "/images/mountbatten-plan-partition-1947.jpg",
    imageAlt: "Mountbatten Plan 3 June 1947, Radcliffe Line and Independence",
    title: "Mountbatten Plan & 1947",
    hotspots: [
      {
        id: "iap-june3",
        label: "Attlee Statement & 3 June Plan",
        x: 26,
        y: 50,
        badge: "20 Feb & 3 June 1947",
        description:
          "Attlee announced exit (Feb 1947); Mountbatten Plan (3 June) set partition of Bengal & Punjab; Sir Cyril Radcliffe drew the boundary.",
        examTip: "Bengal & Punjab legislative assemblies voted separately on partition.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "iap-aug15",
        label: "Indian Independence Act (15 Aug 1947)",
        x: 73,
        y: 50,
        badge: "Two Dominions • WB 1st CM",
        description:
          "Created Dominions of India (15 Aug) & Pakistan (14 Aug); Mountbatten (1st GG), C. Rajagopalachari (1st Indian GG), P.C. Ghosh (1st WB CM).",
        examTip: "Gandhi fasted in Calcutta in August–September 1947 to restore communal peace.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  constitutionalActs17731935: {
    imageSrc: "/images/constitutional-acts-1773-1935.jpg",
    imageAlt: "Constitutional Acts of British India from 1773 to 1935",
    title: "Constitutional Acts (1773–1935)",
    hotspots: [
      {
        id: "cagg-company",
        label: "Company Rule Acts (1773–1853)",
        x: 26,
        y: 50,
        badge: "Regulating 1773 • Charter 1833",
        description:
          "Regulating Act 1773 (Calcutta SC 1774), Pitt's India 1784, Charter 1813/1833 (Bentinck 1st GG of India), Charter 1853 (open ICS).",
        examTip: "Sir Elijah Impey was the first Chief Justice of the Calcutta Supreme Court (1774).",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "cagg-crown",
        label: "Crown Rule Acts (1858–1935)",
        x: 73,
        y: 50,
        badge: "1909 • 1919 Dyarchy • 1935",
        description:
          "GOI 1858 (Viceroy Canning), 1861 (Portfolio), 1909 (Communal Electorate), 1919 (Provincial Dyarchy), 1935 (Autonomy, RBI & Federal Court).",
        examTip: "1919 = Provincial Dyarchy; 1935 = Provincial Autonomy + Federal Dyarchy.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  governorGeneralsViceroysWbcs: {
    imageSrc: "/images/governor-generals-viceroys-wbcs.jpg",
    imageAlt: "Key Governor-Generals and Viceroys Matrix for WBCS",
    title: "Governor-Generals & Viceroys",
    hotspots: [
      {
        id: "cagg-gg",
        label: "Company Era (1772–1858)",
        x: 26,
        y: 50,
        badge: "Hastings • Bentinck • Dalhousie",
        description:
          "Hastings (Calcutta Madrasa), Cornwallis (Permanent Settlement, ICS), Bentinck (Sati 1829, English 1835), Dalhousie (Railways, Lapse, 1856).",
        examTip: "Lord Cornwallis is known as the 'Father of Civil Services in India'.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "cagg-viceroys",
        label: "Crown Viceroys (1858–1947)",
        x: 73,
        y: 50,
        badge: "Canning • Mayo • Ripon • Curzon",
        description:
          "Canning (1857, IPC 1860), Mayo (1st Census 1872), Lytton (VPA 1878), Ripon (repealed VPA, Local Self-Govt 1882), Curzon (Bengal 1905).",
        examTip: "Lord Ripon is revered as the 'Father of Local Self-Government' (1882).",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  indianPressHistoryActs: {
    imageSrc: "/images/indian-press-history-acts.jpg",
    imageAlt: "Development of Indian Press and Press Censorship Acts",
    title: "Indian Press & Censorship Acts",
    hotspots: [
      {
        id: "dipe-papers",
        label: "Landmark Papers (Bengal Leads)",
        x: 26,
        y: 50,
        badge: "Bengal Gazette 1780 • Amrita Bazar",
        description:
          "Hicky's Bengal Gazette (1780), Samachar Darpan (1818), Rammohan's Sambad Kaumudi (1821), Somprakash, Hindu Patriot & Amrita Bazar Patrika (1868).",
        examTip: "Amrita Bazar Patrika turned English overnight in 1878 to bypass Lytton's VPA.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "dipe-acts",
        label: "Press Laws & Metcalfe (1835)",
        x: 73,
        y: 50,
        badge: "Liberator • VPA 1878",
        description:
          "Wellesley's Censorship (1799), Adams' Licensing (1823), Metcalfe Act (1835 — 'Liberator'), Lytton's VPA (1878) repealed by Ripon (1882).",
        examTip: "Surendranath Banerjea (The Bengalee) was the 1st Indian journalist jailed (1883).",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  modernEducationCommittees: {
    imageSrc: "/images/modern-education-committees.jpg",
    imageAlt: "Modern Education Milestones and Commissions in British India",
    title: "Modern Education Commissions",
    hotspots: [
      {
        id: "dipe-19c",
        label: "19th Century Milestones",
        x: 26,
        y: 50,
        badge: "Macaulay 1835 • Wood 1854",
        description:
          "Calcutta Madrasa (1781), Hindu College (1817), Macaulay's Minute (1835), Wood's Despatch (1854 — 'Magna Carta') & 3 Universities (1857).",
        examTip: "Calcutta, Bombay & Madras Universities were established in 1857.",
        svgRegion: { type: "rect", x: 40, y: 115, w: 745, h: 745 },
      },
      {
        id: "dipe-20c",
        label: "20th Century Commissions",
        x: 73,
        y: 50,
        badge: "Hunter • Sadler • Wardha • Sargent",
        description:
          "Hunter (1882), Universities Act (1904), Sadler Commission (1917, Calcutta Univ.), Hartog (1929), Wardha Nai Talim (1937), Sargent (1944).",
        examTip: "Sadler Commission (1917) introduced the 10+2+3 structural idea.",
        svgRegion: { type: "rect", x: 815, y: 115, w: 745, h: 745 },
      },
    ],
  },
  geoEarthSolarGrid: {
    imageSrc: "/images/geo-earth-solar-grid.svg",
    imageAlt: "World Map of Prime Meridian, IST, International Date Line & Tropics",
    title: "Solar System, Earth Grid & Seasons",
    hotspots: [
      {
        id: "solar-planets",
        label: "Equator & Tropics (0° & 23.5°)",
        x: 35,
        y: 56,
        badge: "Great Circle • Solstices",
        description: "Equator (0°) is the largest Great Circle; Tropic of Cancer (23.5°N, 21 Jun) & Capricorn (23.5°S, 22 Dec).",
        examTip: "Venus and Uranus rotate clockwise (East to West); all others counter-clockwise.",
        svgFlowPath: "M 48 456 L 1058 456",
      },
      {
        id: "earth-grid-time",
        label: "Prime Meridian (0°) & IST (82°30'E)",
        x: 48,
        y: 50,
        badge: "1° = 4 Minutes",
        description: "15° longitude = 1 hour; IST (82°30'E) is GMT + 5:30; crossing IDL (180°) W→E subtracts a day.",
        examTip: "IST passes through 5 states: UP, MP, Chhattisgarh, Odisha, Andhra Pradesh.",
        svgFlowPath: "M 754 170 L 754 740",
      },
      {
        id: "seasons-orbit",
        label: "Perihelion (3 Jan) & Aphelion (4 Jul)",
        x: 78,
        y: 35,
        badge: "3 Jan • 21 Mar • 4 Jul • 23 Sep",
        description: "Perihelion (3 Jan, closest ~147M km) vs Aphelion (4 Jul, farthest ~152M km); Equinoxes on 21 Mar & 23 Sep.",
        examTip: "21 June is the longest day in the Northern Hemisphere.",
        svgRegion: { type: "circle", cx: 754, cy: 400, r: 58 },
      },
    ],
  },
  geoEarthInteriorRocks: {
    imageSrc: "/images/geo-earth-interior-rocks.svg",
    imageAlt: "India Geological Shields and Earth Interior Cross-Section",
    title: "Earth Interior & Rock Cycle",
    hotspots: [
      {
        id: "interior-layers",
        label: "Crust, Mantle & Core (C-M-R-G-L)",
        x: 74,
        y: 55,
        badge: "5 Discontinuities",
        description: "SiAl/SiMa Crust, Asthenosphere Mantle, and NiFe Core separated by Conrad, Moho, Repetti, Gutenberg & Lehmann discontinuities.",
        examTip: "Mohorovicic (Moho) separates Crust & Mantle; Gutenberg separates Mantle & Outer Core.",
        svgRegion: { type: "circle", cx: 1184, cy: 490, r: 165 },
      },
      {
        id: "rock-cycle",
        label: "Deccan Trap & Gondwana Coal",
        x: 28,
        y: 56,
        badge: "Basalt & Coal Basins",
        description: "Deccan Trap basalt weathered into Black Regur soil; Gondwana basins (Raniganj, Jharia) hold 98% of India's coal.",
        examTip: "Limestone → Marble | Sandstone → Quartzite | Granite → Gneiss | Shale → Slate.",
        svgRegion: { type: "circle", cx: 365, cy: 520, r: 105 },
      },
      {
        id: "seismic-waves",
        label: "Dharwar Shield & Barren Island",
        x: 34,
        y: 72,
        badge: "P, S & L Waves",
        description: "S-waves travel ONLY through solids (proving liquid Outer Core); Barren Island (Andaman) is India's only active volcano.",
        examTip: "Barren Island (Andaman) is India's only active volcano.",
        svgRegion: { type: "circle", cx: 680, cy: 675, r: 42 },
      },
    ],
  },
  geoPlateTectonicsLandforms: {
    imageSrc: "/images/geo-plate-tectonics-landforms.svg",
    imageAlt: "World Map of Tectonic Plate Boundaries and Ring of Fire",
    title: "Plate Tectonics & Landforms",
    hotspots: [
      {
        id: "plate-boundaries",
        label: "Mid-Atlantic Ridge (Divergent)",
        x: 30,
        y: 44,
        badge: "Constructive Boundary",
        description: "Divergent plates pull apart along the Mid-Atlantic Ridge and East African Rift Valley.",
        examTip: "Mid-Atlantic Ridge is a classic Divergent (constructive) plate boundary.",
        svgFlowPath: "M 435 305 L 415 470 L 472 640",
      },
      {
        id: "fluvial-glacial",
        label: "Himalayan Convergence & Ring of Fire",
        x: 56,
        y: 44,
        badge: "Convergent & Subduction",
        description: "Indian + Eurasian Continent–Continent collision uplifted the Himalayas; Pacific Ring of Fire hosts 75% of active volcanoes.",
        examTip: "Drumlins create 'Basket of Eggs' topography.",
        svgFlowPath: "M 540 390 L 720 420 L 820 470",
      },
      {
        id: "aeolian-karst",
        label: "San Andreas Fault (Transform)",
        x: 16,
        y: 42,
        badge: "Conservative Boundary",
        description: "Plates slide horizontally past each other along transform faults; Exogenic agents carve Barchans, Yardangs & Karst caves.",
        examTip: "Barchans are crescent-shaped sand dunes found in the Thar Desert.",
        svgRegion: { type: "circle", cx: 185, cy: 385, r: 45 },
      },
    ],
  },
  geoAtmosphereWinds: {
    imageSrc: "/images/geo-atmosphere-winds.svg",
    imageAlt: "World Map of Global Pressure Belts and Planetary Winds",
    title: "Atmosphere, Pressure & Winds",
    hotspots: [
      {
        id: "atm-layers",
        label: "Equatorial Low (Doldrums 0°)",
        x: 35,
        y: 52,
        badge: "Troposphere to Exosphere",
        description: "Troposphere (6.5°C/km lapse rate), Stratosphere (Ozone), Mesosphere (coldest), Ionosphere (radio waves).",
        examTip: "Ozone layer is in the Stratosphere; radio waves reflect from the Ionosphere.",
        svgFlowPath: "M 48 535 L 1058 535",
      },
      {
        id: "pressure-winds",
        label: "Roaring Forties & Local Winds",
        x: 35,
        y: 72,
        badge: "Coriolis & Westerlies",
        description: "7 pressure belts drive Trade Winds, Westerlies (Roaring Forties 40°–50°S) & local winds (Chinook, Foehn, Loo, Kalbaishakhi).",
        examTip: "Tropical cyclones do NOT form at the Equator (0°–5°) because Coriolis force is zero.",
        svgFlowPath: "M 48 680 L 1058 680",
      },
    ],
  },
  geoOceanographyCurrents: {
    imageSrc: "/images/geo-oceanography-currents.svg",
    imageAlt: "World Map of Warm and Cold Ocean Currents and Coral Reefs",
    title: "Oceanography & Currents",
    hotspots: [
      {
        id: "ocean-relief-tides",
        label: "Gulf Stream & Grand Bank",
        x: 28,
        y: 42,
        badge: "Warm + Cold Confluence",
        description: "Warm Gulf Stream meets cold Labrador Current at Grand Bank, creating dense fog and rich fishing grounds; Sargasso Sea has no coast.",
        examTip: "Sargasso Sea in the North Atlantic has no land boundary.",
        svgFlowPath: "M 295 450 L 385 385 L 435 355",
      },
      {
        id: "ocean-currents",
        label: "Kuroshio, Mariana & Great Barrier Reef",
        x: 62,
        y: 50,
        badge: "Pacific Currents & Corals",
        description: "Kuroshio + Oyashio near Japan; Mariana Trench (11 km); Great Barrier Reef & Indian Ocean Coral Atolls (Lakshadweep).",
        examTip: "Lakshadweep islands are Coral Atolls.",
        svgFlowPath: "M 855 460 L 905 405 L 965 365",
      },
    ],
  },
  geoIndiaWbLocation: {
    imageSrc: "/images/geo-india-wb-location.svg",
    imageAlt: "India and West Bengal Geographical Location, Borders and Tropic of Cancer",
    title: "India & WB Location & Borders",
    hotspots: [
      {
        id: "india-location",
        label: "Tropic of Cancer & IST (82°30'E)",
        x: 26,
        y: 52,
        badge: "32.87L sq km • 8 States",
        description: "8°4'N–37°6'N, 68°7'E–97°25'E; Tropic of Cancer (8 states); IST 82°30'E (5 states); 15,106.7 km land border ('BCPN-MBA').",
        examTip: "Bangladesh shares India's longest land border (4,096.7 km).",
        svgFlowPath: "M 135 512 L 660 512",
      },
      {
        id: "wb-frontiers",
        label: "West Bengal Borders & Cancer",
        x: 74,
        y: 62,
        badge: "Siliguri Corridor • 5 Districts",
        description: "WB borders Bangladesh, Nepal & Bhutan + 5 Indian states; Tropic of Cancer crosses Purulia, Bankura, Bardhaman & Nadia.",
        examTip: "Jharkhand shares WB's longest interstate border; Sikkim the shortest.",
        svgFlowPath: "M 920 622 L 1380 622",
      },
    ],
  },
  geoPhysiographyIndiaWb: {
    imageSrc: "/images/geo-physiography-india-wb.svg",
    imageAlt: "Physiography Map of India and West Bengal",
    title: "Physiography of India & WB",
    hotspots: [
      {
        id: "himalayas-channels",
        label: "Himalayan Arc & 10° Channel",
        x: 28,
        y: 34,
        badge: "K2 • Kanchenjunga • 10°",
        description: "2,400-km Himalayan arc from Nanga Parbat to Namcha Barwa; 10° Channel separates Andaman from Nicobar.",
        examTip: "Anaimudi (2,695 m) is the highest peak of Peninsular India.",
        svgFlowPath: "M 255 222 Q 415 352 670 345",
      },
      {
        id: "plains-sequence",
        label: "Western & Eastern Ghats (Nilgiris)",
        x: 24,
        y: 70,
        badge: "Anaimudi • Doddabetta",
        description: "Western Ghats (Sahyadri) and Eastern Ghats meet at the Nilgiris (Doddabetta 2,637 m); Anaimudi (2,695 m) is highest in South India.",
        examTip: "Malda is divided into Tal, Barind, and Diara.",
        svgFlowPath: "M 235 540 Q 252 690 318 815",
      },
      {
        id: "wb-physiography",
        label: "WB: Sandakphu, Rarh & Sundarbans",
        x: 74,
        y: 55,
        badge: "Sandakphu 3,636m • Gorgaburu 677m",
        description: "Northern Mountains (Singalila/Sandakphu), Western Plateau Fringe (Ajodhya/Gorgaburu), and Plains & Sundarbans Delta.",
        examTip: "Sandakphu (3,636 m) is WB's highest peak; Gorgaburu (677 m) is WB plateau's highest.",
        svgRegion: { type: "circle", cx: 1185, cy: 255, r: 65 },
      },
    ],
  },
  geoDrainageRiversWb: {
    imageSrc: "/images/geo-drainage-rivers-wb.svg",
    imageAlt: "River Network and Multipurpose Dams Map of India and West Bengal",
    title: "Rivers, Lakes & Dams",
    hotspots: [
      {
        id: "india-drainage",
        label: "Ganga–Brahmaputra & Dams",
        x: 32,
        y: 42,
        badge: "Tehri • Hirakud • Bhakra",
        description: "Ganga Panch Prayag, Tehri (highest 260.5m), Hirakud (longest), Bhakra Nangal, and East-flowing Peninsular deltas.",
        examTip: "Mahi is the only Indian river crossing the Tropic of Cancer twice.",
        svgFlowPath: "M 342 318 Q 380 425 460 438 T 532 515",
      },
      {
        id: "multipurpose-dams",
        label: "Narmada Rift & Southern Rivers",
        x: 26,
        y: 62,
        badge: "Estuaries vs Deltas",
        description: "Narmada & Tapi flow west in rift valleys (Sardar Sarovar); Godavari, Krishna & Kaveri flow east to Bay of Bengal.",
        examTip: "Article 262 governs inter-state river water disputes.",
        svgFlowPath: "M 400 498 Q 315 504 214 520",
      },
      {
        id: "wb-rivers",
        label: "Farakka, Bhagirathi–Hooghly & Damodar",
        x: 74,
        y: 58,
        badge: "Farakka • DVC • Teesta",
        description: "Ganga splits at Farakka; North Bengal (Teesta to Sankosh), Plateau (Damodar, Mayurakshi, Kangsabati, Subarnarekha).",
        examTip: "Rupnarayan is formed by Dwarakeswar + Shilabati; Sankosh forms WB–Assam border.",
        svgFlowPath: "M 1196 469 Q 1242 585 1240 695 T 1212 824",
      },
    ],
  },
  geoMonsoonClimate: {
    imageSrc: "/images/geo-monsoon-climate.svg",
    imageAlt: "Indian Monsoon Winds, Rainfall Zones and West Bengal Climate Map",
    title: "Monsoon, Climate & Disasters",
    hotspots: [
      {
        id: "monsoon-mech",
        label: "SW Monsoon Branches (Jun–Sep)",
        x: 28,
        y: 54,
        badge: "Arabian Sea & Bay of Bengal",
        description: "ITCZ shift (20°–25°N), STWJ retreat & 15°N TEJ burst; Arabian Sea & Bay of Bengal branches funnel into Mawsynram.",
        examTip: "Western Disturbances bring winter rain to NW India; Buxa Duar is wettest in WB.",
        svgFlowPath: "M 465 810 L 555 660 L 570 530 L 635 460",
      },
      {
        id: "rainfall-koppen",
        label: "Tamil Nadu NE Monsoon (Oct–Dec)",
        x: 34,
        y: 72,
        badge: "Coromandel • Koppen As",
        description: "Coromandel Coast (Tamil Nadu) stays dry in SW Monsoon and receives peak rain from Retreating NE Monsoon.",
        examTip: "India's average annual rainfall is ~125 cm.",
        svgFlowPath: "M 490 570 L 435 680 L 385 760",
      },
      {
        id: "disasters-laws",
        label: "WB Kalbaishakhi & Seismic/Hazard Map",
        x: 74,
        y: 66,
        badge: "4 BIS Zones • EPA 1986",
        description: "Kalbaishakhi NW→SE storms; Sundarban cyclones; Darjeeling Seismic Zone IV; Arsenic in Nadia–Murshidabad.",
        examTip: "North Bengal falls in Seismic Zone IV, Kolkata in III/IV, Purulia in Zone II.",
        svgFlowPath: "M 1070 640 L 1185 695 L 1255 725",
      },
    ],
  },
  geoSoilsForestsParks: {
    imageSrc: "/images/geo-soils-forests-parks.svg",
    imageAlt: "India Soil Zones and West Bengal 6 National Parks Map",
    title: "Soils, Forests & National Parks",
    hotspots: [
      {
        id: "icar-soils",
        label: "Alluvial & Black Regur Soil Belts",
        x: 28,
        y: 52,
        badge: "Alluvial 43% • Regur 15%",
        description: "Alluvial (Khadar/Bhangar) across Indo-Gangetic Plains; Black Regur on Deccan basalt (best for Cotton).",
        examTip: "Gypsum reclaims alkaline soil; Lime neutralizes acidic soil.",
        svgRegion: { type: "circle", cx: 365, cy: 560, r: 95 },
      },
      {
        id: "forests-jfm",
        label: "Arabari JFM & Nilgiri Biosphere",
        x: 34,
        y: 58,
        badge: "Arabari 1971–72 • 1st BR",
        description: "Arabari (Paschim Medinipur) pioneered Joint Forest Management; Nilgiri (1986) was India's 1st Biosphere Reserve.",
        examTip: "West Bengal holds >42% of India's mangrove cover.",
        svgRegion: { type: "circle", cx: 545, cy: 495, r: 42 },
      },
      {
        id: "wb-national-parks",
        label: "WB 6 National Parks (North & Sundarbans)",
        x: 74,
        y: 34,
        badge: "Su-Bu-Ja-Go-Ne-Si",
        description: "North Bengal: Singalila, Neora Valley, Gorumara, Jaldapara, Buxa; South: Sundarbans NP & Ramsar Wetland.",
        examTip: "Sundarban Wetland (2019) is the largest Ramsar site in India.",
        svgRegion: { type: "circle", cx: 1300, cy: 295, r: 105 },
      },
    ],
  },
  geoTribesCensus2011: {
    imageSrc: "/images/geo-tribes-census-2011.svg",
    imageAlt: "Tribes and Census 2011 Map of India and West Bengal",
    title: "Census 2011, Tribes & HDI",
    hotspots: [
      {
        id: "census-india-wb",
        label: "Census 2011 State Extremes",
        x: 28,
        y: 58,
        badge: "Kerala 94% • Bihar 1,106",
        description: "Bihar highest density (1,106) & lowest literacy (61.8%); Kerala highest literacy (94%) & sex ratio (1,084).",
        examTip: "1921 is the 'Year of Great Divide' in Indian demography.",
        svgRegion: { type: "circle", cx: 500, cy: 445, r: 52 },
      },
      {
        id: "wb-district-extremes",
        label: "WB Census Extremes (Purba Medinipur & Kolkata)",
        x: 74,
        y: 70,
        badge: "87.02% Lit • -1.67% Kolkata",
        description: "Purba Medinipur tops literacy (87.02%); Uttar Dinajpur lowest (59.07%); Kolkata highest density (24,306) & -1.67% growth.",
        examTip: "Kolkata showed negative decadal growth (-1.67%) in 2001–11.",
        svgRegion: { type: "circle", cx: 1235, cy: 745, r: 78 },
      },
      {
        id: "tribes-languages-hdi",
        label: "WB Tribes & Toto PVTG (Totopara)",
        x: 78,
        y: 30,
        badge: "Toto • Santhal • Lodha • Birhor",
        description: "Santhal (>51% of WB STs); 3 WB PVTGs: Toto (Totopara, Alipurduar), Lodha (Jhargram), Birhor (Purulia).",
        examTip: "Toto tribe lives exclusively in Totopara, Alipurduar district.",
        svgRegion: { type: "circle", cx: 1335, cy: 270, r: 52 },
      },
    ],
  },
  geoUrbanisationPlanning: {
    imageSrc: "/images/geo-urbanisation-planning.svg",
    imageAlt: "Urbanisation and Regional Planning Map of India and West Bengal",
    title: "Urbanisation & Regional Planning",
    hotspots: [
      {
        id: "census-urban",
        label: "India Mega UAs & Urban %",
        x: 26,
        y: 48,
        badge: "Delhi • Mumbai • Kolkata",
        description: "India 31.16% urbanised (Goa 62.17% highest, Himachal 10% lowest); WB 31.87% urbanised.",
        examTip: "Kolkata UA and Asansol UA are WB's two Million+ Urban Agglomerations.",
        svgRegion: { type: "circle", cx: 345, cy: 365, r: 45 },
      },
      {
        id: "multi-level-plan",
        label: "DVC Damodar Basin (1948)",
        x: 70,
        y: 62,
        badge: "Ti-Ko-Mai-Pan • TVA Model",
        description: "DVC modelled on TVA (USA) with Tilaiya, Konar, Maithon & Panchet dams along the Damodar–Barakar system.",
        examTip: "NITI Aayog replaced the Planning Commission on 1 January 2015.",
        svgFlowPath: "M 975 595 Q 1085 612 1165 655 T 1215 755",
      },
      {
        id: "dvc-planned-towns",
        label: "WB Planned Towns & Haldia",
        x: 76,
        y: 72,
        badge: "Kalyani • New Town • Haldia",
        description: "Kalyani (B.C. Roy), Bidhannagar/Salt Lake, New Town, Durgapur, and Haldia; Bankura lowest urban % (8.33%).",
        examTip: "Article 243ZD mandates District Planning Committees (DPC).",
        svgRegion: { type: "circle", cx: 1245, cy: 730, r: 65 },
      },
    ],
  },
  geoAgricultureCropsWb: {
    imageSrc: "/images/geo-agriculture-crops-wb.svg",
    imageAlt: "Agriculture, Cropping Belts and WB 6 Agro-Climatic Zones Map",
    title: "Agriculture, Land Use & Allied Sectors",
    hotspots: [
      {
        id: "cropping-seasons",
        label: "India Wheat, Cotton & Tea Belts",
        x: 26,
        y: 44,
        badge: "Green Rev • Black Soil",
        description: "Punjab–UP Wheat belt (Green Revolution); Deccan Black Soil Cotton; Assam & WB Tea; Karnataka Coffee.",
        examTip: "Darjeeling Tea was India's very first GI-tagged product (2004).",
        svgRegion: { type: "circle", cx: 315, cy: 330, r: 72 },
      },
      {
        id: "land-use-green-rev",
        label: "Purba Bardhaman (Rice Bowl) & Hooghly Jute",
        x: 74,
        y: 66,
        badge: "WB #1 Rice & Jute",
        description: "Aus, Aman (~70%), Boro rice; Purba Bardhaman 'Rice Bowl of WB'; Hooghly Jute & Potato belt.",
        examTip: "CACP recommends MSP; FCI procures for PDS under NFSA (2013).",
        svgRegion: { type: "circle", cx: 1215, cy: 660, r: 68 },
      },
      {
        id: "wb-zones-allied",
        label: "Darjeeling Tea, Malda Mango & Shankarpur",
        x: 76,
        y: 44,
        badge: "6 WB Agro-Zones • Fisheries",
        description: "Darjeeling Tea (1st GI), Malda Fazli Mango & Silk, Uttar Dinajpur Tulaipanji, Shankarpur–Petuaghat marine fishing.",
        examTip: "NBSS&LUP divided India into 20 Agro-Ecological Regions.",
        svgRegion: { type: "circle", cx: 1220, cy: 465, r: 55 },
      },
    ],
  },
  geoMineralsEnergyIndustries: {
    imageSrc: "/images/geo-minerals-energy-industries.svg",
    imageAlt: "Minerals, Energy and Industrial Regions Map of India and West Bengal",
    title: "Minerals, Energy & Industries",
    hotspots: [
      {
        id: "minerals-thermal",
        label: "Chota Nagpur & Steel Belt ('Bhi-Ru-Du')",
        x: 34,
        y: 52,
        badge: "Bhilai • Rourkela • Bokaro",
        description: "Chota Nagpur mineral heartland powering Bhilai (USSR), Rourkela (Germany), Bokaro & Vizag shore-based steel.",
        examTip: "Sidrapong (Darjeeling, 1897) was India's first hydroelectric station.",
        svgRegion: { type: "circle", cx: 485, cy: 500, r: 78 },
      },
      {
        id: "nuclear-renewables",
        label: "Nuclear, Solar (Bhadla) & Wind (Muppandal)",
        x: 24,
        y: 58,
        badge: "Tarapur • Kudankulam • Bhadla",
        description: "Tarapur (1st nuclear) & Bombay High oil; Bhadla Solar (#1 Rajasthan); Kudankulam & Muppandal Wind (#1 TN).",
        examTip: "Tarapur (1969) was India's first nuclear power plant; Kudankulam is the largest.",
        svgRegion: { type: "circle", cx: 245, cy: 385, r: 58 },
      },
      {
        id: "industries-belts",
        label: "Raniganj–Durgapur & Hooghly Belt",
        x: 72,
        y: 66,
        badge: "Ruhr of India • Rishra 1855",
        description: "Raniganj (1774 coal), Durgapur Steel (UK), IISCO Burnpur, CLW; Hooghly Jute (Rishra), Haldia & Falta SEZ.",
        examTip: "Coal India Limited (Maharatna PSU) is headquartered in Kolkata.",
        svgRegion: { type: "circle", cx: 1125, cy: 610, r: 68 },
      },
    ],
  },
  geoTransportPortsWbDistricts: {
    imageSrc: "/images/geo-transport-ports-wb-districts.svg",
    imageAlt: "Highways, NW-1, 13 Major Ports and West Bengal 5 Divisions Map",
    title: "Transport, Ports & WB 23 Districts",
    hotspots: [
      {
        id: "highways-rail-nw1",
        label: "Golden Quadrilateral & NH-44",
        x: 30,
        y: 50,
        badge: "5,846 km GQ • NH-44 Longest",
        description: "Golden Quadrilateral links Delhi–Mumbai–Chennai–Kolkata; NH-44 links Srinagar to Kanyakumari (~3,745 km).",
        examTip: "Kolkata is the only city in India with 3 Railway Zone headquarters.",
        svgFlowPath: "M 345 365 L 250 580 L 420 715 L 590 505 L 345 365",
      },
      {
        id: "major-ports",
        label: "13 Major Ports & NW-1 (Prayagraj–Haldia)",
        x: 38,
        y: 54,
        badge: "NW-1 1,620 km • Riverine Port",
        description: "West Coast: Kandla, Mumbai, JNPT, Mormugao, Mangalore, Kochi; East: Kolkata/Haldia, Paradip, Vizag, Ennore, Chennai, Tuticorin.",
        examTip: "Kolkata (Syama Prasad Mookerjee Port) is India's only major riverine port.",
        svgFlowPath: "M 455 445 L 520 440 L 585 455 L 590 515",
      },
      {
        id: "wb-divisions-gi",
        label: "WB NW-1, 5 Divisions, UNESCO & GI",
        x: 74,
        y: 66,
        badge: "5 Divisions • 23 Districts",
        description: "Presidency, Burdwan, Medinipur, Malda & Jalpaiguri divisions; Santiniketan (UNESCO 2023), Andal airport, Haldia.",
        examTip: "Hooghly HQ: Chinsurah | Birbhum HQ: Suri | Purba Medinipur HQ: Tamluk | State Animal: Fishing Cat.",
        svgFlowPath: "M 1196 469 Q 1242 595 1236 725 T 1211 786",
      },
    ],
  },
  geoSubcontinentPhysicalEconomic: {
    imageSrc: "/images/geo-subcontinent-physical-economic.svg",
    imageAlt: "Physical Relief and Economic Atlas of the Indian Subcontinent",
    title: "Subcontinent: Physical & Economic Atlas",
    hotspots: [
      {
        id: "subcontinent-physical-relief",
        label: "Physical Subcontinent: Mountains, Rivers & Plateaus",
        x: 26,
        y: 44,
        badge: "Himalayas • Deccan • Thar • Ghats",
        description: "Himalayan–Karakoram arc (K2, Kanchenjunga), Indo-Gangetic alluvial plains, Thar Desert, Deccan Trap, and Western/Eastern Ghats.",
        examTip: "Indus, Ganga & Brahmaputra are antecedent Himalayan rivers predating the uplift.",
        svgFlowPath: "M 255 222 Q 415 352 670 345",
      },
      {
        id: "subcontinent-economic-belts",
        label: "Economic Subcontinent: Minerals & Industrial Belts",
        x: 74,
        y: 52,
        badge: "Chota Nagpur • Mumbai–Pune • PB–HR",
        description: "Chota Nagpur mineral heartland (Jharia–Raniganj coal, Singhbhum iron), Mumbai–Pune & Bengaluru–Chennai hubs, and Punjab–Haryana agro belt.",
        examTip: "Chota Nagpur Plateau is called the 'Ruhr of India' for its coal-iron concentration.",
        svgRegion: { type: "circle", cx: 1258, cy: 482, r: 62 },
      },
      {
        id: "subcontinent-ports-corridors",
        label: "Golden Quadrilateral & 13 Major Ports",
        x: 74,
        y: 66,
        badge: "5,846 km GQ • 13 Major Ports",
        description: "Golden Quadrilateral links Delhi–Mumbai–Chennai–Kolkata; key ports include Kandla, Mumbai/JNPT, Kochi, Chennai, Visakhapatnam & Kolkata–Haldia.",
        examTip: "Kandla (Deendayal) is a tidal port; Visakhapatnam is the deepest landlocked port.",
        svgFlowPath: "M 1074 368 Q 980 480 984 579 Q 1045 645 1136 708 Q 1235 620 1301 500 Q 1190 420 1074 368",
      },
    ],
  },
} satisfies Record<string, InteractiveEditorialStageProps>;
