import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

import type { Realisation } from '../../data/site'

export function WorkCard({ realisation, index = 0 }: { realisation: Realisation; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-5 rounded-card border border-line p-6 transition-colors hover:border-fg/30 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7"
    >
      <div className="min-w-0">
        <p className="text-[12px] uppercase tracking-[0.16em] text-faint">
          {realisation.category}
          <span className="ml-3 tabular-nums">{realisation.year}</span>
        </p>
        <h3 className="mt-2 font-display text-[22px] leading-tight sm:text-[26px]">{realisation.title}</h3>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{realisation.summary}</p>
      </div>

      <Link
        to={`/realisations/${realisation.slug}`}
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-[12px] border border-line-strong px-5 text-[14px] font-medium transition-colors hover:bg-fg hover:text-bg sm:self-auto"
      >
        Ouvrir la fiche
        <ArrowUpRight className="size-4" />
      </Link>
    </motion.article>
  )
}
