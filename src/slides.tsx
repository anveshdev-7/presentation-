import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Backdrop, Bar3D, Dot3D, Glyph } from './art'
import { EASE, HyphenWord, Reveal } from './ui'

const H1 = 'font-extrabold tracking-[-0.055em] leading-[0.92]'

/* ───────────── 01 — INTRODUCTION ───────────── */
function Intro() {
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1650, y: 620, size: 1000 }} circle={{ x: 1000, y: 760, size: 1000 }} lines={[820, 1540, 1830]} />

      {/* art */}
      <Glyph char="a" size={900} style={{ left: 1275, top: -104 }} />
      <Glyph char="," size={560} style={{ left: 1690, top: 130 }} delay={0.7} />
      <Bar3D w={215} h={52} rot={-4} className="absolute" style={{ left: 1150, top: 470 }} delay={0.9} />
      <Dot3D size={66} className="absolute" style={{ left: 1425, top: 700 }} delay={1.2} />
      <Dot3D size={66} className="absolute" style={{ left: 1516, top: 695 }} delay={1.4} />
      <Dot3D size={66} className="absolute" style={{ left: 1607, top: 690 }} delay={1.6} />

      <div className="absolute" style={{ left: 84, top: 205 }}>
        <Reveal>
          <p className="text-[40px] font-medium uppercase tracking-[0.55em] text-[#6B7280]">The Power of</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className={`mt-2 text-[212px] ${H1}`}>Punctuation</h1>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-6 text-[58px] font-medium tracking-[-0.02em]">
            Understanding the <span className="text-cobalt">Hyphen</span> and <span className="text-cobalt">Ellipsis</span>
          </p>
          <div className="mt-8 h-[5px] w-[100px] bg-cobalt" />
        </Reveal>
      </div>

      <div className="absolute flex gap-8" style={{ left: 84, top: 620 }}>
        <Reveal delay={0.45}>
          <div className="flex h-[200px] w-[330px] flex-col items-center justify-center gap-6 rounded-[28px] border border-[#E3E6EF] bg-[#F3F4F9]">
            <div className="h-[18px] w-[80px] bg-[#101428]" />
            <span className="text-[34px] text-[#4B5563]">Hyphen</span>
          </div>
        </Reveal>
        <Reveal delay={0.55}>
          <div className="flex h-[200px] w-[330px] flex-col items-center justify-center gap-6 rounded-[28px] border border-[#E3E6EF] bg-[#F3F4F9]">
            <div className="flex gap-4">
              {[0, 1, 2].map((i) => (
                <span key={i} className="block h-[26px] w-[26px] rounded-full bg-[#101428]" />
              ))}
            </div>
            <span className="text-[34px] text-[#4B5563]">Ellipsis</span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.75} className="absolute">
        <div className="absolute flex items-center gap-6 whitespace-nowrap" style={{ left: 84, top: 880 }}>
          <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#C9CEDD]">
            <ArrowDown size={28} />
          </span>
          <p className="text-[34px] text-[#4B5563]">Two punctuation marks. Two different purposes.</p>
        </div>
      </Reveal>
    </div>
  )
}

/* ───────────── 02 — THE HYPHEN ───────────── */
function Hyphen() {
  const words = ['sugar-free', 'user-friendly', 'part-time', 'long-term']
  const offsets = [0, 100, 20, 120]
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1450, y: 560, size: 1000 }} circle={{ x: 500, y: 900, size: 1000 }} lines={[760, 1840]} />

      <div className="absolute" style={{ left: 84, top: 190, width: 700 }}>
        <Reveal>
          <p className="text-[56px] font-bold tracking-tight text-cobalt">01</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={`mt-4 text-[176px] ${H1}`}>
            The
            <br />
            Hyphen
          </h2>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-10 text-[54px] font-medium leading-[1.15] tracking-tight">
            A hyphen joins words to create <span className="text-cobalt">clear compound terms</span>.
          </p>
        </Reveal>
      </div>

      {/* giant 3D hyphen */}
      <Bar3D w={520} h={90} rot={-4} className="absolute" style={{ left: 84, top: 850 }} delay={0.9} />

      <div className="absolute" style={{ left: 880, top: 190 }}>
        {words.map((w, i) => (
          <motion.div
            key={w}
            className="mb-5 whitespace-nowrap text-[112px] font-extrabold leading-[1.15] tracking-[-0.04em]"
            style={{ marginLeft: offsets[i] }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 + i * 0.25 }}
          >
            <HyphenWord word={w} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── 03 — BREAKING WORDS ───────────── */
function Word({ a, b, delay, offset }: { a: string; b: string; delay: number; offset: number }) {
  return (
    <motion.div
      className="flex items-center whitespace-nowrap"
      style={{ marginLeft: offset }}
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      <span className="text-[140px] font-extrabold leading-none tracking-[-0.05em]">{a}</span>
      <span
        className="mx-[22px] block h-[22px] w-[70px] rounded-[6px]"
        style={{
          background: 'linear-gradient(180deg,#6D93FF,#315EF5 60%,#1F43C4)',
          boxShadow: '0 20px 24px -10px rgba(49,94,245,0.55)',
          transform: 'rotate(-4deg)',
        }}
      />
      <span className="text-[140px] font-light leading-none tracking-[-0.05em] text-[#2A3358]">{b}</span>
    </motion.div>
  )
}

function Breaking() {
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1650, y: 250, size: 900 }} circle={{ x: 300, y: 950, size: 900 }} lines={[1000, 1640]} />

      <div className="absolute" style={{ left: 84, top: 170 }}>
        <Reveal>
          <h2 className={`text-[160px] ${H1}`}>Breaking Words</h2>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="absolute">
        <div className="absolute" style={{ left: 84, top: 345, width: 1700 }}>
          <p className="text-[46px] font-medium leading-[1.25] tracking-tight">
            A hyphen is also used to indicate <span className="text-cobalt">break-up of words</span>, prefix and suffix.
          </p>
        </div>
      </Reveal>

      <div className="absolute flex flex-col gap-3" style={{ left: 84, top: 470 }}>
        <Word a="after" b="life" offset={0} delay={1.0} />
        <Word a="after" b="effect" offset={240} delay={1.7} />
        <Word a="dis" b="courage" offset={90} delay={2.4} />
      </div>
    </div>
  )
}

