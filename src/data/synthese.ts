// Tableau de synthèse officiel du BTS SIO (épreuve E5).
// Une seule source de vérité : les réalisations décrites dans src/data/site.ts.
// Les colonnes reprennent les six activités du référentiel ; les codes
// détaillés (B1.1 … SISR-4) restent sur la page Compétences.

export interface Activite {
  id: string
  title: string
  items: string[]
}

export const activites: Activite[] = [
  {
    id: 'patrimoine',
    title: 'Gérer le patrimoine informatique',
    items: [
      'Recenser et identifier les ressources numériques',
      'Exploiter des référentiels, normes et standards adoptés par le prestataire informatique',
      'Mettre en place et vérifier les niveaux d’habilitation associés à un service',
      'Vérifier les conditions de la continuité d’un service informatique',
      'Gérer des sauvegardes',
      'Vérifier le respect des règles d’utilisation des ressources numériques',
    ],
  },
  {
    id: 'incidents',
    title: 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
    items: [
      'Collecter, suivre et orienter des demandes',
      'Traiter des demandes concernant les services réseau et système, applicatifs',
      'Traiter des demandes concernant les applications',
    ],
  },
  {
    id: 'presence',
    title: 'Développer la présence en ligne de l’organisation',
    items: [
      'Participer à la valorisation de l’image de l’organisation sur les médias numériques, en tenant compte du cadre juridique et des enjeux économiques',
      'Référencer les services en ligne de l’organisation et mesurer leur visibilité',
      'Participer à l’évolution d’un site Web exploitant les données de l’organisation',
    ],
  },
  {
    id: 'projet',
    title: 'Travailler en mode projet',
    items: [
      'Analyser les objectifs et les modalités d’organisation d’un projet',
      'Planifier les activités',
      'Évaluer les indicateurs de suivi d’un projet et analyser les écarts',
    ],
  },
  {
    id: 'service',
    title: 'Mettre à disposition des utilisateurs un service informatique',
    items: [
      'Réaliser les tests d’intégration et d’acceptation d’un service',
      'Déployer un service',
      'Accompagner les utilisateurs dans la mise en place d’un service',
    ],
  },
  {
    id: 'developpement',
    title: 'Organiser son développement professionnel',
    items: [
      'Mettre en place son environnement d’apprentissage personnel',
      'Mettre en œuvre des outils et stratégies de veille informationnelle',
      'Gérer son identité professionnelle',
      'Développer son projet professionnel',
    ],
  },
]

export interface LigneSynthese {
  slug?: string
  title: string
  period: string
  activites: string[]
  note?: string
}

// Réalisations en cours de formation : uniquement des travaux personnels.
export const lignesFormation: LigneSynthese[] = [
  {
    slug: 'gsb3-reseau-multi-vlan',
    title: 'Infrastructure réseau multi-VLAN et services critiques (GSB3)',
    period: '2e année — dates à compléter',
    activites: ['patrimoine', 'incidents', 'projet', 'service'],
    note: 'Preuve : la fiche GSB3 en ligne, avec ses compétences.',
  },
  {
    slug: 'projet-docker',
    title: 'Projet Docker — héberger une application RH et sa base dans des conteneurs',
    period: '07/04/26 au 10/04/26',
    activites: ['patrimoine', 'projet', 'service'],
    note: 'Projet encadré, en binôme : les étapes ont été faites à deux.',
  },
  {
    title: 'Portfolio professionnel et veille technologique',
    period: 'Depuis septembre 2025',
    activites: ['presence', 'developpement'],
    note: 'Preuve : ce site lui-même, et la page Veille.',
  },
]

// Réalisations en milieu professionnel.
export const lignesProfessionnelles: LigneSynthese[] = [
  {
    title: 'Stage de première année — La Poste, Nantes',
    period: '11/05/25 au 19/06/25 (à confirmer)',
    activites: [],
    note: 'Stage sans lien avec l’informatique : je ne lui rattache aucune activité du référentiel.',
  },
  {
    title: 'Stage de deuxième année — service informatique',
    period: '2026 — 2027 (à venir)',
    activites: [],
    note: 'À compléter quand les dates et le service seront connus.',
  },
]
