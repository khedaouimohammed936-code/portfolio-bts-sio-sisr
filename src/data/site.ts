// Tout le contenu du portfolio vit dans ce fichier.
// Les documents (CV, attestations, annexes) vont dans public/documents,
// les images et captures dans public/images.

// Les documents suivent la base de build : racine sur Freebuff Sites,
// sous /<depot>/ sur GitHub Pages.
const doc = (file: string) => `${import.meta.env.BASE_URL}documents/${file}`
const page = (path: string) => `${import.meta.env.BASE_URL}${path}`

// CV au format PDF, téléchargeable depuis l'accueil, la page CV et le pied de page.
export const cvFile = doc('cv.pdf')

export const site = {
  name: 'Mohammed-Houssam Khedaoui',
  title: 'Étudiant en BTS SIO — option SISR',
  tagline: 'Administration systèmes, réseaux et cybersécurité',
  location: 'Nantes',
  timezone: 'Europe/Paris',
  email: 'khedaoui.mohammedhoussam@gmail.com',
  linkedin: '',
  github: 'https://github.com/khedaouimohammed936-code',
  cv: cvFile,
  available: false,
  intro:
    'Je suis en deuxième année de BTS SIO option SISR au lycée La Joliverie, à Saint-Sébastien-sur-Loire. J’ai commencé par une licence d’informatique, puis j’ai préféré ce qui se configure à ce qui se code. Ce portfolio, c’est deux ans de TP, un stage et une veille que je tiens vraiment.',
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
  'Je m’appelle Mohammed-Houssam Khedaoui. J’ai eu mon bac général, spécialités maths et NSI, au lycée Monge la Chauvinière à Nantes en 2024. J’ai enchaîné sur une première année de licence d’informatique à l’université de Nantes, et j’ai compris que les amphis n’étaient pas mon truc.',
  'Je suis donc parti en BTS SIO option SISR à La Joliverie en 2025, et je termine en 2027. Ce qui me plaît, c’est qu’on répare : un service qui ne démarre pas, un VLAN mal configuré, une sauvegarde dont personne ne sait si elle fonctionne encore. Je travaille sur des machines virtuelles, je note ce que je fais, et je recommence assez souvent.',
  'Ce site rassemble ma formation, mon stage, les compétences du référentiel et ma veille sur les rançongiciels. Il est fait pour le jury du BTS.',
]

export const highlights = [
  { value: '2025', label: 'entrée en BTS SIO' },
  { value: '2027', label: 'fin de formation prévue' },
  { value: '1', label: 'stage réalisé (La Poste)' },
  { value: '16', label: 'notes de veille datées' },
]

export const parcours = [
  {
    period: '2025 — 2027',
    title: 'BTS SIO — option SISR',
    place: 'Lycée La Joliverie, Saint-Sébastien-sur-Loire',
    detail: 'Réseaux, serveurs Windows et Linux, virtualisation, un peu de cybersécurité et beaucoup de TP.',
    type: 'formation' as const,
  },
  {
    period: 'Mai — juin 2026',
    title: 'Stage de première année — La Poste',
    place: 'Nantes',
    detail: 'Du 11 mai au 19 juin, en service informatique. Découverte d’un service en exploitation.',
    type: 'stage' as const,
  },
  {
    period: '2024 — 2025',
    title: 'Licence Informatique — 1re année',
    place: 'Université de Nantes',
    detail: 'Une année, puis réorientation vers le BTS SIO : je cherchais plus de pratique.',
    type: 'formation' as const,
  },
  {
    period: '2024',
    title: 'Baccalauréat général',
    place: 'Lycée Monge la Chauvinière, Nantes',
    detail: 'Spécialités mathématiques et numérique et sciences informatiques (NSI).',
    type: 'formation' as const,
  },
]

