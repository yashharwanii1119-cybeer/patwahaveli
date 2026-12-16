import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar from './components/Navbar'
import GateHeroScroll from './components/GateHeroScroll'
import MapNavigationScroll from './components/MapNavigationScroll'
import WoodenRoofsSection from './components/WoodenRoofsSection'
import SuitesSection from './components/SuitesSection'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleScrollTo = (selector) => {
    const target = document.querySelector(selector)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[#1F130C] text-[#E6D5BE]">
      <Navbar onScrollTo={handleScrollTo} />
      <main>
        <GateHeroScroll />
        <MapNavigationScroll onExploreHaveli={() => handleScrollTo('#roofs')} />
        <WoodenRoofsSection />
        <SuitesSection />
      </main>
      <Footer />
    </div>
  )
}
