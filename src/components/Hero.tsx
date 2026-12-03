import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data'
import { easeOut, Magnetic, RevealText, useClock } from './primitives'
import { scrollToId } from '../scroll'

const nav = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'contact', label: 'Contact' },
]

function Letters({ word, play, delay, className }: { word: string; play: boolean; delay: number; className: string }) {
  return (
    <span className={`flex overflow-hidden ${className}`} aria-label={word}>
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          initial={{ y: '105%', rotate: 8 }}
          animate={play ? { y: '0%', rotate: 0 } : {}}
          transition={{ duration: 1.2, ease: easeOut, delay: delay + i * 0.05 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const time = useClock(profile.timezone)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const fadeIn = (d: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, ease: easeOut, delay: d },
  })

  return (
    <section ref={ref} className="relative flex min-h-svh flex-col overflow-hidden px-5 pb-6 pt-5 md:px-8">
      {/* Top bar */}
      <motion.header {...fadeIn(0.9)} className="relative z-10 grid grid-cols-2 items-start gap-4 md:grid-cols-12">
        <a href="#" className="col-span-1 text-sm font-semibold md:col-span-3" onClick={(e) => (e.preventDefault(), scrollToId('top'))}>
          {profile.first[0]}
          {profile.last[0]}
          <sup className="ml-0.5 font-mono text-[9px] text-ash">©26</sup>
        </a>
        <p className="hidden font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ash md:col-span-4 md:block">
          {profile.role}
          <br />
          {profile.graduation}
        </p>
        <nav className="col-span-1 flex flex-col items-end gap-0.5 text-sm md:col-span-5 md:flex-row md:justify-end md:gap-8">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollToId(n.id)}
              className="group relative overflow-hidden"
            >
              <span className="block transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:-translate-y-full">
                {n.label}
              </span>
              <span className="absolute inset-0 block translate-y-full font-serif text-[1.1em] italic text-signal transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-y-0">
                {n.label}
              </span>
            </button>
          ))}
        </nav>
      </motion.header>

      {/* Middle */}
      <motion.div style={{ opacity: fade }} className="relative z-10 mt-auto grid grid-cols-1 gap-8 pb-8 md:grid-cols-12 md:pb-10">
        <div className="md:col-span-5 md:col-start-1">
          <p className="max-w-md text-xl leading-snug tracking-tight md:text-2xl">
            <RevealText play={ready} delay={1.1} text={profile.intro} />
          </p>
        </div>
        <motion.div {...fadeIn(1.4)} className="flex items-end gap-10 font-mono text-[11px] uppercase tracking-[0.14em] md:col-span-4 md:col-start-7">
          <div>
            <div className="text-ash">Local time</div>
            <div className="mt-1 tabular-nums">{time}</div>
          </div>
          <div>
            <div className="text-ash">Based in</div>
            <div className="mt-1">{profile.location}</div>
          </div>
        </motion.div>
        <motion.div {...fadeIn(1.5)} className="flex items-end md:col-span-2 md:col-start-11 md:justify-end">
          <Magnetic>
            <button
              onClick={() => scrollToId('contact')}
              data-cursor="Say hi"
              className="flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-ink hover:bg-ink hover:text-bone"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              Open to work
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Giant name */}
      <motion.h1
        style={{ y: nameY, scale: nameScale }}
        className="relative z-0 origin-bottom select-none leading-[0.78] tracking-[-0.04em]"
      >
        <div className="flex items-end justify-between">
          <Letters word={profile.first.toUpperCase()} play={ready} delay={0.15} className="wide text-[14.5vw] font-black md:text-[14vw]" />
          <motion.span
            initial={{ opacity: 0, rotate: -90 }}
            animate={ready ? { opacity: 1, rotate: 0 } : {}}
            transition={{ duration: 1.2, ease: easeOut, delay: 0.8 }}
            className="mb-[2vw] hidden aspect-square w-[9vw] items-center justify-center rounded-full bg-signal md:flex"
          >
            <svg viewBox="0 0 24 24" className="w-1/3 text-ink" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M7 7l10 10M17 7v10H7" />
            </svg>
          </motion.span>
        </div>
        <div className="flex items-baseline justify-end gap-[2vw]">
          <motion.span
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.9 }}
            className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ash md:block"
          >
            (Developer)
          </motion.span>
          <Letters word={profile.last} play={ready} delay={0.35} className="font-serif text-[23vw] italic tracking-[-0.03em] md:text-[19vw]" />
        </div>
      </motion.h1>
    </section>
  )
}
