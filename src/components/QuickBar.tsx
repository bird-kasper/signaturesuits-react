import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { site } from '@/data/content'
import { waLink } from '@/lib/whatsapp'
import { WhatsappIcon } from './icons'

/** Phones only: WhatsApp and Call stay one tap away. Steps aside while the lookbook has its own action. */
export function QuickBar() {
  const [hide, setHide] = useState(false)
  useEffect(() => {
    const el = document.getElementById('lookbook')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div data-intro-hide aria-label="Quick contact" role="group" className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-ink/10 bg-paper/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-[transform,opacity] duration-300 md:hidden ${hide ? 'translate-y-full' : ''}`}>
      <a href={waLink("I'd like to enquire about a suit.")} target="_blank" rel="noopener noreferrer" className="btn !min-h-11 flex-1"><WhatsappIcon className="size-5" />WhatsApp</a>
      <a href={`tel:${site.phoneIntl}`} className="btn-line !min-h-11 flex-1"><Phone className="size-4" />Call</a>
    </div>
  )
}
