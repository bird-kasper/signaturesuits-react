import { useState } from 'react'
import { Star } from 'lucide-react'
import { reviews } from '@/data/content'
import { Reveal } from './Reveal'

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden className={`size-4 ${i < n ? 'fill-gold text-gold' : 'text-cream/25'}`} />)}
    </span>
  )
}

export function Notes() {
  const [open, setOpen] = useState<Record<string, boolean>>({})
  return (
    <section id="notes" aria-labelledby="notes-title" className="relative overflow-hidden bg-velvet py-24 md:py-36">
      <div aria-hidden className="absolute inset-0 opacity-50" style={{ background: 'radial-gradient(50% 60% at 10% 10%, rgba(211,173,106,.18), transparent 70%)' }} />
      <Reveal className="wrap relative">
        <header className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p data-r className="mono text-gold">04 · Notes</p>
            <h2 data-r id="notes-title" className="mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-light">From the <em className="text-gold">fitting room.</em></h2>
            <p data-r className="mt-5 max-w-[44ch] text-cream/75">Words from people who have stood in front of our mirrors.</p>
          </div>
          <div data-r className="text-left lg:text-right">
            <p className="font-display text-7xl leading-none text-gold">4.9<span className="text-3xl text-cream/60">/5</span></p>
            <div className="mt-2 flex lg:justify-end"><Stars n={5} /></div>
            <p className="mono mt-2 text-chalk">From 27 reviews</p>
          </div>
        </header>

        <div className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {reviews.map((r) => {
            const long = !!r.long
            const expanded = open[r.name]
            return (
              <article data-r key={r.name} className="reg break-inside-avoid border border-dashed border-cream/25 bg-ink/40 p-7 backdrop-blur-sm">
                <Stars n={r.stars} />
                <blockquote className="mt-4 space-y-3 leading-relaxed text-cream/90">
                  {(long && !expanded ? r.body.slice(0, 1) : r.body).map((p, i) => <p key={i}>{p}</p>)}
                </blockquote>
                {long && (
                  <button type="button" aria-expanded={!!expanded} onClick={() => setOpen((o) => ({ ...o, [r.name]: !o[r.name] }))} className="mono mt-4 text-gold underline decoration-dashed underline-offset-4 hover:text-gold-2">
                    {expanded ? 'Show less' : 'Read the full note'}
                  </button>
                )}
                <footer className="mt-6 flex items-center gap-3 border-t border-dashed border-cream/20 pt-4">
                  <span aria-hidden className="inline-flex size-10 items-center justify-center rounded-full border border-dashed border-gold/60 font-display text-lg text-gold">{r.name[0]}</span>
                  <div><p className="font-medium">{r.name}</p><p className="mono text-chalk">{r.stars} stars</p></div>
                </footer>
              </article>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
