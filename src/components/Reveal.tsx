import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, reducedMotion } from '@/lib/motion'

/** Fades children marked [data-r] up into place once, when the block enters. */
export function Reveal({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'header' }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const el = ref.current!
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-r]')
      gsap.set(items, { autoAlpha: 0, y: 36 })
      ScrollTrigger.create({ trigger: el, start: 'top 82%', once: true, onEnter: () => gsap.to(items, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.09, ease: 'power3.out' }) })
    }, el)
    return () => ctx.revert()
  }, [])
  const T = Tag as 'div'
  return <T ref={ref} className={className}>{children}</T>
}
