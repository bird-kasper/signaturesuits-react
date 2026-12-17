import { useState } from 'react'
import { Star } from 'lucide-react'
import { reviews } from '@/data/content'
import { Reveal } from './Reveal'

function Stars({ n, dark = false }: { n: number; dark?: boolean }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden className={`size-4 ${i < n ? (dark ? 'fill-red text-red' : 'fill-red-lit text-red-lit') : dark ? 'text-ink/20' : 'text-bone/25'}`} />)}
    </span>
  )
}

export function Notes() {
  const [open, setOpen] = useState<Record<string, boolean>>({})
  return (
    <section id="notes" aria-labelledby="notes-title" className="on-dark relative overflow-hidden bg-navy-2 py-24 text-bone md:py-36">
      <Reveal className="wrap relative">
        <header className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p data-r className="label text-red-lit">04 / Notes</p>
            <h2 data-r id="notes-title" className="h-display mt-5">From the <span className="text-red-lit">fitting room.</span></h2>
            <p data-r className="mt-5 max-w-[44ch] text-mist">Words from people who have stood in front of our mirrors.</p>
          </div>
          <div data-r className="text-left lg:text-right">
            <p className="font-display text-7xl font-medium leading-none text-tape">4.9<span className="text-3xl text-mist">/5</span></p>
            <div className="mt-2 flex lg:justify-end"><Stars n={5} /></div>
            <p className="label mt-2 text-mist">From 27 reviews</p>
          </div>
        </header>

        <div className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {reviews.map((r) => {
            const long = !!r.long
            const expanded = open[r.name]
            return (
              <article data-r key={r.name} className="break-inside-avoid bg-bone p-7 text-ink shadow-[0_26px_50px_-30px_rgba(0,0,0,.8)]">
                <Stars n={r.stars} dark />
                <blockquote className="mt-4 space-y-3 leading-relaxed text-ink">
                  {(long && !expanded ? r.body.slice(0, 1) : r.body).map((p, i) => <p key={i}>{p}</p>)}
                </blockquote>
                {long && (
                  <button type="button" aria-expanded={!!expanded} onClick={() => setOpen((o) => ({ ...o, [r.name]: !o[r.name] }))} className="label mt-4 font-semibold text-red underline decoration-2 underline-offset-4 hover:text-ink">
                    {expanded ? 'Show less' : 'Read the full note'}
                  </button>
                )}
                <footer className="mt-6 flex items-center gap-3 border-t border-ink/15 pt-4">
                  <span aria-hidden className="inline-flex size-10 items-center justify-center rounded-full bg-navy font-display text-lg text-bone">{r.name[0]}</span>
                  <div><p className="font-medium">{r.name}</p><p className="label text-ink-soft">{r.stars} stars</p></div>
                </footer>
              </article>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
