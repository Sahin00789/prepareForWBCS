import { Exam, Module, Subject, Topic } from "@/types/content";
import { oldStoneAgeTopic } from "./topics/old-stone-age";
import { sourcesOfAncientIndiaTopic } from "./topics/sources-of-ancient-india";
import { neolithicAgeTopic } from "./topics/neolithic-age";
import { chalcolithicCulturesTopic } from "./topics/chalcolithic-cultures";
import { indusValleyTopic } from "./topics/indus-valley";
import { vedicAgeTopic } from "./topics/vedic-age";
import { buddhismAndJainismTopic } from "./topics/buddhism-and-jainism";
import { mahajanapadasAndMagadhaTopic } from "./topics/mahajanapadas-and-magadha";
import { mauryanEmpireTopic } from "./topics/mauryan-empire";
import { postMauryanAndSangamTopic } from "./topics/post-mauryan-and-sangam";
import { guptaPeriodTopic } from "./topics/gupta-period";
import { postGuptaHarshaBengalTopic } from "./topics/post-gupta-harsha-bengal";
import { ancientPhilosophyAndLegacyTopic } from "./topics/ancient-philosophy-and-legacy";
import { earlyMedievalPalasCholasTurksTopic } from "./topics/early-medieval-palas-cholas-turks";
import { delhiSultanateTopic } from "./topics/delhi-sultanate";
import { bengalSultanateAndNawabsTopic } from "./topics/bengal-sultanate-and-nawabs";
import { vijayanagaraAndBahmaniTopic } from "./topics/vijayanagara-and-bahmani";
import { bhaktiAndSufiMovementsTopic } from "./topics/bhakti-and-sufi-movements";
import { mughalEmpireBaburAkbarTopic } from "./topics/mughal-empire-babur-akbar";
import { mughalEmpireJahangirAurangzebTopic } from "./topics/mughal-empire-jahangir-aurangzeb";
import { marathaEmpireAndShivajiTopic } from "./topics/maratha-empire-and-shivaji";
import { adventOfEuropeansBritishExpansionTopic } from "./topics/advent-of-europeans-british-expansion";
import { economicImpactLandRevenueTopic } from "./topics/economic-impact-land-revenue-systems";
import { peoplesResistanceBefore1857Topic } from "./topics/peoples-resistance-before-1857";
import { socioReligiousReformMovementsTopic } from "./topics/socio-religious-reform-movements";
import { indianNationalCongressModeratesTopic } from "./topics/indian-national-congress-moderates";
import { swadeshiExtremistsRevolutionaryPhase1Topic } from "./topics/swadeshi-extremists-revolutionary-phase-1";
import { gandhiEmergenceRowlattNcmTopic } from "./topics/gandhi-emergence-rowlatt-non-cooperation";
import { swarajistsAnd1920sRevolutionariesTopic } from "./topics/swarajists-and-1920s-revolutionaries";
import { simonCommissionCivilDisobedienceTopic } from "./topics/simon-commission-civil-disobedience";
import { quitIndiaSubhasBoseInaTopic } from "./topics/quit-india-subhas-bose-ina";
import { independenceAndPartition1947Topic } from "./topics/independence-and-partition-1947";
import { constitutionalActsGovernorGeneralsTopic } from "./topics/constitutional-acts-governor-generals";
import { developmentOfIndianPressAndEducationTopic } from "./topics/development-of-indian-press-and-education";
import { revoltOf1857Topic } from "./topics/revolt-of-1857";
import { indiaWbLocationGeologicalStructureTopic } from "./topics/india-wb-location-geological-structure";
import { physiographyIndiaAndWestBengalTopic } from "./topics/physiography-india-and-west-bengal";
import { drainageSystemsIndiaWestBengalTopic } from "./topics/drainage-systems-india-west-bengal";
import { climateMonsoonDisastersIndiaWbTopic } from "./topics/climate-monsoon-disasters-india-wb";
import { soilsVegetationWildlifeIndiaWbTopic } from "./topics/soils-vegetation-wildlife-india-wb";
import { racialEthnicTribalGeographyIndiaWbTopic } from "./topics/racial-ethnic-tribal-geography-india-wb";
import { populationDemographyCensus2011IndiaWbTopic } from "./topics/population-demography-census-2011-india-wb";
import { settlementsUrbanisationRegionalPlanningIndiaWbTopic } from "./topics/settlements-urbanisation-regional-planning-india-wb";
import { agricultureIrrigationAgroClimaticIndiaWbTopic } from "./topics/agriculture-irrigation-agro-climatic-india-wb";
import { mineralEnergyResourcesIndiaWbTopic } from "./topics/mineral-energy-resources-india-wb";
import { industriesIndustrialRegionsIndiaWbTopic } from "./topics/industries-industrial-regions-india-wb";
import { transportPortsTradeIndiaWbTopic } from "./topics/transport-ports-trade-india-wb";
import { waterResourcesLakesWaterfallsDisputesTopic } from "./topics/water-resources-lakes-waterfalls-disputes";
import { naturalVegetationNationalParksIndiaWbTopic } from "./topics/natural-vegetation-national-parks-india-wb";
import { environmentalHazardsDisastersIndiaWbTopic } from "./topics/environmental-hazards-disasters-india-wb";
import { politicalGeographyBordersFederalismIndiaTopic } from "./topics/political-geography-borders-federalism-india";
import { regionalDevelopmentPlanningIndiaWbTopic } from "./topics/regional-development-planning-india-wb";
import { culturalRegionsLanguagesLiteracyHdiIndiaWbTopic } from "./topics/cultural-regions-languages-literacy-hdi-india-wb";
import { spatialOrganisationAgricultureRevolutionsIndiaWbTopic } from "./topics/spatial-organisation-agriculture-revolutions-india-wb";
import { energyResourcesConventionalRenewableIndiaWbTopic } from "./topics/energy-resources-conventional-renewable-india-wb";
import { tourismEcotourismServicesSezIndiaWbTopic } from "./topics/tourism-ecotourism-services-sez-india-wb";
import { westBengalDistrictsRegionalGeographyTopic } from "./topics/west-bengal-districts-regional-geography";
import { multipurposeRiverProjectsIndiaWbTopic } from "./topics/multipurpose-river-projects-india-wb";
import { earthSolarSystemLatitudesLongitudesTopic } from "./topics/earth-solar-system-latitudes-longitudes";
import { interiorOfEarthRocksEarthquakesVolcanoesTopic } from "./topics/interior-of-earth-rocks-earthquakes-volcanoes";
import { plateTectonicsContinentalDriftLandformsTopic } from "./topics/plate-tectonics-continental-drift-landforms";
import { atmospherePressureWindsCyclonesTopic } from "./topics/atmosphere-pressure-winds-cyclones";
import { oceanographyReliefCurrentsCoralReefsTopic } from "./topics/oceanography-relief-currents-coral-reefs";
import { bioticMarineResourcesLivestockFisheriesIndiaWbTopic } from "./topics/biotic-marine-resources-livestock-fisheries-india-wb";
import { landUtilizationGreenRevolutionFoodSecurityIndiaTopic } from "./topics/land-utilization-green-revolution-food-security-india";

