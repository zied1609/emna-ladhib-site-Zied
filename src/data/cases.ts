import type { ServiceSlug } from "./services";

export type CaseSector = "manufacturier" | "sante" | "public" | "services";

export const sectorLabels: Record<CaseSector, string> = {
  manufacturier: "Manufacturier",
  sante: "Santé & Médical",
  public: "Secteur public",
  services: "Services & Formation",
};

export type CaseStudy = {
  slug: string;
  title: string;
  organization: string;
  anonymousLabel: string;
  sector: CaseSector;
  industryTag: string;
  serviceSlugs: ServiceSlug[];
  headlineMetric: string;
  headlineMetricLabel: string;
  summary: string;
  context: string;
  challenge: string;
  approach: string;
  results: string[];
  quote: {
    text: string;
    attribution: string;
  };
  featuredOnHome?: boolean;
};

// Les 7 réalisations tirées du parcours d'Emna Ladhib (publiées avec accord ou anonymisables selon les besoins).
export const caseStudies: CaseStudy[] = [
  {
    slug: "bombardier-sourcing-supply-chain",
    title: "Prévision stratégique et standardisation multi-entrepôts",
    organization: "Bombardier",
    anonymousLabel: "Leader mondial en aéronautique",
    sector: "manufacturier",
    industryTag: "Aéronautique · Sourcing & Supply Chain",
    serviceSlugs: ["transformation-lean", "gestion-de-la-performance"],
    headlineMetric: "> 90 %",
    headlineMetricLabel: "fiabilité du forecasting matière première",
    summary:
      "Fiabilisation de la prévision stratégique des matières premières, élimination des ruptures et standardisation entre plusieurs entrepôts.",
    context:
      "Environnement industriel de haute précision avec une chaîne d’approvisionnement complexe et plusieurs entrepôts à coordonner.",
    challenge:
      "Des écarts de prévision entraînaient à la fois des ruptures coûteuses sur les lignes et des surstocks immobilisant du capital.",
    approach:
      "Refonte du processus de prévision stratégique (forecasting), analyse des causes racines des ruptures et harmonisation des standards de gestion des stocks entre entrepôts.",
    results: [
      "Prévision stratégique de la matière première fiable à plus de 90 %",
      "Élimination des ruptures critiques perturbant la cadence",
      "Réduction mesurée des niveaux de stocks excédentaires",
      "Standardisation durable des pratiques multi-entrepôts",
    ],
    quote: {
      text: "La rigueur sur les données combinée à la compréhension fine des opérations d’entrepôt a transformé notre fiabilité d’approvisionnement.",
      attribution: "Mandat Sourcing & Supply Chain · Parcours fondatrice",
    },
    featuredOnHome: true,
  },
  {
    slug: "safran-maturite-operationnelle-sop",
    title: "Maturité opérationnelle d’un site de 1 000+ employés intégrée au S&OP",
    organization: "Safran",
    anonymousLabel: "Site manufacturier aéronautique (1 000+ employés)",
    sector: "manufacturier",
    industryTag: "Aéronautique · Génie manufacturier",
    serviceSlugs: ["diagnostic", "gestion-de-la-performance"],
    headlineMetric: "1 000+",
    headlineMetricLabel: "employés couverts par la démarche site",
    summary:
      "Évaluation de la maturité opérationnelle d’un grand site manufacturier et alignement direct des projets d’amélioration au processus S&OP.",
    context:
      "Site manufacturier d’envergure comptant plus de 1 000 employés avec de multiples lignes de production et enjeux de capacité.",
    challenge:
      "Alimenter la prise de décision de direction avec une lecture homogène de la maturité opérationnelle et relier les chantiers terrain aux engagements clients.",
    approach:
      "Déploiement d’une évaluation structurée de la maturité opérationnelle du site, gouvernance des projets prioritaires et intégration directe dans les cycles S&OP.",
    results: [
      "Portrait clair de la maturité opérationnelle à l’échelle d’un site de 1 000+ employés",
      "Alignement des projets d’amélioration continue directement dans le S&OP",
      "Meilleure visibilité de direction sur les leviers de capacité et de livraison",
    ],
    quote: {
      text: "Relier la réalité du plancher au S&OP a permis de prioriser les chantiers qui font réellement bouger la performance globale du site.",
      attribution: "Mandat Génie manufacturier · Parcours fondatrice",
    },
    featuredOnHome: true,
  },
  {
    slug: "medtronic-pilote-diagnostic-multisites",
    title: "Pilote de diagnostic opérationnel adopté par 7 autres sites",
    organization: "Medtronic",
    anonymousLabel: "Multinationale en dispositifs médicaux",
    sector: "sante",
    industryTag: "Santé & Dispositifs médicaux · Multisites",
    serviceSlugs: ["diagnostic", "transformation-lean"],
    headlineMetric: "7 sites",
    headlineMetricLabel: "ont adopté le pilote de diagnostic",
    summary:
      "Conception et exécution d’un pilote de diagnostic de maturité et de refonte des chaînes de valeur, devenu référence sur 7 autres sites.",
    context:
      "Environnement réglementé des technologies médicales exigeant à la fois rigueur qualité, traçabilité et agilité opérationnelle.",
    challenge:
      "Bâtir une démarche de diagnostic suffisamment concrète, réplicable et crédible sur le terrain pour convaincre plusieurs directions de site.",
    approach:
      "Immersion terrain (Gemba), cartographie des chaînes de valeur, priorisation des gains rapides et formalisation d’une méthode standardisée facilement transférable.",
    results: [
      "Pilote de diagnostic validé sur le terrain puis adopté par 7 autres sites",
      "Refonte ciblée des chaînes de valeur critiques",
      "Standardisation des critères d’évaluation et du suivi de maturité",
    ],
    quote: {
      text: "La clarté de la démarche pilote a convaincu les autres directions de site d’adopter exactement le même cadre de diagnostic.",
      attribution: "Mandat Dispositifs médicaux · Parcours fondatrice",
    },
    featuredOnHome: true,
  },
  {
    slug: "xnrgy-expansion-internationale-multisites",
    title: "Expansion internationale et standardisation entre le Québec et l’Arizona",
    organization: "XNRGY",
    anonymousLabel: "Manufacturier en expansion nord-américaine",
    sector: "manufacturier",
    industryTag: "Énergie & CVAC · Expansion internationale",
    serviceSlugs: ["transformation-lean", "gestion-de-la-performance"],
    headlineMetric: "3 sites",
    headlineMetricLabel: "standardisés (1 au Québec, 2 en Arizona)",
    summary:
      "Refonte des chaînes de valeur et standardisation des pratiques opérationnelles entre un site au Québec et deux sites en Arizona (États-Unis).",
    context:
      "Entreprise manufacturière en forte croissance déployant sa capacité de production en Amérique du Nord.",
    challenge:
      "Éviter que chaque usine réinvente ses méthodes pendant la montée en cadence et assurer un niveau constant de qualité et de délais.",
    approach:
      "Cartographie et refonte des chaînes de valeur, co-construction des standards de travail et harmonisation des pratiques entre les équipes du Québec et de l’Arizona.",
    results: [
      "Refonte complète des chaînes de valeur clés",
      "Standardisation des pratiques entre 1 site au Québec et 2 sites en Arizona",
      "Accélération de la mise en cadence et du transfert de savoir-faire multisites",
    ],
    quote: {
      text: "Structurer nos chaînes de valeur avant de dupliquer nos opérations aux États-Unis nous a fait gagner un temps précieux.",
      attribution: "Mandat Expansion internationale · Parcours fondatrice",
    },
  },
  {
    slug: "kinova-production-en-cellules",
    title: "Implantation de la production en cellules (COS) en robotique",
    organization: "Kinova",
    anonymousLabel: "Manufacturier haute technologie en robotique",
    sector: "manufacturier",
    industryTag: "Robotique · Génie manufacturier",
    serviceSlugs: ["transformation-lean", "coaching"],
    headlineMetric: "COS",
    headlineMetricLabel: "production en cellules et flux continu",
    summary:
      "Structuration de l’assemblage en cellules de production (COS), travail standard et accompagnement des équipes terrain.",
    context:
      "Assemblage de produits technologiques à forte valeur ajoutée nécessitant précision, flexibilité et montée en volume.",
    challenge:
      "Réduire les déplacements, les temps d’attente entre postes et les variations de méthode tout en maintenant l’engagement des techniciens.",
    approach:
      "Réaménagement en cellules de production (COS), équilibrage des opérations, management visuel 5S et coaching terrain des responsables d’atelier.",
    results: [
      "Déploiement structuré de la production en cellules (COS)",
      "Fluidification des flux d’assemblage et réduction des déplacements inutiles",
      "Standardisation visuelle facilitant l’intégration de nouveaux employés",
    ],
    quote: {
      text: "La mise en cellules co-construite avec l’atelier a clarifié les flux et renforcé la fierté d’équipe au quotidien.",
      attribution: "Mandat Génie manufacturier · Parcours fondatrice",
    },
  },
  {
    slug: "secteur-public-organisation-safe",
    title: "Direction pilote modèle pour SAFe et structuration d’offre de service",
    organization: "Ministère de la Cybersécurité et du Numérique & Ville de Montréal",
    anonymousLabel: "Grandes organisations publiques québécoises",
    sector: "public",
    industryTag: "Secteur public · Organisation du travail",
    serviceSlugs: ["gestion-de-la-performance", "coaching"],
    headlineMetric: "Modèle",
    headlineMetricLabel: "direction pilote SAFe et processus standards",
    summary:
      "Mise en place d’une direction pilote modèle pour SAFe, définition d’une offre de service pour une nouvelle direction et standardisation des processus.",
    context:
      "Transformation organisationnelle au sein de grandes administrations publiques cherchant agilité, clarté de gouvernance et meilleure prestation de services.",
    challenge:
      "Clarifier les rôles, structurer une nouvelle direction et installer des processus standards sans alourdir le quotidien des équipes.",
    approach:
      "Co-design de l’offre de service, cartographie et standardisation des processus, accompagnement au changement et coaching des gestionnaires pilotes.",
    results: [
      "Direction pilote reconnue comme modèle pour le déploiement SAFe",
      "Offre de service claire et structurée pour une nouvelle direction",
      "Processus standards documentés et adoptés par les équipes",
    ],
    quote: {
      text: "Les principes Lean se traduisent remarquablement bien dans le secteur public lorsqu’ils sont portés avec écoute et diplomatie.",
      attribution: "Mandats Secteur public · Parcours fondatrice",
    },
  },
  {
    slug: "afi-leannovation-formations-lss",
    title: "Parcours certifiants Lean Six Sigma — Ceintures blanche à verte",
    organization: "Afi & LEANnovation (2025–2026)",
    anonymousLabel: "Organismes de formation spécialisés",
    sector: "services",
    industryTag: "Formation · Lean Six Sigma",
    serviceSlugs: ["formation", "coaching"],
    headlineMetric: "WB → GB",
    headlineMetricLabel: "Ceintures blanche, jaune et verte",
    summary:
      "Animation de cohortes Lean Six Sigma (ceintures blanche à verte), résolution de problèmes DMAIC et accompagnement de projets d’application.",
    context:
      "Cohortes inter-entreprises et intra-entreprises réunissant des gestionnaires, ingénieurs, analystes et agents d’amélioration continue.",
    challenge:
      "Rendre les outils statistiques et méthodologiques accessibles, concrets et directement applicables aux réalités variées des participants.",
    approach:
      "Pédagogie active fondée sur des mises en situation réelles, des gabarits opérationnels (A3, VSM, DMAIC, BPMN) et un coaching de projet orienté résultats.",
    results: [
      "Formation de cohortes sur les niveaux Ceinture blanche, jaune et verte (2025–2026)",
      "Appropriation concrète des méthodes DMAIC, cartographie et gestion visuelle",
      "Développement de l’autonomie des participants sur leurs propres projets d’entreprise",
    ],
    quote: {
      text: "Une formatrice de terrain qui relie chaque concept Lean Six Sigma à des cas vécus en usine comme dans les services.",
      attribution: "Mandats Formation · 2025–2026",
    },
  },
];

export const caseStudiesBySlug = new Map<string, CaseStudy>(
  caseStudies.map((c) => [c.slug, c]),
);

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudiesBySlug.get(slug);
}
