import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { toolbox } from '../data'
import { SectionLabel } from './primitives'

export function Toolbox() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  useEffect(() => {
    const measure = () => track.current && setDistance(track.current.scrollWidth - window.innerWidth)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="toolbox" ref={ref} className="relative h-[320vh] bg-ink text-bone">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="mb-10 flex items-end justify-between px-5 md:px-8">
          <div>
            <SectionLabel index="03" dark>
              Toolbox
            </SectionLabel>
            <h2 className="mt-6 text-5xl font-black leading-[0.9] tracking-[-0.04em] md:text-7xl">
              <span className="wide">What I</span>{' '}
              <span className="font-serif font-normal italic text-signal">reach for</span>
            </h2>
          </div>
          <div className="hidden w-48 md:block">
            <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/40">Scroll</div>
            <div className="h-px w-full bg-bone/15">
              <motion.div className="h-px bg-signal" style={{ width: bar }} />
            </div>
          </div>
        </div>

        <motion.div ref={track} style={{ x }} className="flex w-max gap-5 px-5 md:gap-6 md:px-8">
          {toolbox.map((t, i) => (
            <article
              key={t.title}
              className={`flex h-[58vh] w-[82vw] shrink-0 flex-col justify-between rounded-2xl p-6 md:w-[38vw] md:p-10 ${
                i % 2 === 0 ? 'bg-bone text-ink' : 'border border-bone/15 bg-transparent'
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-50">0{i + 1} / 0{toolbox.length}</span>
                <span className="font-serif text-lg italic opacity-60">{t.note}</span>
              </div>
              <div>
                <h3 className="wide mb-6 text-5xl font-black tracking-[-0.03em] md:text-7xl">{t.title}</h3>
                <ul className="divide-y divide-current/15 border-t border-current/15">
                  {t.items.map((item) => (
                    <li key={item} className="flex items-center justify-between py-2.5 text-base md:text-lg">
                      {item}
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <div className="flex w-[60vw] shrink-0 items-center md:w-[30vw]">
            <p className="font-serif text-4xl italic leading-tight text-bone/60 md:text-5xl">
              …and whatever the next problem needs.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
