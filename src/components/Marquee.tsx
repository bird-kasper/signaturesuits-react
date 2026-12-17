import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reducedMotion } from '@/lib/motion'
import { ticker } from '@/data/content'

/** A tape measure that slides past: ivory band, ruled edges, the services written along it. */
export function Marquee() {
  const track = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const el = track.current!
    const ctx = gsap.context(() => {
      const tween = gsap.to(el, { xPercent: -50, ease: 'none', duration: 34, repeat: -1 })
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { tween.timeScale(1 + Math.min(Math.abs(s.getVelocity()) / 500, 4) * s.direction) } })
    })
    return () => ctx.revert()
  }, [])
  const row = [...ticker, ...ticker]
  return (
    <div aria-hidden className="relative overflow-hidden bg-tape text-ink">
      <div className="ticks h-[14px] text-ink/70" />
      <div ref={track} className="flex w-max whitespace-nowrap py-3 md:py-4">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-baseline">
                <span className="label pr-2 text-ink/60">{String((i % ticker.length + 1) * 10).padStart(2, '0')}</span>
                <span className="px-5 font-display text-3xl font-medium md:px-8 md:text-5xl">{t}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="ticks h-[14px] rotate-180 text-ink/70" />
    </div>
  )
}
