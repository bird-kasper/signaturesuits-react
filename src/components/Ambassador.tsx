import { waLink } from '@/lib/whatsapp'
import { ambassador } from '@/data/content'
import { WhatsappIcon } from './icons'
import { Reveal } from './Reveal'

export function Ambassador() {
  return (
    <section aria-labelledby="amb-title" className="paper-grid relative overflow-hidden bg-paper-2 py-24 md:py-36">
      <Reveal className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <figure data-r className="relative">
          <div className="bg-bone p-2.5 shadow-[0_40px_70px_-34px_rgba(16,26,46,.55)] md:p-3.5">
            <img
              src={ambassador.src} srcSet={ambassador.srcSet} sizes="(min-width:1024px) 600px, 92vw"
              width={888} height={772} alt={ambassador.alt} loading="lazy"
              className="aspect-[888/772] w-full object-cover"
            />
          </div>
          {/* the pieces he is wearing, written the way a pattern is annotated */}
          <ul aria-label="What he is wearing" className="label mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-ink-soft">
            {ambassador.pieces.map((p, i) => (<li key={p} className="flex items-center gap-2"><span className="text-red">{String(i + 1).padStart(2, '0')}</span>{p}</li>))}
          </ul>
        </figure>
        <div>
          <p data-r className="label text-red">Brand ambassador</p>
          <h2 data-r id="amb-title" className="h-display mt-5">Dressed by <span className="text-red">Sipho Snowy.</span></h2>
          <p data-r className="mt-7 max-w-[50ch] text-lg leading-relaxed text-ink">Bulawayo gospel artist Sipho “Snowy” Ncube represents Signature Suits. A local voice with a sharp, considered look. His style carries the same care and confidence we bring to every fitting.</p>
          <p data-r className="mt-4 max-w-[50ch] leading-relaxed text-ink-soft">When he steps out, he wears Signature Suits. Message us to ask about the pieces he wears or to book your own fitting.</p>
          <a data-r href={waLink("I'd like to ask about the Sipho Snowy look.")} target="_blank" rel="noopener noreferrer" className="btn mt-9"><WhatsappIcon className="size-5" />Ask about the look</a>
        </div>
      </Reveal>
    </section>
  )
}
