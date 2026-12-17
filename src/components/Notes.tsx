import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'
import { reviews } from '@/data/content'
import { gsap, ScrollTrigger, reducedMotion } from '@/lib/motion'

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI']

function Stars({ n, hero = false }: { n: number; hero?: boolean }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden data-star={hero ? undefined : ''} data-hstar={hero ? '' : undefined}
          className={`size-4 ${i < n ? (hero ? 'fill-tape text-tape' : 'fill-gilt text-gilt') : hero ? 'text-bone/25' : 'text-sepia/30'}`} />
      ))}
    </span>
  )
}

function Ornament() {
  return (
    <svg aria-hidden viewBox="0 0 120 12" className="h-3 w-28 text-sepia">
      <path d="M0 6h46M74 6h46" stroke="currentColor" strokeWidth="1" />
      <path d="M60 1l5 5-5 5-5-5z" fill="currentColor" />
      <circle cx="48" cy="6" r="1.5" fill="currentColor" /><circle cx="72" cy="6" r="1.5" fill="currentColor" />
    </svg>
  )
}

function Letter({ r, i, featured }: { r: (typeof reviews)[number]; i: number; featured: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const long = !!r.long
  const shown = long && !expanded ? r.body.slice(0, 1) : r.body

  // paragraphs revealed by "Read the full note" ink in one after another
  useEffect(() => {
    if (!expanded || reducedMotion()) return
    const extra = ref.current?.querySelectorAll('[data-extra]')
    if (extra?.length) gsap.fromTo(extra, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', clearProps: 'transform' })
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => window.clearTimeout(t)
  }, [expanded])

  return (
    <article ref={ref} data-letter className={`letter flex flex-col p-8 pt-9 text-ink md:p-10 ${featured ? 'md:col-span-2' : ''}`}>
      {(['t', 'r', 'b', 'l'] as const).map((k) => <span key={k} aria-hidden data-rule={k} />)}
      <header className="flex items-center justify-between gap-4">
        <p className="font-display text-xl italic text-sepia">No. {roman[i]}</p>
        <Stars n={r.stars} />
      </header>
      <div className="mt-4"><Ornament /></div>
      <blockquote className={`dropcap mt-6 space-y-4 text-[1.02rem] leading-[1.75] text-ink ${featured && expanded ? 'md:columns-2 md:gap-12 [&>p]:break-inside-avoid-column' : featured ? 'max-w-[72ch]' : ''}`}>
        {shown.map((p, k) => <p key={k} {...(k > 0 ? { 'data-extra': '' } : {})}>{p}</p>)}
      </blockquote>
      {long && (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)} className="label mt-5 self-start font-semibold text-red underline decoration-2 underline-offset-4 hover:text-ink">
          {expanded ? 'Show less' : 'Read the full note'}
        </button>
      )}
      <footer className="mt-auto flex items-end justify-between gap-4 pt-8">
        <div>
          <p className="font-display text-2xl font-semibold italic leading-tight">{r.name}</p>
          <p className="label mt-1 text-sepia">{r.stars} of 5 stars</p>
        </div>
        <span data-seal aria-hidden className="seal">{r.name[0]}</span>
      </footer>
    </article>
  )
}

export function Notes() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const el = root.current!
    const ctx = gsap.context(() => {
      // heading block + rating: rise in, the number counts up, the stars stamp one by one
      const head = el.querySelectorAll('[data-head]')
      const hstars = el.querySelectorAll('[data-hstar]')
      const num = el.querySelector<HTMLElement>('[data-count]')
      const counter = { v: 0 }
      gsap.set(head, { autoAlpha: 0, y: 34 })
      gsap.set(hstars, { scale: 0, rotate: -50, transformOrigin: '50% 50%' })
      if (num) num.textContent = '0.0'
      ScrollTrigger.create({
        trigger: el.querySelector('header'), start: 'top 85%', once: true,
        onEnter: () => {
          gsap.to(head, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' })
          gsap.to(counter, { v: 4.9, duration: 1.8, ease: 'power2.out', onUpdate: () => { if (num) num.textContent = counter.v.toFixed(1) } })
          gsap.to(hstars, { scale: 1, rotate: 0, duration: 0.5, stagger: 0.12, delay: 0.5, ease: 'back.out(3)' })
        },
      })

      // each letter unrolls, its double rule is drawn, stars stamp, then the wax seal is pressed on
      const cards = gsap.utils.toArray<HTMLElement>('[data-letter]', el)
      cards.forEach((c, i) => {
        gsap.set(c, { autoAlpha: 0, y: 56, rotate: i % 2 ? 1.4 : -1.4, clipPath: 'inset(0 0 100% 0)' })
        gsap.set(c.querySelectorAll('[data-rule="t"],[data-rule="b"]'), { scaleX: 0 })
        gsap.set(c.querySelectorAll('[data-rule="l"],[data-rule="r"]'), { scaleY: 0 })
        gsap.set(c.querySelectorAll('[data-star]'), { scale: 0, rotate: -40 })
        gsap.set(c.querySelector('[data-seal]'), { autoAlpha: 0, scale: 2, rotate: -34 })
      })
      ScrollTrigger.batch(cards, {
        start: 'top 90%', once: true,
        onEnter: (batch) => batch.forEach((c, k) => {
          const tl = gsap.timeline({ delay: k * 0.16, onComplete: () => { gsap.set(c, { clearProps: 'transform,clipPath,rotate,y' }) } })
          tl.to(c, { autoAlpha: 1, y: 0, rotate: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.15, ease: 'power3.out' })
            .to(c.querySelectorAll('[data-rule]'), { scaleX: 1, scaleY: 1, duration: 0.8, stagger: 0.14, ease: 'power2.inOut' }, 0.45)
            .to(c.querySelectorAll('[data-star]'), { scale: 1, rotate: 0, duration: 0.42, stagger: 0.08, ease: 'back.out(3)' }, 0.8)
            .to(c.querySelector('[data-seal]'), { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.6, ease: 'back.out(2.4)' }, '>-0.15')
        }),
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="notes" aria-labelledby="notes-title" className="on-dark relative overflow-hidden bg-navy-2 py-24 text-bone md:py-36">
      <div className="wrap relative">
        <header className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p data-head className="label text-red-lit">04 / Notes</p>
            <h2 data-head id="notes-title" className="h-display mt-5">From the <span className="text-red-lit">fitting room.</span></h2>
            <p data-head className="mt-5 max-w-[44ch] text-mist">Words from people who have stood in front of our mirrors.</p>
          </div>
          <div data-head className="text-left lg:text-right">
            <p className="font-display text-7xl font-medium leading-none text-tape"><span data-count className="tabular-nums">4.9</span><span className="text-3xl text-mist">/5</span></p>
            <div className="mt-2 flex lg:justify-end"><Stars n={5} hero /></div>
            <p className="label mt-2 text-mist">From 27 reviews</p>
          </div>
        </header>

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2">
          {reviews.map((r, i) => <Letter key={r.name} r={r} i={i} featured={!!r.long} />)}
        </div>
      </div>
    </section>
  )
}