const placeholderTopic = (
  slug: string,
  title: string,
  shortTitle: string,
  subtitle: string,
  weightage: Topic["weightage"],
  chapterRef: string
): Topic => ({
  slug,
  title,
  shortTitle,
  subtitle,
  status: "coming-soon",
  readTimeMinutes: 10,
  weightage,
  chapterRef,
  lastUpdated: "2026-12-29",
  seoTitle: `${title} Notes & PYQs for WBCS | PrepareForWBCS`,
  seoDescription: subtitle,
  seoKeywords: [`${title} WBCS`, "WBCS Ancient History"],
  overview: subtitle,
  quickFacts: [],
  sections: [],
  pyqs: [],
  faqs: [],
});

export const EXAMS: Exam[] = [
  {
    slug: "wbcs",
    name: "WBCS",
    fullName: "West Bengal Civil Service (WBCS / WBBCS)",
    shortTag: "Active Now",
    description:
      "Structured chapter-by-chapter notes and Previous Year Questions tailored for WBCS Preliminary & Main exams, starting with Ancient Indian History.",
    conductingBody: "WBPSC (West Bengal Public Service Commission)",
    stages: "Prelims • Mains • Personality Test",
    status: "ready",
    subjects: [
      {
        slug: "history",
        title: "History",
        description:
          "Ancient, Medieval, Modern India & Indian National Movement — highest weightage scoring section in WBCS Prelims.",
        icon: "landmark",
        status: "ready",
        modules: [
          {
            slug: "ancient-history",
            title: "Ancient History",
            description:
              "From Prehistoric India to the Post-Gupta & Philosophy eras, mapped chapter-wise to R.S. Sharma's India's Ancient Past.",
            topics: [
              sourcesOfAncientIndiaTopic,
              oldStoneAgeTopic,
              neolithicAgeTopic,
              chalcolithicCulturesTopic,
              indusValleyTopic,
              vedicAgeTopic,
              buddhismAndJainismTopic,
              mahajanapadasAndMagadhaTopic,
              mauryanEmpireTopic,
              postMauryanAndSangamTopic,
              guptaPeriodTopic,
              postGuptaHarshaBengalTopic,
              ancientPhilosophyAndLegacyTopic,
            ],
          },
          {
            slug: "medieval-history",
            title: "Medieval History",
            description:
              "Early Medieval (Palas, Cholas, Turks), Delhi Sultanate, Vijayanagara & Bahmani, Bhakti & Sufi, Mughals, and Marathas — Satish Chandra.",
            topics: [
              earlyMedievalPalasCholasTurksTopic,
              delhiSultanateTopic,
              bengalSultanateAndNawabsTopic,
              vijayanagaraAndBahmaniTopic,
              bhaktiAndSufiMovementsTopic,
              mughalEmpireBaburAkbarTopic,
              mughalEmpireJahangirAurangzebTopic,
              marathaEmpireAndShivajiTopic,
            ],
          },
          {
            slug: "modern-history",
            title: "Modern History & INM",
            description:
              "British expansion, Land Revenue, Pre-1857 revolts, 1857, Bengal Renaissance, INM (1885–1947), Press, Education & Constitutional Acts — Spectrum.",
            topics: [
              adventOfEuropeansBritishExpansionTopic,
              economicImpactLandRevenueTopic,
              peoplesResistanceBefore1857Topic,
              revoltOf1857Topic,
              socioReligiousReformMovementsTopic,
              indianNationalCongressModeratesTopic,
              swadeshiExtremistsRevolutionaryPhase1Topic,
              gandhiEmergenceRowlattNcmTopic,
              swarajistsAnd1920sRevolutionariesTopic,
              simonCommissionCivilDisobedienceTopic,
              quitIndiaSubhasBoseInaTopic,
              independenceAndPartition1947Topic,
              constitutionalActsGovernorGeneralsTopic,
              developmentOfIndianPressAndEducationTopic,
            ],
          },
        ],
      },
      {
        slug: "geography",
        title: "Geography",
        description:
          "Geography of India with special reference to West Bengal — Physical, Social & Economic Geography (Majid Husain, D.R. Khullar, PW Geography & Kartik Chandra Mandal).",
        icon: "globe",
        status: "ready",
        modules: [
          {
            slug: "physical-geography",
            title: "Physical Geography",
            description:
              "Location & geological structure, physiography, drainage systems, climate & monsoon, soils, natural vegetation & wildlife of India and West Bengal.",
            topics: [
              earthSolarSystemLatitudesLongitudesTopic,
              interiorOfEarthRocksEarthquakesVolcanoesTopic,
              plateTectonicsContinentalDriftLandformsTopic,
              atmospherePressureWindsCyclonesTopic,
              oceanographyReliefCurrentsCoralReefsTopic,
              indiaWbLocationGeologicalStructureTopic,
              physiographyIndiaAndWestBengalTopic,
              drainageSystemsIndiaWestBengalTopic,
              waterResourcesLakesWaterfallsDisputesTopic,
              climateMonsoonDisastersIndiaWbTopic,
              soilsVegetationWildlifeIndiaWbTopic,
              naturalVegetationNationalParksIndiaWbTopic,
              environmentalHazardsDisastersIndiaWbTopic,
            ],
          },
          {
            slug: "social-geography",
            title: "Social Geography",
            description:
              "Racial, ethnic & tribal diversity, population & Census 2011, settlements, urbanisation, political geography, regional planning & HDI (India & West Bengal).",
            topics: [
              racialEthnicTribalGeographyIndiaWbTopic,
              populationDemographyCensus2011IndiaWbTopic,
              culturalRegionsLanguagesLiteracyHdiIndiaWbTopic,
              settlementsUrbanisationRegionalPlanningIndiaWbTopic,
              regionalDevelopmentPlanningIndiaWbTopic,
              politicalGeographyBordersFederalismIndiaTopic,
            ],
          },
          {
            slug: "economic-geography",
            title: "Economic Geography",
            description:
              "Agriculture & allied sectors, mineral & energy resources, industries & SEZs, transport & ports, and West Bengal's 23-district economic profile.",
            topics: [
              agricultureIrrigationAgroClimaticIndiaWbTopic,
              landUtilizationGreenRevolutionFoodSecurityIndiaTopic,
              spatialOrganisationAgricultureRevolutionsIndiaWbTopic,
              bioticMarineResourcesLivestockFisheriesIndiaWbTopic,
              multipurposeRiverProjectsIndiaWbTopic,
              mineralEnergyResourcesIndiaWbTopic,
              energyResourcesConventionalRenewableIndiaWbTopic,
              industriesIndustrialRegionsIndiaWbTopic,
              tourismEcotourismServicesSezIndiaWbTopic,
              transportPortsTradeIndiaWbTopic,
              westBengalDistrictsRegionalGeographyTopic,
            ],
          },
        ],
      },
      {
        slug: "polity",
        title: "Indian Polity",
        description:
          "Constitution of India, Fundamental Rights, Parliament, Judiciary, and Panchayati Raj.",
        icon: "scale",
        status: "coming-soon",
        modules: [],
      },
      {
        slug: "economy",
        title: "Indian Economy",
        description:
          "National income, Five-Year Plans, RBI monetary policy, budget, and taxation.",
        icon: "trending-up",
        status: "coming-soon",
        modules: [],
      },
    ],
  },
];

