import { useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence, useTransform, useVelocity } from 'motion/react'
import { projects } from '../data'
import { easeOut, RevealText, SectionLabel } from './primitives'

export function Work() {
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 150, damping: 20, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 150, damping: 20, mass: 0.5 })
  // tilt the preview in the direction of travel
  const rotate = useTransform(useVelocity(sx), [-1500, 1500], [-12, 12], { clamp: true })

  return (
    <section
      id="work"
      className="relative rounded-t-[2rem] bg-ink px-5 pb-28 pt-24 text-bone md:rounded-t-[3rem] md:px-8 md:pb-40 md:pt-32"
      onPointerMove={(e) => {
        x.set(e.clientX)
        y.set(e.clientY)
      }}
    >
      <div className="mb-16 grid grid-cols-1 gap-8 md:mb-24 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="02" dark>
            Selected work
          </SectionLabel>
        </div>
        <h2 className="text-[13vw] font-black leading-[0.85] tracking-[-0.04em] md:col-span-9 md:text-[8vw]">
          <RevealText className="wide" text="Things I've" />
          <br />
          <RevealText className="font-serif font-normal italic tracking-[-0.02em] text-signal" text="built & shipped" delay={0.15} />
        </h2>
      </div>

      <ul onPointerLeave={() => setActive(null)} className="border-t border-bone/15">
        {projects.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.9, ease: easeOut, delay: i * 0.08 }}
            className="border-b border-bone/15"
          >
            <a
              href={p.href}
              data-cursor="View"
              onPointerEnter={() => setActive(i)}
              className="group grid grid-cols-12 items-center gap-4 py-7 md:py-10"
            >
              <span className="col-span-2 font-mono text-[11px] text-bone/40 md:col-span-1">0{i + 1}</span>
              <div className="col-span-10 md:col-span-6">
                <h3
                  className={`text-4xl font-bold leading-none tracking-[-0.03em] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] md:text-7xl ${
                    active !== null && active !== i ? 'text-bone/25' : ''
                  } group-hover:translate-x-4 group-hover:[font-variation-settings:'wdth'_125]`}
                >
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-bone/50 md:hidden">{p.blurb}</p>
              </div>
              <span className="col-span-12 col-start-3 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/50 md:col-span-3 md:col-start-auto">
                {p.kind}
                <span className="mt-1 block text-bone/30">{p.stack.join(' / ')}</span>
              </span>
              <span className="hidden text-right font-serif text-2xl italic text-bone/60 md:col-span-2 md:block">{p.year}</span>
              <img
                src={p.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="col-span-10 col-start-3 aspect-[16/10] w-full rounded-lg object-cover md:hidden"
              />
            </a>
          </motion.li>
        ))}
      </ul>

      {/* Floating preview (desktop) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ x: sx, y: sy, rotate, translateX: '-50%', translateY: '-50%' }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: easeOut }}
              className="relative h-[300px] w-[420px] overflow-hidden rounded-xl bg-bone/10"
            >
              <motion.div
                className="absolute inset-x-0 top-0"
                animate={{ y: `${-active * 300}px` }}
                transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
              >
                {projects.map((p) => (
                  <div key={p.title} className="relative h-[300px] w-[420px]">
                    <img src={p.image} alt={p.title} decoding="async" className="h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-sm text-bone">
                      {p.blurb}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
