import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllReadyTopics, getTopic } from "@/data/exams";
import { indusValleyTopicBn } from "@/data/topics/indus-valley-bn";
import { SITE } from "@/lib/site";
import { GeoAtlasMap } from "@/components/GeoAtlasMap";
import { InteractiveEditorialStage } from "@/components/InteractiveEditorialStage";
import { EDITORIAL_VISUALS } from "@/data/editorialVisuals";
import { GEO_VISUAL_MAP, getVisualKeysForTopic } from "@/data/visualTopics";
import {
  CityPlanVisualCard,
  TradeAndBrickVisualCard,
} from "@/components/CityPlanVisualCard";
import { oldStoneAgeTopicBn } from "@/data/topics/old-stone-age-bn";
import { neolithicAgeTopicBn } from "@/data/topics/neolithic-age-bn";
import { chalcolithicCulturesTopicBn } from "@/data/topics/chalcolithic-cultures-bn";
import { vedicAgeTopicBn } from "@/data/topics/vedic-age-bn";
import { buddhismAndJainismTopicBn } from "@/data/topics/buddhism-and-jainism-bn";
import { mauryanEmpireTopicBn } from "@/data/topics/mauryan-empire-bn";
import { guptaPeriodTopicBn } from "@/data/topics/gupta-period-bn";
import { delhiSultanateTopicBn } from "@/data/topics/delhi-sultanate-bn";
import { revoltOf1857TopicBn } from "@/data/topics/revolt-of-1857-bn";
import { mahajanapadasAndMagadhaTopicBn } from "@/data/topics/mahajanapadas-and-magadha-bn";
import { sourcesOfAncientIndiaTopicBn } from "@/data/topics/sources-of-ancient-india-bn";
import { postMauryanAndSangamTopicBn } from "@/data/topics/post-mauryan-and-sangam-bn";
import { postGuptaHarshaBengalTopicBn } from "@/data/topics/post-gupta-harsha-bengal-bn";
import { ancientPhilosophyAndLegacyTopicBn } from "@/data/topics/ancient-philosophy-and-legacy-bn";
import { earlyMedievalPalasCholasTurksTopicBn } from "@/data/topics/early-medieval-palas-cholas-turks-bn";
import { bengalSultanateAndNawabsTopicBn } from "@/data/topics/bengal-sultanate-and-nawabs-bn";
import { vijayanagaraAndBahmaniTopicBn } from "@/data/topics/vijayanagara-and-bahmani-bn";
import { bhaktiAndSufiMovementsTopicBn } from "@/data/topics/bhakti-and-sufi-movements-bn";
import { mughalEmpireBaburAkbarTopicBn } from "@/data/topics/mughal-empire-babur-akbar-bn";
import { mughalEmpireJahangirAurangzebTopicBn } from "@/data/topics/mughal-empire-jahangir-aurangzeb-bn";
import { marathaEmpireAndShivajiTopicBn } from "@/data/topics/maratha-empire-and-shivaji-bn";
import { adventOfEuropeansBritishExpansionTopicBn } from "@/data/topics/advent-of-europeans-british-expansion-bn";
import { economicImpactLandRevenueTopicBn } from "@/data/topics/economic-impact-land-revenue-systems-bn";
import { peoplesResistanceBefore1857TopicBn } from "@/data/topics/peoples-resistance-before-1857-bn";
import { socioReligiousReformMovementsTopicBn } from "@/data/topics/socio-religious-reform-movements-bn";
import { indianNationalCongressModeratesTopicBn } from "@/data/topics/indian-national-congress-moderates-bn";
import { swadeshiExtremistsRevolutionaryPhase1TopicBn } from "@/data/topics/swadeshi-extremists-revolutionary-phase-1-bn";
import { gandhiEmergenceRowlattNcmTopicBn } from "@/data/topics/gandhi-emergence-rowlatt-non-cooperation-bn";
import { swarajistsAnd1920sRevolutionariesTopicBn } from "@/data/topics/swarajists-and-1920s-revolutionaries-bn";
import { simonCommissionCivilDisobedienceTopicBn } from "@/data/topics/simon-commission-civil-disobedience-bn";
import { quitIndiaSubhasBoseInaTopicBn } from "@/data/topics/quit-india-subhas-bose-ina-bn";
import { independenceAndPartition1947TopicBn } from "@/data/topics/independence-and-partition-1947-bn";
import { constitutionalActsGovernorGeneralsTopicBn } from "@/data/topics/constitutional-acts-governor-generals-bn";
import { developmentOfIndianPressAndEducationTopicBn } from "@/data/topics/development-of-indian-press-and-education-bn";
import { indiaWbLocationGeologicalStructureTopicBn } from "@/data/topics/india-wb-location-geological-structure-bn";
import { physiographyIndiaAndWestBengalTopicBn } from "@/data/topics/physiography-india-and-west-bengal-bn";
import { drainageSystemsIndiaWestBengalTopicBn } from "@/data/topics/drainage-systems-india-west-bengal-bn";
import { climateMonsoonDisastersIndiaWbTopicBn } from "@/data/topics/climate-monsoon-disasters-india-wb-bn";
import { soilsVegetationWildlifeIndiaWbTopicBn } from "@/data/topics/soils-vegetation-wildlife-india-wb-bn";
import { racialEthnicTribalGeographyIndiaWbTopicBn } from "@/data/topics/racial-ethnic-tribal-geography-india-wb-bn";
import { populationDemographyCensus2011IndiaWbTopicBn } from "@/data/topics/population-demography-census-2011-india-wb-bn";
import { settlementsUrbanisationRegionalPlanningIndiaWbTopicBn } from "@/data/topics/settlements-urbanisation-regional-planning-india-wb-bn";
import { agricultureIrrigationAgroClimaticIndiaWbTopicBn } from "@/data/topics/agriculture-irrigation-agro-climatic-india-wb-bn";
import { mineralEnergyResourcesIndiaWbTopicBn } from "@/data/topics/mineral-energy-resources-india-wb-bn";
import { industriesIndustrialRegionsIndiaWbTopicBn } from "@/data/topics/industries-industrial-regions-india-wb-bn";
import { transportPortsTradeIndiaWbTopicBn } from "@/data/topics/transport-ports-trade-india-wb-bn";
import { waterResourcesLakesWaterfallsDisputesTopicBn } from "@/data/topics/water-resources-lakes-waterfalls-disputes-bn";
import { naturalVegetationNationalParksIndiaWbTopicBn } from "@/data/topics/natural-vegetation-national-parks-india-wb-bn";
import { environmentalHazardsDisastersIndiaWbTopicBn } from "@/data/topics/environmental-hazards-disasters-india-wb-bn";
import { politicalGeographyBordersFederalismIndiaTopicBn } from "@/data/topics/political-geography-borders-federalism-india-bn";
import { regionalDevelopmentPlanningIndiaWbTopicBn } from "@/data/topics/regional-development-planning-india-wb-bn";
import { culturalRegionsLanguagesLiteracyHdiIndiaWbTopicBn } from "@/data/topics/cultural-regions-languages-literacy-hdi-india-wb-bn";
import { spatialOrganisationAgricultureRevolutionsIndiaWbTopicBn } from "@/data/topics/spatial-organisation-agriculture-revolutions-india-wb-bn";
import { energyResourcesConventionalRenewableIndiaWbTopicBn } from "@/data/topics/energy-resources-conventional-renewable-india-wb-bn";
import { tourismEcotourismServicesSezIndiaWbTopicBn } from "@/data/topics/tourism-ecotourism-services-sez-india-wb-bn";
import { westBengalDistrictsRegionalGeographyTopicBn } from "@/data/topics/west-bengal-districts-regional-geography-bn";
import { multipurposeRiverProjectsIndiaWbTopicBn } from "@/data/topics/multipurpose-river-projects-india-wb-bn";
import { earthSolarSystemLatitudesLongitudesTopicBn } from "@/data/topics/earth-solar-system-latitudes-longitudes-bn";
import { interiorOfEarthRocksEarthquakesVolcanoesTopicBn } from "@/data/topics/interior-of-earth-rocks-earthquakes-volcanoes-bn";
import { plateTectonicsContinentalDriftLandformsTopicBn } from "@/data/topics/plate-tectonics-continental-drift-landforms-bn";
import { atmospherePressureWindsCyclonesTopicBn } from "@/data/topics/atmosphere-pressure-winds-cyclones-bn";
import { oceanographyReliefCurrentsCoralReefsTopicBn } from "@/data/topics/oceanography-relief-currents-coral-reefs-bn";
import { bioticMarineResourcesLivestockFisheriesIndiaWbTopicBn } from "@/data/topics/biotic-marine-resources-livestock-fisheries-india-wb-bn";
import { landUtilizationGreenRevolutionFoodSecurityIndiaTopicBn } from "@/data/topics/land-utilization-green-revolution-food-security-india-bn";
import type { Topic } from "@/types/content";
import { TopicSplitWorkspace, VisualSlide } from "@/components/TopicSplitWorkspace";

