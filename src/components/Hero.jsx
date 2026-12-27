import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { HERO_SLIDES } from '../data/heroSlides'
import { buildWhatsAppBookingUrl } from '../config/contact'

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? HERO_SLIDES.length - 1 : i - 1))
  }, [])

  const next = useCallback(() => {
    setIndex((i) => (i === HERO_SLIDES.length - 1 ? 0 : i + 1))
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [prev, next])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 6500)
    return () => clearInterval(timer)
  }, [paused, next])

  const slide = HERO_SLIDES[index]

  return (
    <section
      id="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative w-full h-[100svh] min-h-[660px] overflow-hidden flex flex-col justify-between bg-[#2B211E] text-[#F8F4EE]"
    >
      {/* Full-Bleed Active Slide Image */}
      <img
        key={slide.id}
        src={slide.image}
        alt={slide.alt}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
      />

      {/* Warm Dark Gradient Scrims */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(43,33,30,0.62) 0%, rgba(43,33,30,0.28) 45%, rgba(43,33,30,0.82) 100%)',
        }}
      />

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-20 relative z-10" />

      {/* Center Editorial Lockup */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#F8F4EE]/85 mb-4">
          {slide.eyebrow}
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light leading-[1.08] tracking-wide">
          {slide.title}
        </h1>
        <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base text-[#F8F4EE]/85 font-light leading-relaxed">
          {slide.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#story"
            className="px-6 py-2.5 border border-[#F8F4EE]/45 text-[11px] uppercase tracking-[0.22em] text-[#F8F4EE] hover:bg-[#F8F4EE] hover:text-[#2B211E] transition-colors"
          >
            Explore the Sanctuary
          </a>
          <a
            href={buildWhatsAppBookingUrl(slide.bookingLabel, slide.tariff)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-[#9E472A] text-[#F8F4EE] text-[11px] uppercase tracking-[0.22em] hover:bg-[#6B2D1A] transition-colors"
          >
            Book Stay
          </a>
        </div>
      </div>

      {/* Bottom Editorial Bar: Segmented Tabs, Prev/Next & Thumbnails */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-6 pt-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-[#F8F4EE]/20 pt-4">
          {/* Segmented Progress / Indicator Tabs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                  idx === index
                    ? 'text-[#F8F4EE] border-[#B89352]'
                    : 'text-[#F8F4EE]/55 border-transparent hover:text-[#F8F4EE]/85'
                }`}
              >
                {s.tabLabel}
              </button>
            ))}
          </div>

          {/* Thumbnail Previews + Prev/Next */}
          <div className="flex items-center justify-between lg:justify-end gap-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Select ${s.tabLabel}`}
                  onClick={() => setIndex(idx)}
                  className={`w-10 h-7 overflow-hidden border transition-all cursor-pointer ${
                    idx === index ? 'border-[#B89352] opacity-100 scale-105' : 'border-[#F8F4EE]/25 opacity-55 hover:opacity-85'
                  }`}
                >
                  <img src={s.image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="p-2 border border-[#F8F4EE]/30 text-[#F8F4EE] hover:bg-[#9E472A] hover:border-[#9E472A] transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="p-2 border border-[#F8F4EE]/30 text-[#F8F4EE] hover:bg-[#9E472A] hover:border-[#9E472A] transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
