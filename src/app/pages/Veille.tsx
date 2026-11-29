import { ArrowUpRight, Bell, BookOpen, Rss } from 'lucide-react'

import { veille } from '../../data/veille'
import { PageHeader, SectionTitle } from '../components/PageHeader'
import { Reveal } from '../components/motion'

export function Veille() {
  return (
    <>
      <PageHeader
        kicker="Veille technologique"
        title={['Rançongiciels', 'et phishing avancé']}
        intro={veille.problem}
      />

      {/* Chiffres clés */}
      <section className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        <SectionTitle aside={veille.period}>Quelques chiffres</SectionTitle>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {veille.figures.map((figure) => (
            <li key={figure.label} className="rounded-card border border-line p-6">
              <p className="font-display text-[36px] leading-none tabular-nums">{figure.value}</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{figure.label}</p>
              <p className="mt-4 text-[12px] uppercase tracking-[0.12em] text-faint">{figure.source}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Pourquoi + méthode */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="h-fit rounded-card bg-fg p-8 text-bg">
            <h2 className="font-display text-[28px] leading-tight">Pourquoi j’ai commencé</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-bg/75">{veille.why}</p>
            <a
              href={veille.sources[0].href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-bg"
            >
              Les guides de l’ANSSI
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
          <div>
            <SectionTitle aside="Outils et fréquence">Comment je fais</SectionTitle>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {veille.method.map((item) => (
                <li key={item.tool} className="rounded-card border border-line p-5">
                  <p className="flex items-center gap-2 text-[15px] font-medium">
                    <Rss className="size-4 text-accent" />
                    {item.tool}
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{item.usage}</p>
                  <p className="mt-3 text-[12.5px] uppercase tracking-[0.12em] text-faint">{item.frequency}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside="Consultées régulièrement">Où je lis</SectionTitle>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {veille.sources.map((source) => (
            <li key={source.name}>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-card border border-line px-5 py-4 text-[15px] transition-colors hover:border-fg/40"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4 shrink-0 text-muted" />
                  {source.name}
                </span>
                <span className="flex shrink-0 items-center gap-3 text-[11.5px] uppercase tracking-[0.1em] text-faint">
                  {source.type}
                  <ArrowUpRight className="size-4 text-muted transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Synthèses */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside="Trois constats">Ce que j’ai fini par comprendre</SectionTitle>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {veille.synthesis.map((item) => (
            <article key={item.title} className="rounded-card border border-line p-6">
              <h3 className="font-display text-[22px] leading-snug">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.what}</p>
              <p className="mt-4 border-l-2 border-accent pl-4 text-[14.5px] leading-relaxed text-fg/90">
                {item.soWhat}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Apprentissages */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside="Et ce que ça change">Ce que j’en fais</SectionTitle>
        <ol className="mt-8 flex flex-col gap-4">
          {veille.learnings.map((learning, i) => (
            <Reveal key={learning.title} delay={i * 0.05}>
              <li className="grid gap-6 rounded-card border border-line p-6 sm:grid-cols-[60px_1fr] sm:p-8">
                <span className="font-display text-[32px] leading-none text-faint">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[24px] leading-snug">{learning.title}</h3>
                  <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-muted">{learning.what}</p>
                  <p className="mt-4 border-l-2 border-accent pl-4 text-[15px] leading-relaxed text-fg/90">
                    <span className="text-[12px] uppercase tracking-[0.14em] text-faint">Dans le pratique — </span>
                    {learning.action}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Journal de veille */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside={`${veille.notes.length} notes, dans l’ordre`}>Mon carnet</SectionTitle>
        <ul className="mt-8 border-t border-line">
          {veille.notes.map((note) => (
            <li key={note.href} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
              <span className="text-[13px] text-faint">
                {note.source}
                <span className="block tabular-nums">{note.date}</span>
              </span>
              <span>
                <a
                  href={note.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-2 text-[16.5px] font-medium hover:underline"
                >
                  <Bell className="mt-1 size-3.5 shrink-0 text-muted" />
                  <span>
                    {note.title}
                    <ArrowUpRight className="ml-1 inline size-3.5 text-faint" />
                  </span>
                </a>
                <span className="mt-1 block text-[15px] leading-relaxed text-muted">{note.fact}</span>
                <span className="mt-2 block text-[14.5px] leading-relaxed text-fg/85">{note.takeaway}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Questions du jury */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside="Les questions qui reviennent">Si on me demande</SectionTitle>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {veille.defense.map((item) => (
            <li key={item.question} className="rounded-card border border-line p-6">
              <p className="text-[16px] font-medium">{item.question}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.answer}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Documents de référence */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionTitle aside={`${veille.articles.length} documents`}>Ce que j’ai lu</SectionTitle>
        <ul className="mt-8 border-t border-line">
          {veille.articles.map((article) => (
            <li key={article.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[170px_1fr] sm:gap-6">
              <span className="text-[13px] text-faint">
                {article.source}
                <span className="block tabular-nums">{article.date}</span>
              </span>
              <span>
                <a
                  href={article.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-2 text-[16.5px] font-medium hover:underline"
                >
                  <Bell className="mt-1 size-3.5 shrink-0 text-muted" />
                  <span>
                    {article.title}
                    <ArrowUpRight className="ml-1 inline size-3.5 text-faint" />
                  </span>
                </a>
                <span className="mt-1 block text-[15px] leading-relaxed text-muted">{article.summary}</span>
                <span className="mt-2 block text-[14.5px] leading-relaxed text-fg/85">{article.takeaway}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
