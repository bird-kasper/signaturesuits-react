import { useLayoutEffect, useRef, useState } from 'react'
import { reducedMotion } from '@/lib/motion'
import { asset } from '@/lib/asset'

const NAME = 'Signature Suits'
const FS = 64

/**
 * Logo badge + stitched wordmark. The wordmark is SVG text drawn twice:
 * a dashed outline (the stitches, revealed left to right by a clip rect that
 * the intro drives) and a solid fill that sets once the thread is pulled through.
 * Everything the intro animates carries a data-attribute.
 */
export function Lockup({ className = '' }: { className?: string }) {
  const outline = useRef<SVGTextElement>(null)
  const [box, setBox] = useState({ w: 520, h: 84 })

  useLayoutEffect(() => {
    let alive = true
    const measure = () => {
      const t = outline.current
      if (!t || !alive) return
      const b = t.getBBox()
      setBox({ w: Math.ceil(b.width + 12), h: Math.ceil(FS * 1.3) })
    }
    const f = document.fonts
    if (f?.load) f.load(`italic 600 ${FS}px "Bodoni Moda Variable"`).then(() => f.ready).then(measure).catch(measure)
    else measure()
    return () => { alive = false }
  }, [])

  const base = FS
  // Without the intro (reduced motion) the name is simply set. With it, GSAP owns clip width + fill opacity,
  // so these props are constants React never re-applies after a re-render.
  const [still] = useState(() => reducedMotion())
  return (
    <div data-lockup className={`flex items-center gap-4 md:gap-5 ${className}`} style={{ willChange: 'transform' }}>
      <img data-logo src={asset('img/logo.webp')} width={640} height={611} alt="" className="h-16 w-auto md:h-[84px]" decoding="async" />
      <svg
        data-name
        role="img"
        aria-label="Signature Suits"
        viewBox={`0 0 ${box.w} ${box.h}`}
        className="h-11 w-auto overflow-visible md:h-[58px]"
        style={{ aspectRatio: `${box.w} / ${box.h}` }}
      >
        <defs>
          <clipPath id="stitch-clip">
            <rect data-clip x="-6" y="-10" width={still ? 2000 : 0} height={box.h + 20} />
          </clipPath>
        </defs>
        <g clipPath="url(#stitch-clip)">
          <text ref={outline} data-outline x="2" y={base} fill="none" stroke="#c1301a" strokeWidth="1.7" strokeDasharray="5 4.5" strokeLinecap="round"
            style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 600, fontSize: FS, letterSpacing: '-0.015em' }}>{NAME}</text>
        </g>
        <text data-fill x="2" y={base} fill="#101a2e" opacity={still ? 1 : 0}
          style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 600, fontSize: FS, letterSpacing: '-0.015em' }}>{NAME}</text>
        {/* needle + thread, positioned by the intro */}
        <g data-needle opacity="0" style={{ transformBox: 'fill-box' }}>
          <path data-thread d="M0 0" fill="none" stroke="#c1301a" strokeWidth="1.4" strokeLinecap="round" />
          <g data-needle-body>
            <rect x="-2" y="-2" width="3.5" height="46" rx="1.75" fill="#0e1b36" transform="rotate(32)" />
            <ellipse cx="0" cy="40" rx="1.4" ry="5" fill="#f3eee3" transform="rotate(32)" />
          </g>
        </g>
      </svg>
    </div>
  )
}
