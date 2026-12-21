export const clientChallenges = [
  {
    number: "01",
    title: "Pression sur les délais et la main-d’œuvre",
    description:
      "Produire plus de valeur avec des équipes déjà très sollicitées, sans ajouter de surcharge administrative ni de burn-out.",
  },
  {
    number: "02",
    title: "Coûts cachés et gaspillages quotidiens",
    description:
      "Attentes, reprises, ruptures de stocks, déplacements ou validations redondantes qui grignotent vos marges jour après jour.",
  },
  {
    number: "03",
    title: "Effet « feu de paille » des changements passés",
    description:
      "Des initiatives lancées avec enthousiasme qui s’essoufflent au bout de trois mois faute de rituels simples et d’appropriation interne.",
  },
] as const;

export const philosophyPillars = [
  {
    title: "L’humain au cœur",
    description:
      "Une transformation réussie se construit avec les personnes qui font le travail chaque jour. Nous écoutons d’abord le terrain avant de recommander un outil.",
  },
  {
    title: "Le progrès plutôt que la perfection",
    description:
      "Viser 100 % meilleur pas à pas vaut mieux qu’un plan parfait qui reste dans un classeur. Chaque petit gain validé renforce la confiance de l’équipe.",
  },
  {
    title: "Culture d’amélioration continue",
    description:
      "Le Lean n’est pas un événement ponctuel : c’est une façon quotidienne d’observer les écarts, de tester des solutions et d’apprendre ensemble.",
  },
  {
    title: "Équipes autonomes après le mandat",
    description:
      "Notre succès se mesure à votre indépendance. Dès le premier jour, nous transférons nos outils, nos méthodes et nos réflexes de pilotage à vos leaders.",
  },
] as const;

export const methodSteps = [
  {
    step: "01",
    title: "Observer",
    subtitle: "Diagnostic terrain (Gemba)",
    description:
      "Nous allons là où la valeur se crée pour observer les flux réels, écouter les équipes et mesurer les écarts sans jugement.",
    deliverable: "Portrait des écarts & causes racines",
    proof: "Ex. Pilote de diagnostic validé sur le terrain puis adopté par 7 autres sites.",
    clientRole:
      "Vous nous ouvrez les portes du terrain et identifiez 4 à 6 interlocuteurs clés à rencontrer.",
  },
  {
    step: "02",
    title: "Prioriser",
    subtitle: "Choix des chantiers à plus fort impact",
    description:
      "Nous traduisons les constats en gains opérationnels et financiers afin de concentrer vos ressources sur ce qui compte vraiment.",
    deliverable: "Feuille de route priorisée (30 / 90 / 180 j)",
    proof: "Ex. Projets d’amélioration alignés directement dans le S&OP d’un site de 1 000+ employés.",
    clientRole:
      "Votre direction valide les objectifs, le rythme réaliste et les 2 ou 3 chantiers prioritaires.",
  },
  {
    step: "03",
    title: "Transformer",
    subtitle: "Ateliers Kaizen et coaching terrain",
    description:
      "Nous co-construisons les nouveaux flux avec vos équipes : 5S, VSM, production en cellules, résolution de problèmes A3 ou DMAIC.",
    deliverable: "Nouveaux standards testés sur le terrain",
    proof: "Ex. Prévision matière première fiabilisée à > 90 % et standardisation entre Québec et Arizona.",
    clientRole:
      "Vos équipes participent activement aux ateliers et testent les solutions en conditions réelles.",
  },
  {
    step: "04",
    title: "Pérenniser",
    subtitle: "Routines, indicateurs et transfert",
    description:
      "Nous installons les rituels quotidiens (DMS), les indicateurs lisibles et la posture de coaching pour que les gains tiennent dans le temps.",
    deliverable: "Système de gestion en place & équipe autonome",
    proof: "Ex. Direction pilote devenue modèle interne avec processus standards adoptés durablement.",
    clientRole:
      "Vos gestionnaires prennent les commandes des caucus, des indicateurs et de la boucle d’amélioration.",
  },
] as const;

export const mandateTimeline = [
  {
    stage: "01 · Consultation exploratoire",
    timing: "30 minutes · Sans engagement",
    whatHappens:
      "Nous écoutons votre situation, clarifions vos enjeux prioritaires et identifions 1 ou 2 pistes concrètes.",
    clientPart: "Vous partagez votre contexte, vos contraintes et vos attentes.",
  },
  {
    stage: "02 · Cadrage & proposition transparente",
    timing: "Sous 3 à 5 jours ouvrables",
    whatHappens:
      "Vous recevez un périmètre précis : objectifs mesurables, durée, livrables attendus et budget clair.",
    clientPart: "Vous validez le périmètre et choisissez le point d’entrée adapté (souvent le Diagnostic).",
  },
  {
    stage: "03 · Exécution terrain & co-construction",
    timing: "Selon la feuille de route convenue",
    whatHappens:
      "Marches Gemba, ateliers Kaizen, mise en place DMS ou formations, avec points d’avancement réguliers.",
    clientPart: "Vos équipes sont impliquées au bon moment sans bloquer vos opérations quotidiennes.",
  },
  {
    stage: "04 · Bilan chiffré & passage de relais",
    timing: "Clôture du mandat",
    whatHappens:
      "Mesure des résultats atteints face aux objectifs initiaux, remise des standards et plan de maintien.",
    clientPart: "Vos gestionnaires disposent de tous les outils pour poursuivre l’amélioration en autonomie.",
  },
] as const;

export const commitments = [
  {
    title: "Objectifs mesurables fixés au départ",
    description:
      "Chaque mandat démarre avec des indicateurs de référence clairs afin de suivre objectivement le progrès réalisé.",
  },
  {
    title: "Transparence complète sur les coûts",
    description:
      "Périmètre, livrables et honoraires sont définis d’avance — aucune zone grise et aucune surprise à la fin du mandat.",
  },
  {
    title: "Transfert systématique de compétences",
    description:
      "Nous ne créons pas de dépendance : vos équipes repartent avec les gabarits, les méthodes et les réflexes pour continuer seules.",
  },
] as const;
