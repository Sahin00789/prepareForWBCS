import { EDITORIAL_VISUALS } from "@/data/editorialVisuals";

export type VisualKey = keyof typeof EDITORIAL_VISUALS;

export interface GeoVisualEntry {
  key: VisualKey;
  label: string;
  caption: string;
}

/** One interactive explainer graphic for each WBCS Geography chapter. */
export const GEO_VISUAL_MAP: Record<string, GeoVisualEntry> = {
  "earth-solar-system-latitudes-longitudes": { key: "geoEarthSolarGrid", label: "Solar & Grid", caption: "Interactive Visual: Solar System, Coordinate Grid & Seasons" },
  "interior-of-earth-rocks-earthquakes-volcanoes": { key: "geoEarthInteriorRocks", label: "Earth Interior", caption: "Interactive Visual: Interior Layers, Discontinuities & Rock Cycle" },
  "plate-tectonics-continental-drift-landforms": { key: "geoPlateTectonicsLandforms", label: "Plates & Landforms", caption: "Interactive Visual: Plate Boundaries & Geomorphic Landforms" },
  "atmosphere-pressure-winds-cyclones": { key: "geoAtmosphereWinds", label: "Atmosphere & Winds", caption: "Interactive Visual: Atmospheric Layers, Pressure Belts & Cyclones" },
  "oceanography-relief-currents-coral-reefs": { key: "geoOceanographyCurrents", label: "Oceanography", caption: "Interactive Visual: Seafloor Relief, Tides & Ocean Currents" },
  "india-wb-location-geological-structure": { key: "geoIndiaWbLocation", label: "Location & Borders", caption: "Interactive Visual: India & West Bengal Frontiers & Geology" },
  "physiography-india-and-west-bengal": { key: "geoPhysiographyIndiaWb", label: "Physiography", caption: "Interactive Visual: Himalayas, Plains & West Bengal 3 Relief Zones" },
  "drainage-systems-india-west-bengal": { key: "geoDrainageRiversWb", label: "Drainage & Rivers", caption: "Interactive Visual: Himalayan, Peninsular & West Bengal Rivers" },
  "water-resources-lakes-waterfalls-disputes": { key: "geoDrainageRiversWb", label: "Water & Dams", caption: "Interactive Visual: River Basins, Lakes, Disputes & Projects" },
  "climate-monsoon-disasters-india-wb": { key: "geoMonsoonClimate", label: "Monsoon & Climate", caption: "Interactive Visual: Monsoon Mechanism, Koppen & Rainfall Zones" },
  "soils-vegetation-wildlife-india-wb": { key: "geoSoilsForestsParks", label: "Soils & Forests", caption: "Interactive Visual: ICAR Soils, Forests & WB 6 National Parks" },
  "natural-vegetation-national-parks-india-wb": { key: "geoSoilsForestsParks", label: "Parks & Biosphere", caption: "Interactive Visual: Forests, Arabari JFM & WB Protected Areas" },
  "environmental-hazards-disasters-india-wb": { key: "geoMonsoonClimate", label: "Hazards & EIA", caption: "Interactive Visual: Seismic Zones, Cyclones, Arsenic & EPA 1986" },
  "racial-ethnic-tribal-geography-india-wb": { key: "geoTribesCensus2011", label: "Tribes & Culture", caption: "Interactive Visual: WB Tribes (Santhal, Toto, Lodha) & Diversity" },
  "population-demography-census-2011-india-wb": { key: "geoTribesCensus2011", label: "Census 2011", caption: "Interactive Visual: Census 2011 India vs West Bengal Metrics" },
  "cultural-regions-languages-literacy-hdi-india-wb": { key: "geoTribesCensus2011", label: "Languages & HDI", caption: "Interactive Visual: 22 Scheduled Languages, TFR & HDI" },
  "settlements-urbanisation-regional-planning-india-wb": { key: "geoUrbanisationPlanning", label: "Urban & DVC", caption: "Interactive Visual: Census Town Criteria, Urbanisation & DVC" },
  "regional-development-planning-india-wb": { key: "geoUrbanisationPlanning", label: "Regional Planning", caption: "Interactive Visual: Multi-Level Planning (Art. 243ZD) & DVC" },
  "political-geography-borders-federalism-india": { key: "geoIndiaWbLocation", label: "Political Borders", caption: "Interactive Visual: International Borders, Siliguri Corridor & LBA" },
  "agriculture-irrigation-agro-climatic-india-wb": { key: "geoAgricultureCropsWb", label: "Agri & Crops", caption: "Interactive Visual: Kharif/Rabi/Zaid, WB Crops & 6 Agro-Zones" },
  "land-utilization-green-revolution-food-security-india": { key: "geoAgricultureCropsWb", label: "Land Use & MSP", caption: "Interactive Visual: 9-Fold Land Use, Green Revolution & NFSA 2013" },
  "spatial-organisation-agriculture-revolutions-india-wb": { key: "geoAgricultureCropsWb", label: "Allied Sectors", caption: "Interactive Visual: Cropping Intensity, Fisheries & Sericulture" },
  "biotic-marine-resources-livestock-fisheries-india-wb": { key: "geoAgricultureCropsWb", label: "Livestock & Fish", caption: "Interactive Visual: White/Blue Revolution & Marine EEZ" },
  "multipurpose-river-projects-india-wb": { key: "geoDrainageRiversWb", label: "Multipurpose Dams", caption: "Interactive Visual: Tehri, Hirakud, Bhakra, DVC & Farakka" },
  "mineral-energy-resources-india-wb": { key: "geoMineralsEnergyIndustries", label: "Minerals & Power", caption: "Interactive Visual: Raniganj, Thermal, Hydro & Nuclear Plants" },
  "energy-resources-conventional-renewable-india-wb": { key: "geoMineralsEnergyIndustries", label: "Renewables", caption: "Interactive Visual: Solar, Wind, ISA, Geothermal & Tidal Energy" },
  "industries-industrial-regions-india-wb": { key: "geoMineralsEnergyIndustries", label: "Industries", caption: "Interactive Visual: Steel Plants, Hooghly & Durgapur Belts" },
  "tourism-ecotourism-services-sez-india-wb": { key: "geoTransportPortsWbDistricts", label: "Tourism & SEZ", caption: "Interactive Visual: WB UNESCO Sites, Falta SEZ & GI Tags" },
  "transport-ports-trade-india-wb": { key: "geoTransportPortsWbDistricts", label: "Transport & Ports", caption: "Interactive Visual: NH-44, 3 Rail HQs, NW-1 & 13 Major Ports" },
  "west-bengal-districts-regional-geography": { key: "geoTransportPortsWbDistricts", label: "WB 23 Districts", caption: "Interactive Visual: 5 Divisions, 23 Districts, UNESCO & GI Tags" },
};

