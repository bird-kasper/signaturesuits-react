import { useLayoutEffect, useRef } from 'react'
import { gsap, getLenis, reducedMotion } from '@/lib/motion'
import { createCurtain, type CurtainState } from '@/lib/curtain'

/**
 * Opening sequence. A velvet curtain, drawn as cloth (see lib/curtain.ts), is drawn back
 * to reveal the paper stage. The logo rises, a needle stitches the name beside it, and the
 * pair travels to the masthead where the hero takes over.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useLayoutEffect(() => {
    let finished = false
    let tick: (() => void) | null = null
    let onResize: (() => void) | null = null
    const ctx = gsap.context(() => {
      const html = document.documentElement
      const lenis = getLenis()
      lenis?.stop()
      const mobile = window.innerWidth < 768

      const lockup = document.querySelector<HTMLElement>('[data-lockup]')
      const logo = lockup?.querySelector<HTMLElement>('[data-logo]')
      const clip = lockup?.querySelector<SVGRectElement>('[data-clip]')
      const fill = lockup?.querySelector<SVGTextElement>('[data-fill]')
      const outline = lockup?.querySelector<SVGTextElement>('[data-outline]')
      const needle = lockup?.querySelector<SVGGElement>('[data-needle]')
      const thread = lockup?.querySelector<SVGPathElement>('[data-thread]')
      const nameSvg = lockup?.querySelector<SVGSVGElement>('[data-name]')
      const light = root.current?.querySelector<HTMLElement>('[data-light]')
      const tag = root.current?.querySelector<HTMLElement>('[data-tag]')
      const skipBtn = root.current?.querySelector<HTMLButtonElement>('[data-skip]')

      const finish = () => {
        finished = true
        html.classList.remove('intro-pending')
        gsap.set(Array.from(document.querySelectorAll('[data-intro-hide]')), { clearProps: 'opacity' })
        lenis?.start()
        onDone()
      }
      if (!lockup || !logo || !clip || !fill || !outline || !needle || !thread || !nameSvg || !canvas.current || !light || !tag) { finish(); return }

      // the cloth
      const curtain = createCurtain(canvas.current)
      const st: CurtainState = { gl: 0, gr: 0, exit: 0, lift: 0, ripple: 0.22 }
      const clock = { t: 0 }
      tick = () => { clock.t += gsap.ticker.deltaRatio() / 60; curtain.draw(st, clock.t) }
      onResize = () => { curtain.resize(); curtain.draw(st, clock.t) }
      window.addEventListener('resize', onResize)
      curtain.draw(st, 0) // first frame is closed cloth, before anything paints
      gsap.ticker.add(tick)

      // hero chrome waits behind the curtain
      const heroBits = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-bit]'))
      const navEl = document.querySelector<HTMLElement>('[data-nav]')
      gsap.set(heroBits, { autoAlpha: 0, y: 28 })
      gsap.set(navEl, { autoAlpha: 0, y: -16 })
      const panel = document.querySelector<HTMLElement>('[data-hero-panel]')
      if (panel) gsap.set(panel, { autoAlpha: 0 })
      gsap.set(fill, { opacity: 0 })

      // lockup starts centred and larger; the logo alone sits in the middle until the name arrives
      const centerLockup = () => {
        gsap.set(lockup, { x: 0, y: 0, scale: 1 })
        const r = lockup.getBoundingClientRect()
        const lr = logo.getBoundingClientRect()
        const dx = window.innerWidth / 2 - (r.left + r.width / 2)
        const dy = window.innerHeight / 2 - (r.top + r.height / 2)
        // on a phone the lockup is already 315px wide: fit it to the screen instead of enlarging it past the edges
        const s = mobile ? Math.min(1.25, (window.innerWidth * 0.86) / r.width) : 1.75
        gsap.set(lockup, { x: dx, y: dy, scale: s })
        gsap.set(logo, { x: (r.width - lr.width) / 2, opacity: 0, scale: 0.8 })
      }
      centerLockup()

      // stitch driver
      const W = Number(nameSvg.viewBox.baseVal.width)
      const baseY = 64
      const sp = { p: 0 }
      gsap.set(clip, { attr: { width: 0 } })
      const drawNeedle = () => {
        const x = sp.p * W
        const bob = Math.sin(sp.p * Math.PI * 2 * (W / 38)) * 9
        const y = baseY * 0.55 + bob
        gsap.set(needle, { x, y, rotation: Math.cos(sp.p * Math.PI * 2 * (W / 38)) * 8 })
        thread.setAttribute('d', `M ${-Math.min(x, 56)} ${baseY * 0.62 - y + 8} Q ${-Math.min(x, 56) / 2} ${22} 0 ${4}`)
        gsap.set(clip, { attr: { width: x } })
      }

      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: finish })

      if (!mobile) {
        // 0: closed. The cloth breathes, the house name appears
        tl.from(tag, { opacity: 0, y: 8, duration: 0.9 }, 0.3)
          .to(tag, { opacity: 0, duration: 0.5 }, 1.5)
          // 1: the cord is pulled. A shudder runs through the cloth, then both halves draw back
          .to(st, { ripple: 1, duration: 0.55, ease: 'power2.out' }, 1.35)
          .to(st, { gl: 1, duration: 3.0, ease: 'power2.inOut' }, 1.6)
          .to(st, { gr: 1, duration: 3.0, ease: 'power2.inOut' }, 1.72)
          .to(st, { ripple: 0.12, duration: 3.4, ease: 'sine.out' }, 1.9)
          .fromTo(light, { opacity: 0 }, { opacity: 1, duration: 2.6, ease: 'power1.inOut' }, 1.8)
          // 2: the logo rises into the light
          .to(logo, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' }, 3.5)
          // 3: logo steps left, the name is stitched to its right
          .to(logo, { x: 0, duration: 1.1, ease: 'power3.inOut' }, 4.6)
          .set(needle, { opacity: 1 }, 4.7)
          .to(sp, { p: 1, duration: 2.5, ease: 'none', onUpdate: drawNeedle }, 4.8)
          .to(fill, { opacity: 1, duration: 0.8, ease: 'power1.out' }, 6.9)
          .to(needle, { opacity: 0, x: W + 50, y: -30, duration: 0.7, ease: 'power2.in' }, 7.1)
          .to(outline, { opacity: 0.55, duration: 0.6 }, 7.1)
          // 4: the lockup travels to the masthead, the curtains slide off, the pelmet lifts, the hero arrives
          .to(lockup, { x: 0, y: 0, scale: 1, duration: 1.4, ease: 'power3.inOut' }, 8.1)
          .to(st, { exit: 1, duration: 1.3, ease: 'power3.in' }, 8.2)
          .to(st, { lift: 1, duration: 1.1, ease: 'power3.in' }, 8.4)
          .to(light, { opacity: 0, duration: 0.8 }, 8.6)
          .to(root.current, { autoAlpha: 0, duration: 0.25 }, 9.55)
          .to(navEl, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 9.0)
          .to(panel ?? {}, { autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 8.6)
          .to(heroBits, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'power3.out' }, 9.0)
      } else {
        // Phone: the stage is only 390px wide, so the cloth is drawn back and slid fully off
        // before the name is stitched. Nothing is cut by the curtains and the sequence is ~2s shorter.
        tl.from(tag, { opacity: 0, y: 8, duration: 0.7 }, 0.2)
          .to(tag, { opacity: 0, duration: 0.4 }, 1.1)
          .to(st, { ripple: 1, duration: 0.5, ease: 'power2.out' }, 0.8)
          .to(st, { gl: 1, duration: 2.0, ease: 'power2.inOut' }, 1.0)
          .to(st, { gr: 1, duration: 2.0, ease: 'power2.inOut' }, 1.1)
          .to(st, { ripple: 0.12, duration: 2.4, ease: 'sine.out' }, 1.2)
          .fromTo(light, { opacity: 0 }, { opacity: 1, duration: 1.8, ease: 'power1.inOut' }, 1.2)
          .to(st, { exit: 1, duration: 1.1, ease: 'power2.inOut' }, 2.7)
          .to(st, { lift: 1, duration: 1.0, ease: 'power2.inOut' }, 2.9)
          .to(logo, { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }, 3.0)
          .to(logo, { x: 0, duration: 0.9, ease: 'power3.inOut' }, 4.0)
          .set(needle, { opacity: 1 }, 4.1)
          .to(sp, { p: 1, duration: 2.2, ease: 'none', onUpdate: drawNeedle }, 4.2)
          .to(fill, { opacity: 1, duration: 0.7, ease: 'power1.out' }, 6.2)
          .to(needle, { opacity: 0, x: W + 50, y: -30, duration: 0.6, ease: 'power2.in' }, 6.4)
          .to(outline, { opacity: 0.55, duration: 0.5 }, 6.4)
          .to(lockup, { x: 0, y: 0, scale: 1, duration: 1.3, ease: 'power3.inOut' }, 7.2)
          .to(light, { opacity: 0, duration: 0.7 }, 7.4)
          .to(panel ?? {}, { autoAlpha: 1, duration: 1.0, ease: 'power2.out' }, 7.4)
          .to(navEl, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 8.0)
          .to(heroBits, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }, 8.0)
          .to(root.current, { autoAlpha: 0, duration: 0.25 }, 8.9)
      }

      const skip = () => { tl.progress(1) }
      skipBtn?.addEventListener('click', skip)
      const key = (e: KeyboardEvent) => { if (e.key === 'Escape') skip() }
      window.addEventListener('keydown', key)
      return () => { skipBtn?.removeEventListener('click', skip); window.removeEventListener('keydown', key) }
    }, root)
    return () => {
      if (tick) gsap.ticker.remove(tick)
      if (onResize) window.removeEventListener('resize', onResize)
      if (finished) ctx.kill()
      else ctx.revert()
    }
  }, [onDone])

  if (reducedMotion()) return null

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden" role="region" aria-label="Opening animation">
      {/* the stage light on the paper behind the cloth */}
      <div data-light aria-hidden className="pointer-events-none absolute inset-0 opacity-0" style={{ background: 'radial-gradient(58% 62% at 50% 50%, rgba(255,252,244,.55), rgba(251,248,241,0) 62%), radial-gradient(120% 100% at 50% 50%, rgba(14,27,54,0) 55%, rgba(14,27,54,.22) 100%)' }} />
      <canvas ref={canvas} aria-hidden className="absolute inset-0" />
      <p data-tag className="label absolute inset-x-0 bottom-[13vh] text-center text-tape/90">Signature Suits, Bulawayo</p>
      <button data-skip type="button" className="label absolute bottom-6 right-6 rounded-full bg-tape px-4 py-2 font-medium text-ink transition-colors hover:bg-bone md:bottom-8 md:right-10">Skip intro</button>
    </div>
  )
}