/* ───────────── 04 — THE ELLIPSIS ───────────── */
function Ellipsis() {
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1420, y: 560, size: 1000 }} circle={{ x: 1000, y: 600, size: 1200 }} lines={[900, 1840]} />

      <div className="absolute" style={{ left: 84, top: 190 }}>
        <Reveal>
          <p className="text-[56px] font-bold tracking-tight text-cobalt">02</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={`mt-4 text-[172px] ${H1}`}>
            The
            <br />
            Ellipsis
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.3} className="absolute">
        <div className="absolute" style={{ left: 84, top: 700, width: 760 }}>
          <p className="text-[46px] font-medium leading-[1.2] tracking-tight">
            An ellipsis (plural <span className="text-cobalt">ellipses</span>) is a punctuation mark composed of three dots.
          </p>
        </div>
      </Reveal>

      <div className="absolute flex gap-[60px]" style={{ left: 960, top: 360 }}>
        <Dot3D size={250} delay={0.9} />
        <Dot3D size={250} delay={1.35} />
        <Dot3D size={250} delay={1.8} />
      </div>

      <Reveal delay={2.2} className="absolute">
        <p className="absolute font-['Playfair_Display',Georgia,serif] text-[66px] font-bold italic leading-[1.15]" style={{ left: 960, top: 720, width: 830 }}>
          “Three dots. An unfinished thought.”
        </p>
      </Reveal>
    </div>
  )
}

/* ───────────── 05 — USES OF ELLIPSIS ───────────── */
function Uses() {
  const items = [
    'To show that a thought is fading or being left unfinished.',
    'To show a pause when someone is unsure what to say.',
    'To create suspense before an important reveal.',
  ]
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1700, y: 900, size: 900 }} circle={{ x: 1500, y: 100, size: 900 }} lines={[]} />

      <div className="absolute" style={{ left: 84, top: 170 }}>
        <Reveal>
          <h2 className={`text-[190px] ${H1}`}>
            When do we <span className="text-cobalt">use it?</span>
          </h2>
        </Reveal>
      </div>

      <div className="absolute grid grid-cols-3" style={{ left: 84, right: 84, top: 440, bottom: 150 }}>
        {items.map((t, i) => (
          <motion.div
            key={i}
            className={`border-t-2 border-ink pt-6 ${i > 0 ? 'pl-12' : ''} ${i < 2 ? 'pr-12' : ''}`}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 + i * 0.3 }}
          >
            <span className="block text-[230px] font-extrabold leading-[0.9] tracking-[-0.06em] text-cobalt">{i + 1}</span>
            <p className="mt-6 text-[40px] font-medium leading-[1.25] tracking-tight">{t}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── 06 — EXAMPLE ───────────── */
function Example() {
  const before = ['I', 'checked', 'the', 'message', 'again,', 'looked', 'at', 'the', 'clock', 'and', 'then']
  const step = 0.2
  const t0 = 0.9
  const tEnd = t0 + before.length * step
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1500, y: 620, size: 1000 }} circle={{ x: 400, y: 800, size: 1000 }} lines={[1760]} />

      <div className="absolute" style={{ left: 84, top: 180 }}>
        <Reveal>
          <h2 className={`text-[150px] ${H1}`}>
            See it in action<span className="text-cobalt">.</span>
          </h2>
        </Reveal>
      </div>

      <div className="absolute" style={{ left: 84, top: 410, width: 1760 }}>
        <p className="text-[104px] font-semibold leading-[1.12] tracking-[-0.04em]">
          {before.map((w, i) => (
            <motion.span
              key={i}
              className="mr-[0.24em] inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: t0 + i * step }}
            >
              {w}
            </motion.span>
          ))}
          <span className="whitespace-nowrap">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: tEnd }}
            >
              if
            </motion.span>
            <motion.span
              className="ml-[0.06em] inline-flex gap-[0.1em] align-baseline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: tEnd + 0.4 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="inline-block h-[0.17em] w-[0.17em] rounded-full bg-cobalt"
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE, delay: tEnd + 0.4 + i * 0.25 }}
                />
              ))}
            </motion.span>
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: tEnd + 1.3 }}
            >
              ?”
            </motion.span>
          </span>
        </p>
      </div>

      <Reveal delay={tEnd + 1.5} className="absolute">
        <div className="absolute flex items-center gap-8 border-t-2 border-ink pt-8" style={{ left: 84, top: 760, width: 1560 }}>
          <p className="text-[44px] font-medium leading-[1.2] tracking-tight">
            The ellipsis creates <span className="text-cobalt">suspense</span> by pausing before the final thought.
          </p>
        </div>
      </Reveal>
    </div>
  )
}

