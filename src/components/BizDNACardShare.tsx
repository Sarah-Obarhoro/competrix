import type { Ref } from 'react'
import {
  averageScore,
  deltaFor,
  tierFromAverage,
  type BizDNAProfile,
} from '../types/bizdna'
import { bandColors, tierStyles } from '../lib/bands'

interface BizDNACardShareProps {
  profile: BizDNAProfile
  captureRef?: Ref<HTMLDivElement>
}

/** Shareable portrait card — sized to fit all six dimensions without clipping. */
export function BizDNACardShare({ profile, captureRef }: BizDNACardShareProps) {
  const avg = averageScore(profile)
  const tier = tierFromAverage(avg)
  const style = tierStyles[tier]
  const initials = profile.playerName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <div
      ref={captureRef}
      className="relative mx-auto w-full max-w-[320px] overflow-hidden rounded-[1.25rem] border sm:max-w-[340px]"
      style={{
        borderColor: style.border,
        boxShadow: `${style.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`,
        background: style.gradient,
      }}
    >
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-35 blur-3xl"
        style={{ background: style.border }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-8 h-36 w-36 rounded-full opacity-20 blur-3xl"
        style={{ background: bandColors.healthy.bar }}
      />

      <div className="relative px-5 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-300/90">
              Competrix
            </p>
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
              {profile.archetype}
            </p>
          </div>
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-sm font-semibold text-slate-50"
            style={{ borderColor: style.border }}
          >
            {initials}
          </div>
        </div>

        <div className="mt-4">
          <h2 className="text-[1.35rem] font-semibold leading-tight tracking-tight text-slate-50 sm:text-[1.5rem]">
            {profile.playerName}
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">{profile.episodeLabel}</p>
        </div>

        <div className="mt-5 flex items-end gap-3 border-b border-white/5 pb-5">
          <p className="font-mono text-5xl font-semibold leading-none tabular-nums tracking-tight text-slate-50">
            {avg}
          </p>
          <div className="mb-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
              {style.label}
            </p>
            <p className="text-xs text-slate-500">Overall score</p>
          </div>
        </div>

        <ul className="mt-4 flex flex-col gap-2.5">
          {profile.dimensions.map((dimension) => {
            const delta = deltaFor(dimension)
            const colors = bandColors[dimension.band]
            return (
              <li key={dimension.id}>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate text-[12px] font-medium text-slate-300">
                    {dimension.label}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    <span
                      className="font-mono text-[13px] font-semibold tabular-nums"
                      style={{ color: colors.text }}
                    >
                      {dimension.score}
                    </span>
                    {delta !== 0 && (
                      <span
                        className={`font-mono text-[10px] font-semibold tabular-nums ${
                          delta > 0 ? 'text-teal-300' : 'text-rose-300'
                        }`}
                      >
                        {delta > 0 ? `+${delta}` : delta}
                      </span>
                    )}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-sm bg-slate-800/90">
                  <div
                    className="h-full rounded-sm"
                    style={{
                      width: `${dimension.score}%`,
                      backgroundColor: colors.bar,
                    }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
