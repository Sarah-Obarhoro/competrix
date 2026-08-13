import { bandColors } from '../lib/bands'
import { bandFromScore, type DimensionHistoryPoint } from '../types/bizdna'

interface TrendSparklineProps {
  points: DimensionHistoryPoint[]
  label: string
  currentScore: number
}

export function TrendSparkline({
  points,
  label,
  currentScore,
}: TrendSparklineProps) {
  const band = bandColors[bandFromScore(currentScore)]
  const width = 120
  const height = 36
  const pad = 2

  if (points.length < 2) {
    return null
  }

  const scores = points.map((p) => p.score)
  const min = Math.min(...scores) - 5
  const max = Math.max(...scores) + 5
  const range = Math.max(max - min, 1)

  const coords = points.map((p, i) => {
    const x = pad + (i / (points.length - 1)) * (width - pad * 2)
    const y = height - pad - ((p.score - min) / range) * (height - pad * 2)
    return `${x},${y}`
  })

  const polyline = coords.join(' ')
  const area = `${pad},${height - pad} ${polyline} ${width - pad},${height - pad}`

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-slate-300">{label}</p>
        <p className="mt-0.5 font-mono text-sm tabular-nums" style={{ color: band.text }}>
          {currentScore}
          <span className="ml-1.5 text-[10px] text-slate-500">
            Ep {points[0].episode}→{points[points.length - 1].episode}
          </span>
        </p>
      </div>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="shrink-0"
        aria-hidden
      >
        <polygon points={area} fill={band.soft} />
        <polyline
          points={polyline}
          fill="none"
          stroke={band.bar}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
