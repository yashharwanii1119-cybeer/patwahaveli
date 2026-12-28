import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import StorySection from './components/StorySection'
import RoomsSection from './components/RoomsSection'
import SpacesSection from './components/SpacesSection'
import LocationSection from './components/LocationSection'
import Footer from './components/Footer'
import BookRoomPage from './pages/BookRoomPage'

gsap.registerPlugin(ScrollTrigger)

function parseBookRoute() {
  const hash = window.location.hash || ''
  if (!hash.startsWith('#/book')) return null
  const query = hash.split('?')[1] || ''
  const params = new URLSearchParams(query)
  return params.get('room') || ''
}

export default function App() {
  const lenisRef = useRef(null)
  const [bookRoomId, setBookRoomId] = useState(parseBookRoute)

  useEffect(() => {
    const onHashChange = () => {
      setBookRoomId(parseBookRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || bookRoomId !== null) return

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
  }, [bookRoomId])

  const handleScrollTo = (selector) => {
    if (bookRoomId !== null) {
      window.location.hash = ''
      setTimeout(() => {
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return
    }
    const target = document.querySelector(selector)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleBookRoom = (roomId) => {
    window.location.hash = `#/book?room=${roomId}`
  }

  const handleBackHome = () => {
    window.location.hash = ''
  }

  return (
    <div className="min-h-screen bg-[#F8F4EE] text-[#2B211E]">
      <Navbar onScrollTo={handleScrollTo} />
      {bookRoomId !== null ? (
        <BookRoomPage initialRoomId={bookRoomId} onBackHome={handleBackHome} />
      ) : (
        <main>
          <Hero />
          <AboutSection />
          <StorySection />
          <RoomsSection onBookRoom={handleBookRoom} />
          <SpacesSection />
          <LocationSection />
        </main>
      )}
      <Footer />
    </div>
  )
}
