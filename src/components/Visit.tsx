import { useState, type FormEvent } from 'react'
import { MapPin, Clock, Phone, Mail } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { site, services } from '@/data/content'
import { waLink } from '@/lib/whatsapp'
import { Reveal } from './Reveal'
import { WhatsappIcon, InstagramIcon, FacebookIcon, TiktokIcon, PinterestIcon, LinktreeIcon } from './icons'

const field = 'mt-1.5 w-full rounded-none border-0 border-b-2 border-ink/35 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-ink-soft/70 focus-visible:border-red focus-visible:outline-none focus-visible:ring-0 aria-[invalid=true]:border-red'

export function Visit() {
  const [errors, setErrors] = useState<Record<string, string>>({})

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const g = (k: string) => String(d.get(k) ?? '').trim()
    const err: Record<string, string> = {}
    if (!g('name')) err.name = 'Please enter your name.'
    if (!g('phone')) err.phone = 'Please enter a phone number.'
    if (!g('service')) err.service = 'Please choose a service.'
    setErrors(err)
    if (Object.keys(err).length) return
    const lines = [`I'd like to book a fitting.`, `Name: ${g('name')}`, `Phone: ${g('phone')}`, `Service: ${g('service')}`]
    if (g('date')) lines.push(`Preferred date: ${g('date')}`)
    if (g('time')) lines.push(`Preferred time: ${g('time')}`)
    if (g('message')) lines.push(`Message: ${g('message')}`)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <>
      <section id="visit" aria-labelledby="visit-title" className="paper-grid bg-paper py-24 md:py-36">
        <Reveal className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <p data-r className="label text-red">05 / Visit</p>
            <h2 data-r id="visit-title" className="h-display mt-5">Find us in the <span className="text-red">City of Kings.</span></h2>
            <p data-r className="mt-5 max-w-[44ch] text-ink-soft">First floor, above the mall. Look for the shop opposite Watering Hole.</p>
            <div data-r className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="label flex items-center gap-2 text-red"><MapPin className="size-4" />Address</p>
                <address className="mt-3 not-italic leading-relaxed"><strong className="font-medium">Signature Suits</strong>{site.address.map((l) => <span key={l} className="block">{l}</span>)}<span className="mt-2 block text-ink-soft">{site.landmark}.</span></address>
              </div>
              <div>
                <p className="label flex items-center gap-2 text-red"><Clock className="size-4" />Opening hours</p>
                <dl className="mt-3 space-y-2">{site.hours.map((h) => <div key={h.days}><dt className="font-semibold">{h.days}</dt><dd className="text-ink-soft">{h.time}</dd></div>)}</dl>
              </div>
            </div>
          </div>

          <form data-r onSubmit={submit} noValidate className="relative bg-bone p-6 shadow-[0_34px_60px_-34px_rgba(16,26,46,.55)] md:p-9" aria-labelledby="slip-title">
            <div className="flex items-baseline justify-between border-b-2 border-ink pb-4">
              <h3 id="slip-title" className="font-display text-3xl font-semibold italic">Fitting slip</h3>
              <span className="label text-ink-soft">By appointment</span>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><Label htmlFor="f-name" className="label text-ink-soft">Full name</Label><Input id="f-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} className={field} />{errors.name && <p id="e-name" role="alert" className="mt-1 text-sm text-red">{errors.name}</p>}</div>
              <div><Label htmlFor="f-phone" className="label text-ink-soft">Phone number</Label><Input id="f-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} className={field} />{errors.phone && <p id="e-phone" role="alert" className="mt-1 text-sm text-red">{errors.phone}</p>}</div>
              <div className="sm:col-span-2"><Label htmlFor="f-service" className="label text-ink-soft">Service</Label>
                <select id="f-service" name="service" defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? 'e-service' : undefined} className={field}><option value="" disabled>Choose one</option>{services.map((s) => <option key={s}>{s}</option>)}</select>
                {errors.service && <p id="e-service" role="alert" className="mt-1 text-sm text-red">{errors.service}</p>}</div>
              <div><Label htmlFor="f-date" className="label text-ink-soft">Preferred date</Label><Input id="f-date" name="date" type="date" className={field} /></div>
              <div><Label htmlFor="f-time" className="label text-ink-soft">Preferred time</Label><Input id="f-time" name="time" type="time" className={field} /></div>
              <div className="sm:col-span-2"><Label htmlFor="f-msg" className="label text-ink-soft">Message (optional)</Label><textarea id="f-msg" name="message" rows={3} className={field} /></div>
            </div>
            <button type="submit" className="btn mt-8 w-full"><WhatsappIcon className="size-5" />Send enquiry on WhatsApp</button>
            <p className="label mt-3 text-ink-soft">This opens WhatsApp with your details filled in. Nothing is sent until you press send there.</p>
          </form>
        </Reveal>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="on-dark relative bg-red py-24 text-bone md:py-32">
        <Reveal className="wrap">
          <p data-r className="label text-bone/90">06 / Contact</p>
          <h2 data-r id="contact-title" className="h-display mt-5">Talk to us.</h2>
          <p data-r className="mt-5 max-w-[44ch] text-bone/90">Call, message or visit the shop, whichever is easiest for you.</p>
          <ul data-r className="mt-12 grid border-t border-bone/40 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { k: 'Phone', v: site.phoneDisplay, href: `tel:${site.phoneIntl}`, I: Phone },
              { k: 'WhatsApp', v: site.whatsappDisplay, href: waLink("I'd like to enquire about a suit."), I: WhatsappIcon },
              { k: 'Email', v: site.email, href: `mailto:${site.email}`, I: Mail },
              { k: 'Instagram', v: '@signaturesuitszw', href: site.socials.instagram, I: InstagramIcon },
              { k: 'Facebook', v: 'Signature Suits', href: site.socials.facebook, I: FacebookIcon },
              { k: 'TikTok', v: '@signature.suitts', href: site.socials.tiktok, I: TiktokIcon },
              { k: 'Pinterest', v: 'Signature Suits', href: site.socials.pinterest, I: PinterestIcon },
              { k: 'All links', v: 'linktr.ee/signaturesuits', href: site.linktree, I: LinktreeIcon },
              { k: 'WhatsApp group', v: 'Join the group', href: site.catalogue, I: WhatsappIcon },
            ].map(({ k, v, href, I }) => (
              <li key={k} className="border-b border-bone/40 sm:odd:border-r sm:odd:pr-6 lg:border-r lg:pr-6 lg:[&:nth-child(3n)]:border-r-0">
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-4 py-6 transition-transform duration-300 hover:translate-x-1">
                  <I className="size-6 shrink-0 text-bone" />
                  <span><span className="label block text-bone/85">{k}</span><span className="break-all font-display text-xl font-medium underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-bone md:text-2xl">{v}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  )
}
