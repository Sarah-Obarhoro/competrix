import { Link } from 'react-router-dom'
import {
  averageScore,
  bandFromScore,
  tierFromAverage,
  type BizDNAProfile,
} from '../types/bizdna'
import { bandColors, tierStyles } from '../lib/bands'

interface BizDNACardCompactProps {
  profile: BizDNAProfile
  rank: number
}

export function BizDNACardCompact({ profile, rank }: BizDNACardCompactProps) {
  const avg = averageScore(profile)
  const tier = tierFromAverage(avg)
  const style = tierStyles[tier]
  const avgBand = bandFromScore(avg)
  const band = bandColors[avgBand]

  return (
    <Link
      to={`/profile/${profile.id}`}
      className="group flex min-h-[4.25rem] items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-3 transition hover:border-slate-500/80 hover:bg-slate-800/80 active:scale-[0.99] sm:gap-4 sm:px-4"
      style={{
        boxShadow: profile.isCurrentPlayer
          ? `inset 3px 0 0 ${style.border}`
          : undefined,
      }}
    >
      <span className="w-6 shrink-0 text-center font-mono text-sm tabular-nums text-slate-500">
        {rank}
      </span>

      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-sm font-semibold"
        style={{
          borderColor: style.border,
          background: style.gradient,
          color: band.text,
        }}
      >
        {profile.playerName
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
            {profile.playerName}
          </p>
          {profile.isCurrentPlayer && (
            <span className="shrink-0 rounded bg-teal-400/15 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-teal-300">
              You
            </span>
          )}
        </div>
        <p className="truncate text-xs text-slate-400">{profile.archetype}</p>
        <div className="mt-1.5 flex gap-1">
          {profile.dimensions.map((d) => (
            <span
              key={d.id}
              className="h-1.5 flex-1 rounded-sm"
              style={{
                backgroundColor: bandColors[d.band].bar,
                opacity: 0.35 + (d.score / 100) * 0.65,
              }}
              title={`${d.label}: ${d.score}`}
            />
          ))}
        </div>
      </div>

      <div className="shrink-0 text-right">
        <p
          className="font-mono text-lg font-semibold tabular-nums"
          style={{ color: band.text }}
        >
          {avg}
        </p>
        <p className="text-[10px] uppercase tracking-wider text-slate-500">
          {style.label}
        </p>
      </div>
    </Link>
  )
}
