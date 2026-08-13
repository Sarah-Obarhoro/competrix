import { motion } from 'framer-motion'
import { useState } from 'react'
import type { BusinessMetric } from '../types/bizdna'
import { bandFromScore } from '../types/bizdna'
import { bandColors } from '../lib/bands'

interface MetricStripProps {
  metrics: BusinessMetric[]
}

function priorEpisode(metrics: BusinessMetric[]): BusinessMetric[] {
  return metrics.map((m, i) => {
    const delta = i % 2 === 0 ? -22 : 16
    const value = Math.min(100, Math.max(8, m.value + delta))
    return { ...m, value, band: bandFromScore(value) }
  })
}

export function MetricStrip({ metrics }: MetricStripProps) {
  const [showPrior, setShowPrior] = useState(false)
  const values = showPrior ? priorEpisode(metrics) : metrics

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-200">Business health</h3>
        <div
          className="inline-flex rounded-lg border border-slate-700 bg-slate-950/60 p-0.5"
          role="group"
          aria-label="Episode comparison"
        >
          <button
            type="button"
            onClick={() => setShowPrior(false)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
              !showPrior
                ? 'bg-slate-700 text-slate-50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            This episode
          </button>
          <button
            type="button"
            onClick={() => setShowPrior(true)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
              showPrior
                ? 'bg-slate-700 text-slate-50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Prior
          </button>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {values.map((metric) => {
          const colors = bandColors[metric.band]
          return (
            <li key={metric.id} className="min-w-0">
              <p className="mb-1.5 truncate text-[11px] font-medium uppercase tracking-wide text-slate-400">
                {metric.label}
              </p>
              <div className="h-2.5 overflow-hidden rounded-sm bg-slate-800">
                <motion.div
                  className="h-full rounded-sm"
                  animate={{
                    width: `${metric.value}%`,
                    backgroundColor: colors.bar,
                  }}
                  transition={{ duration: 0.75, ease: [0.45, 0, 0.55, 1] }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
