import { realisations } from '../../data/site'
import { PageHeader } from '../components/PageHeader'
import { WorkCard } from '../components/WorkCard'

export function Realisations() {
  return (
    <>
      <PageHeader
        kicker="Réalisations professionnelles"
        title={['Projets, TP et', 'missions de stage']}
        intro="Chaque fiche raconte le même chemin : le contexte et le besoin, ce que j’ai fait seul, ce que j’ai fait en groupe, les outils, la démarche, le résultat, ce qui a coincé et les compétences du référentiel que ça couvre."
      />

      <section className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        {realisations.length > 0 ? (
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
            {realisations.map((r, i) => (
              <WorkCard key={r.slug} realisation={r} index={i} />
            ))}
          </div>
        ) : (
          <div className="max-w-2xl rounded-card border border-line p-8 sm:p-10">
            <p className="font-display text-[28px] leading-tight">Les fiches arrivent</p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              Je préfère publier trois fiches complètes plutôt que dix titres. En première année, l’essentiel du travail
              s’est fait en TP : un domaine Active Directory sous Windows Server, des machines Debian, de la
              virtualisation sous Proxmox, et du VLAN avec du routage sur du matériel Cisco.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              À l’oral, je décris les deux qui sont les plus abouties, avec les captures et les schémas sous les yeux.
              Leurs fiches seront écrites ici ensuite, une par une.
            </p>
          </div>
        )}
      </section>
    </>
  )
}
