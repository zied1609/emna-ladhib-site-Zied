export const siteConfig = {
  brandName: "LeanON conseil",
  shortName: "LeanON",
  tagline: "Transformer avec les gens, pas malgré eux.",
  founder: {
    name: "Emna Ladhib",
    credentials: "B. ing., LSSBB",
    role: "Fondatrice · Ingénieure industrielle & Ceinture noire Lean Six Sigma",
    education: "Polytechnique Montréal",
    experienceYears: "12+",
    linkedinUrl: "https://www.linkedin.com",
    bioShort:
      "Ingénieure industrielle diplômée de Polytechnique Montréal et Ceinture noire Lean Six Sigma, Emna accompagne depuis plus de 12 ans des organisations manufacturières, technologiques, de santé et publiques dans la transformation durable de leurs opérations.",
  },
  contact: {
    // TODO: remplacer par le numéro de téléphone définitif d'Emna Ladhib
    phoneDisplay: "(514) 555-0192",
    phoneHref: "tel:+15145550192",
    emailPrimary: "emna.ladhib@leanon.ca",
    emailAdmin: "administration@leanon.ca",
    region: "Grand Montréal · Québec, Canada & mandats multisites",
    responseSla: "Réponse sous 1 jour ouvrable",
    consultationDuration: "30 minutes · Sans engagement",
  },
  cta: {
    primaryLabel: "Réserver une consultation exploratoire",
    shortLabel: "Réserver une consultation",
    href: "/consultation",
  },
} as const;

export const trustMetrics = [
  {
    value: 12,
    suffix: "+ ans",
    label: "d’expérience sur le terrain industriel et organisationnel",
  },
  {
    value: 20,
    suffix: "+ mandats",
    label: "de transformation, diagnostic et gestion de la performance",
  },
  {
    value: 1000,
    suffix: "+",
    label: "employés sur des sites manufacturiers accompagnés",
  },
  {
    value: 7,
    suffix: " sites",
    label: "ayant adopté un pilote de diagnostic standardisé",
  },
] as const;

export const trustCredentials = [
  "12+ ans d’expérience · 20+ mandats",
  "Ceinture noire Lean Six Sigma (LSSBB)",
  "Ingénieure industrielle, Polytechnique Montréal",
] as const;

export const experienceOrganizations = [
  { name: "Bombardier", sector: "Aéronautique" },
  { name: "Safran", sector: "Aéronautique" },
  { name: "Kinova", sector: "Robotique" },
  { name: "Medtronic", sector: "Dispositifs médicaux" },
  { name: "XNRGY", sector: "Énergie & CVAC" },
  { name: "Ministère de la Cybersécurité et du Numérique", sector: "Secteur public" },
  { name: "Ville de Montréal", sector: "Secteur public" },
  { name: "Afi", sector: "Formation" },
  { name: "LEANnovation", sector: "Formation & Conseil" },
] as const;

export const homeSymptoms = [
  {
    id: "delais",
    number: "01",
    symptom: "Vos délais s’allongent et les goulots freinent vos livraisons",
    detail:
      "Les commandes s’accumulent entre les postes, les priorités changent sans cesse et il devient difficile de promettre des dates fiables à vos clients.",
    serviceSlug: "transformation-lean",
    serviceLabel: "Transformation Lean",
  },
  {
    id: "gaspillage",
    number: "02",
    symptom: "Vous sentez du gaspillage sans savoir où agir en premier",
    detail:
      "Reprises, déplacements inutiles, stocks excessifs ou étapes redondantes pèsent sur vos marges, mais les causes racines restent floues.",
    serviceSlug: "diagnostic",
    serviceLabel: "Diagnostic opérationnel",
  },
  {
    id: "urgences",
    number: "03",
    symptom: "Vos gestionnaires passent leurs journées à éteindre des feux",
    detail:
      "Sans rituels de gestion quotidienne, sans indicateurs clairs ni chaîne d’escalade, chaque imprévu remonte au sommet et épuise l’équipe.",
    serviceSlug: "gestion-de-la-performance",
    serviceLabel: "Gestion de la performance",
  },
  {
    id: "perennite",
    number: "04",
    symptom: "Vos améliorations passées ne tiennent pas dans le temps",
    detail:
      "Les ateliers démarrent fort, puis les anciennes habitudes reviennent faute de coaching terrain, de leadership aligné et de compétences internes.",
    serviceSlug: "coaching",
    serviceLabel: "Coaching & Formation",
  },
] as const;

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  sector: string;
  serviceSlug?: string;
};

