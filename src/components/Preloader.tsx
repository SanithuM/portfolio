import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ease } from './primitives'
import { profile } from '../data'

export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const duration = 2200
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1)
      // ease-in-out so the counter lingers near the end
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-5 text-bone md:p-8"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 1.1, ease }}
    >
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-bone/50">
        <span>{profile.first} {profile.last} — Portfolio</span>
        <span>{profile.location}</span>
      </div>
      <div className="flex items-end justify-between">
        <div className="max-w-xs font-serif text-2xl italic leading-tight text-bone/70 md:text-3xl">
          Compiling a few years of late nights &amp; good coffee.
        </div>
        <div className="wide text-[28vw] font-black leading-[0.8] tabular-nums md:text-[18vw]">
          {count}
          <span className="text-signal">%</span>
        </div>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-signal"
        style={{ width: `${count}%` }}
      />
    </motion.div>
  )
}
