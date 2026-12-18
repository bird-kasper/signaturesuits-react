import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, getLenis, reducedMotion } from '@/lib/motion'
import { looks } from '@/data/content'

const N = looks.length
// pulse strip geometry, in viewBox units (the svg is stretched to the strip's width)
const VB_W = 1200
const X0 = 60
const X1 = VB_W - 60
const BASE = 40
const blipX = (i: number) => X0 + (i / (N - 1)) * (X1 - X0)

/** One heartbeat per look, flat line between them. */
function pulsePath() {
  let d = `M0 ${BASE}`
  for (let i = 0; i < N; i++) {
    const x = blipX(i)
    d += ` H${x - 62} q8 -9 16 0 H${x - 16} l5 7 l7 -36 l7 54 l5 -25 H${x + 24} q10 -11 20 0`
  }
  return `${d} H${VB_W}`
}

const PULSE = pulsePath()

function Tick({ i }: { i: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="tick size-5 shrink-0" style={{ ['--i' as string]: i }}>
      <path pathLength={1} d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Lookbook as a fitting chart. The looks are plates in a light box: scrolling runs a scan line down the
 * frame and the next look develops behind it. A pulse strip tracks the walk. People and pieces only, no prices.
 */
export function Lookbook() {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [static_] = useState(() => reducedMotion())

  useLayoutEffect(() => {
    if (static_) return
    const sec = section.current!
    const plates = gsap.utils.toArray<HTMLElement>('[data-look]', sec)
    const scan = sec.querySelector<HTMLElement>('[data-scan]')!
    const rect = sec.querySelector<SVGRectElement>('[data-trace-rect]')!
    const dot = sec.querySelector<HTMLElement>('[data-dot]')!
    const state = { p: 0 }

    const render = () => {
      const p = state.p
      plates.forEach((el, i) => {
        // look i develops top to bottom as p travels from i-1 to i
        const r = i === 0 ? 1 : Math.min(Math.max(p - (i - 1), 0), 1)
        gsap.set(el, { clipPath: r >= 1 ? 'none' : `inset(0 0 ${(1 - r) * 100}% 0)`, autoAlpha: r > 0 ? 1 : 0, zIndex: i })
      })
      const f = p - Math.floor(p)
      const h = frame.current!.clientHeight
      gsap.set(scan, { y: 8 + f * (h - 8), autoAlpha: p >= N - 1 || f === 0 ? 0 : Math.min(Math.min(f, 1 - f) * 12, 1) })
      const x = X0 + (p / (N - 1)) * (X1 - X0)
      rect.setAttribute('width', String(x + 40))
      gsap.set(dot, { x: (x / VB_W) * strip.current!.clientWidth })
      const a = Math.round(p)
      setActive((cur) => (cur === a ? cur : a))
    }
    render()

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec, start: 'top top', end: () => `+=${window.innerHeight * (N - 1) * 0.85}`, pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.to(state, { p: self.progress * (N - 1), duration: 0.7, ease: 'power3.out', overwrite: true, onUpdate: render })
        },
        onRefresh: render,
      })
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
      <section id="lookbook" aria-labelledby="lb-title" className="chart py-24">
        <div className="wrap">
          <p className="label text-teal">02 / Lookbook</p>
          <h2 id="lb-title" className="h-display mt-4">The fitting <span className="text-teal">chart.</span></h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {looks.map((l) => (
              <li key={l.n}>
                <div className="plate"><img src={l.src} srcSet={l.srcSet} sizes="(min-width:1024px) 30vw, 92vw" alt={`${l.title}. ${l.note}`} width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover" /></div>
                <h3 className="mt-5 text-2xl">{l.title}</h3>
                <p className="label mt-1 text-clinic-soft">{l.person}</p>
                <ul className="mt-3 space-y-1.5">
                  {l.pieces.map((p, i) => <li key={p} className="flex items-center gap-2.5"><Tick i={i} />{p}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section id="lookbook" ref={section} aria-labelledby="lb-title" className="chart relative h-[100svh] overflow-hidden">
      <div className="wrap relative flex h-full flex-col pb-4 pt-20 lg:pb-5">
        <div className="grid min-h-0 flex-1 grid-cols-1 items-center gap-3 lg:grid-cols-[0.9fr_1.15fr_0.85fr] lg:gap-14">
          {/* left: what is on the plate */}
          <div className="order-2 lg:order-1">
            <p className="label text-teal">02 / Lookbook</p>
            <h2 id="lb-title" className="sr-only lg:not-sr-only lg:mt-3 lg:text-[clamp(2rem,3.2vw,3rem)]">The fitting <span className="text-teal">chart.</span></h2>
            <div className="mt-2 flex items-end gap-3 lg:mt-7" aria-live="polite">
              <span className="font-display text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-none text-teal">{cur.n}</span>
              <span className="label pb-1.5 text-clinic-soft lg:pb-3">of {String(N).padStart(2, '0')}</span>
            </div>
            <h3 className="mt-2 text-2xl md:text-3xl">{cur.title}</h3>
            <p className="label mt-1.5 text-clinic-soft">{cur.person}</p>
            <p className="mt-3 hidden min-h-[5.4rem] max-w-[34ch] text-clinic-soft lg:block">{cur.note}</p>
            <div className="mt-5 hidden items-center gap-3 lg:flex">
              <button type="button" aria-label="Previous look" onClick={() => goTo(active - 1)} disabled={active === 0} className="inline-flex size-12 items-center justify-center rounded-full border border-clinic-ink/60 transition-colors hover:bg-clinic-ink hover:text-bone disabled:opacity-30"><ArrowLeft className="size-5" /></button>
              <button type="button" aria-label="Next look" onClick={() => goTo(active + 1)} disabled={active === N - 1} className="inline-flex size-12 items-center justify-center rounded-full border border-clinic-ink/60 transition-colors hover:bg-clinic-ink hover:text-bone disabled:opacity-30"><ArrowRight className="size-5" /></button>
              <span className="label ml-2 text-clinic-soft">Scroll to run the scan</span>
            </div>
          </div>

          {/* centre: the plate in its light box */}
          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="plate relative aspect-[4/5] h-[min(37svh,400px)] sm:h-[min(48svh,520px)] lg:h-[min(70svh,700px)]">
              <span aria-hidden className="ruler" />
              {(['tl', 'tr', 'bl', 'br'] as const).map((c) => <span key={c} aria-hidden data-c={c} className="plate-corner" />)}
              <div ref={frame} className="relative h-full overflow-hidden bg-clinic-2">
                {looks.map((l, i) => (
                  <figure key={l.n} data-look className="absolute inset-0 m-0" aria-hidden={i !== active}>
                    <img src={l.src} srcSet={l.srcSet} sizes="(min-width:1024px) 56vh, 40vh" alt={`${l.title}. ${l.note}`} width={800} height={1000} loading={i < 2 ? 'eager' : 'lazy'} className="h-full w-full object-cover" draggable={false} />
                  </figure>
                ))}
              </div>
              <span aria-hidden data-scan className="scan" />
            </div>
          </div>

          {/* right: the fitting record, pieces ticked off, no prices */}
          <aside aria-label={`Pieces in look ${cur.n}`} className="order-3 hidden lg:block">
            <div className="record">
              <div className="record-bar flex items-center justify-between px-5 py-3">
                <span className="flex items-center gap-2.5">
                  <svg aria-hidden viewBox="0 0 16 16" className="size-4 text-teal-lit"><path d="M6 1h4v5h5v4h-5v5H6v-5H1V6h5z" fill="currentColor" /></svg>
                  <span className="label">Fitting record</span>
                </span>
                <span className="label text-mist">No. {cur.n}</span>
              </div>
              <ul key={cur.n} className="px-5 py-2">
                {cur.pieces.map((p, i) => (
                  <li key={p} className="flex items-center gap-3.5 border-b border-clinic-line py-3.5 last:border-b-0">
                    <Tick i={i} />
                    <span className="font-display text-xl">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="px-5 pb-5 pt-2">
                <a href={cur.href} target="_blank" rel="noopener noreferrer" className="btn w-full">Ask about this look<ArrowUpRight className="size-4" /></a>
              </div>
            </div>
          </aside>
        </div>

        {/* pulse strip: one beat per look, click one to jump to it */}
        <div ref={strip} className="relative mt-2 h-[3.75rem] shrink-0" role="group" aria-label="Looks">
          <svg aria-hidden viewBox={`0 0 ${VB_W} 80`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-11 w-full overflow-visible">
            <defs><clipPath id="trace-clip"><rect data-trace-rect x="0" y="-10" width={X0 + 40} height="100" /></clipPath></defs>
            <path d={PULSE} fill="none" stroke="var(--clinic-ink)" strokeOpacity=".28" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path d={PULSE} fill="none" stroke="var(--teal)" strokeWidth="2.25" strokeLinejoin="round" vectorEffect="non-scaling-stroke" clipPath="url(#trace-clip)" />
          </svg>
          <span aria-hidden data-dot className="pulse-dot absolute left-0 top-[18px] -ml-1 size-2 rounded-full" />
          {looks.map((l, i) => (
            <button key={l.n} type="button" onClick={() => goTo(i)} aria-label={`Go to look ${l.n}: ${l.title}`} aria-current={i === active} className="strip-btn" style={{ left: `${(blipX(i) / VB_W) * 100}%` }}>
              <span className={`label tabular-nums transition-colors ${i === active ? 'font-semibold text-teal' : 'text-clinic-soft'}`}>{l.n}</span>
            </button>
          ))}
        </div>

        <a href={cur.href} target="_blank" rel="noopener noreferrer" className="btn mt-1 !min-h-11 text-sm lg:hidden">Ask about look {cur.n}<ArrowUpRight className="size-4" /></a>
      </div>
    </section>
  )
}
