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
      className="relative w-full min-h-[100svh] h-[100svh] pt-24 sm:pt-28 overflow-hidden flex items-end bg-[#EFE8DE] text-[#F8F4EE]"
    >
      {/* Ambient Backdrop Layer (strictly behind z-0 on mobile) */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={`bg-${slide.id}`}
          src={slide.image}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 w-full h-full object-cover scale-105 blur-lg opacity-45 sm:hidden transition-opacity duration-350 ${
            idx === index ? 'opacity-45' : 'opacity-0'
          }`}
        />
      ))}

      {/* Crisp, Unblurred Foreground Photograph */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pt-16 sm:pt-0">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            className={`absolute w-full max-h-[72svh] sm:max-h-none sm:h-full object-contain sm:object-cover haweli-photo-glow transition-opacity duration-350 ${
              idx === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Subtle Warm Sandstone-to-Espresso Scrim */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#2B211E]/60 via-transparent to-[#2B211E]/25" />

      {/* Minimal Bottom-Left Editorial Text */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 md:pb-14">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#F8F4EE]/90 mb-2">
          Jodhpur • Walled City
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-wide leading-none">
          Patwa Haweli
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#F8F4EE]/90 font-light">
          Seven-room heritage sanctuary.
        </p>
      </div>
    </section>
  )
}
