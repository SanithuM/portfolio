import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data'
import { Magnetic, SectionLabel, useClock, VelocityMarquee } from './primitives'
import { scrollToId } from '../scroll'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const time = useClock(profile.timezone)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-signal text-ink">
      <motion.div style={{ y }} className="flex min-h-svh flex-col pt-24 md:pt-32">
        <div className="px-5 md:px-8">
          <SectionLabel index="05">
            <span className="text-ink/60">Contact</span>
          </SectionLabel>
        </div>

        <VelocityMarquee baseVelocity={-2} className="my-auto py-10">
          <span className="flex items-center pr-[4vw] text-[22vw] leading-none tracking-[-0.05em] md:text-[15vw]">
            <span className="wide font-black">Let's talk</span>
            <span className="mx-[3vw] inline-block h-[0.5em] w-[0.5em] rounded-full bg-ink" />
            <span className="font-serif italic">say hello</span>
            <span className="mx-[3vw] inline-block h-[0.5em] w-[0.5em] rounded-full bg-ink" />
          </span>
        </VelocityMarquee>

        <div className="grid grid-cols-1 items-end gap-10 px-5 pb-8 md:grid-cols-12 md:px-8">
          <div className="md:col-span-5">
            <p className="mb-6 max-w-sm text-lg leading-snug">
              Hiring for a junior role, have a freelance idea, or just want to swap notes on a side project? My inbox is open.
            </p>
            <Magnetic strength={0.25}>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="Write"
                className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-ink px-7 py-5 text-lg text-bone md:text-2xl"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-bone transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-ink">{profile.email}</span>
                <svg viewBox="0 0 24 24" className="relative h-5 w-5 transition-all duration-500 group-hover:rotate-45 group-hover:text-ink" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
              </a>
            </Magnetic>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-4 md:col-start-7">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group relative text-lg">
                  {s.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ink transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <div className="md:col-span-2 md:col-start-11 md:text-right">
            <Magnetic>
              <button
                onClick={() => scrollToId('top')}
                aria-label="Back to top"
                className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/40 transition-colors hover:bg-ink hover:text-signal"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </Magnetic>
          </div>
        </div>

        <footer className="flex flex-wrap justify-between gap-2 border-t border-ink/20 px-5 py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70 md:px-8">
          <span>
            © {new Date().getFullYear()} {profile.first} {profile.last}
          </span>
          <span className="tabular-nums">
            {profile.location} — {time}
          </span>
        </footer>
      </motion.div>
    </section>
  )
}
