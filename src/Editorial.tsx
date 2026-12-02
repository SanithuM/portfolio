import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Lenis from 'lenis'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Toolbox } from './components/Toolbox'
import { Journey } from './components/Journey'
import { Contact } from './components/Contact'
import { VelocityMarquee } from './components/primitives'
import { setLenis } from './scroll'
import { toolbox } from './data'

const ticker = toolbox.flatMap((t) => t.items)

export default function Editorial() {
  const [loading, setLoading] = useState(true)
  const [lenis, setLocalLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const l = new Lenis({ lerp: 0.09 })
    setLenis(l)
    setLocalLenis(l)
    let raf = requestAnimationFrame(function loop(t) {
      l.raf(t)
      raf = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(raf)
      l.destroy()
      setLenis(null)
    }
  }, [])

  useEffect(() => {
    if (!lenis) return
    if (loading) lenis.stop()
    else lenis.start()
  }, [loading, lenis])

  const done = useCallback(() => setLoading(false), [])

  return (
    <div id="top">
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
      <Cursor />
      <div className="grain pointer-events-none fixed inset-0 z-[80] opacity-[0.06] mix-blend-multiply" />

      <main>
        <Hero ready={!loading} />
        <div className="-rotate-2 border-y border-ink bg-ink py-4 text-bone">
          <VelocityMarquee baseVelocity={2}>
            {ticker.map((t) => (
              <span key={t} className="flex items-center gap-6 pr-6 text-2xl font-medium tracking-tight md:text-4xl">
                {t}
                <span className="font-serif text-signal italic">*</span>
              </span>
            ))}
          </VelocityMarquee>
        </div>
        <About />
        <Work />
        <Toolbox />
        <div className="h-16 rounded-b-[2rem] bg-ink md:h-24 md:rounded-b-[3rem]" />
        <Journey />
        <Contact />
      </main>
    </div>
  )
}
