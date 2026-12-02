import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { about, stats } from '../data'
import { easeOut, SectionLabel } from './primitives'

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = about.split(' ')

  return (
    <section id="about" className="px-5 py-28 md:px-8 md:py-44">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="01">About</SectionLabel>
        </div>
        <p ref={ref} className="text-[8.5vw] font-medium leading-[1.02] tracking-[-0.035em] md:col-span-9 md:text-[4.2vw]">
          {words.map((w, i) => {
            const start = i / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
                {w}
              </Word>
            )
          })}
        </p>
      </div>

      <div className="mt-24 grid grid-cols-1 border-t border-ink/15 md:mt-36 md:grid-cols-12">
        <div className="hidden md:col-span-3 md:block" />
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: easeOut, delay: i * 0.12 }}
            className="flex items-end justify-between gap-6 border-b border-ink/15 py-6 md:col-span-3 md:block md:border-b-0 md:border-l md:px-6 md:py-8"
          >
            <div className="wide text-7xl font-black leading-none tracking-tight md:text-8xl">
              {s.value}
              <span className="text-signal">.</span>
            </div>
            <div className="max-w-[12rem] text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ash md:mt-6 md:text-left">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