/** Curated multi-diagram sets for WBCS History chapters. */
export const HISTORY_VISUAL_KEYS: Record<string, VisualKey[]> = {
  "indus-valley-civilisation": ["ivcTimeline", "ivcTownPlanning", "ivcPashupatiSeal", "ivcTradeEconomy", "ivcDecline"],
  "human-evolution-old-stone-age": ["oldStoneEvolution", "oldStoneSitesMap", "oldStoneTools"],
  "neolithic-age": ["neolithicRevolution", "neolithicAxesLiving", "neolithicSitesMap"],
  "chalcolithic-cultures": ["chalcolithicSitesMap", "chalcolithicPotteryHoards", "chalcolithicBurialsLimits"],
  "vedic-age": ["vedicExpansionMap", "vedicSocietyPolity", "vedicChariotPGW", "vedicGodsTexts"],
  "buddhism-and-jainism": ["buddhismJainismCauses", "jainismTirthankarasCouncils", "buddhaLifeDoctrines", "buddhistCouncilsSitesMap"],
  "mauryan-empire": ["mauryanRulersSources", "ashokanEdictsDhamma", "mauryanEmpireMap", "mauryanAdminArt"],
  "gupta-period": ["guptaRulersTimeline", "guptaEmpireMap", "guptaAdminSociety", "guptaGoldenAgeCulture"],
  "delhi-sultanate": ["sultanateDynastiesTimeline", "alauddinTughlaqReforms", "sultanateEmpireBengalMap", "sultanateAdminArchitecture"],
  "revolt-of-1857": ["revolt1857Causes", "revolt1857CentersMap", "revolt1857NatureFailure", "revolt1857Act1858"],
  "mahajanapadas-and-magadha": ["mahajanapadasMap", "magadhaDynastiesRise", "alexanderIranianInvasions"],
  "sources-of-ancient-india": ["ancientSourcesArchCoins", "ancientLitForeignAccounts", "indianLinguisticFamiliesMap"],
  "post-mauryan-and-sangam": ["postMauryanCentralAsians", "satavahanaDeccanArt", "sangamAgeSouthMap"],
  "post-gupta-harsha-bengal": ["ancientBengalPalasSenasMap", "harshaPallavaChalukya"],
  "ancient-philosophy-and-legacy": ["shadDarshanaPhilosophy", "asianCulturalScienceLegacy"],
  "early-medieval-palas-cholas-turks": ["tripartiteCholaEmpireMap", "cholaAdminTurkishConquest"],
  "bengal-sultanate-and-nawabs": ["bengalSultanateNawabsMap", "bengalArchitectureCulture"],
  "vijayanagara-and-bahmani": ["vijayanagaraBahmaniMap", "krishnadevarayaGawanTalikota"],
  "bhakti-and-sufi-movements": ["bhaktiSufiSaintsMap", "nirgunaSagunaSufiSilsilas"],
  "mughal-empire-babur-akbar": ["mughalBaburAkbarMap", "akbarMansabdariSulhIKul"],
  "mughal-empire-jahangir-aurangzeb": ["mughalClimaxAurangzebMap", "shahJahanAurangzebCrisis"],
  "maratha-empire-and-shivaji": ["marathaSwarajyaMap", "shivajiAshtapradhanChauth"],
  "advent-of-europeans-british-expansion": ["europeanTradingPostsMap", "britishConquestWarsPolicies"],
  "economic-impact-land-revenue-systems": ["landRevenueSystemsMap", "drainOfWealthDeindustrialisation"],
  "peoples-resistance-before-1857": ["bengalTribalPeasantRevoltsMap", "indigoSanthalTebhagaLeaders"],
  "socio-religious-reform-movements": ["bengalRenaissanceReformers", "panIndiaSocioReligiousReforms"],
  "indian-national-congress-moderates": ["preCongressToInc1885", "moderatesEconomicCritique"],
  "swadeshi-extremists-revolutionary-phase-1": ["swadeshiPartitionBengal1905", "revolutionaryPhase1GhadarHomerule"],
  "gandhi-emergence-rowlatt-non-cooperation": ["gandhiEarlySatyagrahas1915", "gandhianMethodsNcmChauriChaura"],
  "swarajists-and-1920s-revolutionaries": ["swarajistsHsra1920s", "bengalRevolutionariesSuryaSen"],
  "simon-commission-civil-disobedience": ["simonLahoreDandi1927", "rtcGandhiIrwinPoonaPact"],
  "quit-india-subhas-bose-ina": ["quitIndia1942ParallelGovts", "subhasBoseInaAzadHind"],
  "independence-and-partition-1947": ["inaTrialsRinCabinetMission", "mountbattenPlanPartition1947"],
  "constitutional-acts-governor-generals": ["constitutionalActs17731935", "governorGeneralsViceroysWbcs"],
  "development-of-indian-press-and-education": ["indianPressHistoryActs", "modernEducationCommittees"],
};

