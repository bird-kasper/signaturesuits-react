import { ArrowUpRight } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { rack } from '@/data/content'
import { waLink } from '@/lib/whatsapp'
import { Reveal } from './Reveal'
import { WhatsappIcon } from './icons'

export function Rack() {
  return (
    <section id="rack" aria-labelledby="rack-title" className="on-dark relative bg-navy py-24 text-bone md:py-36">
      <Reveal className="wrap grid gap-14 lg:grid-cols-[0.78fr_1.22fr]">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p data-r className="label text-red-lit">01 / The Rack</p>
          <h2 data-r id="rack-title" className="h-display mt-5">Everything you need to be <span className="text-red-lit">dressed.</span></h2>
          <p data-r className="mt-6 max-w-[42ch] text-mist">Open a line to read what it covers, then send us a message for a quote. Prices shown are a starting guide. Message us for the full catalogue.</p>
          <a data-r href={waLink('please send me your catalogue.')} target="_blank" rel="noopener noreferrer" className="btn-line mt-8"><WhatsappIcon className="size-4" />View the catalogue</a>
        </header>
        <div data-r>
          <Accordion type="single" collapsible defaultValue="r-0" className="border-t border-bone/25">
            {rack.map((r, i) => (
              <AccordionItem key={r.n} value={`r-${i}`} className="border-b border-bone/25">
                <AccordionTrigger className="group items-baseline gap-5 py-6 text-left hover:no-underline [&>svg]:text-red-lit">
                  <span className="flex items-baseline gap-5">
                    <span className="label w-6 text-tape">{r.n}</span>
                    <span className="font-display text-[1.7rem] font-medium transition-colors group-hover:text-tape md:text-4xl">{r.title}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-7 pl-0 md:pl-11">
                  <p className="max-w-[56ch] text-base leading-relaxed text-mist">{r.body}</p>
                  {r.feature && <p className="label mt-4 inline-block rounded-full bg-tape px-3.5 py-1.5 text-ink">{r.feature}</p>}
                  <div className="mt-5"><a href={r.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold underline decoration-red-lit decoration-2 underline-offset-[6px] transition-colors hover:text-red-lit">Ask for a quote<ArrowUpRight className="size-4" /></a></div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Reveal>
    </section>
  )
}
