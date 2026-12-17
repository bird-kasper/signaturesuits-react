import { ArrowRight } from 'lucide-react'
import { Lockup } from './Lockup'
import { scrollToId } from '@/lib/motion'
import { waLink } from '@/lib/whatsapp'
import { WhatsappIcon } from './icons'

const lines = ['The right suit', 'changes how', 'you walk in.']

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink">
      {/* stage light and floor */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'radial-gradient(70% 60% at 70% 30%, rgba(211,173,106,.16), transparent 65%), radial-gradient(50% 50% at 10% 90%, rgba(58,13,20,.55), transparent 70%)' }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 opacity-[.07]" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #f2ebdd 0 1px, transparent 1px 64px), repeating-linear-gradient(0deg, #f2ebdd 0 1px, transparent 1px 64px)', WebkitMaskImage: 'linear-gradient(to top, #000, transparent)', maskImage: 'linear-gradient(to top, #000, transparent)' }} />

      <div className="wrap grid min-h-[100svh] grid-rows-[auto_1fr_auto] gap-6 pb-6 pt-24">
        {/* masthead lockup: the intro lands here */}
        <div className="flex items-center justify-between">
          <Lockup />
          <p data-hero-bit data-intro-hide className="mono hidden text-chalk md:block">Bulawayo, Zimbabwe</p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p data-hero-bit data-intro-hide className="mono mb-6 text-gold">Tailoring and ready-to-wear, crafted in Turkey</p>
            <h1 id="hero-title" className="font-display text-[clamp(2.6rem,6vw,5.6rem)] font-light leading-[0.95] tracking-[-0.03em]">
              {lines.map((l, i) => (
                <span key={l} className="-mb-[0.1em] block overflow-hidden pb-[0.18em]">
                  <span data-hero-bit data-intro-hide className={`block ${i === 1 ? 'italic text-gold' : ''}`}>{l}</span>
                </span>
              ))}
            </h1>
            <p data-hero-bit data-intro-hide className="mt-6 max-w-[52ch] text-lg leading-relaxed text-cream/80">
              High-quality suits for grooms, brides, tuxedo nights, 3-piece occasions and lady suits, plus shoes and finishing pieces. Custom-fit or ready-to-wear, for men, women and kids.
            </p>
            <div data-hero-bit data-intro-hide className="mt-7 flex flex-wrap gap-3">
              <a href={waLink("I'd like to book a fitting.")} className="btn-gold"><WhatsappIcon className="size-5" />Book on WhatsApp</a>
              <a href="#rack" onClick={(e) => { e.preventDefault(); scrollToId('rack') }} className="btn-line">Browse the rack<ArrowRight className="size-4" /></a>
            </div>
          </div>

          {/* arched portrait with fitting-room callouts */}
          <figure data-hero-bit data-intro-hide className="relative mx-auto w-full max-w-[400px] justify-self-center lg:justify-self-end">
            <div className="reg relative overflow-hidden rounded-t-[999px] rounded-b-md border border-dashed border-gold/50 p-2">
              <div className="overflow-hidden rounded-t-[999px] rounded-b-sm">
                <img src="/img/snowy.webp" width={960} height={1200} alt="Sipho Snowy Ncube, Signature Suits brand ambassador, in a navy three-piece suit with a red tie and silver lapel chain" className="aspect-[4/5] w-full object-cover" fetchPriority="high" />
              </div>
              <span aria-hidden className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gold/80 shadow-[0_0_12px_2px_rgba(211,173,106,.6)] motion-safe:animate-[scan_5.5s_ease-in-out_infinite]" />
            </div>
            <ul aria-label="Details of the look" className="mono pointer-events-none absolute inset-0 hidden text-cream md:block">
              <li className="absolute left-[-14%] top-[42%] flex items-center gap-2"><span>Peak lapel</span><i className="h-px w-10 bg-gold" /></li>
              <li className="absolute right-[-12%] top-[50%] flex flex-row-reverse items-center gap-2"><span>Lapel chain</span><i className="h-px w-10 bg-gold" /></li>
              <li className="absolute left-[-10%] top-[66%] flex items-center gap-2"><span>Waistcoat</span><i className="h-px w-10 bg-gold" /></li>
            </ul>
            <figcaption className="mono mt-4 text-chalk">Sipho “Snowy” Ncube · brand ambassador</figcaption>
          </figure>
        </div>

        {/* measure strip */}
        <dl data-hero-bit data-intro-hide className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-dashed border-cream/25 pt-6 md:grid-cols-4">
          {[['Rating', '4.9 / 5'], ['Reviews', '27'], ['Made in', 'Turkey'], ['Fit for the day', 'George Square Mall']].map(([k, v]) => (
            <div key={k}>
              <dt className="mono text-chalk">{k}</dt>
              <dd className="mt-1 font-display text-2xl">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <style>{`@keyframes scan{0%{top:2%}50%{top:96%}100%{top:2%}}`}</style>
    </section>
  )
}
