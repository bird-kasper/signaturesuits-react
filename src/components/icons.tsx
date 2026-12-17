import { siInstagram, siFacebook, siTiktok, siPinterest, siWhatsapp, siLinktree } from 'simple-icons'
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const make = (path: string) =>
  function Icon(props: P) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
        <path d={path} />
      </svg>
    )
  }

export const InstagramIcon = make(siInstagram.path)
export const FacebookIcon = make(siFacebook.path)
export const TiktokIcon = make(siTiktok.path)
export const PinterestIcon = make(siPinterest.path)
export const WhatsappIcon = make(siWhatsapp.path)
export const LinktreeIcon = make(siLinktree.path)
