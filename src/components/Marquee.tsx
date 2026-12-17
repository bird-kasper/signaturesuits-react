import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reducedMotion } from '@/lib/motion'
import { ticker } from '@/data/content'

export function Marquee() {
  const track = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const el = track.current!
    const ctx = gsap.context(() => {
      const tween = gsap.to(el, { xPercent: -50, ease: 'none', duration: 28, repeat: -1 })
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { tween.timeScale(1 + Math.min(Math.abs(s.getVelocity()) / 400, 5) * (s.direction)) } })
    })
    return () => ctx.revert()
  }, [])
  const row = [...ticker, ...ticker]
  return (
    <div aria-hidden className="overflow-hidden border-y border-dashed border-gold/40 bg-ink-2 py-5">
      <div ref={track} className="flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center font-display text-3xl italic md:text-5xl">
                <span className="px-6 md:px-10">{t}</span><span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
