import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'

import { coordonnees } from '../../data/coordonnees'
import { cvFile, site } from '../../data/site'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/motion'

const canaux = [
  {
    label: 'E-mail',
    action: 'Écrire un e-mail',
    value: coordonnees.email,
    href: `mailto:${coordonnees.email}`,
    icon: Mail,
    note: 'Le plus simple pour poser une question, envoyer un document ou détailler une demande.',
  },
  {
    label: 'Téléphone',
    action: 'Appeler',
    value: coordonnees.phone,
    href: `tel:${coordonnees.phoneHref}`,
    icon: Phone,
    note: 'Appel ou SMS, sur le numéro qui figure aussi sur mon CV.',
  },
]

export function Contact() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title={['Me joindre', 'directement']}
        intro="Pas de formulaire : mon adresse e-mail et mon numéro de téléphone, rien d’autre. Les deux fonctionnent depuis un ordinateur comme depuis un téléphone."
      />

      <section className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid gap-4 md:grid-cols-2">
          {canaux.map((canal, i) => (
            <Reveal key={canal.label} delay={i * 0.05}>
              <a
                href={canal.href}
                className="group flex h-full flex-col justify-between gap-10 rounded-card border border-line p-7 transition-colors hover:border-fg/40 sm:p-10"
              >
                <p className="flex items-center gap-2 text-[13px] uppercase tracking-[0.16em] text-faint">
                  <canal.icon className="size-3.5" />
                  {canal.label}
                </p>
                <div>
                  <p className="font-display text-[clamp(24px,3.4vw,40px)] leading-[1.15] break-words">{canal.value}</p>
                  <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-muted">{canal.note}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-medium">
                  {canal.action}
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="rounded-card border border-line p-7 sm:p-10">
            <p className="flex items-center gap-2 text-[13px] uppercase tracking-[0.16em] text-faint">
              <MapPin className="size-3.5" />
              Adresse
            </p>
            <p className="mt-4 text-[17px]">{coordonnees.address}</p>
            <p className="text-[17px]">{coordonnees.postal}</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              Je suis étudiant à La Joliverie, à Saint-Sébastien-sur-Loire : je peux me déplacer dans la métropole
              nantaise.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex h-full flex-col justify-between gap-6 rounded-card bg-surface-2/60 p-7 sm:p-10">
            <div>
              <p className="text-[13px] uppercase tracking-[0.16em] text-faint">Statut</p>
              <p className="mt-3 text-[17px]">En formation</p>
              <p className="mt-1 text-[14.5px] text-muted">{site.title}</p>
            </div>
            <a
              href={cvFile}
              download
              className="inline-flex h-13 items-center justify-center gap-2 rounded-[14px] bg-fg px-5 text-[15px] font-medium text-bg transition-colors hover:bg-[#2b2925]"
            >
              <Download className="size-4" />
              Télécharger mon CV
            </a>
          </Reveal>
        </div>

        <p className="mt-10 max-w-2xl border-t border-line pt-6 text-[14px] leading-relaxed text-muted">
          Si le clic sur l’e-mail n’ouvre rien, c’est que l’ordinateur n’a pas de logiciel de messagerie configuré :
          l’adresse reste lisible au-dessus et se copie à la main. Le numéro, lui, s’ouvre directement dans le
          téléphone.
        </p>
      </section>
    </>
  )
}
