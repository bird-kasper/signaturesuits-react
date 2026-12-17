import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { InstagramIcon, FacebookIcon, TiktokIcon, PinterestIcon, WhatsappIcon } from '@/components/icons'
import { nav, site } from '@/data/content'
import { scrollToId } from '@/lib/motion'
import { waLink } from '@/lib/whatsapp'

const socials = [
  { name: 'Instagram', href: site.socials.instagram, Icon: InstagramIcon },
  { name: 'Facebook', href: site.socials.facebook, Icon: FacebookIcon },
  { name: 'TikTok', href: site.socials.tiktok, Icon: TiktokIcon },
  { name: 'Pinterest', href: site.socials.pinterest, Icon: PinterestIcon },
  { name: 'WhatsApp', href: waLink('I have a question.'), Icon: WhatsappIcon },
]

/** Stacked circular footer: badge, links, social circles, one-field booking form, legal line. */
function StackedCircularFooter() {
  const [name, setName] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const who = name.trim()
    window.open(waLink(who ? `my name is ${who} and I'd like to book a fitting.` : "I'd like to book a fitting."), '_blank', 'noopener')
  }

  return (
    <footer className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center">
          <div className="mb-8 rounded-full border border-dashed border-primary/50 bg-primary/10 p-6 md:p-8">
            <img src="/img/logo.webp" alt="Signature Suits" width={96} height={92} className="h-20 w-auto md:h-24" loading="lazy" />
          </div>
          <p className="mb-8 text-center font-display text-2xl italic md:text-3xl">Your style, perfected.</p>
          <nav aria-label="Footer" className="mb-8 flex flex-wrap justify-center gap-x-7 gap-y-3">
            {nav.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }} className="text-sm hover:text-primary">{l.label}</a>
            ))}
          </nav>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {socials.map(({ name: n, href, Icon }) => (
              <Button key={n} asChild variant="outline" size="icon" className="rounded-full border-dashed bg-transparent hover:bg-primary hover:text-primary-foreground">
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={n}><Icon className="size-4" /></a>
              </Button>
            ))}
          </div>
          <div className="mb-8 w-full max-w-md">
            <form className="flex gap-2" onSubmit={onSubmit}>
              <div className="flex-grow">
                <Label htmlFor="footer-name" className="sr-only">Your name</Label>
                <Input id="footer-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" className="h-10 rounded-full border-dashed bg-transparent px-5" />
              </div>
              <Button type="submit" className="h-10 rounded-full px-5">Book a fitting</Button>
            </form>
            <p className="mono mt-2 text-center text-muted-foreground">Opens WhatsApp. Nothing is sent until you press send there.</p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-muted-foreground">© 2026 Signature Suits. All rights reserved.</p>
            <img src="/img/built-by.webp" alt="Built by Zela" width={150} height={50} loading="lazy" className="h-9 w-auto opacity-80" />
          </div>
        </div>
      </div>
    </footer>
  )
}

export { StackedCircularFooter }
