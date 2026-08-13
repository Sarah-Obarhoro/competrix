import {
  bandFromScore,
  type BizDNADimension,
  type BizDNAProfile,
  type BusinessMetric,
  type DimensionHistoryPoint,
} from '../types/bizdna'

const DIMENSION_DEFS = [
  { id: 'financial', label: 'Financial Acumen' },
  { id: 'strategy', label: 'Strategic Thinking' },
  { id: 'ops', label: 'Operations' },
  { id: 'people', label: 'People Leadership' },
  { id: 'market', label: 'Market Sense' },
  { id: 'execution', label: 'Execution' },
] as const

function dim(
  id: string,
  label: string,
  score: number,
  previousScore: number,
): BizDNADimension {
  return {
    id,
    label,
    score,
    previousScore,
    band: bandFromScore(score),
  }
}

function dims(
  scores: [number, number, number, number, number, number],
  prev: [number, number, number, number, number, number],
): BizDNADimension[] {
  return DIMENSION_DEFS.map((d, i) => dim(d.id, d.label, scores[i], prev[i]))
}

function historyFrom(
  scores: [number, number, number, number, number, number],
  episodes = 5,
): Record<string, DimensionHistoryPoint[]> {
  const result: Record<string, DimensionHistoryPoint[]> = {}
  DIMENSION_DEFS.forEach((d, i) => {
    const end = scores[i]
    const start = Math.max(15, end - 18 - ((i * 3) % 12))
    result[d.id] = Array.from({ length: episodes }, (_, ep) => {
      const t = ep / (episodes - 1)
      const wobble = Math.sin(ep * 1.7 + i) * 3
      return {
        episode: ep + 1,
        score: Math.round(Math.min(100, Math.max(5, start + (end - start) * t + wobble))),
      }
    })
  })
  return result
}

export const mockProfiles: BizDNAProfile[] = [
  {
    id: 'maya-chen',
    playerName: 'Maya Chen',
    archetype: 'The Strategist',
    episodeLabel: 'Episode 4',
    isCurrentPlayer: true,
    dimensions: dims([86, 91, 72, 68, 84, 79], [82, 87, 70, 71, 80, 74]),
    history: historyFrom([86, 91, 72, 68, 84, 79]),
  },
  {
    id: 'jordan-okonkwo',
    playerName: 'Jordan Okonkwo',
    archetype: 'The Operator',
    episodeLabel: 'Episode 4',
    dimensions: dims([74, 66, 88, 81, 70, 92], [71, 64, 84, 78, 68, 86]),
    history: historyFrom([74, 66, 88, 81, 70, 92]),
  },
  {
    id: 'sofia-reyes',
    playerName: 'Sofia Reyes',
    archetype: 'The Catalyst',
    episodeLabel: 'Episode 4',
    dimensions: dims([58, 77, 61, 89, 82, 73], [62, 73, 58, 85, 79, 70]),
    history: historyFrom([58, 77, 61, 89, 82, 73]),
  },
  {
    id: 'alex-kim',
    playerName: 'Alex Kim',
    archetype: 'The Analyst',
    episodeLabel: 'Episode 4',
    dimensions: dims([93, 85, 55, 48, 76, 62], [90, 82, 58, 52, 74, 60]),
    history: historyFrom([93, 85, 55, 48, 76, 62]),
  },
  {
    id: 'priya-nair',
    playerName: 'Priya Nair',
    archetype: 'The Builder',
    episodeLabel: 'Episode 4',
    dimensions: dims([67, 71, 84, 76, 63, 88], [65, 69, 80, 74, 61, 83]),
    history: historyFrom([67, 71, 84, 76, 63, 88]),
  },
  {
    id: 'marcus-hale',
    playerName: 'Marcus Hale',
    archetype: 'The Visionary',
    episodeLabel: 'Episode 4',
    dimensions: dims([45, 82, 38, 71, 88, 52], [48, 78, 42, 68, 84, 55]),
    history: historyFrom([45, 82, 38, 71, 88, 52]),
  },
  {
    id: 'lena-vogel',
    playerName: 'Lena Vogel',
    archetype: 'The Steward',
    episodeLabel: 'Episode 4',
    dimensions: dims([81, 64, 79, 86, 58, 75], [78, 66, 76, 82, 55, 72]),
    history: historyFrom([81, 64, 79, 86, 58, 75]),
  },
  {
    id: 'devon-park',
    playerName: 'Devon Park',
    archetype: 'The Challenger',
    episodeLabel: 'Episode 4',
    dimensions: dims([52, 59, 47, 43, 61, 55], [56, 61, 50, 46, 58, 52]),
    history: historyFrom([52, 59, 47, 43, 61, 55]),
  },
  {
    id: 'amira-hassan',
    playerName: 'Amira Hassan',
    archetype: 'The Connector',
    episodeLabel: 'Episode 4',
    dimensions: dims([69, 74, 66, 94, 87, 71], [66, 70, 64, 90, 83, 68]),
    history: historyFrom([69, 74, 66, 94, 87, 71]),
  },
  {
    id: 'chris-bennett',
    playerName: 'Chris Bennett',
    archetype: 'The Scrambler',
    episodeLabel: 'Episode 4',
    dimensions: dims([34, 41, 36, 52, 39, 44], [38, 45, 40, 50, 42, 48]),
    history: historyFrom([34, 41, 36, 52, 39, 44]),
  },
]

export const currentPlayer =
  mockProfiles.find((p) => p.isCurrentPlayer) ?? mockProfiles[0]

export function getProfileById(id: string): BizDNAProfile | undefined {
  return mockProfiles.find((p) => p.id === id)
}

export const mockBusinessMetrics: BusinessMetric[] = [
  { id: 'cash', label: 'Cash Runway', value: 72, band: 'healthy' },
  { id: 'morale', label: 'Team Morale', value: 58, band: 'strained' },
  { id: 'share', label: 'Market Share', value: 64, band: 'strained' },
  { id: 'nps', label: 'Customer NPS', value: 81, band: 'healthy' },
]
