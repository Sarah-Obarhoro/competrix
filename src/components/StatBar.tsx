import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import type { StatusBand } from '../types/bizdna'
import { bandColors } from '../lib/bands'

interface StatBarProps {
  label: string
  score: number
  band: StatusBand
  delay?: number
  animateIn?: boolean
}

export function StatBar({
  label,
  score,
  band,
  delay = 0,
  animateIn = true,
}: StatBarProps) {
  const colors = bandColors[band]
  const count = useMotionValue(animateIn ? 0 : score)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (!animateIn) {
      count.set(score)
      return
    }
    const controls = animate(count, score, {
      duration: 0.9,
      delay,
      ease: [0.16, 1, 0.3, 1],
    })
    return controls.stop
  }, [animateIn, count, delay, score])

  return (
    <div className="flex flex-col gap-1 sm:gap-1.5">
      <div className="flex items-baseline justify-between gap-2 sm:gap-3">
        <span className="text-xs font-medium tracking-wide text-slate-300 sm:text-[13px]">
          {label}
        </span>
        <motion.span
          className="font-mono text-base font-semibold tabular-nums tracking-tight sm:text-lg"
          style={{ color: colors.text }}
        >
          {rounded}
        </motion.span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-sm bg-slate-800/90">
        <motion.div
          className="h-full rounded-sm"
          style={{ backgroundColor: colors.bar }}
          initial={animateIn ? { width: 0 } : { width: `${score}%` }}
          animate={{ width: `${score}%` }}
          transition={{
            duration: 0.85,
            delay,
            ease: [0.45, 0, 0.55, 1],
          }}
        />
      </div>
    </div>
  )
}