/* ───────────── 07 — CONCLUSION ───────────── */
function Questions() {
  const questions = [
    'Which version is correctly written: “eco friendly” or “eco-friendly”?',
    'What feeling can an ellipsis create at the end of a sentence?',
  ]
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1580, y: 560, size: 1000 }} circle={{ x: 600, y: 850, size: 1050 }} lines={[820, 1640]} />
      <div className="absolute" style={{ left: 84, top: 175 }}>
        <Reveal>
          <h2 className={`text-[172px] ${H1}`}>
            Quick <span className="text-cobalt">Check.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 text-[48px] font-medium tracking-tight text-[#4B5563]">Two questions to test what you learned.</p>
        </Reveal>
      </div>
      <div className="absolute flex flex-col gap-14" style={{ left: 84, right: 120, top: 470 }}>
        {questions.map((question, i) => (
          <motion.div
            key={question}
            className="flex items-start gap-10 border-t-2 border-ink pt-8"
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.65 + i * 0.35 }}
          >
            <span className="text-[112px] font-extrabold leading-none tracking-[-0.06em] text-cobalt">0{i + 1}</span>
            <p className="max-w-[1450px] text-[58px] font-semibold leading-[1.2] tracking-[-0.035em]">{question}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ───────────── 08 — CONCLUSION ───────────── */
function Conclusion() {
  return (
    <div className="absolute inset-0">
      <Backdrop glow={{ x: 1650, y: 900, size: 1000 }} circle={{ x: 600, y: 1000, size: 1100 }} lines={[1080]} />

      <div className="absolute" style={{ left: 84, top: 170 }}>
        <Reveal>
          <h2 className={`text-[136px] ${H1}`}>
            Two marks.
            <br />
            <span className="text-cobalt">Different</span>
            <br />
            purposes.
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.9} className="absolute">
        <div className="absolute whitespace-nowrap" style={{ left: 84, top: 770 }}>
          <h3 className={`text-[200px] ${H1}`}>
            Thank you<span className="text-cobalt">.</span>
          </h3>
        </div>
      </Reveal>

      <div className="absolute" style={{ left: 1160, top: 170, width: 680 }}>
        <Reveal delay={0.4}>
          <div className="flex items-center gap-6">
            <div className="h-[22px] w-[70px] rounded-[4px] bg-[#101428]" />
            <span className="text-[60px] font-extrabold tracking-tight">Hyphen ( - )</span>
          </div>
          <ul className="mt-6 space-y-3 text-[42px] font-medium leading-[1.2] tracking-tight">
            <li>Used for compound words.</li>
            <li>Indicates break-up of words.</li>
          </ul>
        </Reveal>
        <div className="my-14 h-px bg-[#D6D9E4]" />
        <Reveal delay={0.6}>
          <div className="flex items-center gap-6">
            <div className="flex gap-3">
              {[0, 1, 2].map((i) => (
                <span key={i} className="block h-[22px] w-[22px] rounded-full bg-[#101428]" />
              ))}
            </div>
            <span className="text-[60px] font-extrabold tracking-tight">Ellipsis ( ... )</span>
          </div>
          <ul className="mt-6 space-y-3 text-[42px] font-medium leading-[1.2] tracking-tight">
            <li>Composed of three dots.</li>
            <li>Shows trailing thoughts, hesitation and changes of mood or thoughts.</li>
          </ul>
        </Reveal>
      </div>
    </div>
  )
}

export const slides = [Intro, Hyphen, Breaking, Ellipsis, Uses, Example, Questions, Conclusion]
