export type StatusBand = 'healthy' | 'strained' | 'critical'

export interface BizDNADimension {
  id: string
  label: string
  score: number
  previousScore: number
  band: StatusBand
}

export interface DimensionHistoryPoint {
  episode: number
  score: number
}

export interface BizDNAProfile {
  id: string
  playerName: string
  archetype: string
  dimensions: BizDNADimension[]
  episodeLabel: string
  isCurrentPlayer?: boolean
  /** Per-dimension score history for Profile Detail trends */
  history: Record<string, DimensionHistoryPoint[]>
}

export interface BusinessMetric {
  id: string
  label: string
  value: number
  band: StatusBand
}

export type PerformanceTier = 'elite' | 'strong' | 'developing' | 'at-risk'

export function bandFromScore(score: number): StatusBand {
  if (score >= 70) return 'healthy'
  if (score >= 40) return 'strained'
  return 'critical'
}

export function deltaFor(dimension: BizDNADimension): number {
  return dimension.score - dimension.previousScore
}

export function averageScore(profile: BizDNAProfile): number {
  const total = profile.dimensions.reduce((sum, d) => sum + d.score, 0)
  return Math.round(total / profile.dimensions.length)
}

export function tierFromAverage(avg: number): PerformanceTier {
  if (avg >= 80) return 'elite'
  if (avg >= 65) return 'strong'
  if (avg >= 45) return 'developing'
  return 'at-risk'
}
