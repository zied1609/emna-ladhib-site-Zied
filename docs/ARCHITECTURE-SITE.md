# Architecture du site — LeanON conseil

Document de synthèse issu de l'analyse des deux documents fournis par la cliente :
- `LeanON-architecture-information.docx` (arborescence, 7 pages principales, 5 pages de service, sections détaillées)
- `LeanON-analyse et references.docx` (benchmark de 6 firmes-conseils, leçons UX/conversion, 4 parcours visiteurs)

---

## 1. Synthèse stratégique & positionnement

- **Firme** : LeanON conseil (fondée par **Emna Ladhib**, B. ing., Ingénieure industrielle — Polytechnique Montréal, Ceinture noire Lean Six Sigma, 12+ ans d'expérience).
- **Territoire** : Grand Montréal, Québec, Canada et mandats multisites en Amérique du Nord.
- **Positionnement** : Excellence opérationnelle, Lean et Lean Six Sigma avec **l'humain au cœur** — progrès mesurable, transfert de compétences et autonomie des équipes après le mandat.
- **Registre éditorial** : Vouvoiement B2B chaleureux, clair, concret et orienté résultats (évite le tutoiement personnel type N2Scale et les slogans vagues sans preuve).
- **CTA principal unique** : **« Réserver une consultation exploratoire »** répété de manière cohérente dans l'en-tête, les sections clés, chaque page de service et le pied de page → destination unique `/consultation`.
- **CTA secondaire (visiteurs pas encore prêts)** : **Autodiagnostic Lean gratuit** (`/ressources#autodiagnostic`) + infolettre.

### Points retenus du benchmark (6 références)
- **Synerforce (référence n°1)** : crédibilité B2B, réalisations structurées par secteur, valeurs claires — sans reproduire le double menu surchargé ni l'absence de témoignages.
- **N2Scale** : un seul CTA répété partout, durée claire de la rencontre, preuves chiffrées placées juste avant le CTA, visage de la fondatrice.
- **LEANnovation** : libellé du CTA (*consultation exploratoire*), ouverture de la page Approche sur **« Vos défis »**, ton humain centré sur le transfert de compétences.
- **M.M.Excellence** : chiffres clés et mandats chiffrés concrets.
- **Bell Nordic** : philosophie « le progrès plutôt que la perfection » et contact humain direct.
- **Goleanit** : qualification du besoin dès la première étape du formulaire.

---

## 2. Arborescence des pages (ASCII)

```text
Accueil (/)
├── Services (/services)
│   ├── Diagnostic opérationnel (/services/diagnostic)
│   ├── Gestion de la performance (/services/gestion-de-la-performance)
│   ├── Transformation Lean (/services/transformation-lean)
│   ├── Coaching (/services/coaching)
│   └── Formation (/services/formation)
├── Approche (/approche)
├── Réalisations (/realisations)
├── À propos (/a-propos)
├── Ressources (/ressources)
│   └── Articles de blogue (/ressources/[slug])
├── Consultation exploratoire (/consultation)
│   └── Confirmation (/consultation/confirmation)
└── Politique de confidentialité — Loi 25 (/confidentialite)
```

---

## 3. Plan visuel du site (Mermaid)

```mermaid
graph TD
    subgraph Header["En-tête fixe (5 entrées + 1 CTA)"]
        HOME["Accueil (/)"]
        SERV["Services (/services)"]
        APP["Approche (/approche)"]
        REAL["Réalisations (/realisations)"]
        ABOUT["À propos (/a-propos)"]
        RES["Ressources (/ressources)"]
        CTA["Réserver une consultation (/consultation)"]
    end

    subgraph SubServices["5 pages de service (gabarit unifié)"]
        S1["Diagnostic (/services/diagnostic)"]
        S2["Gestion de la performance (/services/gestion-de-la-performance)"]
        S3["Transformation Lean (/services/transformation-lean)"]
        S4["Coaching (/services/coaching)"]
        S5["Formation (/services/formation)"]
    end

    subgraph Conversion["Conversion & Capture"]
        CONF["Confirmation (/consultation/confirmation)"]
        DIAG["Autodiagnostic Lean (/ressources#autodiagnostic)"]
        BLOG["Articles (/ressources/[slug])"]
        LOI25["Confidentialité Loi 25 (/confidentialite)"]
    end

    SERV --> S1 & S2 & S3 & S4 & S5
    S1 & S2 & S3 & S4 & S5 -->|Service présélectionné| CTA
    CTA --> CONF
    CONF --> DIAG
    RES --> DIAG
    RES --> BLOG
    BLOG --> CTA
```

---

## 4. Table des URLs et priorités

| Page | URL | Parent | Emplacement nav | Priorité |
|---|---|---|---|---|
| Accueil | `/` | — | Logo | Haute |
| Services (vitrine) | `/services` | Accueil | Header + Footer | Haute |
| Diagnostic | `/services/diagnostic` | Services | Dropdown Header + Footer | Haute |
| Gestion de la performance | `/services/gestion-de-la-performance` | Services | Dropdown Header + Footer | Haute |
| Transformation Lean | `/services/transformation-lean` | Services | Dropdown Header + Footer | Haute |
| Coaching | `/services/coaching` | Services | Dropdown Header + Footer | Haute |
| Formation | `/services/formation` | Services | Dropdown Header + Footer | Haute |
| Approche | `/approche` | Accueil | Header + Footer | Haute |
| Réalisations | `/realisations` | Accueil | Header + Footer | Haute |
| À propos | `/a-propos` | Accueil | Header + Footer | Moyenne |
| Ressources | `/ressources` | Accueil | Header + Footer | Moyenne |
| Article de blogue | `/ressources/[slug]` | Ressources | Page Ressources | Moyenne |
| Consultation exploratoire | `/consultation` | Accueil | CTA Header + Mobile bar + Footer | Critique |
| Confirmation consultation | `/consultation/confirmation` | Consultation | Post-soumission | Haute |
| Politique de confidentialité | `/confidentialite` | Accueil | Footer + Formulaires | Obligatoire (Loi 25) |

---

## 5. Les 4 parcours visiteurs (≤ 3 écrans vers l'action)

1. **Directeur d'usine / opérations (problème précis)** :
   `Accueil` → carte symptôme (« Vous reconnaissez-vous ? ») → `Page Service` → cas client → `/consultation?service=...` (besoin présélectionné).
2. **Dirigeant de PME (veut démarrer sans savoir par où commencer)** :
   `Accueil` → `Approche` → `/services/diagnostic` (porte d'entrée à prix fixe) → `/consultation?service=diagnostic`.
3. **Responsable RH / formation** :
   `/services/formation` → programme, formats et cadre d'admissibilité → `/consultation?service=formation`.
4. **Visiteur en phase de comparaison** :
   `/realisations` (filtres secteur & service) → `/a-propos` → `/approche` → `/consultation` **ou** `/ressources#autodiagnostic`.

---

## 6. Points à valider avec la cliente avant mise en ligne

1. **Photo professionnelle d'Emna Ladhib** : remplacer le composant portrait éditorial par la photo studio haute résolution.
2. **Accords d'utilisation des noms/logos d'organisations** : confirmer les autorisations pour Bombardier, Safran, Kinova, Medtronic, XNRGY, MCN, Ville de Montréal, Afi et LEANnovation (un mode anonymisable est prévu dans la structure des données).
3. **Témoignages clients signés** : remplacer les citations illustratives par les verbatims signés (nom, poste, organisation, photo).
4. **Coordonnées finales & intégrations** : confirmer le numéro de téléphone professionnel, le lien Calendly / Microsoft Bookings, l'outil d'envoi de courriels (`emna.ladhib@leanon.ca` / `administration@leanon.ca`), et l'outil d'infolettre.
5. **Admissibilité au 1 % de la masse salariale (Loi sur les compétences)** : confirmer le statut d'agrément Emploi-Québec / formateur agréé pour la page Formation.
6. **Version anglaise (EN)** : prévoir la traduction complète des fichiers `src/data/*` si le bilinguisme intégral est retenu au lancement.
