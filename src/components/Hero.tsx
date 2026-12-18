import { ArrowRight } from 'lucide-react'
import { Lockup } from './Lockup'
import { scrollToId } from '@/lib/motion'
import { waLink } from '@/lib/whatsapp'
import { WhatsappIcon } from './icons'
import { asset } from '@/lib/asset'

const facts: [string, string][] = [['Rating', '4.9 / 5'], ['Reviews', '27'], ['Made in', 'Turkey'], ['Find us', 'George Square Mall']]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="paper-grid relative isolate overflow-hidden bg-paper">
      {/* the navy cloth panel the portrait hangs on */}
      <div aria-hidden data-hero-panel data-intro-hide className="absolute inset-y-0 right-0 -z-10 hidden w-[42%] bg-navy lg:block">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(70% 55% at 50% 38%, rgba(169,180,204,.22), transparent 70%)' }} />
        <div className="ticks absolute inset-y-0 left-0 w-[14px] text-bone/35" style={{ backgroundImage: 'linear-gradient(0deg, currentColor 1px, transparent 1px), linear-gradient(0deg, currentColor 1.5px, transparent 1.5px)', backgroundSize: '7px 8px, 14px 40px', backgroundRepeat: 'repeat-y', backgroundPosition: 'left top' }} />
      </div>

      <div className="wrap grid min-h-[100svh] grid-rows-[auto_1fr_auto] gap-6 pb-7 pt-24">
        <div className="flex items-center justify-between lg:w-[54%]">
          <Lockup />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-8">
          <div className="max-w-[40rem]">
            <p data-hero-bit data-intro-hide className="label mb-6 text-red">Tailoring and ready-to-wear, crafted in Turkey</p>
            <h1 id="hero-title" className="text-[clamp(2.9rem,6.3vw,6rem)] leading-[0.94] tracking-[-0.03em]">
              {['The right suit', 'changes how'].map((l) => (
                <span key={l} className="block overflow-hidden pb-[0.1em]"><span data-hero-bit data-intro-hide className="block">{l}</span></span>
              ))}
              <span className="block overflow-hidden pb-[0.14em]"><span data-hero-bit data-intro-hide className="block text-red">you walk in.</span></span>
            </h1>
            <p data-hero-bit data-intro-hide className="mt-6 max-w-[50ch] text-lg leading-relaxed text-ink-soft">
              High-quality suits for grooms, brides, tuxedo nights, 3-piece occasions and lady suits, plus shoes and finishing pieces. Custom-fit or ready-to-wear, for men, women and kids.
            </p>
            <div data-hero-bit data-intro-hide className="mt-8 flex flex-wrap gap-3">
              <a href={waLink("I'd like to book a fitting.")} target="_blank" rel="noopener noreferrer" className="btn"><WhatsappIcon className="size-5" />Book on WhatsApp</a>
              <a href="#rack" onClick={(e) => { e.preventDefault(); scrollToId('rack') }} className="btn-line">Browse the rack<ArrowRight className="size-4" /></a>
            </div>
          </div>

          {/* the ambassador, framed like a print, with a swing tag */}
          <div data-hero-bit data-intro-hide className="max-lg:-mx-5 max-lg:bg-navy max-lg:px-5 max-lg:pb-14 max-lg:pt-12 md:max-lg:-mx-10 md:max-lg:px-10">
          <figure className="relative mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0 xl:max-w-[420px]">
            <div className="bg-bone p-2.5 shadow-[0_40px_70px_-28px_rgba(0,0,0,.65)]">
              <img
                src={asset('img/snowy-960.webp')}
                srcSet={`${asset('img/snowy-560.webp')} 560w, ${asset('img/snowy-960.webp')} 960w`}
                sizes="(min-width:1024px) 420px, 80vw"
                width={960} height={1200}
                alt="Sipho Snowy Ncube, Signature Suits brand ambassador, in a navy three-piece suit with a red tie and silver lapel chain"
                className="aspect-[4/5] w-full object-cover object-top"
                fetchPriority="high"
              />
            </div>
            <figcaption className="absolute -bottom-5 -left-3 w-[244px] rotate-[-4deg] bg-tape px-4 pb-3 pt-5 text-ink shadow-[0_14px_26px_-14px_rgba(0,0,0,.7)] md:-left-12" style={{ clipPath: 'polygon(0 0, 88% 0, 100% 16%, 100% 100%, 0 100%)' }}>
              <span aria-hidden className="absolute left-3 top-2 size-2.5 rounded-full bg-night/80" />
              <span className="label block text-ink-soft">Brand ambassador</span>
              <span className="mt-0.5 block font-display text-xl font-semibold leading-tight">Sipho “Snowy” Ncube</span>
            </figcaption>
          </figure>
          </div>
        </div>

        {/* measure strip, set on a tape */}
        <div data-hero-bit data-intro-hide className="lg:w-[54%]">
          <div aria-hidden className="ticks h-[14px] text-ink/55" />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 md:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="label text-ink-soft">{k}</dt>
                <dd className="mt-0.5 font-display text-[1.45rem] font-medium leading-tight">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