export const formation = {
  program: 'BTS SIO — option SISR',
  school: 'Lycée La Joliverie',
  place: 'Saint-Sébastien-sur-Loire',
  period: '2025 — 2027',
  context: [
    'Le BTS SIO, c’est deux ans pour apprendre à faire tourner l’informatique d’une entreprise : les postes, les serveurs, le réseau, les sauvegardes, et la sécurité qui va avec. En deuxième année, on choisit entre deux options.',
    'J’ai pris SISR parce que je préfère l’infrastructure au développement. Monter un domaine Active Directory, découper un réseau en VLAN, remettre en route un service qui ne répond plus : c’est ça que je veux savoir faire à la fin.',
    'Je suis à La Joliverie, à Saint-Sébastien-sur-Loire, de 2025 à 2027. Les TP se font sur des machines virtuelles et du matériel réseau, souvent à deux ou trois, avec un compte rendu à rendre à la fin.',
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
export const realisations: Realisation[] = [
  {
    slug: 'gsb3-reseau-multi-vlan',
    title: 'Déploiement d’une infrastructure réseau multi-VLAN et services critiques (GSB3)',
    category: 'Projet — Réseau et services',
    client: 'Travaux pratiques encadrés — BTS SIO SISR',
    year: '2025',
    cover: page('images/meridian.jpg'),
    tint: '#dbe0f5',
    summary:
      'Conception et déploiement d’une architecture réseau segmentée en environnement virtualisé : routage inter-VLAN, DNS maître, hébergement web interne et pare-feux, pour isoler les flux entre postes clients et serveurs.',
    context:
      'Dans le cadre de ma formation en BTS SIO (option SISR), j’ai conçu et déployé une architecture réseau segmentée en environnement virtualisé. L’objectif principal était d’isoler les flux entre les postes clients et les serveurs tout en assurant la résolution de noms, l’hébergement web et l’attribution dynamique des adresses IP.',
    need: [
      'Isoler les flux entre les postes clients et les serveurs.',
      'Assurer la résolution de noms interne pour joindre les ressources par leur nom de domaine.',
      'Héberger l’application intranet et la rendre accessible depuis le réseau client à travers le routeur.',
      'Préparer l’attribution dynamique des adresses IP.',
    ],
    specifications: [
      'Deux sous-réseaux distincts : VLAN 97 pour les clients et services d’infrastructure, VLAN 98 pour l’hébergement web.',
      'Passerelle Linux assurant le routage inter-VLAN (ip_forward) et la translation d’adresses (NAT/masquerading).',
      'Serveur DNS maître Rocky Linux / BIND à 192.168.97.11, zone locale gsb3.local.',
      'Serveur web Fedora / Apache à 192.168.98.10 hébergeant l’application intranet.',
      'Postes clients hétérogènes (Debian et Windows), pare-feux locaux firewalld limitant les flux à DNS et HTTP/HTTPS.',
    ],
    personal: [
      'Création des sous-réseaux et configuration de la passerelle Linux (ip_forward, NAT/masquerading).',
      'Installation et configuration du serveur DNS maître BIND sur Rocky Linux (zone gsb3.local).',
      'Déploiement du serveur web Apache sur Fedora hébergeant l’application intranet.',
      'Intégration des postes clients Debian et Windows.',
      'Configuration des pare-feux locaux firewalld pour n’autoriser que les flux légitimes (DNS, HTTP/HTTPS).',
      'Préparation à l’automatisation via serveur DHCP.',
    ],
    group: [],
    tools: ['Rocky Linux', 'BIND', 'Fedora', 'Apache', 'firewalld', 'Linux (routage/NAT)', 'Debian', 'Windows'],
    steps: [
      'Création des sous-réseaux VLAN 97 et VLAN 98 et de la passerelle Linux.',
      'Activation du routage inter-VLAN et du masquerading (NAT).',
      'Installation et configuration du serveur DNS maître (zone gsb3.local).',
      'Déploiement du serveur web Apache et de l’application intranet.',
      'Intégration des clients Debian et Windows au réseau.',
      'Configuration des pare-feux firewalld sur les services.',
      'Tests de résolution DNS, d’accès web inter-VLAN et de filtrage.',
    ],
    result:
      'Validation complète de la chaîne de communication : résolution DNS opérationnelle depuis l’ensemble du parc client, affichage fluide de l’application web inter-VLAN et maintien des règles de filtrage actives sans interruption de service.',
    difficulties: [],
    learned: [
      'Un réseau segmenté ne sert à rien si la résolution de noms n’est pas opérationnelle de bout en bout.',
      'Le routage inter-VLAN et le NAT se configurent côté passerelle, mais se valident côté client.',
      'Limiter les flux au pare-feu (DNS, HTTP/HTTPS) oblige à bien connaître les ports et les protocoles utilisés.',
      'Travailler en ligne de commande sur Linux (systemd, fichiers de configuration) est indispensable pour administrer les services.',
    ],
    competences: ['SISR-1', 'SISR-2', 'SISR-3', 'SISR-4', 'B1.4', 'B1.5'],
    images: [],
    annexes: [
      { label: 'Schéma réseau multi-VLAN (PNG)', href: '#', note: 'À déposer dans public/documents' },
      { label: 'Configuration BIND (named.conf et zone gsb3.local)', href: '#', note: 'Fichier de zone à joindre' },
      { label: 'Règles firewalld et configuration Apache', href: '#', note: 'Extraits de configuration à joindre' },
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => realisations.find((r) => r.slug === slug)

export const stages = [
  {
    company: 'La Poste',
    sector: 'Services postaux et logistique',
    place: 'Nantes',
    period: '1re année',
    service: 'Service informatique',
    context:
      'Stage de première année de BTS SIO, du 11 mai au 19 juin. Objectif : voir comment un service informatique fonctionne au quotidien, en exploitation. Le stage de deuxième année, lui, se déroulera pendant l’année 2026-2027 ; sa fiche sera ajoutée à ce moment-là.',
    missions: ['Découverte du fonctionnement d’un service informatique en exploitation.'],
    tools: [] as string[],
    linked: [] as string[],
  },
]

export const referentiel = [
  { code: 'B1.1', label: 'Gérer le patrimoine informatique', group: 'Support et mise à disposition' },
  { code: 'B1.2', label: 'Répondre aux incidents et aux demandes d’assistance', group: 'Support et mise à disposition' },
  { code: 'B1.3', label: 'Développer la présence en ligne de l’organisation', group: 'Support et mise à disposition' },
  { code: 'B1.4', label: 'Travailler en mode projet', group: 'Organisation' },
  { code: 'B1.5', label: 'Mettre à disposition des utilisateurs un service informatique', group: 'Support et mise à disposition' },
  { code: 'B1.6', label: 'Organiser son développement professionnel', group: 'Organisation' },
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
  { label: 'CV (PDF)', href: cvFile },
  { label: 'CV — version web', href: page('cv') },
  { label: 'Tableau de synthèse des compétences', href: '#' },
]

export const nav = [
  { to: '/', label: 'Accueil' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/formation', label: 'Formation' },
  { to: '/entreprise', label: 'Entreprise' },
  { to: '/competences', label: 'Compétences' },
  { to: '/veille', label: 'Veille' },
  { to: '/cv', label: 'CV' },
]
