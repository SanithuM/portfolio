import { useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'motion/react'

export const ease = [0.76, 0, 0.24, 1] as const
export const easeOut = [0.22, 1, 0.36, 1] as const

/** Splits text into words that rise out of a mask. */
export function RevealText({
  text,
  className = '',
  delay = 0,
  play,
}: {
  text: string
  className?: string
  delay?: number
  play?: boolean
}) {
  const words = text.split(' ')
  const controlled = play !== undefined
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            {...(controlled
              ? { animate: play ? { y: '0%' } : { y: '110%' } }
              : { whileInView: { y: '0%' }, viewport: { once: true, margin: '-10%' } })}
            transition={{ duration: 1, ease: easeOut, delay: delay + i * 0.06 }}
          >
            {w}
            {i < words.length - 1 ? '\u00a0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Pulls its child toward the pointer. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 })
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 })
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Infinite marquee whose speed and direction respond to scroll velocity. */
export function VelocityMarquee({
  children,
  baseVelocity = 3,
  className = '',
}: {
  children: ReactNode
  baseVelocity?: number
  className?: string
}) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * f
    baseX.set(baseX.get() + move)
  })

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="flex shrink-0" aria-hidden={i > 0}>
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/** Live clock for a given IANA timezone. */
export function useClock(timeZone: string) {
  const [now, setNow] = useState(() => new Date())
  useAnimationFrame(() => {
    const d = new Date()
    if (d.getSeconds() !== now.getSeconds()) setNow(d)
  })
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone,
  }).format(now)
}

export function SectionLabel({ index, children, dark }: { index: string; children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] ${dark ? 'text-bone/50' : 'text-ash'}`}
    >
      <span className={dark ? 'text-signal' : 'text-ink'}>({index})</span>
      <span className={`h-px w-10 ${dark ? 'bg-bone/30' : 'bg-ink/30'}`} />
      {children}
    </div>
  )
}
