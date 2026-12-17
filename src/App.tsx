import { useCallback, useEffect, useState } from 'react'
import { startLenis, reducedMotion, ScrollTrigger } from '@/lib/motion'
import { Intro } from '@/components/Intro'
import { Nav } from '@/components/Nav'
import { QuickBar } from '@/components/QuickBar'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { Rack } from '@/components/Rack'
import { Ambassador } from '@/components/Ambassador'
import { Lookbook } from '@/components/Lookbook'
import { Shop } from '@/components/Shop'
import { Notes } from '@/components/Notes'
import { Visit } from '@/components/Visit'
import { StackedCircularFooter } from '@/components/ui/stacked-circular-footer'

export default function App() {
  const [playing, setPlaying] = useState(() => !reducedMotion())

  useEffect(() => {
    startLenis()
    const r = () => ScrollTrigger.refresh()
    window.addEventListener('load', r)
    document.fonts?.ready.then(r)
    return () => window.removeEventListener('load', r)
  }, [])

  const done = useCallback(() => { setPlaying(false); setTimeout(() => ScrollTrigger.refresh(), 50) }, [])

  return (
    <>
      <a href="#rack" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-red focus:px-4 focus:py-2 focus:text-bone">Skip to content</a>
      {playing && <Intro onDone={done} />}
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Rack />
        <Ambassador />
        <Lookbook />
        <Shop />
        <Notes />
        <Visit />
      </main>
      <StackedCircularFooter />
      <QuickBar />
    </>
  )
}
