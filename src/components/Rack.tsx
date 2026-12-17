import { ArrowUpRight } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { rack, site } from '@/data/content'
import { Reveal } from './Reveal'
import { WhatsappIcon } from './icons'

export function Rack() {
  return (
    <section id="rack" aria-labelledby="rack-title" className="on-paper bg-paper py-24 text-[#17130f] md:py-36">
      <Reveal className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p data-r className="mono text-gold-deep">01 · The Rack</p>
          <h2 data-r id="rack-title" className="mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-light">Everything you need to be <em className="text-gold-deep">dressed.</em></h2>
          <p data-r className="mt-6 max-w-[44ch] text-[#5e544a]">Open a line to read what it covers, then send us a message for a quote. Prices shown are a starting guide. Message us for the full catalogue.</p>
          <a data-r href={site.catalogue} className="btn-line mt-8 !border-[#17130f]/50"><WhatsappIcon className="size-4" />View the catalogue</a>
        </header>
        <div data-r>
          <Accordion type="single" collapsible defaultValue="r-0" className="border-t border-dashed border-[#17130f]/35">
            {rack.map((r, i) => (
              <AccordionItem key={r.n} value={`r-${i}`} className="border-b border-dashed border-[#17130f]/35">
                <AccordionTrigger className="group items-baseline gap-5 py-6 text-left hover:no-underline [&>svg]:text-gold-deep">
                  <span className="flex items-baseline gap-5">
                    <span className="mono text-gold-deep">{r.n}</span>
                    <span className="font-display text-2xl md:text-4xl">{r.title}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-7 pl-0 md:pl-12">
                  <p className="max-w-[56ch] text-base leading-relaxed text-[#3d352c]">{r.body}</p>
                  {r.feature && <p className="mono mt-4 inline-block rounded-full border border-dashed border-gold-deep/60 px-3 py-1 text-gold-deep">{r.feature}</p>}
                  <div className="mt-5"><a href={r.href} className="inline-flex items-center gap-1.5 font-medium underline decoration-dashed underline-offset-4 hover:text-gold-deep">Ask for a quote<ArrowUpRight className="size-4" /></a></div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Reveal>
    </section>
  )
}
