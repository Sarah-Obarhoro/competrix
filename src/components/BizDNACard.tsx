import { motion } from 'framer-motion'
import {
  averageScore,
  deltaFor,
  tierFromAverage,
  type BizDNAProfile,
} from '../types/bizdna'
import { tierStyles } from '../lib/bands'
import { StatBar } from './StatBar'
import { DeltaBadge } from './DeltaBadge'

interface BizDNACardProps {
  profile: BizDNAProfile
  animateIn?: boolean
}

const STAGGER_MS = 0.1

export function BizDNACard({ profile, animateIn = true }: BizDNACardProps) {
  const avg = averageScore(profile)
  const tier = tierFromAverage(avg)
  const style = tierStyles[tier]

  return (
    <motion.article
      className="relative w-full overflow-hidden rounded-2xl border p-4 sm:p-6"
      style={{
        borderColor: style.border,
        boxShadow: style.glow,
        background: style.gradient,
      }}
      initial={animateIn ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${style.border}, transparent)`,
        }}
      />

      <header className="mb-4 flex items-start justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-teal-300/90">
            {profile.archetype}
          </p>
          <h2 className="truncate text-lg font-semibold tracking-tight text-slate-50 sm:text-2xl">
            {profile.playerName}
          </h2>
          <p className="mt-1 text-sm text-slate-400">{profile.episodeLabel}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-mono text-[1.75rem] font-semibold tabular-nums tracking-tight text-slate-50 sm:text-3xl">
            {avg}
          </p>
          <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {style.label}
          </p>
        </div>
      </header>

      <ul className="flex flex-col gap-3 sm:gap-4">
        {profile.dimensions.map((dimension, index) => {
          const delay = 0.15 + index * STAGGER_MS
          return (
            <li
              key={dimension.id}
              className="grid grid-cols-[1fr_auto] items-end gap-2"
            >
              <StatBar
                label={dimension.label}
                score={dimension.score}
                band={dimension.band}
                delay={delay}
                animateIn={animateIn}
              />
              <div className="pb-0.5">
                <DeltaBadge
                  delta={deltaFor(dimension)}
                  delay={delay}
                  animateIn={animateIn}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </motion.article>
  )
}
