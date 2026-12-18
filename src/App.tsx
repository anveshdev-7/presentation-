import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Maximize2, Minimize2 } from 'lucide-react'
import { slides } from './slides'
import { EASE } from './ui'

const W = 1920
const H = 1080

const variants = {
  enter: (d: number) => ({ x: d * 90, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -90, opacity: 0 }),
}

export default function App() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const [scale, setScale] = useState(1)
  const [full, setFull] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const total = slides.length

  const go = useCallback(
    (delta: number) =>
      setState(([i]) => {
        const n = Math.min(total - 1, Math.max(0, i + delta))
        return n === i ? [i, 1] : [n, delta > 0 ? 1 : -1]
      }),
    [total],
  )

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }, [])

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 1800)
    return () => window.clearTimeout(introTimer)
  }, [])

  useEffect(() => {
    const onResize = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H))
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onFs = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault()
        if (!e.repeat) go(1)
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        go(-1)
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFull()
      } else if (e.key === 'Escape' && document.fullscreenElement) {
        document.exitFullscreen?.()
      }
    }
    // stop a focused button from also "clicking" on Space keyup
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.code === 'Space') e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [go, toggleFull])

  const Slide = slides[index]

  const navBtn =
    'flex h-[84px] w-[84px] items-center justify-center rounded-full border transition-colors duration-200 disabled:opacity-30 disabled:pointer-events-none'

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-paper">
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="creator-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-[#F7F7F5]"
          >
            <motion.img
              src="./anveshdev-logo.webp"
              alt="Anvesh Dev logo"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="h-32 w-32 rounded-2xl object-contain"
            />
            <div className="text-center">
              <p className="text-[22px] font-medium tracking-[0.02em] text-[#151515]">Designed &amp; built by</p>
              <p className="mt-2 text-[28px] font-semibold tracking-[0.04em] text-[#151515]">Anvesh Nikam</p>
            </div>
            <div className="mt-2 h-[3px] w-28 overflow-hidden rounded-full bg-[#E2E2DF]">
              <motion.div className="h-full w-full origin-left bg-[#315EF5]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.45, ease: 'easeInOut' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div
        className="relative shrink-0 overflow-hidden bg-paper"
        style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'center center' }}
      >
        {/* slides */}
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-0"
          >
            <Slide />
          </motion.div>
        </AnimatePresence>

        {/* header */}
        <header className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-[64px] pt-[48px]">
          <div className="pointer-events-none flex items-center gap-5">
            <div className="flex h-[64px] w-[64px] items-center justify-center rounded-[16px] bg-[#0B0F1E] text-[36px] font-bold text-white">P</div>
            <span className="text-[32px] text-[#4B5563]">{index === 0 ? 'English Presentation' : 'Punctuation'}</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="text-[32px] font-medium tracking-wide">
              {index + 1} <span className="text-[#6B7280]">/ {total}</span>
            </span>
            <span className="h-[56px] w-px bg-[#D6D9E4]" />
            <button
              aria-label="Toggle fullscreen"
              onClick={(e) => {
                toggleFull()
                e.currentTarget.blur()
              }}
              className="flex items-center gap-4 rounded-full border border-[#D6D9E4] bg-white/60 px-8 py-4 text-[28px] transition-colors hover:border-ink"
            >
              Press
              <span className="rounded-[10px] bg-[#0B0F1E] px-4 py-1 text-[26px] font-medium text-white">Space</span>
              {full ? <Minimize2 size={30} /> : <Maximize2 size={30} />}
            </button>
          </div>
        </header>

        {/* footer: progress + arrows */}
        <footer className="absolute bottom-[48px] left-[64px] right-[64px] z-10 flex items-center gap-10">
          <div className="relative h-[8px] flex-1 rounded-full bg-[#DCDFE8]">
            <motion.div
              className="absolute left-0 top-0 h-full rounded-full bg-[#0B0F1E]"
              animate={{ width: `${((index + 1) / total) * 100}%` }}
              transition={{ duration: 0.7, ease: EASE }}
            />
          </div>
          <div className="flex gap-5">
            <button
              aria-label="Previous slide"
              disabled={index === 0}
              onClick={(e) => {
                go(-1)
                e.currentTarget.blur()
              }}
              className={`${navBtn} border-[#D6D9E4] bg-white/60 text-ink hover:border-ink`}
            >
              <ArrowLeft size={32} />
            </button>
            <button
              aria-label="Next slide"
              disabled={index === total - 1}
              onClick={(e) => {
                go(1)
                e.currentTarget.blur()
              }}
              className={`${navBtn} border-[#0B0F1E] bg-[#0B0F1E] text-white hover:bg-cobalt hover:border-cobalt`}
            >
              <ArrowRight size={32} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}
