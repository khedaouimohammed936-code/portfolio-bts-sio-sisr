// Tout le contenu du portfolio vit dans ce fichier.
// Les documents (CV, attestations, annexes) vont dans public/documents,
// les images et captures dans public/images.

// Les documents suivent la base de build : racine sur Freebuff Sites,
// sous /<depot>/ sur GitHub Pages.
const doc = (file: string) => `${import.meta.env.BASE_URL}documents/${file}`

export const site = {
  name: 'Mohammed-Houssam Khedaoui',
  title: 'Étudiant en BTS SIO — option SISR',
  tagline: 'Administration systèmes, réseaux et cybersécurité',
  location: 'Nantes',
  timezone: 'Europe/Paris',
  email: 'khedaoui.mohammedhoussam@gmail.com',
  linkedin: '',
  github: 'https://github.com/khedaouimohammed936-code',
  cv: doc('cv.pdf'),
  available: false,
  intro:
    'Je suis en deuxième année de BTS SIO option SISR au lycée La Joliverie, à Nantes. J’ai commencé par les maths et la NSI, et j’ai fini par préférer ce qui se configure à ce qui se code. Ce portfolio, c’est deux ans de TP, deux stages et une veille que je tiens vraiment.',
  quickSkills: ['Windows Server / AD DS', 'Debian', 'Proxmox VE', 'Cisco', 'PowerShell', 'Supervision'],
  marquee: ['Active Directory', 'Réseaux & VLAN', 'Virtualisation', 'Debian', 'Cybersécurité', 'Supervision', 'PowerShell'],
}

export const contact = {
  email: site.email,
  linkedin: site.linkedin,
  github: site.github,
  location: site.location,
  cv: site.cv,
}

export const profileParagraphs = [
  'Je m’appelle Mohammed-Houssam Khedaoui. J’ai un bac général avec les spécialités mathématiques et NSI, et je suis entré en BTS SIO option SISR au lycée La Joliverie, à Nantes, en 2025. Je termine en 2027.',
  'Le SISR m’a attiré pour une raison simple : c’est là qu’on répare. Un service qui ne démarre pas, un VLAN mal configuré, une sauvegarde dont personne ne sait si elle fonctionne encore — c’est ce genre de problème que je préfère avoir devant moi. Je travaille sur des machines virtuelles, je note ce que je fais, et je recommence assez souvent.',
  'Ce site rassemble ma formation, mes deux stages, les compétences du référentiel et ma veille sur les rançongiciels. Il est fait pour le jury du BTS : le CV et les attestations sont en téléchargement en bas de page.',
]

export const highlights = [
  { value: '2025', label: 'entrée en BTS SIO' },
  { value: '2027', label: 'fin de formation prévue' },
  { value: '2', label: 'stages en entreprise' },
  { value: '16', label: 'notes de veille datées' },
]

export const parcours = [
  {
    period: '2025 — 2027',
    title: 'BTS SIO — option SISR',
    place: 'Lycée La Joliverie, Nantes',
    detail: 'Réseaux, serveurs Windows et Linux, virtualisation, un peu de cybersécurité et beaucoup de TP.',
    type: 'formation' as const,
  },
  {
    period: '1re année',
    title: 'Stage en entreprise',
    place: 'Entreprise d’accueil — Nantes',
    detail: 'Premier stage, dans un service informatique. Je détaille les missions à l’oral.',
    type: 'stage' as const,
  },
  {
    period: '2e année',
    title: 'Stage de fin de formation',
    place: 'Entreprise d’accueil — Nantes',
    detail: 'Second stage, dans un service informatique. Détail des missions à l’oral également.',
    type: 'stage' as const,
  },
  {
    period: 'Jusqu’en 2025',
    title: 'Baccalauréat général',
    place: 'Nantes',
    detail: 'Spécialités mathématiques et numérique et sciences informatiques (NSI).',
    type: 'formation' as const,
  },
]

