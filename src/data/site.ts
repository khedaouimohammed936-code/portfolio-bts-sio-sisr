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
    detail: 'Du 11 mai au 19 juin. Un stage qui n’avait pas de lien avec l’informatique : je le signale tel quel plutôt que de le présenter autrement.',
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
  {
    slug: 'projet-docker',
    title: 'Projet Docker — héberger une application RH et sa base dans des conteneurs',
    category: 'Projet encadré — infrastructure et conteneurs',
    client: 'Travaux pratiques encadrés — entreprise fictive STESIO (binôme)',
    year: '2026',
    cover: '',
    tint: '#e4e7dd',
    summary:
      'Héberger une application de gestion RH et sa base MariaDB dans des conteneurs : serveur de base de données, serveur d’application et dépôt de déploiement, sur une seule machine VMware. Le but était de redémarrer l’application sans réinstaller un serveur, et de garder le service disponible si un conteneur tombe.',
    context:
      'Projet encadré de première année, semaine du 7 au 10 avril 2026, mené en binôme. L’entreprise fictive STESIO répondait à la demande d’un client, X, qui voulait mettre en ligne X-SIRH, son application de gestion des ressources humaines, adossée à une base MariaDB déjà existante. Il fallait monter l’infrastructure capable de l’héberger, en conteneurs Docker sur une machine virtualisée sous VMware, avec un compte rendu à rendre à chaque étape.',
    need: [
      'Héberger l’application X-SIRH et sa base MariaDB sans installer un serveur complet pour chacune.',
      'Pouvoir redémarrer ou remplacer un conteneur sans perdre les données de la base.',
      'Disposer d’un dépôt où déposer l’application et la redéployer rapidement.',
      'Prévoir une architecture qui reste accessible si un conteneur ou une machine tombe.',
    ],
    specifications: [
      'Docker installé sur Rocky Linux, dans une machine virtuelle VMware.',
      'Réseaux Docker dédiés et publication des ports nécessaires à l’accès aux services.',
      'Portainer pour administrer les conteneurs depuis une interface web (port 9000).',
      'Un volume monté sur le conteneur Apache pour conserver le site hors du conteneur.',
      'Communication entre le conteneur Apache et la base (MySQL/MariaDB).',
      'Docker Compose pour lancer l’ensemble des conteneurs en une commande.',
      'Partie haute disponibilité : HAProxy devant plusieurs conteneurs, puis Docker Swarm sur deux machines.',
    ],
    personal: [
      'Installation de Docker sous Rocky Linux, images et conteneurs.',
      'Création des réseaux Docker et administration des conteneurs depuis Portainer.',
      'Conteneur Apache avec un volume pour le site, puis communication avec la base MariaDB.',
      'Automatisation du lancement des services avec Docker Compose.',
      'Partie haute disponibilité : HAProxy, puis Docker Swarm sur deux machines.',
    ],
    group: [
      'Projet mené en binôme : ces étapes ont été faites à deux, pas seul. Je peux expliquer chaque choix, mais je ne revendique pas la totalité du travail.',
      'Compte rendu de la partie 2 rendu sur Moodle le 10 avril 2026.',
    ],
    tools: ['Docker', 'Docker Compose', 'Docker Swarm', 'HAProxy', 'Portainer', 'Rocky Linux', 'Apache', 'MariaDB', 'VMware'],
    steps: [
      'Installation de Docker et découverte des images et des conteneurs.',
      'Création des réseaux Docker et prise en main de Portainer.',
      'Conteneur Apache avec un volume pour le site, puis communication avec la base.',
      'Passage à Docker Compose pour lancer plusieurs conteneurs ensemble.',
      'Partie 2 : répartition de charge avec HAProxy.',
      'Passage à plusieurs machines avec Docker Swarm.',
    ],
    result:
      'Le projet a été mené jusqu’au bout de la semaine, avec un compte rendu rendu pour chaque partie. Je n’ai pas conservé les fichiers ni les captures : cette fiche décrit donc la démarche et les choix techniques, pas des preuves d’écran. Ce que je sais expliquer, c’est le rôle de chaque conteneur, des volumes, des réseaux Docker et de la répartition de charge.',
    difficulties: [],
    learned: [
      'Un conteneur ne garde rien de ce qu’on écrit dedans : sans volume, la base repart vide au redémarrage.',
      'Un réseau Docker et la publication d’un port sont deux choses différentes : l’un fait communiquer les conteneurs entre eux, l’autre ouvre le service vers l’extérieur.',
      'Docker Compose fait gagner du temps, mais il faut comprendre ce que chaque service déclare avant de l’écrire.',
      'La haute disponibilité ne s’improvise pas : HAProxy et Swarm ajoutent des machines et de la configuration à suivre.',
    ],
    competences: ['B1.1', 'B1.4', 'B1.5', 'SISR-2'],
    images: [],
    annexes: [],
    size: 'small',
  },
]

export const bySlug = (slug: string) => realisations.find((r) => r.slug === slug)

export const stages = [
  {
    company: 'La Poste',
    sector: 'Services postaux et logistique',
    place: 'Nantes',
    period: '1re année',
    service: 'Stage sans lien avec l’informatique',
    context:
      'Stage de première année de BTS SIO, du 11 mai au 19 juin, à La Poste. Il n’avait pas de lien avec l’informatique : je le dis clairement plutôt que de le présenter comme une expérience technique, et je ne le rattache donc à aucune compétence du référentiel. Le stage de deuxième année, lui, se déroulera en service informatique pendant l’année 2026-2027 ; sa fiche sera ajoutée à ce moment-là.',
    missions: [] as string[],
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
  { label: 'Tableau de synthèse des compétences', href: page('synthese') },
]

export const nav = [
  { to: '/', label: 'Accueil' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/formation', label: 'Formation' },
  { to: '/entreprise', label: 'Entreprise' },
  { to: '/competences', label: 'Compétences' },
  { to: '/synthese', label: 'Tableau' },
  { to: '/veille', label: 'Veille' },
  { to: '/cv', label: 'CV' },
]
