import { motion } from 'motion/react'
import { journey } from '../data'
import { easeOut, RevealText, SectionLabel } from './primitives'

export function Journey() {
  return (
    <section className="px-5 py-28 md:px-8 md:py-44">
      <div className="mb-16 grid grid-cols-1 gap-8 md:mb-24 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="04">Journey</SectionLabel>
        </div>
        <h2 className="text-[12vw] font-black leading-[0.85] tracking-[-0.04em] md:col-span-9 md:text-[7vw]">
          <RevealText className="wide" text="The road" />{' '}
          <RevealText className="font-serif font-normal italic tracking-[-0.02em]" text="so far" delay={0.12} />
        </h2>
      </div>

      <div className="md:ml-[25%]">
        {journey.map((j, i) => (
          <motion.div
            key={j.title}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-10%' }}
            className="group relative grid grid-cols-12 gap-4 py-8"
          >
            <motion.span
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
              transition={{ duration: 1.2, ease: easeOut, delay: i * 0.05 }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-ink/20"
            />
            <motion.div
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
              className="col-span-12 grid grid-cols-12 gap-4"
            >
              <span className="col-span-3 font-serif text-3xl italic text-ash transition-colors group-hover:text-signal md:col-span-2 md:text-4xl">
                {j.period}
              </span>
              <div className="col-span-9 md:col-span-5">
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{j.title}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ash">{j.place}</p>
              </div>
              <p className="col-span-9 col-start-4 text-base leading-relaxed text-ink/70 md:col-span-5 md:col-start-auto">
                {j.note}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