export const formation = {
  program: 'BTS SIO — option SISR',
  school: 'Lycée La Joliverie',
  place: 'Nantes',
  period: '2025 — 2027',
  context: [
    'Le BTS SIO, c’est deux ans pour apprendre à faire tourner l’informatique d’une entreprise : les postes, les serveurs, le réseau, les sauvegardes, et la sécurité qui va avec. En deuxième année, on choisit entre deux options.',
    'J’ai pris SISR parce que je préfère l’infrastructure au développement. Monter un domaine Active Directory, découper un réseau en VLAN, remettre en route un service qui ne répond plus : c’est ça que je veux savoir faire à la fin.',
    'Je suis à La Joliverie, à Nantes, de 2025 à 2027. Les TP se font sur des machines virtuelles et du matériel réseau, souvent à deux ou trois, avec un compte rendu à rendre à la fin.',
  ],
  specialties: [
    {
      title: 'SISR — mon option',
      body: 'Serveurs Windows et Linux, annuaire, routage et commutation, virtualisation, supervision, sauvegarde, sécurisation des accès.',
    },
    {
      title: 'SLAM — l’autre option',
      body: 'Développement d’applications, bases de données, applications web et mobile, gestion de version. Suivie en tronc commun la première année.',
    },
  ],
  certifications: [] as { name: string; issuer: string; year: string; status: string }[],
  note: 'Aucune certification pour l’instant.',
}

export interface Realisation {
  slug: string
  title: string
  category: string
  client: string
  year: string
  cover: string
  tint: string
  summary: string
  context: string
  need: string[]
  specifications: string[]
  personal: string[]
  group: string[]
  tools: string[]
  steps: string[]
  result: string
  difficulties: { problem: string; solution: string }[]
  learned: string[]
  competences: string[]
  images: { src: string; caption: string }[]
  annexes: { label: string; href: string; note?: string }[]
  size: 'large' | 'small'
}

// Les fiches de réalisation seront ajoutées au fil de la formation.
// Chaque entrée suit l'interface Realisation ci-dessus (voir l'historique du
// dépôt pour un exemple complet).
export const realisations: Realisation[] = []

export const bySlug = (slug: string) => realisations.find((r) => r.slug === slug)

export const stages = [
  {
    company: 'Entreprise d’accueil',
    sector: 'Secteur à préciser',
    place: 'Nantes',
    period: '1re année',
    service: 'Service informatique',
    context:
      'Premier stage du BTS, effectué à Nantes dans un service informatique. Le nom de l’entreprise et le détail des missions sont dans l’attestation et à l’oral.',
    missions: [] as string[],
    tools: [] as string[],
    proof: { label: 'Attestation de stage', href: doc('attestation-stage-1.pdf') },
    linked: [] as string[],
  },
  {
    company: 'Entreprise d’accueil',
    sector: 'Secteur à préciser',
    place: 'Nantes',
    period: '2e année',
    service: 'Service informatique',
    context:
      'Second stage du BTS, à Nantes, dans un service informatique. Même chose : attestation jointe et détail à l’oral.',
    missions: [] as string[],
    tools: [] as string[],
    proof: { label: 'Attestation de stage', href: doc('attestation-stage-2.pdf') },
    linked: [] as string[],
  },
]

export const referentiel = [
  { code: 'B1.1', label: 'Gérer le patrimoine informatique', group: 'Support et mise à disposition' },
  { code: 'B1.2', label: 'Répondre aux incidents et aux demandes d’assistance', group: 'Support et mise à disposition' },
  { code: 'B1.3', label: 'Développer la présence en ligne de l’organisation', group: 'Support et mise à disposition' },
  { code: 'B1.4', label: 'Travailler en mode projet', group: 'Organisation' },
  { code: 'B1.5', label: 'Mettre à disposition des utilisateurs un service informatique', group: 'Support et mise à disposition' },
  { code: 'SISR-1', label: 'Concevoir une solution d’infrastructure réseau', group: 'Spécialité SISR' },
  { code: 'SISR-2', label: 'Installer, tester et déployer une solution d’infrastructure réseau', group: 'Spécialité SISR' },
  { code: 'SISR-3', label: 'Exploiter, dépanner et superviser une solution d’infrastructure réseau', group: 'Spécialité SISR' },
  { code: 'SISR-4', label: 'Organiser et sécuriser l’accès aux données et aux services', group: 'Spécialité SISR' },
]

// Tableau de synthèse : chaque réalisation et les compétences qu'elle mobilise.
export const competenceMatrix = realisations.map((r) => ({
  slug: r.slug,
  title: r.title,
  competences: r.competences,
}))

export const annexes = [
  { label: 'CV (PDF)', href: doc('cv.pdf') },
  { label: 'Attestation de stage — première année', href: doc('attestation-stage-1.pdf') },
  { label: 'Attestation de stage — deuxième année', href: doc('attestation-stage-2.pdf') },
  { label: 'Tableau de synthèse des compétences', href: '#' },
]

export const nav = [
  { to: '/', label: 'Accueil' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/formation', label: 'Formation' },
  { to: '/entreprise', label: 'Entreprise' },
  { to: '/competences', label: 'Compétences' },
  { to: '/veille', label: 'Veille' },
]
