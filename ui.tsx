import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export const EASE = [0.22, 1, 0.36, 1] as const

/** Opacity + small vertical reveal. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 24,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.35 + delay }}
    >
      {children}
    </motion.div>
  )
}

/** Renders a word with its hyphens in cobalt. */
export function HyphenWord({ word }: { word: string }) {
  const parts = word.split('-')
  return (
    <span>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <span className="text-cobalt">-</span>}
        </span>
      ))}
    </span>
  )
}

export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`font-mono text-[22px] uppercase tracking-[0.32em] text-mute ${className}`}>
      {children}
    </div>
  )
}
