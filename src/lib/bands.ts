import type { PerformanceTier, StatusBand } from '../types/bizdna'

export const bandColors: Record<
  StatusBand,
  { bar: string; text: string; soft: string; glow: string }
> = {
  healthy: {
    bar: '#3D9B6E',
    text: '#5BC48A',
    soft: 'rgba(61, 155, 110, 0.18)',
    glow: 'rgba(61, 155, 110, 0.45)',
  },
  strained: {
    bar: '#C9953A',
    text: '#E0B35A',
    soft: 'rgba(201, 149, 58, 0.18)',
    glow: 'rgba(201, 149, 58, 0.4)',
  },
  critical: {
    bar: '#C45B5B',
    text: '#E07A7A',
    soft: 'rgba(196, 91, 91, 0.18)',
    glow: 'rgba(196, 91, 91, 0.4)',
  },
}

export const tierStyles: Record<
  PerformanceTier,
  { label: string; border: string; glow: string; gradient: string }
> = {
  elite: {
    label: 'Elite',
    border: 'rgba(94, 196, 160, 0.65)',
    glow: '0 0 28px rgba(61, 155, 110, 0.35)',
    gradient:
      'linear-gradient(145deg, rgba(61,155,110,0.22) 0%, rgba(18,24,32,0.95) 45%, rgba(12,16,22,1) 100%)',
  },
  strong: {
    label: 'Strong',
    border: 'rgba(90, 168, 210, 0.55)',
    glow: '0 0 24px rgba(74, 144, 186, 0.28)',
    gradient:
      'linear-gradient(145deg, rgba(74,144,186,0.2) 0%, rgba(18,24,32,0.95) 45%, rgba(12,16,22,1) 100%)',
  },
  developing: {
    label: 'Developing',
    border: 'rgba(201, 149, 58, 0.5)',
    glow: '0 0 22px rgba(201, 149, 58, 0.22)',
    gradient:
      'linear-gradient(145deg, rgba(201,149,58,0.16) 0%, rgba(18,24,32,0.95) 45%, rgba(12,16,22,1) 100%)',
  },
  'at-risk': {
    label: 'At Risk',
    border: 'rgba(196, 91, 91, 0.55)',
    glow: '0 0 22px rgba(196, 91, 91, 0.25)',
    gradient:
      'linear-gradient(145deg, rgba(196,91,91,0.18) 0%, rgba(18,24,32,0.95) 45%, rgba(12,16,22,1) 100%)',
  },
}
