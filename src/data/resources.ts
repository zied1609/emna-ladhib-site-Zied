import type { ServiceSlug } from "./services";

export type Article = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  publishedLabel: string;
  recommendedService: ServiceSlug;
  recommendedServiceLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  takeaway: string;
};

export const articles: Article[] = [
  {
    slug: "5-signes-ligne-production-cache-gaspillage",
    title: "5 signes que votre ligne de production cache du gaspillage",
    category: "Transformation Lean",
    readTime: "4 min de lecture",
    publishedLabel: "Guide pratique",
    recommendedService: "diagnostic",
    recommendedServiceLabel: "Diagnostic opérationnel",
    excerpt:
      "Encours qui s’accumulent, recherches d’outils, reprises normalisées : cinq signaux visibles en 15 minutes lors d’une marche Gemba.",
    sections: [
      {
        heading: "Pourquoi le gaspillage devient invisible avec le temps",
        paragraphs: [
          "Dans la plupart des usines et ateliers, les équipes sont débrouillardes. Quand un outil manque, quelqu’un va le chercher. Quand une pièce arrive légèrement hors tolérance, un opérateur l’ajuste. À force de compenser, le gaspillage se fond dans la routine.",
          "Une simple observation terrain de 15 minutes — une marche Gemba — suffit pourtant à repérer cinq signaux très révélateurs.",
        ],
      },
      {
        heading: "Les 5 signaux à observer dès aujourd’hui",
        paragraphs: [
          "Lors de votre prochaine tournée sur le plancher, portez attention à ces cinq indices concrets :",
        ],
        bullets: [
          "Des piles d’encours entre deux postes : elles masquent presque toujours un goulot, un problème de qualité ou un déséquilibre de cadence.",
          "Des allers-retours fréquents pour chercher des pièces, outils ou informations : c’est du temps de valeur ajoutée perdu chaque heure.",
          "Des reprises ou vérifications en double devenues « normales » : si l’on contrôle deux fois la même opération, la cause racine n’est pas réglée.",
          "Des changements de priorités en milieu de journée : signe que la planification et le terrain ne partagent pas encore le même rythme.",
          "Des irritants connus des opérateurs mais jamais résolus : le huitième gaspillage, celui des talents inexploités, est souvent le plus coûteux.",
        ],
      },
      {
        heading: "Par quoi commencer sans bouleverser toute l’usine ?",
        paragraphs: [
          "Inutile de lancer dix chantiers en parallèle. Choisissez une seule famille de produits ou un poste critique, mesurez la situation actuelle avec les personnes concernées, puis ciblez un premier gain visible en quatre à six semaines.",
        ],
      },
    ],
    takeaway:
      "Un diagnostic terrain court permet de chiffrer ces cinq signaux et de bâtir une feuille de route claire avant d’investir dans des équipements.",
  },
  {
    slug: "caucus-quotidien-dms-15-minutes-efficaces",
    title: "Réussir son caucus quotidien (DMS) en 15 minutes sans réunions inutiles",
    category: "Gestion de la performance",
    readTime: "5 min de lecture",
    publishedLabel: "Guide pratique",
    recommendedService: "gestion-de-la-performance",
    recommendedServiceLabel: "Gestion de la performance",
    excerpt:
      "Comment transformer une réunion matinale trop longue en un rituel court, visuel et orienté résolution d’obstacles.",
    sections: [
      {
        heading: "Pourquoi tant de réunions matinales s’essoufflent",
        paragraphs: [
          "Lorsque le caucus quotidien devient un tour de table flou où chacun raconte ses problèmes pendant 45 minutes, les superviseurs perdent patience et retournent vite gérer les urgences dans leur coin.",
          "Un bon système de gestion quotidienne (DMS) repose sur trois règles simples : rester debout devant des faits visuels, comparer le réel au standard attendu, et décider qui fait quoi avant demain.",
        ],
      },
      {
        heading: "La structure en 4 temps d’un caucus de 15 minutes",
        paragraphs: [
          "Voici l’ordre du jour qui fonctionne aussi bien en manufacture que dans un service administratif :",
        ],
        bullets: [
          "Sécurité et qualité (3 min) : y a-t-il un enjeu immédiat à sécuriser aujourd’hui ?",
          "Livraison et cadence d’hier (4 min) : avons-nous atteint la cible ? Si non, quel est l’écart principal ?",
          "Priorités et risques du jour (4 min) : quels goulots ou absences risquent de freiner la journée ?",
          "Actions et escalade (4 min) : chaque blocage reçoit un responsable, une date, ou monte au palier supérieur sous 24 h.",
        ],
      },
      {
        heading: "Le rôle clé de la posture du gestionnaire",
        paragraphs: [
          "Le caucus ne sert pas à blâmer un chiffre rouge : un indicateur rouge est une bonne nouvelle parce qu’il rend un obstacle visible. Quand l’équipe voit que les blocages escaladés sont réellement réglés, l’adhésion suit naturellement.",
        ],
      },
    ],
    takeaway:
      "Un caucus de 15 minutes bien animé libère des heures chaque semaine et aligne toute la chaîne opérationnelle sur les mêmes priorités.",
  },
  {
    slug: "pourquoi-ameliorations-lean-ne-durent-pas",
    title: "Pourquoi certaines améliorations Lean ne durent pas — et comment y remédier",
    category: "Coaching & Culture",
    readTime: "4 min de lecture",
    publishedLabel: "Guide pratique",
    recommendedService: "coaching",
    recommendedServiceLabel: "Coaching & Leadership",
    excerpt:
      "Les outils 5S ou Kaizen échouent rarement par manque de technique. Voici les trois conditions humaines pour ancrer vos gains.",
    sections: [
      {
        heading: "Le piège du « chantier coup de poing » isolé",
        paragraphs: [
          "Beaucoup d’organisations ont déjà vécu ce scénario : une semaine Kaizen très énergisante, un atelier impeccable le vendredi, puis un retour progressif aux anciennes habitudes trois mois plus tard.",
          "Ce recul n’est pas un échec du Lean. C’est le symptôme d’un changement mené sans système de maintien ni accompagnement des gestionnaires de proximité.",
        ],
      },
      {
        heading: "Les 3 piliers qui font tenir un changement",
        paragraphs: [
          "Pour qu’un nouveau standard reste vivant après un atelier, trois éléments doivent être réunis dès le départ :",
        ],
        bullets: [
          "La co-construction sur le terrain : on respecte beaucoup plus facilement un standard qu’on a contribué à bâtir.",
          "Des rituels légers de suivi : sans vérification bienveillante (Gemba régulier, caucus, tableau visuel), les urgences reprennent toujours le dessus.",
          "Le coaching des superviseurs : passer d’un rôle de « pompier » à un rôle de coach demande de la pratique et du soutien (Kata, ADKAR).",
        ],
      },
      {
        heading: "Mesurer la maturité autant que le gain immédiat",
        paragraphs: [
          "Un gain de 20 % maintenu sur trois ans vaut infiniment plus qu’un gain de 40 % qui disparaît au bout d’un trimestre. C’est pourquoi nous associons toujours outils terrain, gestion quotidienne et transfert de compétences.",
        ],
      },
    ],
    takeaway:
      "Allier rigueur opérationnelle et accompagnement au changement (Prosci / ADKAR, Kata) est la clé pour rendre vos équipes réellement autonomes.",
  },
];

