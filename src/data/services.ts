export type ServiceSlug =
  | "diagnostic"
  | "gestion-de-la-performance"
  | "transformation-lean"
  | "coaching"
  | "formation";

export type ServiceDefinition = {
  slug: ServiceSlug;
  number: string;
  shortTitle: string;
  navDescription: string;
  cardBenefit: string;
  situationMatch: string;
  outcomeTitle: string;
  audienceSubtitle: string;
  badge?: string;
  image: string;
  imageAlt: string;
  signs: string[];
  mandateOverview: {
    duration: string;
    format: string;
    pricingNote: string;
  };
  mandateScope: string[];
  steps: {
    phase: string;
    title: string;
    detail: string;
    deliverable: string;
  }[];
  targetIndicators: {
    metric: string;
    description: string;
  }[];
  featuredCaseSlug: string;
  testimonial: {
    quote: string;
    author: string;
    role: string;
    organization: string;
  };
  faq: {
    question: string;
    answer: string;
  }[];
  ctaLabel: string;
};

export const services: ServiceDefinition[] = [
  {
    slug: "diagnostic",
    number: "01",
    shortTitle: "Diagnostic",
    navDescription: "Portrait terrain, causes racines et feuille de route priorisée à prix fixe.",
    cardBenefit:
      "Identifiez clairement où se trouvent vos plus forts gains opérationnels et financiers avant d’investir dans un grand chantier.",
    situationMatch:
      "Vous voulez améliorer vos opérations, mais vous ne savez pas par où commencer ni quels chantiers prioriser.",
    outcomeTitle:
      "Obtenez un portrait factuel de vos opérations et une feuille de route priorisée.",
    audienceSubtitle:
      "Pour les dirigeants de PME, directeurs d’usine et gestionnaires d’opérations qui cherchent une porte d’entrée courte, structurée et à prix fixe.",
    badge: "Porte d’entrée · Prix fixe",
    image: "/figma/conseil.png",
    imageAlt: "Analyse terrain et diagnostic de processus avec une équipe d’opérations",
    signs: [
      "Vos délais ou coûts dérapent, mais chaque département a une explication différente du problème.",
      "Plusieurs projets d’amélioration sont ouverts en même temps sans priorisation claire ni impact visible.",
      "Vous souhaitez engager une démarche Lean sans vous lancer dans un mandat long et flou.",
      "Vous avez besoin de chiffrer les gains opérationnels et financiers potentiels pour convaincre votre comité de direction.",
    ],
    mandateOverview: {
      duration: "2 à 4 semaines",
      format: "Immersion terrain (Gemba), entrevues clés et atelier de restitution",
      pricingNote: "Forfait à prix fixe défini avant le démarrage",
    },
    mandateScope: [
      "Évaluation de la maturité opérationnelle directement sur le terrain (Gemba)",
      "Cartographie des processus clés et analyse des causes racines",
      "Identification des écarts, goulots et opportunités d’amélioration prioritaires",
      "Traduction des constats en gains opérationnels et financiers mesurables",
      "Feuille de route priorisée sur 30, 90 et 180 jours avec estimation de l’effort",
    ],
    steps: [
      {
        phase: "Semaine 1",
        title: "Cadrage et immersion Gemba",
        detail:
          "Rencontre de lancement, revue des indicateurs existants et marches terrain avec vos équipes pour observer les flux réels.",
        deliverable: "Grille de maturité opérationnelle",
      },
      {
        phase: "Semaine 2",
        title: "Cartographie et analyse des causes racines",
        detail:
          "Cartographie des flux critiques, mesure des temps d’attente, reprises et ruptures, et validation factuelle des écarts.",
        deliverable: "Cartographie des écarts et causes racines",
      },
      {
        phase: "Semaine 3",
        title: "Chiffrage des gains et priorisation",
        detail:
          "Traduction des opportunités en gains opérationnels et financiers réalistes, classées selon l’impact et l’effort requis.",
        deliverable: "Matrice impact / effort chiffrée",
      },
      {
        phase: "Semaine 4",
        title: "Restitution et feuille de route",
        detail:
          "Présentation à votre direction et co-validation des 2 ou 3 premiers chantiers à lancer immédiatement.",
        deliverable: "Feuille de route priorisée actionnable",
      },
    ],
    targetIndicators: [
      {
        metric: "100 % factuel",
        description: "Base de référence mesurée sur le terrain plutôt que sur des perceptions.",
      },
      {
        metric: "Top 3 chantiers",
        description: "Priorités classées par retour opérationnel, financier et rapidité d’exécution.",
      },
      {
        metric: "30 / 90 / 180 j",
        description: "Plan séquencé incluant des victoires rapides et des chantiers structurants.",
      },
    ],
    featuredCaseSlug: "medtronic-pilote-diagnostic-multisites",
    testimonial: {
      quote:
        "En trois semaines, nous avons enfin eu une vue claire et chiffrée de nos vrais goulots. Toute l’équipe de direction s’est alignée autour des mêmes priorités.",
      author: "Directeur des opérations",
      role: "Secteur manufacturier",
      organization: "PME industrielle, Rive-Sud de Montréal",
    },
    faq: [
      {
        question: "Pourquoi le diagnostic est-il proposé à prix fixe ?",
        answer:
          "Parce qu’une première étape doit lever l’incertitude, pas en créer. Vous connaissez le budget, le calendrier et les livrables exacts dès le départ, sans engagement pour la suite.",
      },
      {
        question: "Est-ce que le diagnostic mobilise beaucoup nos équipes ?",
        answer:
          "Nous respectons le rythme de vos opérations : les observations se font dans le cours normal du travail, complétées par des entrevues ciblées de 30 à 45 minutes avec quelques personnes clés.",
      },
      {
        question: "Sommes-nous obligés de poursuivre avec LeanON après le diagnostic ?",
        answer:
          "Non. La feuille de route vous appartient intégralement. Certaines organisations exécutent les premiers chantiers en interne, d’autres choisissent de poursuivre avec nous en transformation ou en coaching.",
      },
    ],
    ctaLabel: "Discuter de votre diagnostic",
  },
  {
    slug: "gestion-de-la-performance",
    number: "02",
    shortTitle: "Gestion de la performance",
    navDescription: "Rituels quotidiens (DMS), Hoshin Kanri, rôles clairs et tableaux de bord KPI/OKR.",
    cardBenefit:
      "Sortez du mode pompier en installant des rituels simples, des rôles clairs et des indicateurs qui font agir vos équipes.",
    situationMatch:
      "Vos équipes gèrent dans l’urgence, vos indicateurs ne guident pas les décisions et la stratégie peine à descendre sur le terrain.",
    outcomeTitle:
      "Installez un système de gestion quotidienne qui aligne la stratégie et le terrain.",
    audienceSubtitle:
      "Pour les directions générales, directions d’usine et gestionnaires qui veulent piloter sereinement leurs opérations et pérenniser leurs résultats.",
    image: "/figma/hero-atelier-gemba.png",
    imageAlt: "Équipe réunie devant un tableau de gestion quotidienne et d’indicateurs de performance",
    signs: [
      "Vos réunions opérationnelles durent trop longtemps sans déboucher sur des actions suivies.",
      "Les rôles et responsabilités entre production, planification, qualité et maintenance se chevauchent.",
      "Vous avez beaucoup de données, mais vos gestionnaires peinent à voir en 5 minutes où agir aujourd’hui.",
      "Les priorités stratégiques de la direction ne se traduisent pas concrètement dans les objectifs d’équipe.",
    ],
    mandateOverview: {
      duration: "8 à 16 semaines",
      format: "Déploiement progressif par niveau de gestion avec accompagnement terrain",
      pricingNote: "Périmètre modulé selon le nombre d’équipes ou de sites",
    },
    mandateScope: [
      "Évaluation de la maturité organisationnelle et des pratiques de gestion sur le terrain (Gemba)",
      "Alignement stratégique (Hoshin Kanri) de la direction jusqu’aux équipes opérationnelles",
      "Clarification des rôles, responsabilités et attentes de gestion à chaque palier",
      "Mise en place des mécanismes de gestion quotidienne (DMS) et caucus structurés",
      "Définition d’une chaîne d’escalade claire pour résoudre les blocages rapidement",
      "Conception d’indicateurs de performance (KPI / OKR) et de tableaux de bord visuels ou Power BI",
      "Coaching des comportements de leadership, gestion du changement et ancrage de l’adoption",
    ],
    steps: [
      {
        phase: "Étape 1",
        title: "Évaluation terrain des pratiques de gestion",
        detail:
          "Observation de vos réunions, tableaux, flux d’information et mécanismes d’escalade actuels.",
        deliverable: "Portrait de maturité managériale",
      },
      {
        phase: "Étape 2",
        title: "Architecture KPI / OKR et alignement Hoshin Kanri",
        detail:
          "Déclinaison des objectifs stratégiques en indicateurs simples, lisibles et reliés à des responsables clairs.",
        deliverable: "Matrice Hoshin, rôles et KPI",
      },
      {
        phase: "Étape 3",
        title: "Implantation des caucus (DMS) et chaîne d’escalade",
        detail:
          "Création des tableaux de bord visuels, cadence des rencontres quotidiennes/hebdomadaires et règles d’escalade.",
        deliverable: "Système DMS et tableaux actifs",
      },
      {
        phase: "Étape 4",
        title: "Coaching des rituels et ancrage",
        detail:
          "Observation et rétroaction directe auprès des superviseurs et gestionnaires jusqu’à ce que le système tourne sans aide externe.",
        deliverable: "Standards de gestion adoptés",
      },
    ],
    targetIndicators: [
      {
        metric: "15 min / jour",
        description: "Caucus opérationnels courts, structurés et centrés sur les écarts du jour.",
      },
      {
        metric: "Escalade < 24 h",
        description: "Blocages terrain remontés et arbitrés rapidement grâce à une chaîne claire.",
      },
      {
        metric: "100 % aligné",
        description: "Lien direct entre indicateurs de plancher, S&OP et priorités de direction.",
      },
    ],
    featuredCaseSlug: "safran-maturite-operationnelle-sop",
    testimonial: {
      quote:
        "Nos superviseurs ont retrouvé du temps pour coacher leurs équipes. Tout le monde regarde les mêmes chiffres chaque matin et les irritants sont réglés avant qu’ils ne deviennent des crises.",
      author: "Marie-Claude Tremblay",
      role: "Directrice des opérations",
      organization: "PME manufacturière, Grand Montréal",
    },
    faq: [
      {
        question: "Faut-il acheter un logiciel coûteux pour déployer un système DMS ?",
        answer:
          "Non. On commence souvent par des tableaux visuels simples sur le terrain ou par vos outils existants (Power BI, ERP, Excel structuré). L’outil sert le rituel, jamais l’inverse.",
      },
      {
        question: "Comment éviter que les caucus soient perçus comme du contrôle supplémentaire ?",
        answer:
          "Nous bâtissons les caucus autour de la résolution d’obstacles pour aider les équipes, pas pour blâmer. En quelques semaines, les opérateurs constatent que leurs irritants sont enfin pris en charge.",
      },
      {
        question: "Est-ce adapté à un environnement administratif ou au secteur public ?",
        answer:
          "Oui. Les mécanismes de gestion visuelle, d’escalade et d’OKR fonctionnent tout aussi efficacement dans les directions publiques, les services professionnels et les équipes TI.",
      },
    ],
    ctaLabel: "Discuter de votre gestion de la performance",
  },
  {
    slug: "transformation-lean",
    number: "03",
    shortTitle: "Transformation Lean",
    navDescription: "Kaizen, VSM, 5S, travail standard, production en cellules et standardisation multisites.",
    cardBenefit:
      "Réduisez vos délais, éliminez les gaspillages et bâtissez des flux fluides et reproductibles avec vos équipes.",
    situationMatch:
      "Vos délais sont trop longs, vos stocks ou reprises pèsent sur votre rentabilité, ou vous devez standardiser plusieurs sites.",
    outcomeTitle:
      "Fluidifiez vos flux, réduisez les gaspillages et sécurisez des gains durables.",
    audienceSubtitle:
      "Pour les usines, entrepôts, réseaux multisites et organisations de services prêts à transformer concrètement leurs processus clés.",
    image: "/figma/conseil.png",
    imageAlt: "Atelier de cartographie des flux et transformation Lean sur le terrain",
    signs: [
      "Les temps de cycle et délais de livraison restent trop élevés malgré des équipes très sollicitées.",
      "Les encours, ruptures de matières premières ou défauts qualité créent des arrêts fréquents.",
      "Chaque quart de travail ou chaque site applique sa propre méthode pour la même tâche.",
      "Votre croissance ou expansion internationale exige de structurer vos chaînes de valeur.",
    ],
    mandateOverview: {
      duration: "6 semaines à 6 mois selon l’envergure",
      format: "Chantiers Kaizen ciblés, refonte de flux et accompagnement multisites",
      pricingNote: "Structuré par chantier avec jalons et indicateurs de succès",
    },
    mandateScope: [
      "Élimination systématique des 8 gaspillages (Muda) sur les flux prioritaires",
      "Animation d’ateliers Kaizen orientés résultats rapides et co-construction",
      "Cartographie des flux et processus (VSM, SIPOC, flux physiques et informationnels)",
      "Optimisation de l’organisation du travail : 5S, gestion visuelle et travail standard",
      "Implantation de la production en cellules (COS) et rééquilibrage de postes",
      "Résolution structurée de problèmes complexes : A3, DMAIC et PDCA",
      "Standardisation multisites et déploiement de pratiques communes",
    ],
    steps: [
      {
        phase: "Étape 1",
        title: "Cartographie de l’état actuel (VSM)",
        detail:
          "Mesure réelle des temps de valeur ajoutée, d’attente, des stocks et des taux de qualité de bout en bout.",
        deliverable: "VSM état actuel & cible",
      },
      {
        phase: "Étape 2",
        title: "Ateliers Kaizen et reconception des flux",
        detail:
          "Co-construction sur le terrain : 5S, aménagement en cellules, flux tiré et élimination des goulots.",
        deliverable: "Nouveaux flux testés en pilote",
      },
      {
        phase: "Étape 3",
        title: "Travail standard et gestion visuelle",
        detail:
          "Documentation simple, visuelle et accessible des meilleures pratiques pour stabiliser la performance entre quarts et sites.",
        deliverable: "Standards visuels & fiches de poste",
      },
      {
        phase: "Étape 4",
        title: "Contrôle des gains et réplication",
        detail:
          "Suivi des indicateurs de performance, ajustements terrain et plan de déploiement vers d’autres lignes ou sites.",
        deliverable: "Plan de contrôle et de déploiement",
      },
    ],
    targetIndicators: [
      {
        metric: "Temps de cycle ↓",
        description: "Réduction mesurée des attentes, déplacements et encours sur la chaîne de valeur.",
      },
      {
        metric: "Fiabilité ↑",
        description: "Moins de ruptures, meilleure prévision et respect accru des délais promis.",
      },
      {
        metric: "Standards partagés",
        description: "Pratiques harmonisées d’un quart de travail ou d’un site à l’autre.",
      },
    ],
    featuredCaseSlug: "xnrgy-expansion-internationale-multisites",
    testimonial: {
      quote:
        "En refondant nos flux avec les équipes d’assemblage plutôt que dans un bureau, nous avons gagné en cadence tout en rendant le travail plus clair et moins fatigant.",
      author: "Stéphane Gagnon",
      role: "Directeur d’usine",
      organization: "Secteur équipements industriels, Québec",
    },
    faq: [
      {
        question: "Faut-il arrêter la production pour mener un chantier Kaizen ?",
        answer:
          "Rarement. Nous planifions les ateliers par blocs ciblés autour de votre calendrier de production afin de limiter les perturbations tout en impliquant les personnes clés.",
      },
      {
        question: "Peut-on commencer par une seule ligne ou un site pilote ?",
        answer:
          "Oui, c’est même notre approche recommandée. Un pilote réussi crée la preuve interne, forme vos ambassadeurs et accélère ensuite la réplication sur les autres secteurs ou sites.",
      },
      {
        question: "Travaillez-vous aussi sur la chaîne d’approvisionnement (Supply Chain) ?",
        answer:
          "Oui. Nous intervenons sur la prévision de matières premières, la réduction des ruptures, la gestion des stocks et la standardisation multi-entrepôts.",
      },
    ],
    ctaLabel: "Discuter de votre transformation Lean",
  },
  {
    slug: "coaching",
    number: "04",
    shortTitle: "Coaching",
    navDescription: "Coaching de projets d’amélioration continue, leadership, Kata et gestion du changement.",
    cardBenefit:
      "Développez la posture de vos gestionnaires et agents de changement pour que vos équipes deviennent autonomes.",
    situationMatch:
      "Vos gestionnaires ou chefs de projet ont besoin d’accompagnement concret pour porter le changement et ancrer les nouvelles habitudes.",
    outcomeTitle:
      "Rendez vos gestionnaires et porteurs de projets autonomes dans la durée.",
    audienceSubtitle:
      "Pour les leaders opérationnels, superviseurs, ceintures vertes et équipes projet qui veulent ancrer la culture d’amélioration continue.",
    image: "/figma/coaching.png",
    imageAlt: "Séance de coaching individuel et d’équipe autour d’un tableau d’amélioration continue",
    signs: [
      "Vos nouveaux gestionnaires maîtrisent le volet technique, mais cherchent leurs repères pour mobiliser leur équipe.",
      "Vos projets d’amélioration continue stagnent faute de méthode structurée ou de soutien régulier.",
      "Vous rencontrez de la résistance au changement lors du déploiement de nouveaux outils ou standards.",
      "Vous souhaitez bâtir une relève interne capable d’animer vos propres chantiers sans dépendre d’un consultant.",
    ],
    mandateOverview: {
      duration: "Cycles de 3 à 6 mois (séances bimensuelles ou hebdomadaires)",
      format: "Coaching individuel ou de groupe, en présence sur le terrain ou en virtuel",
      pricingNote: "Banque d’heures ou forfait mensuel clair",
    },
    mandateScope: [
      "Coaching sur les projets d’amélioration continue (individuel ou en groupe)",
      "Coaching sur la posture de gestionnaire, le leadership mobilisateur et la délégation",
      "Kata coaching : développer le réflexe scientifique de résolution de problèmes au quotidien",
      "Accompagnement au changement structuré selon les approches reconnues (Prosci, ACMP, ADKAR)",
    ],
    steps: [
      {
        phase: "Étape 1",
        title: "Clarification des objectifs de coaching",
        detail:
          "Identification des situations réelles vécues par les gestionnaires ou porteurs de projet et définition d’objectifs observables.",
        deliverable: "Contrat de coaching & objectifs",
      },
      {
        phase: "Étape 2",
        title: "Séances pratiques sur cas réels",
        detail:
          "Accompagnement structuré (Kata, ADKAR, résolution de problèmes) directement appliqué aux défis de la semaine.",
        deliverable: "Plans d’expérimentation terrain",
      },
      {
        phase: "Étape 3",
        title: "Observation et rétroaction bienveillante",
        detail:
          "Présence ponctuelle en caucus ou en atelier pour ajuster la posture de leadership en temps réel.",
        deliverable: "Grille de progression managériale",
      },
      {
        phase: "Étape 4",
        title: "Autonomisation et bilan",
        detail:
          "Ancrage des routines de coaching interne afin que vos leaders sachent à leur tour faire grandir leurs équipes.",
        deliverable: "Bilan d’autonomie et routines pérennes",
      },
    ],
    targetIndicators: [
      {
        metric: "Autonomie accrue",
        description: "Projets d’amélioration menés à terme sans dépendance externe.",
      },
      {
        metric: "Adoption ADKAR",
        description: "Meilleure adhésion des équipes lors des transitions organisationnelles.",
      },
      {
        metric: "Posture leader",
        description: "Gestionnaires plus confiants dans leurs caucus, délégations et rétroactions.",
      },
    ],
    featuredCaseSlug: "secteur-public-organisation-safe",
    testimonial: {
      quote:
        "Le coaching Kata et gestion du changement m’a permis de passer d’un rôle de résolution d’urgences à un vrai rôle de mobilisatrice. L’équipe prend maintenant beaucoup plus d’initiatives.",
      author: "Chef de service",
      role: "Transformation organisationnelle",
      organization: "Secteur public, Montréal",
    },
    faq: [
      {
        question: "Quelle est la différence entre coaching et conseil ?",
        answer:
          "En conseil, nous concevons et co-animons la transformation avec vous. En coaching, ce sont vos gestionnaires ou chefs de projet qui mènent le travail, et nous les guidons pour développer leurs réflexes et leur autonomie.",
      },
      {
        question: "Le coaching peut-il se faire en mode hybride ou à distance ?",
        answer:
          "Oui. Nous combinons idéalement des séances sur le terrain (pour observer les rituels réels) avec des suivis réguliers en visioconférence, particulièrement efficaces pour les équipes multisites.",
      },
      {
        question: "Accompagnez-vous les participants qui préparent une certification Ceinture verte ?",
        answer:
          "Oui. Le coaching de projet DMAIC permet aux participants de mener leur projet réel jusqu’aux gains mesurés et de réussir leur certification avec assurance.",
      },
    ],
    ctaLabel: "Discuter de votre coaching",
  },
  {
    slug: "formation",
    number: "05",
    shortTitle: "Formation",
    navDescription: "Ceintures blanche, jaune et verte Lean Six Sigma, DMAIC, BPMN, leadership et IE.",
    cardBenefit:
      "Formez vos équipes aux outils Lean Six Sigma et au leadership collaboratif sur vos propres cas d’entreprise.",
    situationMatch:
      "Vous voulez développer les compétences internes de vos employés, créer un langage commun ou préparer une certification Lean Six Sigma.",
    outcomeTitle:
      "Développez des compétences Lean et leadership immédiatement applicables.",
    audienceSubtitle:
      "Pour les responsables RH, directeurs formation et gestionnaires qui veulent bâtir une culture d’amélioration continue solide à l’interne.",
    badge: "Intra-entreprise · Sur mesure",
    image: "/figma/formation.png",
    imageAlt: "Participants en atelier pratique de formation Lean Six Sigma",
    signs: [
      "Vos équipes parlent d’amélioration continue sans partager les mêmes méthodes ni le même vocabulaire.",
      "Vous souhaitez former une cohorte interne aux ceintures blanche, jaune ou verte Lean Six Sigma.",
      "Vos gestionnaires ont besoin d’outils concrets pour structurer la prise de décision, la cartographie de processus ou le leadership d’équipe.",
      "Vous cherchez une formation vivante, ancrée dans vos propres processus plutôt que des diapositives génériques.",
    ],
    mandateOverview: {
      duration: "Demi-journée (sensibilisation) à parcours certifiants de plusieurs jours",
      format: "En entreprise (intra), hybride ou en ligne, avec exercices sur vos cas réels",
      pricingNote:
        "Conçue pour s’intégrer à votre plan de développement des compétences (admissibilité au 1 % de la masse salariale à confirmer selon votre statut et les critères en vigueur)",
    },
    mandateScope: [
      "Parcours Ceintures blanche, jaune et verte Lean Six Sigma",
      "Les fondamentaux du Lean et la chasse aux gaspillages",
      "Résolution structurée de problèmes : méthodologie DMAIC",
      "Prise de décision structurée basée sur les faits et les priorités",
      "Cartographie de processus selon la notation BPMN",
      "Leadership et gestion d’équipe en contexte de transformation",
      "Intelligence émotionnelle au travail et communication constructive",
    ],
    steps: [
      {
        phase: "Avant",
        title: "Adaptation à votre secteur et vos cas",
        detail:
          "Échange préalable pour ajuster les exemples, exercices et niveau de profondeur au profil de vos participants.",
        deliverable: "Plan de cours sur mesure",
      },
      {
        phase: "Pendant",
        title: "Apprentissage actif et ateliers pratiques",
        detail:
          "Simulations, mises en situation et travail sur des irritants concrets de votre organisation pour ancrer les réflexes.",
        deliverable: "Cahier du participant & gabarits",
      },
      {
        phase: "Après",
        title: "Mise en application et coaching optionnel",
        detail:
          "Suivi des projets d’application (notamment pour la Ceinture verte) afin que la formation produise de vrais résultats terrain.",
        deliverable: "Attestation & suivi des acquis",
      },
    ],
    targetIndicators: [
      {
        metric: "100 % pratique",
        description: "Exercices construits autour de vos réalités manufacturières ou de services.",
      },
      {
        metric: "Langage commun",
        description: "Des équipes qui utilisent les mêmes outils pour résoudre les problèmes.",
      },
      {
        metric: "Transfert durable",
        description: "Gabarits prêts à l’emploi (A3, SIPOC, BPMN, DMAIC) utilisables dès le lendemain.",
      },
    ],
    featuredCaseSlug: "afi-leannovation-formations-lss",
    testimonial: {
      quote:
        "La pédagogie est claire, humaine et sans jargon inutile. Nos participants ont immédiatement appliqué le DMAIC et la cartographie sur leurs dossiers prioritaires.",
      author: "Nadia Benali",
      role: "Directrice RH et développement organisationnel",
      organization: "Organisation de services, Montréal",
    },
    faq: [
      {
        question: "Vos formations comptent-elles dans le 1 % de la masse salariale (Loi sur les compétences) ?",
        answer:
          "Nos programmes sont structurés avec plan de cours détaillé, objectifs pédagogiques mesurables et attestations de présence afin de faciliter leur intégration à votre plan de formation. Nous vérifions avec vous les conditions exactes d’admissibilité selon votre contexte et les partenaires de diffusion.",
      },
      {
        question: "Quelle est la taille idéale d’un groupe en entreprise ?",
        answer:
          "Entre 6 et 16 participants pour favoriser les échanges, les exercices en sous-groupes et la qualité de l’accompagnement pratique.",
      },
      {
        question: "Peut-on combiner plusieurs modules dans un parcours gestionnaires ?",
        answer:
          "Oui. Nous combinons fréquemment les fondamentaux Lean, la résolution de problèmes, le leadership d’équipe et l’intelligence émotionnelle au travail sur un parcours étalé sur quelques semaines.",
      },
    ],
    ctaLabel: "Demander une soumission formation",
  },
];

export const servicesBySlug = new Map<ServiceSlug, ServiceDefinition>(
  services.map((service) => [service.slug, service]),
);

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return servicesBySlug.get(slug as ServiceSlug);
}
