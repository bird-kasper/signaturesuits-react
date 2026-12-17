import { useState, type FormEvent } from 'react'
import { MapPin, Clock, Phone, Mail } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { site, services } from '@/data/content'
import { waLink } from '@/lib/whatsapp'
import { Reveal } from './Reveal'
import { WhatsappIcon, InstagramIcon, FacebookIcon, TiktokIcon, PinterestIcon, LinktreeIcon } from './icons'

const field = 'mt-2 w-full rounded-none border border-dashed border-[#17130f]/45 bg-paper px-4 py-3 text-base text-[#17130f] placeholder:text-[#5e544a]/70 focus-visible:border-solid focus-visible:border-gold-deep focus-visible:outline-none'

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
      <section id="visit" aria-labelledby="visit-title" className="on-paper bg-paper py-24 text-[#17130f] md:py-36">
        <Reveal className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <p data-r className="mono text-gold-deep">05 · Visit</p>
            <h2 data-r id="visit-title" className="mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-light">Find us in the <em className="text-gold-deep">City of Kings.</em></h2>
            <p data-r className="mt-5 max-w-[44ch] text-[#3d352c]">First floor, above the mall. Look for the shop opposite Watering Hole.</p>
            <div data-r className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mono flex items-center gap-2 text-gold-deep"><MapPin className="size-4" />Address</p>
                <address className="mt-3 not-italic leading-relaxed"><strong className="font-medium">Signature Suits</strong>{site.address.map((l) => <span key={l} className="block">{l}</span>)}<span className="mt-2 block text-[#5e544a]">{site.landmark}.</span></address>
              </div>
              <div>
                <p className="mono flex items-center gap-2 text-gold-deep"><Clock className="size-4" />Opening hours</p>
                <dl className="mt-3 space-y-2">{site.hours.map((h) => <div key={h.days}><dt className="font-medium">{h.days}</dt><dd className="text-[#3d352c]">{h.time}</dd></div>)}</dl>
              </div>
            </div>
          </div>

          <form data-r onSubmit={submit} noValidate className="reg border border-dashed border-[#17130f]/45 bg-paper-2 p-6 md:p-9" aria-labelledby="slip-title">
            <div className="flex items-baseline justify-between border-b border-dashed border-[#17130f]/35 pb-4">
              <h3 id="slip-title" className="font-display text-3xl italic">Fitting slip</h3>
              <span className="mono text-[#5e544a]">By appointment</span>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><Label htmlFor="f-name" className="mono text-[#5e544a]">Full name</Label><Input id="f-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} className={field} />{errors.name && <p id="e-name" role="alert" className="mt-1 text-sm text-[#a3342a]">{errors.name}</p>}</div>
              <div><Label htmlFor="f-phone" className="mono text-[#5e544a]">Phone number</Label><Input id="f-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} className={field} />{errors.phone && <p id="e-phone" role="alert" className="mt-1 text-sm text-[#a3342a]">{errors.phone}</p>}</div>
              <div className="sm:col-span-2"><Label htmlFor="f-service" className="mono text-[#5e544a]">Service</Label>
                <select id="f-service" name="service" defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? 'e-service' : undefined} className={field}><option value="" disabled>Choose one</option>{services.map((s) => <option key={s}>{s}</option>)}</select>
                {errors.service && <p id="e-service" role="alert" className="mt-1 text-sm text-[#a3342a]">{errors.service}</p>}</div>
              <div><Label htmlFor="f-date" className="mono text-[#5e544a]">Preferred date</Label><Input id="f-date" name="date" type="date" className={field} /></div>
              <div><Label htmlFor="f-time" className="mono text-[#5e544a]">Preferred time</Label><Input id="f-time" name="time" type="time" className={field} /></div>
              <div className="sm:col-span-2"><Label htmlFor="f-msg" className="mono text-[#5e544a]">Message (optional)</Label><textarea id="f-msg" name="message" rows={3} className={field} /></div>
            </div>
            <button type="submit" className="btn-gold mt-7 w-full !bg-[#17130f] !text-paper hover:!bg-[#3a0d14]"><WhatsappIcon className="size-5" />Send enquiry on WhatsApp</button>
            <p className="mono mt-3 text-[#5e544a]">This opens WhatsApp with your details filled in. Nothing is sent until you press send there.</p>
          </form>
        </Reveal>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="bg-ink py-24 md:py-32">
        <Reveal className="wrap">
          <p data-r className="mono text-gold">06 · Contact</p>
          <h2 data-r id="contact-title" className="mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-light">Talk to <em className="text-gold">us.</em></h2>
          <p data-r className="mt-5 max-w-[44ch] text-cream/75">Call, message or visit the shop, whichever is easiest for you.</p>
          <ul data-r className="mt-12 grid border-t border-dashed border-cream/30 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { k: 'Phone', v: site.phoneDisplay, href: `tel:${site.phoneIntl}`, I: Phone },
              { k: 'WhatsApp', v: site.whatsappDisplay, href: waLink('I have a question.'), I: WhatsappIcon },
              { k: 'Email', v: site.email, href: `mailto:${site.email}`, I: Mail },
              { k: 'Instagram', v: '@signaturesuitszw', href: site.socials.instagram, I: InstagramIcon },
              { k: 'Facebook', v: 'Signature Suits', href: site.socials.facebook, I: FacebookIcon },
              { k: 'TikTok', v: '@signature.suitts', href: site.socials.tiktok, I: TiktokIcon },
              { k: 'Pinterest', v: 'Signature Suits', href: site.socials.pinterest, I: PinterestIcon },
              { k: 'All links', v: 'linktr.ee/signaturesuits', href: site.linktree, I: LinktreeIcon },
              { k: 'WhatsApp group', v: 'Join the group', href: site.catalogue, I: WhatsappIcon },
            ].map(({ k, v, href, I }) => (
              <li key={k} className="border-b border-dashed border-cream/30 sm:odd:border-r sm:odd:pr-6 lg:border-r lg:pr-6 lg:[&:nth-child(3n)]:border-r-0">
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-4 py-6 transition-colors hover:text-gold">
                  <I className="size-6 shrink-0 text-gold" />
                  <span><span className="mono block text-chalk">{k}</span><span className="break-all font-display text-xl md:text-2xl">{v}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  )
}
