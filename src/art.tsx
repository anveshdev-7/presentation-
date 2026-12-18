import { motion, type MotionStyle } from 'framer-motion'
import { EASE } from './ui'

/** Soft backdrop: faint grid lines, thin circle outline, blue glow. */
export function Backdrop({
  glow = { x: 1500, y: 560, size: 900 },
  circle = { x: 1000, y: 700, size: 1100 },
  lines = [820, 1540],
}: {
  glow?: { x: number; y: number; size: number }
  circle?: { x: number; y: number; size: number }
  lines?: number[]
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {lines.map((x) => (
        <div key={x} className="absolute bottom-0 top-0 w-px bg-[#E7E9F0]" style={{ left: x }} />
      ))}
      <div
        className="absolute rounded-full border border-[#E3E6EF]"
        style={{ left: circle.x - circle.size / 2, top: circle.y - circle.size / 2, width: circle.size, height: circle.size }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          left: glow.x - glow.size / 2,
          top: glow.y - glow.size / 2,
          width: glow.size,
          height: glow.size,
          background: 'radial-gradient(circle, rgba(76,115,255,0.55) 0%, rgba(110,145,255,0.28) 40%, rgba(150,175,255,0) 70%)',
          filter: 'blur(40px)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
      />
    </div>
  )
}

/** Large soft serif glyph with a blue-grey gradient fill. */
export function Glyph({ char, size, style, delay = 0.4 }: { char: string; size: number; style?: MotionStyle; delay?: number }) {
  return (
    <motion.div
      className="absolute select-none font-['Playfair_Display',Georgia,serif] font-black leading-none"
      style={{
        fontSize: size,
        background: 'linear-gradient(135deg, #C3C9DF 0%, #8F9CD4 55%, #B9C7F8 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        filter: 'blur(1.2px)',
        ...style,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 0.9, y: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {char}
    </motion.div>
  )
}

/** Dark navy glossy bar (the 3D hyphen). */
export function Bar3D({
  w,
  h,
  rot = -4,
  delay = 0.6,
  className = '',
  style,
  blue = false,
}: {
  w: number
  h: number
  rot?: number
  delay?: number
  className?: string
  style?: MotionStyle
  blue?: boolean
}) {
  return (
    <motion.div
      className={className}
      style={{
        width: w,
        height: h,
        borderRadius: Math.min(h / 5, 12),
        background: blue
          ? 'linear-gradient(180deg, #6D93FF 0%, #315EF5 55%, #1F43C4 100%)'
          : 'linear-gradient(180deg, #2E3654 0%, #131830 50%, #070A18 100%)',
        boxShadow: blue
          ? `0 ${h * 0.7}px ${h * 0.9}px -${h * 0.35}px rgba(49,94,245,0.5)`
          : `0 ${h * 0.8}px ${h * 1}px -${h * 0.4}px rgba(20,30,90,0.55), inset 0 2px 0 rgba(255,255,255,0.12)`,
        transformOrigin: 'left center',
        ...style,
      }}
      initial={{ opacity: 0, scaleX: 0, rotate: rot }}
      animate={{ opacity: 1, scaleX: 1, rotate: rot }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    />
  )
}

/** Dark navy glossy sphere (the 3D dot). */
export function Dot3D({ size, delay = 0.8, className = '', style }: { size: number; delay?: number; className?: string; style?: MotionStyle }) {
  return (
    <motion.span
      className={`block shrink-0 rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: 'radial-gradient(circle at 34% 28%, #4B5780 0%, #1D2540 38%, #080B18 100%)',
        boxShadow: `0 ${size * 0.35}px ${size * 0.45}px -${size * 0.12}px rgba(49,94,245,0.45)`,
        ...style,
      }}
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    />
  )
}
