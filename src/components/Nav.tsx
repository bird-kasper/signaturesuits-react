import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { gsap } from '@/lib/motion'
import { nav, site } from '@/data/content'
import { scrollToId } from '@/lib/motion'
import { waLink } from '@/lib/whatsapp'
import { WhatsappIcon } from './icons'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.7)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const el = sheet.current
    if (!el) return
    if (open) {
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power3.inOut' })
      gsap.fromTo(el.querySelectorAll('[data-m]'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, delay: 0.25, ease: 'power3.out' })
    }
  }, [open])

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 350 : 0) }

  return (
    <>
      <header data-nav className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? 'bg-ink/85 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="wrap flex h-16 items-center justify-between md:h-[72px]">
          <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId('top') }} aria-label="Signature Suits, back to top"
            className={`flex items-center gap-3 transition-opacity duration-500 ${solid ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
            <img src="/img/logo.webp" alt="" width={36} height={34} className="h-8 w-auto" />
            <span className="font-display text-lg italic font-semibold">Signature Suits</span>
          </a>
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-8 lg:flex">
            {nav.slice(0, 5).map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id) }} className="group relative py-2 text-sm text-cream/85 transition-colors hover:text-gold">
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-0 border-b border-dashed border-gold opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
            <a href={waLink("I'd like to book a fitting.")} className="btn-gold !min-h-10 !px-4 text-sm"><WhatsappIcon className="size-4" />WhatsApp</a>
          </nav>
          <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}
            className="ml-auto inline-flex size-11 items-center justify-center rounded-full border border-dashed border-cream/40 lg:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {open && (
        <div ref={sheet} className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-24 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <ul className="space-y-1">
            {nav.map((l) => (
              <li key={l.id} data-m>
                <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id) }} className="flex items-baseline gap-4 border-b border-dashed border-cream/20 py-4 font-display text-4xl">
                  <span className="mono text-gold">{l.n}</span>{l.label}
                </a>
              </li>
            ))}
          </ul>
          <div data-m className="space-y-3">
            <a href={waLink("I'd like to book a fitting.")} className="btn-gold w-full"><WhatsappIcon className="size-5" />Book on WhatsApp</a>
            <a href={`tel:${site.phoneIntl}`} className="btn-line w-full">{site.phoneDisplay}</a>
          </div>
        </div>
      )}
    </>
  )
}