/** Curated multi-version Indian Subcontinent & WB map sets for Geography chapters. */
const GEO_MULTI_VERSIONS: Record<string, VisualKey[]> = {
  "india-wb-location-geological-structure": ["geoIndiaWbLocation", "geoSubcontinentPhysicalEconomic", "geoPhysiographyIndiaWb"],
  "physiography-india-and-west-bengal": ["geoPhysiographyIndiaWb", "geoSubcontinentPhysicalEconomic", "geoDrainageRiversWb", "geoSoilsForestsParks"],
  "drainage-systems-india-west-bengal": ["geoDrainageRiversWb", "geoSubcontinentPhysicalEconomic", "geoPhysiographyIndiaWb", "geoSoilsForestsParks"],
  "water-resources-lakes-waterfalls-disputes": ["geoDrainageRiversWb", "geoSubcontinentPhysicalEconomic", "geoUrbanisationPlanning"],
  "multipurpose-river-projects-india-wb": ["geoDrainageRiversWb", "geoSubcontinentPhysicalEconomic", "geoUrbanisationPlanning"],
  "soils-vegetation-wildlife-india-wb": ["geoSoilsForestsParks", "geoSubcontinentPhysicalEconomic", "geoPhysiographyIndiaWb", "geoDrainageRiversWb"],
  "natural-vegetation-national-parks-india-wb": ["geoSoilsForestsParks", "geoSubcontinentPhysicalEconomic", "geoPhysiographyIndiaWb", "geoDrainageRiversWb"],
  "climate-monsoon-disasters-india-wb": ["geoMonsoonClimate", "geoPhysiographyIndiaWb", "geoDrainageRiversWb"],
  "environmental-hazards-disasters-india-wb": ["geoMonsoonClimate", "geoSoilsForestsParks", "geoDrainageRiversWb"],
  "agriculture-irrigation-agro-climatic-india-wb": ["geoAgricultureCropsWb", "geoSubcontinentPhysicalEconomic", "geoDrainageRiversWb"],
  "land-utilization-green-revolution-food-security-india": ["geoAgricultureCropsWb", "geoSubcontinentPhysicalEconomic", "geoSoilsForestsParks"],
  "spatial-organisation-agriculture-revolutions-india-wb": ["geoAgricultureCropsWb", "geoSubcontinentPhysicalEconomic", "geoMineralsEnergyIndustries"],
  "mineral-energy-resources-india-wb": ["geoMineralsEnergyIndustries", "geoSubcontinentPhysicalEconomic", "geoTransportPortsWbDistricts"],
  "energy-resources-conventional-renewable-india-wb": ["geoMineralsEnergyIndustries", "geoSubcontinentPhysicalEconomic", "geoDrainageRiversWb"],
  "industries-industrial-regions-india-wb": ["geoMineralsEnergyIndustries", "geoSubcontinentPhysicalEconomic", "geoUrbanisationPlanning"],
  "settlements-urbanisation-regional-planning-india-wb": ["geoUrbanisationPlanning", "geoSubcontinentPhysicalEconomic", "geoDrainageRiversWb"],
  "regional-development-planning-india-wb": ["geoUrbanisationPlanning", "geoSubcontinentPhysicalEconomic", "geoMineralsEnergyIndustries"],
  "transport-ports-trade-india-wb": ["geoTransportPortsWbDistricts", "geoSubcontinentPhysicalEconomic", "geoMineralsEnergyIndustries"],
  "west-bengal-districts-regional-geography": ["geoTransportPortsWbDistricts", "geoDrainageRiversWb", "geoSoilsForestsParks", "geoPhysiographyIndiaWb"],
};

export function getVisualKeysForTopic(slug: string): VisualKey[] {
  const multi = GEO_MULTI_VERSIONS[slug];
  if (multi) return multi;
  const geo = GEO_VISUAL_MAP[slug];
  if (geo) return [geo.key];
  return HISTORY_VISUAL_KEYS[slug] ?? [];
}
