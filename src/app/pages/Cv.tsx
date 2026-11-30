import { ArrowUpRight, Download, Mail, MapPin, Printer } from 'lucide-react'
import { Link } from 'react-router'

import { contact, cvFile, formation, site } from '../../data/site'
import { PageHeader, SectionTitle } from '../components/PageHeader'

const experiences = [
  {
    period: 'Mai — juin',
    role: 'Stage de première année de BTS SIO',
    place: 'La Poste — Nantes',
    lines: [
      'Stage en service informatique, dans le cadre de la première année de BTS SIO.',
      'Découverte du fonctionnement d’un service informatique en exploitation.',
    ],
  },
  {
    period: 'Déc. 2024 — févr. 2025',
    role: 'Préparateur de commandes',
    place: 'Chronodrive — Nantes',
    lines: [
      'Préparation et vérification des commandes clients drive.',
      'Gestion des stocks et respect des procédures qualité.',
      'Travail en équipe dans un environnement logistique cadencé.',
    ],
  },
  {
    period: 'Avril 2020',
    role: 'Stage de découverte',
    place: 'Capgemini — Nantes',
    lines: ['Découverte du quotidien d’une entreprise de services du numérique.'],
  },
]

const formations = [
  {
    period: '2025 — en cours',
    title: 'BTS SIO, option SISR',
    place: 'La Joliverie — Saint-Sébastien-sur-Loire',
  },
  {
    period: '2024 — 2025',
    title: 'Licence Informatique, première année',
    place: 'Université de Nantes',
  },
  {
    period: '2024',
    title: 'Baccalauréat général, spécialités mathématiques et NSI',
    place: 'Lycée Monge la Chauvinière — Nantes',
  },
]

const qualites = ['Rigueur et organisation', 'Curiosité', 'Travail en équipe', 'Gestion du temps']
const langues = [
  { langue: 'Arabe', niveau: 'Bilingue' },
  { langue: 'Anglais', niveau: 'Avancé (B2)' },
  { langue: 'Français', niveau: 'Langue de scolarité' },
]
const interets = ['Football', 'Basketball', 'Musique', 'Cinéma']

export function Cv() {
  return (
    <>
      <PageHeader
        kicker="CV"
        title={['Mon parcours', 'en une page']}
        intro="La version web de mon CV. Elle se lit à l’écran, s’imprime si besoin, et suit exactement ce que je présente à l’oral."
      />

      <section className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex h-fit flex-col gap-5 rounded-card border border-line p-7">
            <p className="font-display text-[26px] leading-tight">{site.name}</p>
            <p className="text-[14.5px] text-muted">{site.title}</p>
            <ul className="flex flex-col gap-3 text-[14.5px]">
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-muted" />
                <a href={`mailto:${contact.email}`} className="link-draw break-all">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-muted" />
                Nantes (44)
              </li>
            </ul>
            <div className="mt-2 flex flex-wrap gap-2">
              <a
                href={cvFile}
                download
                className="inline-flex h-12 w-fit items-center gap-2 rounded-[12px] bg-fg px-4 text-[14px] font-medium text-bg transition-colors hover:bg-[#2b2925]"
              >
                <Download className="size-4" />
                Télécharger le PDF
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-12 w-fit items-center gap-2 rounded-[12px] border border-line-strong px-4 text-[14px] font-medium transition-colors hover:bg-fg hover:text-bg"
              >
                <Printer className="size-4" />
                Imprimer cette page
              </button>
            </div>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="link-draw inline-flex items-center gap-1.5 text-[14px] font-medium"
            >
              GitHub
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <div className="flex flex-col gap-10">
            <div>
              <h2 className="text-[13px] uppercase tracking-[0.16em] text-faint">Profil</h2>
              <p className="mt-4 text-pretty text-[16.5px] leading-relaxed text-muted">
                Étudiant en BTS SIO option SISR à La Joliverie, à Saint-Sébastien-sur-Loire. Je me forme à
                l’administration des réseaux, à la gestion des systèmes et à la sécurité informatique. J’aime
                comprendre comment une panne arrive avant de la réparer, et je préfère les travaux pratiques aux
                slides.
              </p>
            </div>

            <div>
              <h2 className="text-[13px] uppercase tracking-[0.16em] text-faint">Formation</h2>
              <ul className="mt-4 border-t border-line">
                {formations.map((item) => (
                  <li key={item.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[170px_1fr] sm:gap-6">
                    <span className="text-[13px] tabular-nums text-faint">{item.period}</span>
                    <span>
                      <span className="block text-[16px] font-medium">{item.title}</span>
                      <span className="block text-[14.5px] text-muted">{item.place}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[13px] uppercase tracking-[0.16em] text-faint">Expériences</h2>
              <ul className="mt-4 border-t border-line">
                {experiences.map((item) => (
                  <li key={item.role} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[170px_1fr] sm:gap-6">
                    <span className="text-[13px] tabular-nums text-faint">{item.period}</span>
                    <span>
                      <span className="block text-[16px] font-medium">{item.role}</span>
                      <span className="block text-[14.5px] text-muted">{item.place}</span>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {item.lines.map((line) => (
                          <li key={line} className="flex gap-2.5 text-[14.5px] leading-relaxed text-fg/85">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                            {line}
                          </li>
                        ))}
                      </ul>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside="Ce que je manipule en TP">Compétences techniques</SectionTitle>
        <ul className="mt-6 flex flex-wrap gap-2">
          {site.quickSkills.map((skill) => (
            <li key={skill} className="rounded-[10px] border border-line-strong px-3 py-1.5 text-[13px] text-muted">
              {skill}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="text-[13px] uppercase tracking-[0.16em] text-faint">Savoir-être</h3>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] text-muted">
              {qualites.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] uppercase tracking-[0.16em] text-faint">Langues</h3>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] text-muted">
              {langues.map((l) => (
                <li key={l.langue}>
                  {l.langue} — {l.niveau}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] uppercase tracking-[0.16em] text-faint">À côté</h3>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] text-muted">
              {interets.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 text-[14.5px] leading-relaxed text-muted">
          La formation en détail est sur la page{' '}
          <Link to="/formation" className="link-draw font-medium text-fg">
            Formation
          </Link>
          , les stages sur{' '}
          <Link to="/entreprise" className="link-draw font-medium text-fg">
            Entreprise
          </Link>
          . Le PDF se télécharge depuis la fiche ci-dessus.
        </p>
        <p className="mt-2 text-[13px] text-faint">
          {formation.program} — {formation.school}, {formation.place}.
        </p>
      </section>
    </>
  )
}
