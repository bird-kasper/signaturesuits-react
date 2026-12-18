import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { gsap, scrollToId } from '@/lib/motion'
import { nav, site } from '@/data/content'
import { waLink } from '@/lib/whatsapp'
import { WhatsappIcon } from './icons'
import { asset } from '@/lib/asset'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const sheet = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > window.innerHeight * 0.7)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])

  useEffect(() => {
    const el = sheet.current
    if (!el || !open) return
    gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power3.inOut' })
    gsap.fromTo(el.querySelectorAll('[data-m]'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, delay: 0.25, ease: 'power3.out' })
  }, [open])

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 350 : 0) }

  return (
    <>
      <header data-nav className="fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between md:h-[70px]">
          <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId('top') }} aria-label="Signature Suits, back to top"
            className={`flex items-center gap-3 transition-opacity duration-500 ${solid ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
            <img src={asset('img/logo.webp')} alt="" width={36} height={34} className="h-9 w-auto" />
            <span className="font-display text-xl font-semibold italic">Signature Suits</span>
          </a>
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-8 lg:flex">
            {nav.slice(0, 5).map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id) }} className="group relative py-2 text-[0.95rem] font-medium">
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <a href={waLink("I'd like to book a fitting.")} target="_blank" rel="noopener noreferrer" className="btn !min-h-10 !px-5 text-sm"><WhatsappIcon className="size-4" />Book a fitting</a>
          </nav>
          <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}
            className="ml-auto inline-flex size-11 items-center justify-center rounded-full border border-ink/30 lg:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {/* the tape: a ruler along the bottom edge, a red marker shows how far down the page you are */}
        <div aria-hidden className="relative h-[10px] text-ink/45">
          <div className="ticks absolute inset-0" />
          <div ref={bar} className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-red" style={{ transform: 'scaleX(0)' }} />
        </div>
      </header>

      {open && (
        <div ref={sheet} className="on-dark fixed inset-0 z-40 flex flex-col justify-between bg-navy px-6 pb-10 pt-24 text-bone lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <ul>
            {nav.map((l) => (
              <li key={l.id} data-m>
                <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id) }} className="flex items-baseline gap-4 border-b border-bone/20 py-4 font-display text-4xl">
                  <span className="label text-red-lit">{l.n}</span>{l.label}
                </a>
              </li>
            ))}
          </ul>
          <div data-m className="space-y-3">
            <a href={waLink("I'd like to book a fitting.")} target="_blank" rel="noopener noreferrer" className="btn btn-red w-full"><WhatsappIcon className="size-5" />Book on WhatsApp</a>
            <a href={`tel:${site.phoneIntl}`} className="btn-line w-full">{site.phoneDisplay}</a>
          </div>
        </div>
      )}
    </>
  )
}
