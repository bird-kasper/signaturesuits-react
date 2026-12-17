import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reducedMotion } from '@/lib/motion'
import { waLink } from '@/lib/whatsapp'
import { WhatsappIcon } from './icons'
import { Reveal } from './Reveal'

export function Ambassador() {
  const img = useRef<HTMLImageElement>(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(img.current, { yPercent: -7, scale: 1.12 }, { yPercent: 7, scale: 1.12, ease: 'none', scrollTrigger: { trigger: img.current!.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    return () => ctx.revert()
  }, [])
  void ScrollTrigger
  return (
    <section aria-labelledby="amb-title" className="relative overflow-hidden bg-velvet py-24 md:py-36">
      <div aria-hidden className="absolute inset-0 opacity-40" style={{ background: 'radial-gradient(60% 70% at 85% 40%, rgba(211,173,106,.25), transparent 70%)' }} />
      <Reveal className="wrap relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reg order-2 lg:order-1">
          <div className="overflow-hidden rounded-sm border border-dashed border-gold/50 p-2">
            <div className="aspect-[4/5] overflow-hidden"><img ref={img} src="/img/banner.webp" alt="Sipho Snowy Ncube seated in a brown plaid jacket and tan trousers, holding a gold watch stand" loading="lazy" className="h-full w-full object-cover object-[78%_50%]" width={1600} height={606} /></div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p data-r className="mono text-gold">Brand ambassador</p>
          <h2 data-r id="amb-title" className="mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-light">Dressed by <em className="text-gold">Sipho Snowy.</em></h2>
          <p data-r className="mt-7 max-w-[52ch] text-lg leading-relaxed text-cream/85">Bulawayo gospel artist Sipho “Snowy” Ncube represents Signature Suits. A local voice with a sharp, considered look. His style carries the same care and confidence we bring to every fitting.</p>
          <p data-r className="mt-4 max-w-[52ch] leading-relaxed text-cream/70">When he steps out, he wears Signature Suits. Message us to ask about the pieces he wears or to book your own fitting.</p>
          <a data-r href={waLink("I'd like to ask about the look Sipho Snowy wears.")} className="btn-gold mt-9"><WhatsappIcon className="size-5" />Ask about the look</a>
        </div>
      </Reveal>
    </section>
  )
}
