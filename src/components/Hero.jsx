import { useState, useEffect } from 'react'
import { HERO_SLIDES } from '../data/heroSlides'

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i === HERO_SLIDES.length - 1 ? 0 : i + 1))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] h-[100svh] pt-24 sm:pt-28 overflow-hidden flex items-end bg-[#2B211E] text-[#F8F4EE]"
    >
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.alt}
          className={`absolute inset-0 w-full h-full object-contain sm:object-cover transition-opacity duration-300 ${
            idx === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Subtle Bottom-Only Gradient Scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#2B211E]/75 via-[#2B211E]/25 to-transparent" />

      {/* Minimal Bottom-Left Editorial Text */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 md:pb-14">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#F8F4EE]/85 mb-2">
          Jodhpur • Walled City
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-wide leading-none">
          Patwa Haweli
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#F8F4EE]/85 font-light">
          Seven-room heritage sanctuary.
        </p>
      </div>
    </section>
  )
}