const EXTRA_BN_TOPICS: Record<string, Topic> = {
  "india-wb-location-geological-structure": indiaWbLocationGeologicalStructureTopicBn,
  "physiography-india-and-west-bengal": physiographyIndiaAndWestBengalTopicBn,
  "drainage-systems-india-west-bengal": drainageSystemsIndiaWestBengalTopicBn,
  "climate-monsoon-disasters-india-wb": climateMonsoonDisastersIndiaWbTopicBn,
  "soils-vegetation-wildlife-india-wb": soilsVegetationWildlifeIndiaWbTopicBn,
  "racial-ethnic-tribal-geography-india-wb": racialEthnicTribalGeographyIndiaWbTopicBn,
  "population-demography-census-2011-india-wb": populationDemographyCensus2011IndiaWbTopicBn,
  "settlements-urbanisation-regional-planning-india-wb": settlementsUrbanisationRegionalPlanningIndiaWbTopicBn,
  "agriculture-irrigation-agro-climatic-india-wb": agricultureIrrigationAgroClimaticIndiaWbTopicBn,
  "mineral-energy-resources-india-wb": mineralEnergyResourcesIndiaWbTopicBn,
  "industries-industrial-regions-india-wb": industriesIndustrialRegionsIndiaWbTopicBn,
  "transport-ports-trade-india-wb": transportPortsTradeIndiaWbTopicBn,
  "water-resources-lakes-waterfalls-disputes": waterResourcesLakesWaterfallsDisputesTopicBn,
  "natural-vegetation-national-parks-india-wb": naturalVegetationNationalParksIndiaWbTopicBn,
  "environmental-hazards-disasters-india-wb": environmentalHazardsDisastersIndiaWbTopicBn,
  "political-geography-borders-federalism-india": politicalGeographyBordersFederalismIndiaTopicBn,
  "regional-development-planning-india-wb": regionalDevelopmentPlanningIndiaWbTopicBn,
  "cultural-regions-languages-literacy-hdi-india-wb": culturalRegionsLanguagesLiteracyHdiIndiaWbTopicBn,
  "spatial-organisation-agriculture-revolutions-india-wb": spatialOrganisationAgricultureRevolutionsIndiaWbTopicBn,
  "energy-resources-conventional-renewable-india-wb": energyResourcesConventionalRenewableIndiaWbTopicBn,
  "tourism-ecotourism-services-sez-india-wb": tourismEcotourismServicesSezIndiaWbTopicBn,
  "west-bengal-districts-regional-geography": westBengalDistrictsRegionalGeographyTopicBn,
  "multipurpose-river-projects-india-wb": multipurposeRiverProjectsIndiaWbTopicBn,
  "earth-solar-system-latitudes-longitudes": earthSolarSystemLatitudesLongitudesTopicBn,
  "interior-of-earth-rocks-earthquakes-volcanoes": interiorOfEarthRocksEarthquakesVolcanoesTopicBn,
  "plate-tectonics-continental-drift-landforms": plateTectonicsContinentalDriftLandformsTopicBn,
  "atmosphere-pressure-winds-cyclones": atmospherePressureWindsCyclonesTopicBn,
  "oceanography-relief-currents-coral-reefs": oceanographyReliefCurrentsCoralReefsTopicBn,
  "biotic-marine-resources-livestock-fisheries-india-wb": bioticMarineResourcesLivestockFisheriesIndiaWbTopicBn,
  "land-utilization-green-revolution-food-security-india": landUtilizationGreenRevolutionFoodSecurityIndiaTopicBn,
};
import { TopicContentView } from "@/components/TopicContentView";
import { TopicTopBanner } from "@/components/TopicTopBanner";