export function getExam(examSlug: string): Exam | undefined {
  return EXAMS.find((e) => e.slug === examSlug);
}

export function getSubject(
  examSlug: string,
  subjectSlug: string
): { exam: Exam; subject: Subject } | undefined {
  const exam = getExam(examSlug);
  const subject = exam?.subjects.find((s) => s.slug === subjectSlug);
  if (!exam || !subject) return undefined;
  return { exam, subject };
}

export function getTopic(
  examSlug: string,
  subjectSlug: string,
  moduleSlug: string,
  topicSlug: string
): { exam: Exam; subject: Subject; module: Module; topic: Topic } | undefined {
  const found = getSubject(examSlug, subjectSlug);
  const mod = found?.subject.modules.find((m) => m.slug === moduleSlug);
  const topic = mod?.topics.find((t) => t.slug === topicSlug);
  if (!found || !mod || !topic) return undefined;
  return { ...found, module: mod, topic };
}

export function getAllReadyTopics(): Array<{
  exam: Exam;
  subject: Subject;
  module: Module;
  topic: Topic;
  href: string;
}> {
  const result: Array<{
    exam: Exam;
    subject: Subject;
    module: Module;
    topic: Topic;
    href: string;
  }> = [];

  for (const exam of EXAMS) {
    for (const subject of exam.subjects) {
      for (const mod of subject.modules) {
        for (const topic of mod.topics) {
          if (topic.status === "ready") {
            result.push({
              exam,
              subject,
              module: mod,
              topic,
              href: `/exams/${exam.slug}/${subject.slug}/${mod.slug}/${topic.slug}`,
            });
          }
        }
      }
    }
  }
  return result;
}
