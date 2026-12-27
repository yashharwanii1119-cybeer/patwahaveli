import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { HERO_SLIDES } from '../data/heroSlides'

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
      className="relative w-full h-[100svh] min-h-[660px] overflow-hidden flex flex-col justify-end bg-[#2B211E] text-[#F8F4EE]"
    >
      {/* Full-Bleed Unobstructed Heritage Photograph */}
      <img
        key={slide.id}
        src={slide.image}
        alt={slide.alt}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
      />

      {/* Subtle Bottom-Only Scrim for Switcher Bar Legibility */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(43,33,30,0.72) 0%, rgba(43,33,30,0) 100%)',
        }}
      />

      {/* Bottom Editorial Bar: Segmented Tabs, Prev/Next & Thumbnails */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-6 pt-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-[#F8F4EE]/25 pt-4">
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
                    : 'text-[#F8F4EE]/60 border-transparent hover:text-[#F8F4EE]/90'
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
                    idx === index
                      ? 'border-[#B89352] opacity-100 scale-105'
                      : 'border-[#F8F4EE]/30 opacity-60 hover:opacity-90'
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
                className="p-2 border border-[#F8F4EE]/35 text-[#F8F4EE] hover:bg-[#9E472A] hover:border-[#9E472A] transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="p-2 border border-[#F8F4EE]/35 text-[#F8F4EE] hover:bg-[#9E472A] hover:border-[#9E472A] transition-colors cursor-pointer"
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