export function generateStaticParams() {
  return getAllReadyTopics().map((item) => ({
    exam: item.exam.slug,
    subject: item.subject.slug,
    module: item.module.slug,
    topic: item.topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    exam: string;
    subject: string;
    module: string;
    topic: string;
  }>;
}): Promise<Metadata> {
  const { exam, subject, module: mod, topic } = await params;
  const found = getTopic(exam, subject, mod, topic);
  if (!found || found.topic.status !== "ready") return {};

  const url = `${SITE.url}/exams/${exam}/${subject}/${mod}/${topic}`;
  return {
    title: found.topic.seoTitle,
    description: found.topic.seoDescription,
    keywords: found.topic.seoKeywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: found.topic.seoTitle,
      description: found.topic.seoDescription,
      url,
      publishedTime: found.topic.lastUpdated,
      modifiedTime: found.topic.lastUpdated,
    },
    twitter: {
      card: "summary_large_image",
      title: found.topic.seoTitle,
      description: found.topic.seoDescription,
    },
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{
    exam: string;
    subject: string;
    module: string;
    topic: string;
  }>;
}) {
  const { exam: examSlug, subject: subjectSlug, module: moduleSlug, topic: topicSlug } =
    await params;
  const found = getTopic(examSlug, subjectSlug, moduleSlug, topicSlug);
  if (!found || found.topic.status !== "ready") notFound();

  const { exam, subject, module: mod, topic } = found;
  const path = `/exams/${exam.slug}/${subject.slug}/${mod.slug}/${topic.slug}`;
  const fullUrl = `${SITE.url}${path}`;
  const storageKey = `${exam.slug}/${subject.slug}/${mod.slug}/${topic.slug}`;

  // Compute adjacent topics in syllabus order
  const orderedTopics = subject.modules.flatMap((m) =>
    m.topics.map((t) => ({
      slug: t.slug,
      title: t.shortTitle,
      href: `/exams/${exam.slug}/${subject.slug}/${m.slug}/${t.slug}`,
      ready: t.status === "ready",
    }))
  );
  const currentIdx = orderedTopics.findIndex((t) => t.slug === topic.slug);
  const prevTopic = currentIdx > 0 ? orderedTopics[currentIdx - 1] : null;
  const nextTopic =
    currentIdx >= 0 && currentIdx < orderedTopics.length - 1
      ? orderedTopics[currentIdx + 1]
      : null;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: topic.title,
      description: topic.seoDescription,
      datePublished: topic.lastUpdated,
      dateModified: topic.lastUpdated,
      author: { "@type": "Organization", name: SITE.name },
      publisher: { "@type": "Organization", name: SITE.name },
      mainEntityOfPage: fullUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        {
          "@type": "ListItem",
          position: 2,
          name: exam.name,
          item: `${SITE.url}/exams/${exam.slug}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: subject.title,
          item: `${SITE.url}/exams/${exam.slug}/${subject.slug}`,
        },
        { "@type": "ListItem", position: 4, name: topic.shortTitle, item: fullUrl },
      ],
    },
    ...(topic.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: topic.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]
      : []),
  ];

  const isIVC = topic.slug === "indus-valley-civilization";
  const isOldStoneAge = topic.slug === "human-evolution-old-stone-age";
  const isNeolithic = topic.slug === "neolithic-age";
  const isChalcolithic = topic.slug === "chalcolithic-cultures";
  const isVedic = topic.slug === "vedic-age";
  const isBuddhismJainism = topic.slug === "buddhism-and-jainism";
  const isMauryan = topic.slug === "mauryan-empire";
  const isGupta = topic.slug === "gupta-period";
  const isDelhiSultanate = topic.slug === "delhi-sultanate";
  const isRevolt1857 = topic.slug === "revolt-of-1857";
  const isMahajanapadas = topic.slug === "mahajanapadas-and-magadha";
  const isSources = topic.slug === "sources-of-ancient-india";
  const isPostMauryan = topic.slug === "post-mauryan-and-sangam";
  const isPostGuptaHarshaBengal = topic.slug === "post-gupta-harsha-bengal";
  const isAncientPhilosophy = topic.slug === "ancient-philosophy-and-legacy";
  const isEarlyMedieval = topic.slug === "early-medieval-palas-cholas-turks";
  const isBengalSultanate = topic.slug === "bengal-sultanate-and-nawabs";
  const isVijayanagara = topic.slug === "vijayanagara-and-bahmani";
  const isBhaktiSufi = topic.slug === "bhakti-and-sufi-movements";
  const isMughalBaburAkbar = topic.slug === "mughal-empire-babur-akbar";
  const isMughalJahangirAurangzeb = topic.slug === "mughal-empire-jahangir-aurangzeb";
  const isMarathaShivaji = topic.slug === "maratha-empire-and-shivaji";
  const isAdventEuropeans = topic.slug === "advent-of-europeans-british-expansion";
  const isLandRevenue = topic.slug === "economic-impact-land-revenue-systems";
  const isPeoplesResistance = topic.slug === "peoples-resistance-before-1857";
  const isReformMovements = topic.slug === "socio-religious-reform-movements";
  const isIncModerates = topic.slug === "indian-national-congress-moderates";
  const isSwadeshiExtremists = topic.slug === "swadeshi-extremists-revolutionary-phase-1";
  const isGandhiNcm = topic.slug === "gandhi-emergence-rowlatt-non-cooperation";
  const isSwarajistsHsra = topic.slug === "swarajists-and-1920s-revolutionaries";
  const isCivilDisobedience = topic.slug === "simon-commission-civil-disobedience";
  const isQuitIndiaIna = topic.slug === "quit-india-subhas-bose-ina";
  const isIndependence1947 = topic.slug === "independence-and-partition-1947";
  const isConstitutionalActs = topic.slug === "constitutional-acts-governor-generals";
  const isPressEducation = topic.slug === "development-of-indian-press-and-education";
  const geoVisual = GEO_VISUAL_MAP[topic.slug];
  const hasVisuals =
    Boolean(geoVisual) ||
    isSources ||
    isIVC ||
    isOldStoneAge ||
    isNeolithic ||
    isChalcolithic ||
    isVedic ||
    isBuddhismJainism ||
    isMahajanapadas ||
    isMauryan ||
    isPostMauryan ||
    isGupta ||
    isPostGuptaHarshaBengal ||
    isAncientPhilosophy ||
    isEarlyMedieval ||
    isDelhiSultanate ||
    isBengalSultanate ||
    isVijayanagara ||
    isBhaktiSufi ||
    isMughalBaburAkbar ||
    isMughalJahangirAurangzeb ||
    isMarathaShivaji ||
    isAdventEuropeans ||
    isLandRevenue ||
    isPeoplesResistance ||
    isReformMovements ||
    isIncModerates ||
    isSwadeshiExtremists ||
    isGandhiNcm ||
    isSwarajistsHsra ||
    isCivilDisobedience ||
    isQuitIndiaIna ||
    isIndependence1947 ||
    isConstitutionalActs ||
    isPressEducation ||
    isRevolt1857;

  const visualSlides: VisualSlide[] = isIVC
    ? [
        {
          id: "timeline",
          label: "Timeline",
          sectionIds: ["timeline"],
          caption: "Linked to: Timeline of the Harappan Culture",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.ivcTimeline} autoPlay />,
        },
        {
          id: "extent-map",
          label: "Atlas Map",
          sectionIds: ["origin-and-extent", "sites-table"],
          caption: "Linked to: Geographical Extent & Major Sites (India & World Atlas)",
          content: <GeoAtlasMap />,
        },
        {
          id: "city-plan",
          label: "City Plan",
          sectionIds: ["town-planning"],
          caption: "Linked to: Town Planning & Civic Architecture",
          content: <CityPlanVisualCard />,
        },
        {
          id: "trade-animated",
          label: "Trade & Rise",
          sectionIds: ["economy-agriculture", "trade-and-crafts"],
          caption: "Linked to: Agriculture, Crafts & Overseas Trade",
          content: <TradeAndBrickVisualCard />,
        },
        {
          id: "pashupati",
          label: "Pashupati Seal",
          sectionIds: ["society-religion-script"],
          caption: "Linked to: Society, Polity, Religion & Script",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.ivcPashupatiSeal} />,
        },
        {
          id: "decline",
          label: "Decline",
          sectionIds: ["decline", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Decline, Revision & Summary",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.ivcDecline} />,
        },
      ]
    : isOldStoneAge
    ? [
        {
          id: "evolution-ladder",
          label: "Evolution",
          sectionIds: ["timeline", "african-ancestors"],
          caption: "Linked to: African Ancestors & Braincase Evolution",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.oldStoneEvolution} autoPlay />,
        },
        {
          id: "prehistoric-atlas",
          label: "Sites Atlas",
          sectionIds: ["early-man-india", "sites-table"],
          caption: "Linked to: Indian Fossils & Prehistoric Sites",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.oldStoneSitesMap} />,
        },
        {
          id: "stone-tools",
          label: "Tools",
          sectionIds: ["palaeolithic-phases", "mesolithic-age", "art-and-organization", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Palaeolithic, Mesolithic & Art",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.oldStoneTools} />,
        },
      ]
    : isNeolithic
    ? [
        {
          id: "neo-timeline",
          label: "Evolution",
          sectionIds: ["timeline", "mehrgarh-baluchistan"],
          caption: "Linked to: Mehrgarh 7000 BC & Neolithic Timeline",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.neolithicRevolution} autoPlay />,
        },
        {
          id: "neo-axes",
          label: "3 Axe Groups",
          sectionIds: ["regional-axe-groups", "burzahom-and-chirand"],
          caption: "Linked to: 3 Regional Stone Axes & Bone Tools",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.neolithicAxesLiving} />,
        },
        {
          id: "neo-atlas",
          label: "Sites Atlas",
          sectionIds: ["vindhyas-and-northeast", "sites-table"],
          caption: "Linked to: Indian Neolithic Sites (ASI Map 1)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.neolithicSitesMap} />,
        },
        {
          id: "neo-living",
          label: "Living & Tech",
          sectionIds: ["south-indian-neolithic", "farming-pottery-limitations", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Ash Mounds, Pit-Dwellings & Farming",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.neolithicAxesLiving} defaultFocusZoom />,
        },
      ]
    : isChalcolithic
    ? [
        {
          id: "chalco-atlas",
          label: "Sites Atlas",
          sectionIds: ["timeline", "regional-cultures", "sites-table"],
          caption: "Linked to: Ahar, Malwa, Jorwe & West Bengal (ASI Map 2)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.chalcolithicSitesMap} />,
        },
        {
          id: "chalco-pottery",
          label: "Pottery & Hoards",
          sectionIds: ["pottery-houses-crafts", "copper-hoards-ocp"],
          caption: "Linked to: Black-and-Red Ware, Malwa & Copper Hoards",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.chalcolithicPotteryHoards} />,
        },
        {
          id: "chalco-burials",
          label: "Burials & Society",
          sectionIds: ["burials-and-religion"],
          caption: "Linked to: Regional Burial Orientations & Inamgaon",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.chalcolithicBurialsLimits} />,
        },
        {
          id: "chalco-limits",
          label: "4 Limitations",
          sectionIds: ["limitations-and-transition", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Limitations & Transition to Iron",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.chalcolithicBurialsLimits} defaultFocusZoom />,
        },
      ]
    : isVedic
    ? [
        {
          id: "vedic-atlas",
          label: "Vedic Atlas",
          sectionIds: ["timeline", "aryan-identity-geography", "sites-table"],
          caption: "Linked to: Sapta Sindhu, Upper Doab PGW & Eurasia (Maps 4–6)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.vedicExpansionMap} autoPlay />,
        },
        {
          id: "vedic-compare",
          label: "Rig vs Later",
          sectionIds: ["rig-vedic-economy-polity", "later-vedic-polity-society"],
          caption: "Linked to: Polity, Assemblies & Varna Transition",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.vedicSocietyPolity} />,
        },
        {
          id: "vedic-material",
          label: "Chariot & PGW",
          sectionIds: ["later-vedic-expansion-iron"],
          caption: "Linked to: Spoked Chariot, PGW & Shyama Ayas",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.vedicChariotPGW} />,
        },
        {
          id: "vedic-gods",
          label: "Gods & Vedas",
          sectionIds: ["rig-vedic-society-religion", "later-vedic-gods-upanishads", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Vedic Pantheon, 4 Vedas & Upanishads",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.vedicGodsTexts} />,
        },
      ]
    : isBuddhismJainism
    ? [
        {
          id: "bj-causes",
          label: "Causes & Compare",
          sectionIds: ["timeline", "causes-of-origin"],
          caption: "Linked to: 6th c. BCE Origins & Jainism vs Buddhism",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.buddhismJainismCauses} autoPlay />,
        },
        {
          id: "bj-jainism",
          label: "Jainism",
          sectionIds: ["vardhamana-mahavira-jainism"],
          caption: "Linked to: 24 Tirthankaras, 5 Vows & Jain Councils",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.jainismTirthankarasCouncils} />,
        },
        {
          id: "bj-buddha",
          label: "Buddha & Path",
          sectionIds: ["gautama-buddha-doctrines"],
          caption: "Linked to: Buddha's Life Symbols, Noble Truths & Eightfold Path",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.buddhaLifeDoctrines} />,
        },
        {
          id: "bj-councils",
          label: "Councils & Sites",
          sectionIds: ["councils-sects-literature", "spread-patronage-decline", "sites-table", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: 4 Buddhist Councils, Sites & Decline",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.buddhistCouncilsSitesMap} />,
        },
      ]
    : isMauryan
    ? [
        {
          id: "maurya-rulers",
          label: "Rulers & Sources",
          sectionIds: ["timeline", "chandragupta-kautilya"],
          caption: "Linked to: 322–185 BC Timeline, Arthashastra & Indica",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.mauryanRulersSources} autoPlay />,
        },
        {
          id: "maurya-edicts",
          label: "Edicts & Dhamma",
          sectionIds: ["ashoka-kalinga-dhamma"],
          caption: "Linked to: Kalinga War (261 BC), Major & Pillar Edicts",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.ashokanEdictsDhamma} />,
        },
        {
          id: "maurya-map",
          label: "Empire & Scripts",
          sectionIds: ["ashokan-edicts-scripts", "sites-table"],
          caption: "Linked to: Mauryan Extent, 4 Scripts & Bengal Link",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.mauryanEmpireMap} />,
        },
        {
          id: "maurya-admin-art",
          label: "Admin & Art",
          sectionIds: ["mauryan-administration-economy", "mauryan-art-and-decline", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Adhyakshas, Chunar Pillars & Barabar Caves",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.mauryanAdminArt} />,
        },
      ]
    : isGupta
    ? [
        {
          id: "gupta-rulers",
          label: "Rulers & Hunas",
          sectionIds: ["timeline", "early-guptas-samudragupta", "chandragupta-ii-fahien", "kumaragupta-skandagupta-decline"],
          caption: "Linked to: 319–550 AD Rulers, Fa-Hien & Huna Defense",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.guptaRulersTimeline} autoPlay />,
        },
        {
          id: "gupta-map",
          label: "Empire & Bengal",
          sectionIds: ["sites-table"],
          caption: "Linked to: Samudragupta's 3 Zones & Bengal Copper Plates",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.guptaEmpireMap} />,
        },
        {
          id: "gupta-admin",
          label: "Admin & Society",
          sectionIds: ["gupta-admin-economy-society"],
          caption: "Linked to: Bhukti–Vishaya–Grama, Dinaras & Eran Sati",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.guptaAdminSociety} />,
        },
        {
          id: "gupta-culture",
          label: "Golden Age",
          sectionIds: ["golden-age-literature-science-art", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Aryabhata, Kalidasa & Deogarh Nagara Temple",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.guptaGoldenAgeCulture} />,
        },
      ]
    : isDelhiSultanate
    ? [
        {
          id: "ds-dynasties",
          label: "5 Dynasties",
          sectionIds: ["timeline", "slave-mamluk-dynasty"],
          caption: "Linked to: 1206–1526 AD Dynasties, Slave & Lodi Rule",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.sultanateDynastiesTimeline} autoPlay />,
        },
        {
          id: "ds-reforms",
          label: "Khilji & Tughlaq",
          sectionIds: ["khilji-dynasty-reforms", "tughlaq-sayyid-lodi"],
          caption: "Linked to: Market Control, Dagh–Chehra & Tughlaq Experiments",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.alauddinTughlaqReforms} />,
        },
        {
          id: "ds-map",
          label: "Empire & Bengal",
          sectionIds: ["sultanate-admin-bengal", "sites-table"],
          caption: "Linked to: Sultanate Centers & Independent Bengal Sultanate",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.sultanateEmpireBengalMap} />,
        },
        {
          id: "ds-admin-arch",
          label: "Admin & Art",
          sectionIds: ["sultanate-architecture-literature", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Central Diwans, Taxes & Indo-Islamic Architecture",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.sultanateAdminArchitecture} />,
        },
      ]
    : isRevolt1857
    ? [
        {
          id: "1857-causes",
          label: "Causes & Timeline",
          sectionIds: ["timeline", "causes-of-revolt"],
          caption: "Linked to: Doctrine of Lapse, Military & Enfield Spark",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.revolt1857Causes} autoPlay />,
        },
        {
          id: "1857-map",
          label: "Centers & Leaders",
          sectionIds: ["outbreak-centers-leaders", "sites-table"],
          caption: "Linked to: Revolt Centers, Leaders & Suppressors",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.revolt1857CentersMap} />,
        },
        {
          id: "1857-nature",
          label: "Nature & Failure",
          sectionIds: ["bengal-response-nature", "causes-of-failure"],
          caption: "Linked to: Historiography, Bengal & Causes of Failure",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.revolt1857NatureFailure} />,
        },
        {
          id: "1857-act",
          label: "Act of 1858",
          sectionIds: ["consequences-act-1858", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: GOI Act 1858, Queen's Proclamation & Peel Commission",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.revolt1857Act1858} />,
        },
      ]
    : isMahajanapadas
    ? [
        {
          id: "mahaj-map",
          label: "16 Mahajanapadas",
          sectionIds: ["timeline", "sixteen-mahajanapadas", "sites-table"],
          caption: "Linked to: 16 Mahajanapadas, Monarchies & Ganasanghas",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.mahajanapadasMap} autoPlay />,
        },
        {
          id: "magadha-rise",
          label: "Rise of Magadha",
          sectionIds: ["magadha-dynasties", "causes-magadha-success"],
          caption: "Linked to: Haryanka–Shishunaga–Nanda & Magadha's Success",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.magadhaDynastiesRise} />,
        },
        {
          id: "foreign-invasions",
          label: "Alexander & Darius",
          sectionIds: ["iranian-alexander-invasions", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Iranian (516 BC) & Alexander's Invasion (326 BC)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.alexanderIranianInvasions} />,
        },
      ]
    : isSources
    ? [
        {
          id: "src-arch",
          label: "Coins & Edicts",
          sectionIds: ["timeline", "archaeology-c14-coins", "epigraphy-inscriptions"],
          caption: "Linked to: C14 Dating, Numismatics & Epigraphy",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.ancientSourcesArchCoins} autoPlay />,
        },
        {
          id: "src-lit",
          label: "Texts & Travellers",
          sectionIds: ["literary-and-foreign-sources", "sites-table"],
          caption: "Linked to: Indigenous Literature & Foreign Accounts",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.ancientLitForeignAccounts} />,
        },
        {
          id: "src-lang",
          label: "4 Language Families",
          sectionIds: ["linguistic-background", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: India's 4 Language Families (Grierson)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.indianLinguisticFamiliesMap} />,
        },
      ]
    : isPostMauryan
    ? [
        {
          id: "pm-invaders",
          label: "Kushanas & Art",
          sectionIds: ["timeline", "central-asian-invaders"],
          caption: "Linked to: Indo-Greeks, Shakas, Kanishka & 3 Art Schools",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.postMauryanCentralAsians} autoPlay />,
        },
        {
          id: "pm-satavahana",
          label: "Satavahanas",
          sectionIds: ["satavahana-deccan"],
          caption: "Linked to: Gautamiputra Satakarni, Land Grants & Chaityas",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.satavahanaDeccanArt} />,
        },
        {
          id: "pm-sangam",
          label: "Sangam & Map",
          sectionIds: ["sangam-age-deep-south", "sites-table", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Chera–Chola–Pandya, Sangam Literature & Arikamedu",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.sangamAgeSouthMap} />,
        },
      ]
    : isPostGuptaHarshaBengal
    ? [
        {
          id: "pgb-bengal-map",
          label: "Bengal Map",
          sectionIds: ["timeline", "ancient-bengal-shashanka-palas", "sena-dynasty-bengal"],
          caption: "Linked to: Shashanka of Gauda, Palas & Senas of Bengal",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.ancientBengalPalasSenasMap} autoPlay />,
        },
        {
          id: "pgb-harsha-south",
          label: "Harsha & South",
          sectionIds: ["harsha-and-hiuen-tsang", "pallavas-and-chalukyas", "sites-table", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Harshavardhana, Pallavas of Kanchi & Chalukyas of Badami",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.harshaPallavaChalukya} />,
        },
      ]
    : isAncientPhilosophy
    ? [
        {
          id: "phil-schools",
          label: "6 Schools",
          sectionIds: ["timeline", "six-schools-philosophy"],
          caption: "Linked to: Shad-Darshana & Charvaka Philosophy",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.shadDarshanaPhilosophy} autoPlay />,
        },
        {
          id: "phil-science",
          label: "Asia & Science",
          sectionIds: ["cultural-contacts-asia", "legacy-in-science", "sites-table", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Cultural Contacts in Asia & Scientific Legacy",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.asianCulturalScienceLegacy} />,
        },
      ]
    : isEarlyMedieval
    ? [
        {
          id: "empct-map",
          label: "Tripartite & Chola",
          sectionIds: ["timeline", "tripartite-struggle", "imperial-cholas-and-navy"],
          caption: "Linked to: Tripartite Struggle for Kanauj & Imperial Cholas",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.tripartiteCholaEmpireMap} autoPlay />,
        },
        {
          id: "empct-turks",
          label: "Admin & Turks",
          sectionIds: ["ghazni-and-ghori-conquests", "sites-table", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Chola Village Self-Government & Turkish Conquests",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.cholaAdminTurkishConquest} />,
        },
      ]
    : isBengalSultanate
    ? [
        {
          id: "bsn-map",
          label: "Bengal Map",
          sectionIds: ["timeline", "ilyas-shahi-and-ganesha", "baro-bhuyans-mughal-bengal", "nawabs-of-bengal"],
          caption: "Linked to: Ilyas Shahi, Baro-Bhuyans & Nawabs of Murshidabad",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.bengalSultanateNawabsMap} autoPlay />,
        },
        {
          id: "bsn-culture",
          label: "Culture & Mosques",
          sectionIds: ["husain-shahi-renaissance", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Bengal Sultanate Architecture & Early Bangla Literature",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.bengalArchitectureCulture} />,
        },
      ]
    : isVijayanagara
    ? [
        {
          id: "vb-map",
          label: "Deccan Map",
          sectionIds: ["timeline", "four-vijayanagara-dynasties"],
          caption: "Linked to: Vijayanagara–Bahmani Atlas & Four Dynasties",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.vijayanagaraBahmaniMap} autoPlay />,
        },
        {
          id: "vb-talikota",
          label: "Ashtadiggajas & 1565",
          sectionIds: ["krishnadevaraya-and-polity", "bahmani-and-talikota", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Krishnadevaraya, Mahmud Gawan & Battle of Talikota",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.krishnadevarayaGawanTalikota} />,
        },
      ]
    : isBhaktiSufi
    ? [
        {
          id: "bs-map",
          label: "Sacred Map",
          sectionIds: ["timeline", "south-indian-bhakti-philosophy"],
          caption: "Linked to: Pan-Indian Bhakti & Sufi Centres",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.bhaktiSufiSaintsMap} autoPlay />,
        },
        {
          id: "bs-orders",
          label: "Saints & Silsilas",
          sectionIds: ["nirguna-and-saguna-north-bengal", "sufi-silsilas-in-india", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Nirguna vs Saguna Bhakti & Sufi Orders",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.nirgunaSagunaSufiSilsilas} />,
        },
      ]
    : isMughalBaburAkbar
    ? [
        {
          id: "mba-map",
          label: "Campaigns Map",
          sectionIds: ["timeline", "babur-and-humayun", "sher-shah-suri"],
          caption: "Linked to: Babur, Sher Shah Suri & Akbar's Conquests",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.mughalBaburAkbarMap} autoPlay />,
        },
        {
          id: "mba-admin",
          label: "Mansabdari & Sulh-i-Kul",
          sectionIds: ["akbar-expansion-and-admin", "akbar-religious-policy-navratnas", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Mansabdari, Todar Mal's Dahsala & Navratnas",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.akbarMansabdariSulhIKul} />,
        },
      ]
    : isMughalJahangirAurangzeb
    ? [
        {
          id: "mja-map",
          label: "Climax 1700 Map",
          sectionIds: ["timeline", "jahangir-and-painting"],
          caption: "Linked to: 17th Century Mughal Expansion & Chittagong",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.mughalClimaxAurangzebMap} autoPlay />,
        },
        {
          id: "mja-crisis",
          label: "Culture & Crisis",
          sectionIds: ["shah-jahan-architecture-dara", "aurangzeb-deccan-and-decline", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Shah Jahan's Architecture, Dara Shikoh & Jagirdari Crisis",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.shahJahanAurangzebCrisis} />,
        },
      ]
    : isMarathaShivaji
    ? [
        {
          id: "mes-map",
          label: "Swarajya Map",
          sectionIds: ["timeline", "shivaji-career-purandar", "peshwas-and-panipat-1761"],
          caption: "Linked to: Shivaji's Forts, Purandar & Peshwa Expansion",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.marathaSwarajyaMap} autoPlay />,
        },
        {
          id: "mes-ashta",
          label: "Ashtapradhan & Chauth",
          sectionIds: ["ashtapradhan-and-chauth", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Ashtapradhan, Chauth (25%) & Sardeshmukhi (10%)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.shivajiAshtapradhanChauth} />,
        },
      ]
    : isAdventEuropeans
    ? [
        {
          id: "aebe-map",
          label: "Trading Posts",
          sectionIds: ["timeline", "european-companies"],
          caption: "Linked to: Portuguese, Dutch, English & French Settlements",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.europeanTradingPostsMap} autoPlay />,
        },
        {
          id: "aebe-wars",
          label: "Wars & Policies",
          sectionIds: ["bengal-plassey-buxar", "mysore-maratha-sikh-policies", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Plassey, Buxar, Subsidiary Alliance & Doctrine of Lapse",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.britishConquestWarsPolicies} />,
        },
      ]
    : isLandRevenue
    ? [
        {
          id: "eilr-map",
          label: "Revenue Map",
          sectionIds: ["timeline", "three-land-revenue-systems"],
          caption: "Linked to: Permanent (19%), Ryotwari (51%) & Mahalwari (30%)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.landRevenueSystemsMap} autoPlay />,
        },
        {
          id: "eilr-drain",
          label: "Drain & Textiles",
          sectionIds: ["drain-of-wealth-theory", "deindustrialisation-and-commercialisation", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Dadabhai Naoroji's Drain Theory & Deindustrialisation",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.drainOfWealthDeindustrialisation} />,
        },
      ]
    : isPeoplesResistance
    ? [
        {
          id: "prb-map",
          label: "Bengal Revolts Map",
          sectionIds: ["timeline", "pre-1857-bengal-civil-revolts"],
          caption: "Linked to: Sanyasi, Chuar, Titumir, Faraizi & Bengal Epicentres",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.bengalTribalPeasantRevoltsMap} autoPlay />,
        },
        {
          id: "prb-leaders",
          label: "Hul, Indigo & Tebhaga",
          sectionIds: ["tribal-hul-and-ulgulan", "indigo-pabna-tebhaga", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Santhal Hul (1855), Birsa Munda, Nil Darpan & Tebhaga",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.indigoSanthalTebhagaLeaders} />,
        },
      ]
    : isReformMovements
    ? [
        {
          id: "srrm-bengal",
          label: "Bengal Renaissance",
          sectionIds: ["timeline", "bengal-renaissance-leaders"],
          caption: "Linked to: Rammohan, Derozio, Vidyasagar & Vivekananda",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.bengalRenaissanceReformers} autoPlay />,
        },
        {
          id: "srrm-india",
          label: "Pan-India Reforms",
          sectionIds: ["western-and-northern-reforms", "muslim-sikh-south-reforms", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Arya Samaj, Phule, Aligarh, Deoband, SNDP & Periyar",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.panIndiaSocioReligiousReforms} />,
        },
      ]
    : isIncModerates
    ? [
        {
          id: "incm-pre",
          label: "INC 1885",
          sectionIds: ["timeline", "pre-congress-associations", "foundation-of-inc-1885"],
          caption: "Linked to: Pre-Congress Bodies & Foundation of INC (1885)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.preCongressToInc1885} autoPlay />,
        },
        {
          id: "incm-mod",
          label: "Moderates & 1892",
          sectionIds: ["moderate-methods-achievements", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: 3-P Method, Drain Critique & Indian Councils Act 1892",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.moderatesEconomicCritique} />,
        },
      ]
    : isSwadeshiExtremists
    ? [
        {
          id: "serp-swadeshi",
          label: "1905 & Swadeshi",
          sectionIds: ["timeline", "partition-bengal-swadeshi", "extremists-surat-1909-1911"],
          caption: "Linked to: Partition of Bengal (1905), Boycott & Surat Split (1907)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.swadeshiPartitionBengal1905} autoPlay />,
        },
        {
          id: "serp-rev1",
          label: "Revolutionaries & 1916",
          sectionIds: ["revolutionary-phase-1-homerule", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Anushilan, Jugantar, Ghadar, Home Rule & Lucknow Pact",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.revolutionaryPhase1GhadarHomerule} />,
        },
      ]
    : isGandhiNcm
    ? [
        {
          id: "gern-early",
          label: "CAK & 1919",
          sectionIds: ["timeline", "champaran-ahmedabad-kheda", "rowlatt-and-jallianwala-1919"],
          caption: "Linked to: Champaran, Ahmedabad, Kheda & Jallianwala Bagh (1919)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.gandhiEarlySatyagrahas1915} autoPlay />,
        },
        {
          id: "gern-ncm",
          label: "Khilafat & NCM",
          sectionIds: ["khilafat-ncm-chauri-chaura", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Khilafat–NCM Unity & Chauri Chaura (1922)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.gandhianMethodsNcmChauriChaura} />,
        },
      ]
    : isSwarajistsHsra
    ? [
        {
          id: "swr-hsra",
          label: "Swarajists & HSRA",
          sectionIds: ["timeline", "swaraj-party-council-entry", "hra-hsra-bhagat-singh"],
          caption: "Linked to: Swaraj Party (C.R. Das) & Bhagat Singh's HSRA",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.swarajistsHsra1920s} autoPlay />,
        },
        {
          id: "swr-bengal",
          label: "Surya Sen & BBD",
          sectionIds: ["bengal-surya-sen-women-martyrs", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Chittagong Armoury Raid, BBD & Bengal Women Martyrs",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.bengalRevolutionariesSuryaSen} />,
        },
      ]
    : isCivilDisobedience
    ? [
        {
          id: "sccd-dandi",
          label: "Lahore & Dandi",
          sectionIds: ["timeline", "simon-nehru-lahore", "dandi-march-and-cdm"],
          caption: "Linked to: Simon Commission, Purna Swaraj (1929) & Dandi March (1930)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.simonLahoreDandi1927} autoPlay />,
        },
        {
          id: "sccd-poona",
          label: "RTC & Poona Pact",
          sectionIds: ["rtc-gandhi-irwin-poona-pact", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Gandhi–Irwin Pact, 3 RTCs & Poona Pact (1932)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.rtcGandhiIrwinPoonaPact} />,
        },
      ]
    : isQuitIndiaIna
    ? [
        {
          id: "qi-1942",
          label: "Quit India & Tamluk",
          sectionIds: ["timeline", "war-crisis-cripps-quit-india"],
          caption: "Linked to: Cripps Mission, Quit India (1942) & Tamralipta Jatiya Sarkar",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.quitIndia1942ParallelGovts} autoPlay />,
        },
        {
          id: "qi-ina",
          label: "Netaji & INA",
          sectionIds: ["subhas-bose-and-ina", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Netaji Subhas Chandra Bose & Azad Hind Fauj",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.subhasBoseInaAzadHind} />,
        },
      ]
    : isIndependence1947
    ? [
        {
          id: "iap-1946",
          label: "INA, RIN & Cabinet",
          sectionIds: ["timeline", "ina-trials-and-rin-mutiny", "cabinet-mission-and-interim-govt"],
          caption: "Linked to: Red Fort Trials, RIN Mutiny & Cabinet Mission (1946)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.inaTrialsRinCabinetMission} autoPlay />,
        },
        {
          id: "iap-1947",
          label: "1947 Partition",
          sectionIds: ["mountbatten-plan-and-1947", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Mountbatten Plan (3 June) & Independence (15 Aug 1947)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.mountbattenPlanPartition1947} />,
        },
      ]
    : isConstitutionalActs
    ? [
        {
          id: "cagg-acts",
          label: "Acts 1773–1935",
          sectionIds: ["timeline", "company-rule-acts-1773-1853", "crown-rule-acts-1858-1935"],
          caption: "Linked to: Regulating Act, Charter Acts, 1919 Dyarchy & GOI Act 1935",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.constitutionalActs17731935} autoPlay />,
        },
        {
          id: "cagg-viceroys",
          label: "Viceroys Matrix",
          sectionIds: ["key-governor-generals-viceroys", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Key Governor-Generals & Viceroys",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.governorGeneralsViceroysWbcs} />,
        },
      ]
    : isPressEducation
    ? [
        {
          id: "dipe-press",
          label: "Indian Press",
          sectionIds: ["timeline", "indian-press-and-censorship"],
          caption: "Linked to: Bengal Gazette (1780), Metcalfe & Vernacular Press Act (1878)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.indianPressHistoryActs} autoPlay />,
        },
        {
          id: "dipe-edu",
          label: "Education",
          sectionIds: ["modern-education-commissions", "memory-tricks", "quick-revision", "faqs"],
          caption: "Linked to: Macaulay (1835), Wood's Despatch (1854) & Sadler (1917)",
          content: <InteractiveEditorialStage {...EDITORIAL_VISUALS.modernEducationCommittees} />,
        },
      ]
    : geoVisual
    ? getVisualKeysForTopic(topic.slug).map((vKey, idx) => {
        const visual = EDITORIAL_VISUALS[vKey];
        return {
          id: `geo-visual-${vKey}`,
          label: idx === 0 ? geoVisual.label : visual.title,
          sectionIds: topic.sections.map((s) => s.id).concat(["memory-tricks", "quick-revision", "faqs"]),
          caption: idx === 0 ? geoVisual.caption : `Interactive Atlas: ${visual.title}`,
          content: <InteractiveEditorialStage {...visual} autoPlay={idx === 0} />,
        };
      })
    : [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TopicSplitWorkspace
        hasVisuals={hasVisuals}
        slides={visualSlides}
        topHeaderBar={
          <TopicTopBanner
            examName={exam.name}
            examSlug={exam.slug}
            subjectTitle={subject.title}
            subjectSlug={subject.slug}
            moduleTitle={mod.title}
            path={path}
            storageKey={storageKey}
            topicEn={topic}
            topicBn={
              isIVC
                ? indusValleyTopicBn
                : isOldStoneAge
                ? oldStoneAgeTopicBn
                : isNeolithic
                ? neolithicAgeTopicBn
                : isChalcolithic
                ? chalcolithicCulturesTopicBn
                : isVedic
                ? vedicAgeTopicBn
                : isBuddhismJainism
                ? buddhismAndJainismTopicBn
                : isMauryan
                ? mauryanEmpireTopicBn
                : isGupta
                ? guptaPeriodTopicBn
                : isDelhiSultanate
                ? delhiSultanateTopicBn
                : isRevolt1857
                ? revoltOf1857TopicBn
                : isMahajanapadas
                ? mahajanapadasAndMagadhaTopicBn
                : isSources
                ? sourcesOfAncientIndiaTopicBn
                : isPostMauryan
                ? postMauryanAndSangamTopicBn
                : isPostGuptaHarshaBengal
                ? postGuptaHarshaBengalTopicBn
                : isAncientPhilosophy
                ? ancientPhilosophyAndLegacyTopicBn
                : isEarlyMedieval
                ? earlyMedievalPalasCholasTurksTopicBn
                : isBengalSultanate
                ? bengalSultanateAndNawabsTopicBn
                : isVijayanagara
                ? vijayanagaraAndBahmaniTopicBn
                : isBhaktiSufi
                ? bhaktiAndSufiMovementsTopicBn
                : isMughalBaburAkbar
                ? mughalEmpireBaburAkbarTopicBn
                : isMughalJahangirAurangzeb
                ? mughalEmpireJahangirAurangzebTopicBn
                : isMarathaShivaji
                ? marathaEmpireAndShivajiTopicBn
                : isAdventEuropeans
                ? adventOfEuropeansBritishExpansionTopicBn
                : isLandRevenue
                ? economicImpactLandRevenueTopicBn
                : isPeoplesResistance
                ? peoplesResistanceBefore1857TopicBn
                : isReformMovements
                ? socioReligiousReformMovementsTopicBn
                : isIncModerates
                ? indianNationalCongressModeratesTopicBn
                : isSwadeshiExtremists
                ? swadeshiExtremistsRevolutionaryPhase1TopicBn
                : isGandhiNcm
                ? gandhiEmergenceRowlattNcmTopicBn
                : isSwarajistsHsra
                ? swarajistsAnd1920sRevolutionariesTopicBn
                : isCivilDisobedience
                ? simonCommissionCivilDisobedienceTopicBn
                : isQuitIndiaIna
                ? quitIndiaSubhasBoseInaTopicBn
                : isIndependence1947
                ? independenceAndPartition1947TopicBn
                : isConstitutionalActs
                ? constitutionalActsGovernorGeneralsTopicBn
                : isPressEducation
                ? developmentOfIndianPressAndEducationTopicBn
                : undefined
            }
          />
        }
        notesContent={
          <TopicContentView
            examName={exam.name}
            examSlug={exam.slug}
            subjectTitle={subject.title}
            subjectSlug={subject.slug}
            moduleTitle={mod.title}
            path={path}
            storageKey={storageKey}
            topicEn={topic}
            topicBn={
              isIVC
                ? indusValleyTopicBn
                : isOldStoneAge
                ? oldStoneAgeTopicBn
                : isNeolithic
                ? neolithicAgeTopicBn
                : isChalcolithic
                ? chalcolithicCulturesTopicBn
                : isVedic
                ? vedicAgeTopicBn
                : isBuddhismJainism
                ? buddhismAndJainismTopicBn
                : isMauryan
                ? mauryanEmpireTopicBn
                : isGupta
                ? guptaPeriodTopicBn
                : isDelhiSultanate
                ? delhiSultanateTopicBn
                : isRevolt1857
                ? revoltOf1857TopicBn
                : isMahajanapadas
                ? mahajanapadasAndMagadhaTopicBn
                : isSources
                ? sourcesOfAncientIndiaTopicBn
                : isPostMauryan
                ? postMauryanAndSangamTopicBn
                : isPostGuptaHarshaBengal
                ? postGuptaHarshaBengalTopicBn
                : isAncientPhilosophy
                ? ancientPhilosophyAndLegacyTopicBn
                : isEarlyMedieval
                ? earlyMedievalPalasCholasTurksTopicBn
                : isBengalSultanate
                ? bengalSultanateAndNawabsTopicBn
                : isVijayanagara
                ? vijayanagaraAndBahmaniTopicBn
                : isBhaktiSufi
                ? bhaktiAndSufiMovementsTopicBn
                : isMughalBaburAkbar
                ? mughalEmpireBaburAkbarTopicBn
                : isMughalJahangirAurangzeb
                ? mughalEmpireJahangirAurangzebTopicBn
                : isMarathaShivaji
                ? marathaEmpireAndShivajiTopicBn
                : isAdventEuropeans
                ? adventOfEuropeansBritishExpansionTopicBn
                : isLandRevenue
                ? economicImpactLandRevenueTopicBn
                : isPeoplesResistance
                ? peoplesResistanceBefore1857TopicBn
                : isReformMovements
                ? socioReligiousReformMovementsTopicBn
                : isIncModerates
                ? indianNationalCongressModeratesTopicBn
                : isSwadeshiExtremists
                ? swadeshiExtremistsRevolutionaryPhase1TopicBn
                : isGandhiNcm
                ? gandhiEmergenceRowlattNcmTopicBn
                : isSwarajistsHsra
                ? swarajistsAnd1920sRevolutionariesTopicBn
                : isCivilDisobedience
                ? simonCommissionCivilDisobedienceTopicBn
                : isQuitIndiaIna
                ? quitIndiaSubhasBoseInaTopicBn
                : isIndependence1947
                ? independenceAndPartition1947TopicBn
                : isConstitutionalActs
                ? constitutionalActsGovernorGeneralsTopicBn
                : isPressEducation
                ? developmentOfIndianPressAndEducationTopicBn
                : EXTRA_BN_TOPICS[topic.slug]
            }
            prevTopic={prevTopic}
            nextTopic={nextTopic}
          />
        }
      />
    </>
  );
}
