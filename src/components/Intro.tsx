import { useLayoutEffect, useRef } from 'react'
import { gsap, getLenis, reducedMotion } from '@/lib/motion'

const STRIPS = 16

/** One velvet panel built from vertical strips so it can gather into real folds. */
function Panel({ side }: { side: 'l' | 'r' }) {
  return (
    <div data-panel={side} className="absolute top-0 h-full w-1/2" style={{ [side === 'l' ? 'left' : 'right']: 0 }}>
      {Array.from({ length: STRIPS }, (_, i) => {
        const k = side === 'l' ? i : STRIPS - 1 - i // k = distance from the outer edge
        return (
          <div
            key={i}
            data-strip={side}
            data-k={k}
            className="absolute top-0 h-full"
            style={{
              left: `${(i / STRIPS) * 100}%`,
              width: `${100 / STRIPS + 0.6}%`,
              transformOrigin: side === 'l' ? 'left center' : 'right center',
              background: `linear-gradient(90deg, #12040706 0%, #2a080d 12%, #55141c ${30 + (i % 3) * 3}%, #7d2230 50%, #4a1119 66%, #230709 88%, #100305 100%)`,
              boxShadow: 'inset -10px 0 18px -10px rgba(0,0,0,.65)',
            }}
          />
        )
      })}
    </div>
  )
}

