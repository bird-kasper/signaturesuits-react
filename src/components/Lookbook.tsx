import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, getLenis, reducedMotion } from '@/lib/motion'
import { looks } from '@/data/content'

const N = looks.length
const DEPTH = 360 // px between looks along the catwalk

/**
 * Runway lookbook. The looks queue up in depth along a catwalk; scrolling walks
 * the next look forward into focus while the rest blur behind. Pinned, scrubbed.
 * No prices: people and pieces only.
 */
export function Lookbook() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [static_] = useState(() => reducedMotion())
  const progress = useRef(0)

  useLayoutEffect(() => {
    if (static_) return
    const sec = section.current!
    const cards = gsap.utils.toArray<HTMLElement>('[data-look]', sec)
    const state = { p: 0 }
    const render = () => {
      const p = state.p
      cards.forEach((el, i) => {
        const d = i - p // >0 queued behind, <0 walked past
        const behind = Math.max(d, 0)
        const past = Math.min(d, 0)
        const z = -behind * DEPTH + (-past) * 520
        const y = behind * -118 + -past * 60
        const x = behind * 34 * (i % 2 ? 1 : -1)
        const s = 1 - behind * 0.06
        const blur = Math.min(behind * 3.2, 10) + Math.max(-past, 0) * 6
        const o = d < -0.9 ? 0 : d < 0 ? 1 + d * 1.05 : Math.max(1 - behind * 0.22, 0.12)
        gsap.set(el, { z, y, x, scale: s, opacity: Math.max(o, 0), filter: `blur(${blur}px)`, zIndex: 100 - Math.round(Math.abs(d) * 10), pointerEvents: Math.abs(d) < 0.4 ? 'auto' : 'none' })
      })
      const a = Math.round(p)
      setActive((cur) => (cur === a ? cur : a))
    }
    render()
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec, start: 'top top', end: () => `+=${window.innerHeight * (N - 1) * 0.85}`, pin: true, scrub: 0.6, anticipatePin: 1,
        onUpdate: (self) => {
          progress.current = self.progress
          gsap.to(state, { p: self.progress * (N - 1), duration: 0.7, ease: 'power3.out', overwrite: true, onUpdate: render })
        },
      })
      // catwalk lines slide toward camera as you walk
      gsap.to('[data-floor]', { backgroundPositionY: '+=240', ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${window.innerHeight * (N - 1) * 0.85}`, scrub: true } })
    }, sec)
    return () => ctx.revert()
  }, [static_])

  const goTo = useCallback((i: number) => {
    const sec = section.current
    if (!sec) return
    const st = ScrollTrigger.getAll().find((t) => t.trigger === sec && t.pin)
    if (!st) return
    const target = st.start + (st.end - st.start) * (Math.min(Math.max(i, 0), N - 1) / (N - 1))
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(target, { duration: 1.4 })
    else window.scrollTo({ top: target })
  }, [])

  const cur = looks[active]

  if (static_) {
    return (
      <section id="lookbook" aria-labelledby="lb-title" className="on-dark bg-night py-24 text-bone">
        <div className="wrap">
          <h2 id="lb-title" className="h-display">On the <span className="text-red-lit">rack.</span></h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {looks.map((l) => (
              <li key={l.n}>
                <img src={l.src} srcSet={l.srcSet} sizes="(min-width:1024px) 30vw, 92vw" alt={`${l.title}. ${l.note}`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <h3 className="mt-3 text-2xl">{l.title}</h3>
                <p className="label text-mist">{l.person}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section id="lookbook" ref={section} aria-labelledby="lb-title" className="on-dark relative h-[100svh] overflow-hidden bg-night text-bone">
      {/* spotlights + catwalk floor */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(45% 60% at 50% 0%, rgba(169,180,204,.26), transparent 72%), radial-gradient(60% 40% at 50% 100%, rgba(193,48,26,.22), transparent 70%)' }} />
      <div aria-hidden data-floor className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] opacity-40" style={{ transform: 'perspective(500px) rotateX(58deg)', transformOrigin: 'bottom', backgroundImage: 'repeating-linear-gradient(0deg, rgba(169,180,204,.8) 0 1px, transparent 1px 80px), repeating-linear-gradient(90deg, rgba(169,180,204,.5) 0 1px, transparent 1px 80px)', WebkitMaskImage: 'linear-gradient(to top, #000 30%, transparent)', maskImage: 'linear-gradient(to top, #000 30%, transparent)' }} />

      <div className="wrap relative grid h-full grid-cols-1 items-center gap-4 pb-24 pt-20 lg:pb-6 lg:grid-cols-[0.9fr_1.2fr_0.8fr] lg:gap-8">
        {/* left: counter + title */}
        <div className="order-2 lg:order-1 lg:self-center">
          <p className="label text-red-lit">02 / Lookbook</p>
          <h2 id="lb-title" className="sr-only">Lookbook: on the rack</h2>
          <div className="mt-3 flex items-end gap-3 lg:mt-8" aria-live="polite">
            <span className="font-display text-[clamp(3.2rem,9vw,8rem)] font-medium leading-none text-tape">{cur.n}</span>
            <span className="label pb-2 text-mist lg:pb-5">/ {String(N).padStart(2, '0')}</span>
          </div>
          <h3 className="mt-2 text-2xl md:text-4xl">{cur.title}</h3>
          <p className="label mt-2 text-mist">{cur.person}</p>
          <p className="mt-3 hidden max-w-[34ch] text-mist lg:block">{cur.note}</p>
          <div className="mt-5 flex items-center gap-3">
            <button type="button" aria-label="Previous look" onClick={() => goTo(active - 1)} disabled={active === 0} className="inline-flex size-12 items-center justify-center rounded-full border border-bone/50 transition-colors hover:bg-bone hover:text-night disabled:opacity-30"><ArrowLeft className="size-5" /></button>
            <button type="button" aria-label="Next look" onClick={() => goTo(active + 1)} disabled={active === N - 1} className="inline-flex size-12 items-center justify-center rounded-full border border-bone/50 transition-colors hover:bg-bone hover:text-night disabled:opacity-30"><ArrowRight className="size-5" /></button>
            <span className="label ml-2 hidden text-mist lg:inline">Scroll to walk the runway</span>
          </div>
        </div>

        {/* centre: the runway */}
        <div className="order-1 flex items-center justify-center lg:order-2" style={{ perspective: '1400px', perspectiveOrigin: '50% 38%' }}>
          <div ref={stage} className="relative h-[min(40svh,380px)] aspect-[4/5] sm:h-[min(48svh,520px)] lg:h-[min(72svh,720px)]" style={{ transformStyle: 'preserve-3d' }}>
            {looks.map((l, i) => (
              <figure key={l.n} data-look className="absolute inset-0 m-0 will-change-transform" aria-hidden={i !== active}>
                <div className="h-full overflow-hidden bg-bone p-1.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,.95)] md:p-2">
                  <img src={l.src} srcSet={l.srcSet} sizes="(min-width:1024px) 58vh, 40vh" alt={`${l.title}. ${l.note}`} width={800} height={1000} loading={i < 2 ? 'eager' : 'lazy'} className="h-full w-full object-cover" draggable={false} />
                </div>
                <figcaption className="label absolute -bottom-7 left-0 hidden text-mist lg:block">Look {l.n}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* right: pieces rail, no prices */}
        <aside aria-label={`Pieces in look ${cur.n}`} className="order-3 hidden lg:block">
          <p className="label text-mist">In this look</p>
          <ul className="mt-4 border-t border-bone/25">
            {cur.pieces.map((p, i) => (
              <li key={p} className="flex items-baseline gap-4 border-b border-bone/25 py-3.5">
                <span className="label text-red-lit">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-xl">{p}</span>
              </li>
            ))}
          </ul>
          <a href={cur.href} target="_blank" rel="noopener noreferrer" className="btn btn-bone mt-7 w-full">Ask about this look<ArrowUpRight className="size-4" /></a>
        </aside>
      </div>

      {/* mobile CTA */}
      <a href={cur.href} target="_blank" rel="noopener noreferrer" className="btn btn-bone absolute inset-x-6 bottom-5 z-[200] !min-h-11 text-sm lg:hidden">Ask about look {cur.n}<ArrowUpRight className="size-4" /></a>
    </section>
  )
}