// TODO: remplacer par des témoignages clients signés et validés avant la mise en ligne
export const testimonials: Testimonial[] = [
  {
    id: "t-operations",
    quote:
      "Pour la première fois, ce sont nos chefs d’équipe qui proposent et pilotent les améliorations. Le diagnostic initial nous a donné une feuille de route réaliste et nos caucus quotidiens tiennent encore un an plus tard.",
    author: "Marie-Claude Tremblay",
    role: "Directrice des opérations",
    organization: "PME manufacturière, Grand Montréal",
    sector: "Manufacturier",
    serviceSlug: "gestion-de-la-performance",
  },
  {
    id: "t-lean",
    quote:
      "L’approche terrain a fait toute la différence. Au lieu d’un rapport théorique, nos équipes ont refait la mise en flux avec Emna et ont constaté les gains de cadence dès les premières semaines.",
    author: "Stéphane Gagnon",
    role: "Directeur d’usine",
    organization: "Secteur équipements industriels, Québec",
    sector: "Manufacturier",
    serviceSlug: "transformation-lean",
  },
  {
    id: "t-formation",
    quote:
      "La formation Ceinture verte s’est appuyée sur nos propres dossiers et nos vrais irritants. Les participants sont repartis avec des outils concrets et un langage commun d’amélioration continue.",
    author: "Nadia Benali",
    role: "Directrice RH et développement organisationnel",
    organization: "Organisation de services, Montréal",
    sector: "Services",
    serviceSlug: "formation",
  },
];

export const companyValues = [
  {
    title: "Intégrité",
    summary: "Des gains mesurables dès le départ, sans surprise à la fin.",
    behavior:
      "Nous cadrons les objectifs, le périmètre et les coûts de façon transparente avant de démarrer. Si un projet ne génère pas suffisamment de valeur, nous vous le disons franchement.",
  },
  {
    title: "Respect",
    summary: "Les personnes qui font le travail détiennent une grande part des réponses.",
    behavior:
      "Chaque observation terrain se fait avec écoute et diplomatie, jamais dans le jugement. Nous améliorons les processus avec les équipes, pas malgré elles.",
  },
  {
    title: "Éthique du travail",
    summary: "La rigueur de l’ingénierie industrielle appliquée à votre réalité.",
    behavior:
      "Des faits mesurés sur le terrain, des livrables clairs, des standards réalistes et un suivi discipliné des résultats jusqu’à leur stabilisation.",
  },
  {
    title: "Gestion participative",
    summary: "L’adhésion naît de la co-construction.",
    behavior:
      "Opérateurs, superviseurs et direction bâtissent ensemble les nouveaux standards afin que le changement reste vivant bien après notre départ.",
  },
] as const;

export const workingPrinciples = [
  {
    number: "01",
    title: "Écoute et diplomatie",
    description:
      "Comprendre la culture, les contraintes réelles et les tensions de l’organisation avant de recommander la moindre transformation.",
  },
  {
    number: "02",
    title: "Le terrain d’abord (Gemba)",
    description:
      "Aller observer là où la valeur se crée réellement — sur le plancher, dans l’entrepôt ou au cœur des équipes de services — plutôt que de décider uniquement dans un tableur.",
  },
  {
    number: "03",
    title: "Transfert des compétences",
    description:
      "Chaque atelier, coaching et outil est conçu pour rendre vos gestionnaires et agents de changement pleinement autonomes.",
  },
  {
    number: "04",
    title: "Progrès incrémental",
    description:
      "Viser le progrès concret plutôt que la perfection théorique : sécuriser des victoires rapides tout en construisant le système durable.",
  },
] as const;

export const toolboxCategories = [
  {
    category: "Méthodes Lean & amélioration continue",
    items: [
      "Lean",
      "Six Sigma",
      "Kaizen",
      "Kata",
      "VSM",
      "5S",
      "A3",
      "DMAIC",
      "PDCA",
      "SIPOC",
    ],
  },
  {
    category: "Systèmes de gestion & changement",
    items: [
      "Hoshin Kanri",
      "DMS (Daily Management System)",
      "S&OP",
      "ADKAR",
      "Prosci",
      "ACMP",
      "SAFe",
      "BPMN",
    ],
  },
  {
    category: "Outils numériques & données",
    items: ["SAP", "Power BI", "MES"],
  },
] as const;