export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    let finished = false
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root)
      const html = document.documentElement
      const lenis = getLenis()
      lenis?.stop()

      const lockup = document.querySelector<HTMLElement>('[data-lockup]')
      const logo = lockup?.querySelector<HTMLElement>('[data-logo]')
      const clip = lockup?.querySelector<SVGRectElement>('[data-clip]')
      const fill = lockup?.querySelector<SVGTextElement>('[data-fill]')
      const outline = lockup?.querySelector<SVGTextElement>('[data-outline]')
      const needle = lockup?.querySelector<SVGGElement>('[data-needle]')
      const thread = lockup?.querySelector<SVGPathElement>('[data-thread]')
      const nameSvg = lockup?.querySelector<SVGSVGElement>('[data-name]')

      const finish = () => {
        finished = true
        html.classList.remove('intro-pending')
        gsap.set(Array.from(document.querySelectorAll('[data-intro-hide]')), { clearProps: 'opacity' })
        lenis?.start()
        onDone()
      }

      if (!lockup || !logo || !clip || !fill || !outline || !needle || !thread || !nameSvg) { finish(); return }

      // Hero chrome waits behind the curtain.
      const heroBits = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-bit]'))
      const navEl = document.querySelector<HTMLElement>('[data-nav]')
      gsap.set(heroBits, { autoAlpha: 0, y: 28 })
      gsap.set(navEl, { autoAlpha: 0, y: -16 })
      gsap.set(fill, { opacity: 0 })

      const centerLockup = () => {
        gsap.set(lockup, { x: 0, y: 0, scale: 1 })
        const r = lockup.getBoundingClientRect()
        const lr = logo.getBoundingClientRect()
        const dx = window.innerWidth / 2 - (r.left + r.width / 2)
        const dy = window.innerHeight / 2 - (r.top + r.height / 2)
        const s = window.innerWidth < 768 ? 1.25 : 1.75
        // logo alone, centred: slide it right by half the free space
        const logoShift = (r.width - lr.width) / 2
        gsap.set(lockup, { x: dx, y: dy, scale: s })
        gsap.set(logo, { x: logoShift, opacity: 0, scale: 0.8 })
      }
      centerLockup()

      // stitch driver
      const W = Number(nameSvg.viewBox.baseVal.width)
      const baseY = 64
      const st = { p: 0 }
      gsap.set(clip, { attr: { width: 0 } })
      const drawNeedle = () => {
        const x = st.p * W
        const bob = Math.sin(st.p * Math.PI * 2 * (W / 38)) * 9
        const y = baseY * 0.55 + bob
        gsap.set(needle, { x, y, rotation: Math.cos(st.p * Math.PI * 2 * (W / 38)) * 8 })
        thread.setAttribute('d', `M ${-Math.min(x, 56)} ${baseY * 0.62 - y + 8} Q ${-Math.min(x, 56) / 2} ${22} 0 ${4}`)
        gsap.set(clip, { attr: { width: x } })
      }

      const skipBtn = root.current?.querySelector<HTMLButtonElement>('[data-skip]')

      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: finish })

      // 0 — curtain closed, a held breath, then the cord is pulled
      tl.from(q('[data-valance], [data-rod]'), { yPercent: -12, duration: 0.7, ease: 'power3.out' }, 0)
        .from(q('[data-tag]'), { opacity: 0, y: 8, duration: 0.8 }, 0.2)
        .to(q('[data-tag]'), { opacity: 0, duration: 0.4 }, 1.3)

      // 1 — the curtain gathers: leading edge first, the rest drag behind
      ;(['l', 'r'] as const).forEach((side) => {
        const strips = q(`[data-strip="${side}"]`) as HTMLElement[]
        const w = strips[0].getBoundingClientRect().width
        strips.forEach((el) => {
          const k = Number(el.dataset.k)
          const lead = k / (STRIPS - 1) // 1 = leading edge (centre side)
          const dir = side === 'l' ? -1 : 1
          const gatherX = dir * k * w * 0.88 // pull toward the outer edge so strips overlap
          tl.to(el, {
            x: gatherX,
            scaleX: 1 - lead * 0.12,
            skewX: dir * -5 * lead,
            duration: 2.5,
            ease: 'power2.inOut',
          }, 1.5 + (STRIPS - 1 - k) * 0.012)
          tl.to(el, { skewX: 0, duration: 0.9, ease: 'sine.out' }, 3.5 + (STRIPS - 1 - k) * 0.012)
        })
      })
      tl.to(q('[data-hem]'), { opacity: 0, duration: 1 }, 2.6)
        .fromTo(q('[data-light]'), { opacity: 0 }, { opacity: 1, duration: 2.2, ease: 'power1.inOut' }, 1.7)

      // 2 — the logo rises into the light
      tl.to(logo, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' }, 3.2)

      // 3 — logo steps left, the name is stitched to its right
      tl.to(logo, { x: 0, duration: 1.1, ease: 'power3.inOut' }, 4.3)
        .set(needle, { opacity: 1 }, 4.4)
        .to(st, { p: 1, duration: 2.6, ease: 'none', onUpdate: drawNeedle }, 4.5)
        .to(fill, { opacity: 1, duration: 0.8, ease: 'power1.out' }, 6.7)
        .to(needle, { opacity: 0, x: W + 50, y: -30, duration: 0.7, ease: 'power2.in' }, 6.9)
        .to(outline, { opacity: 0.55, duration: 0.6 }, 6.9)

      // 4 — lockup travels to its place in the hero, curtains leave, hero arrives
      tl.to(lockup, { x: 0, y: 0, scale: 1, duration: 1.4, ease: 'power3.inOut' }, 7.9)
        .to(q('[data-panel="l"]'), { xPercent: -110, duration: 1.2, ease: 'power3.in' }, 8.0)
        .to(q('[data-panel="r"]'), { xPercent: 110, duration: 1.2, ease: 'power3.in' }, 8.0)
        .to(q('[data-valance], [data-rod]'), { yPercent: -120, duration: 1, ease: 'power3.in' }, 8.1)
        .to(root.current, { autoAlpha: 0, duration: 0.3 }, 9.3)
        
        .to(navEl, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 8.8)
        .to(heroBits, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'power3.out' }, 8.8)

      const skip = () => {
        tl.progress(1)
      }
      skipBtn?.addEventListener('click', skip)
      const key = (e: KeyboardEvent) => { if (e.key === 'Escape') skip() }
      window.addEventListener('keydown', key)
      return () => { skipBtn?.removeEventListener('click', skip); window.removeEventListener('keydown', key) }
    }, root)
    return () => { if (finished) ctx.kill(); else ctx.revert() }
  }, [onDone])

  if (reducedMotion()) return null

  return (
    <div ref={root} className="pointer-events-auto fixed inset-0 z-[100] overflow-hidden" aria-hidden="false" role="presentation">
      {/* stage light, visible through the opening */}
      <div data-light className="absolute inset-0 opacity-0" style={{ background: 'radial-gradient(60% 55% at 50% 52%, rgba(211,173,106,.22), rgba(11,9,8,0) 70%)', mixBlendMode: 'screen' }} />
      <Panel side="l" />
      <Panel side="r" />
      {/* velvet pile + vertical fold noise */}
      <div className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-40" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9 .06' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} data-hem />
      {/* floor shadow */}
      <div data-hem className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4" style={{ background: 'linear-gradient(to top, rgba(0,0,0,.7), transparent)' }} />
      {/* pelmet and brass rod */}
      <div data-valance className="absolute inset-x-0 top-0 h-[13vh] min-h-[84px]" style={{
        background: 'linear-gradient(180deg,#1c0508 0%,#3a0d14 70%,#2a080d 100%)',
        WebkitMask: 'radial-gradient(circle at 50% 100%, transparent 0, transparent 0) , radial-gradient(48px 26px at 48px 100%, #0000 98%, #000) 0 100%/96px 52px repeat-x',
        boxShadow: '0 18px 30px -12px rgba(0,0,0,.8)',
      }}>
        <div className="absolute inset-x-0 bottom-2 h-px opacity-60" style={{ background: 'repeating-linear-gradient(90deg,#d3ad6a 0 10px,transparent 10px 18px)' }} />
      </div>
      <div data-rod className="absolute inset-x-0 top-[calc(13vh-2px)] h-[6px]" style={{ background: 'linear-gradient(#e6c98f,#8a6420 60%,#4a3410)', boxShadow: '0 4px 10px rgba(0,0,0,.6)' }} />
      <p data-tag className="mono absolute inset-x-0 bottom-[12vh] text-center text-gold/90">Signature Suits, Bulawayo</p>
      <button data-skip type="button" className="mono absolute bottom-6 right-6 rounded-full border border-dashed border-gold/50 px-4 py-2 text-gold/90 transition-colors hover:bg-gold hover:text-ink md:bottom-8 md:right-10">Skip intro</button>
    </div>
  )
}