export const articlesBySlug = new Map<string, Article>(
  articles.map((article) => [article.slug, article]),
);

export function getArticleBySlug(slug: string): Article | undefined {
  return articlesBySlug.get(slug);
}

export type DiagnosticQuestion = {
  id: string;
  axis: "Flux & gaspillages" | "Pilotage & KPI" | "Standards & qualité" | "Leadership & autonomie";
  prompt: string;
};

export const selfAssessmentQuestions: DiagnosticQuestion[] = [
  {
    id: "q1",
    axis: "Flux & gaspillages",
    prompt:
      "Vos délais de livraison ou de traitement sont fiables sans devoir multiplier les heures supplémentaires ou les urgences.",
  },
  {
    id: "q2",
    axis: "Flux & gaspillages",
    prompt:
      "Les principaux goulots, encours et attentes de vos processus clés sont clairement mesurés et connus de tous.",
  },
  {
    id: "q3",
    axis: "Pilotage & KPI",
    prompt:
      "Vos équipes tiennent des caucus courts et structurés devant des indicateurs simples à jour.",
  },
  {
    id: "q4",
    axis: "Pilotage & KPI",
    prompt:
      "Lorsqu’un blocage survient sur le terrain, une chaîne d’escalade claire permet de le régler rapidement.",
  },
  {
    id: "q5",
    axis: "Standards & qualité",
    prompt:
      "Les méthodes de travail critiques sont standardisées et appliquées de façon cohérente d’un quart ou d’un site à l’autre.",
  },
  {
    id: "q6",
    axis: "Standards & qualité",
    prompt:
      "Quand un défaut ou une erreur survient, l’équipe cherche la cause racine (A3, 5 pourquoi, DMAIC) plutôt que de simplement corriger le symptôme.",
  },
  {
    id: "q7",
    axis: "Leadership & autonomie",
    prompt:
      "Vos gestionnaires disposent de temps pour coacher leurs équipes plutôt que de passer leur journée à éteindre des feux.",
  },
  {
    id: "q8",
    axis: "Leadership & autonomie",
    prompt:
      "Les employés de première ligne proposent régulièrement des améliorations qui sont testées et maintenues dans le temps.",
  },
];

export const generalFaq = [
  {
    question: "Combien de temps dure un mandat type avec LeanON conseil ?",
    answer:
      "Tout dépend de votre point de départ. Un Diagnostic opérationnel dure 2 à 4 semaines. Un chantier ciblé de Transformation Lean ou de Gestion de la performance s’étale généralement sur 6 à 16 semaines, tandis que le Coaching accompagne vos gestionnaires sur des cycles de 3 à 6 mois.",
  },
  {
    question: "Comment sont structurés vos coûts ?",
    answer:
      "Avec transparence dès le départ. Le Diagnostic est offert en forfait à prix fixe afin de lever toute incertitude. Pour les mandats de transformation, coaching ou formation, nous établissons une proposition détaillée par jalons, livrables et indicateurs de succès avant tout engagement.",
  },
  {
    question: "Quelle implication est demandée à nos équipes internes ?",
    answer:
      "Nous respectons la réalité de vos opérations. Nous travaillons avec vos équipes à des moments planifiés d’avance (observations terrain, ateliers ciblés, caucus courts) afin d’obtenir l’adhésion et le transfert de compétences sans paralyser votre production.",
  },
  {
    question: "Quelle région desservez-vous ?",
    answer:
      "LeanON conseil est basée dans le Grand Montréal et intervient partout au Québec, au Canada ainsi que sur des mandats multisites en Amérique du Nord (en présence sur le terrain et en mode hybride).",
  },
  {
    question: "Intervenez-vous en français et en anglais ?",
    answer:
      "Oui. Tous nos diagnostics, ateliers, coachings et formations peuvent être animés en français ou en anglais — un atout important pour les organisations bilingues ou les déploiements multisites au Canada et aux États-Unis.",
  },
] as const;
