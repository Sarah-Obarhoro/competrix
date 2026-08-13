import { motion } from 'framer-motion'

interface DeltaBadgeProps {
  delta: number
  delay?: number
  animateIn?: boolean
}

export function DeltaBadge({
  delta,
  delay = 0,
  animateIn = true,
}: DeltaBadgeProps) {
  if (delta === 0) {
    return (
      <span className="rounded px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-slate-500">
        —
      </span>
    )
  }

  const positive = delta > 0
  const label = positive ? `+${delta}` : `${delta}`

  return (
    <motion.span
      className={`inline-flex items-center rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums tracking-wide ${
        positive
          ? 'bg-teal-400/15 text-teal-300'
          : 'bg-rose-400/15 text-rose-300'
      }`}
      initial={animateIn ? { opacity: 0, scale: 0.6, y: 4 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: delay + 0.55,
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {label}
    </motion.span>
  )
}
