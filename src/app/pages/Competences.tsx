import { Link } from 'react-router'

import { competenceMatrix, referentiel } from '../../data/site'
import { PageHeader, SectionTitle } from '../components/PageHeader'

const groups = [...new Set(referentiel.map((c) => c.group))]

export function Competences() {
  return (
    <>
      <PageHeader
        kicker="Tableau de synthèse"
        title={['Compétences', 'du référentiel']}
        intro="Le tableau relie chaque réalisation aux compétences du référentiel du BTS SIO, pour que le jury voie d’un coup d’œil ce qui a été couvert et par quel travail. La liste complète des compétences est en bas de page."
      />

      <section className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        {competenceMatrix.length === 0 ? (
          <div className="max-w-2xl rounded-card border border-line p-8 sm:p-10">
            <p className="font-display text-[28px] leading-tight">Le tableau se remplit avec les fiches</p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              Un tableau de synthèse n’a d’intérêt que s’il renvoie à des travaux précis. Le jour où j’ajoute une fiche
              de réalisation, sa ligne apparaît ici, avec les compétences qu’elle couvre et le total par compétence en
              bas.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              En attendant, les dix compétences du référentiel sont listées juste en dessous, avec leur code. C’est
              cette liste que je cite à l’oral quand on me demande ce que je sais faire.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-card border border-line">
            <table className="w-full min-w-[900px] border-collapse text-left text-[13.5px]">
              <caption className="sr-only">Réalisations et compétences mobilisées</caption>
              <thead>
                <tr className="bg-surface-2/60">
                  <th scope="col" className="sticky left-0 z-10 bg-surface-2/95 px-5 py-4 font-medium backdrop-blur">
                    Réalisation
                  </th>
                  {referentiel.map((c) => (
                    <th key={c.code} scope="col" className="px-3 py-4 text-center align-bottom">
                      <span className="block whitespace-nowrap font-medium">{c.code}</span>
                      <span className="mt-1 block max-w-[110px] text-[10.5px] font-normal leading-tight text-muted">
                        {c.label}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {competenceMatrix.map((row) => (
                  <tr key={row.slug} className="border-t border-line">
                    <th scope="row" className="sticky left-0 z-10 bg-bg px-5 py-4 font-normal">
                      <Link to={`/realisations/${row.slug}`} className="link-draw font-medium">
                        {row.title}
                      </Link>
                    </th>
                    {referentiel.map((c) => {
                      const active = row.competences.includes(c.code)
                      return (
                        <td key={c.code} className="px-3 py-4 text-center">
                          {active ? (
                            <span className="inline-block size-2.5 rounded-full bg-accent" aria-label="Compétence mobilisée" />
                          ) : (
                            <span className="text-faint" aria-hidden>
                              ·
                            </span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
                <tr className="border-t border-line bg-surface-2/40">
                  <th scope="row" className="sticky left-0 z-10 bg-surface-2/95 px-5 py-4 text-[13px] font-medium">
                    Total par compétence
                  </th>
                  {referentiel.map((c) => {
                    const total = competenceMatrix.filter((row) => row.competences.includes(c.code)).length
                    return (
                      <td key={c.code} className="px-3 py-4 text-center tabular-nums text-muted">
                        {total}
                      </td>
                    )
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
        {competenceMatrix.length > 0 && (
          <p className="mt-4 flex items-center gap-2 text-[13px] text-muted">
            <span className="inline-block size-2.5 rounded-full bg-accent" />
            Compétence mobilisée par la réalisation
          </p>
        )}
        <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-muted">
          Le tableau officiel de l’épreuve — les six activités du référentiel, une ligne par réalisation — est sur la page{' '}
          <Link to="/synthese" className="link-draw font-medium text-fg">
            Tableau de synthèse
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside="Référentiel BTS SIO">Les compétences, une par une</SectionTitle>
        <div className="mt-8 grid gap-10 md:grid-cols-2 lg:gap-16">
          {groups.map((group) => (
            <div key={group}>
              <h3 className="text-[13px] uppercase tracking-[0.16em] text-faint">{group}</h3>
              <ul className="mt-4 border-t border-line">
                {referentiel
                  .filter((c) => c.group === group)
                  .map((c) => (
                    <li key={c.code} className="flex gap-4 border-b border-line py-4">
                      <span className="w-20 shrink-0 text-[13px] font-medium">{c.code}</span>
                      <span className="text-[15px] leading-relaxed text-muted">{c.label}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
