import { Printer } from 'lucide-react'
import { Link } from 'react-router'

import { activites, lignesFormation, lignesProfessionnelles, type LigneSynthese } from '../../data/synthese'
import { PageHeader, SectionTitle } from '../components/PageHeader'

const toutesLesLignes: LigneSynthese[] = [...lignesFormation, ...lignesProfessionnelles]

function Ligne({ ligne }: { ligne: LigneSynthese }) {
  return (
    <tr className="border-t border-line align-top">
      <th scope="row" className="sticky left-0 z-10 bg-bg px-5 py-4 font-normal">
        <span className="block font-medium">
          {ligne.slug ? (
            <Link to={`/realisations/${ligne.slug}`} className="link-draw">
              {ligne.title}
            </Link>
          ) : (
            ligne.title
          )}
        </span>
        <span className="mt-1 block text-[12px] tabular-nums text-faint">{ligne.period}</span>
        {ligne.note && <span className="mt-1 block text-[12px] leading-snug text-muted">{ligne.note}</span>}
      </th>
      {activites.map((activite) => {
        const mobilisee = ligne.activites.includes(activite.id)
        return (
          <td key={activite.id} className="px-3 py-4 text-center">
            {mobilisee ? (
              <span className="text-[15px] font-medium" aria-label="Activité mobilisée">
                ✓
              </span>
            ) : (
              <span className="text-faint" aria-hidden>
                ·
              </span>
            )}
          </td>
        )
      })}
    </tr>
  )
}

export function Synthese() {
  return (
    <>
      <PageHeader
        kicker="Tableau de synthèse — épreuve E5"
        title={['Les réalisations,', 'et les activités couvertes']}
        intro="Le tableau officiel du BTS SIO, directement dans le site : les six activités du référentiel en colonnes, une ligne par réalisation. Le stage de première année figure sans activité : il n’avait pas de lien avec l’informatique, et je ne lui rattache rien."
      />

      <section className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[13px] uppercase tracking-[0.16em] text-faint">Session 2026 — option SISR</p>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 w-fit items-center gap-2 rounded-[10px] border border-line-strong px-3.5 text-[13.5px] font-medium transition-colors hover:bg-fg hover:text-bg"
          >
            <Printer className="size-4" />
            Imprimer le tableau
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-card border border-line">
          <table className="w-full min-w-[1040px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              Tableau de synthèse des réalisations professionnelles et des activités du référentiel
            </caption>
            <thead>
              <tr className="bg-surface-2/60">
                <th scope="col" className="sticky left-0 z-10 bg-surface-2/95 px-5 py-4 font-medium backdrop-blur">
                  Réalisation
                </th>
                {activites.map((activite) => (
                  <th
                    key={activite.id}
                    scope="col"
                    className="px-3 py-4 text-center align-bottom"
                    title={activite.items.join(' · ')}
                  >
                    <span className="block max-w-[128px] text-[11.5px] font-medium leading-tight">{activite.title}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line bg-surface-2/40">
                <th scope="rowgroup" colSpan={activites.length + 1} className="px-5 py-3 text-[12.5px] font-medium">
                  Réalisations en cours de formation
                </th>
              </tr>
              {lignesFormation.map((ligne) => (
                <Ligne key={ligne.title} ligne={ligne} />
              ))}
              <tr className="border-t border-line bg-surface-2/40">
                <th scope="rowgroup" colSpan={activites.length + 1} className="px-5 py-3 text-[12.5px] font-medium">
                  Réalisations en milieu professionnel
                </th>
              </tr>
              {lignesProfessionnelles.map((ligne) => (
                <Ligne key={ligne.title} ligne={ligne} />
              ))}
              <tr className="border-t border-line bg-surface-2/40">
                <th scope="row" className="sticky left-0 z-10 bg-surface-2/95 px-5 py-4 text-[12.5px] font-medium">
                  Total par activité
                </th>
                {activites.map((activite) => {
                  const total = toutesLesLignes.filter((ligne) => ligne.activites.includes(activite.id)).length
                  return (
                    <td key={activite.id} className="px-3 py-4 text-center tabular-nums text-muted">
                      {total || '—'}
                    </td>
                  )
                })}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 flex items-center gap-2 text-[13px] text-muted">
          <span className="inline-block size-2.5 rounded-full bg-accent" />
          Activité mobilisée par la réalisation
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside="Référentiel BTS SIO">Ce que chaque colonne demande</SectionTitle>
        <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {activites.map((activite) => (
            <div key={activite.id}>
              <h3 className="border-t border-line pt-4 text-[15px] font-medium">{activite.title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {activite.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-2xl border-t border-line pt-6">
          <p className="text-[14px] leading-relaxed text-muted">
            Les codes détaillés du référentiel — B1.1 à B1.6 et SISR-1 à SISR-4 — restent sur la page{' '}
            <Link to="/competences" className="link-draw font-medium text-fg">
              Compétences
            </Link>
            , avec le détail des compétences une par une.
          </p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            Le projet Docker était un travail encadré, mené en binôme : je peux expliquer chaque étape sans revendiquer
            la totalité du travail. Les dates du projet GSB3 restent à compléter, et le stage de deuxième année sera
            ajouté quand il aura eu lieu.
          </p>
        </div>
      </section>
    </>
  )
}
