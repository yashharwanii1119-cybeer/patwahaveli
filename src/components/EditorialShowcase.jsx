import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import facadeImg from '../assets/facade-jharokha.jpg'
import chamberRedArch from '../assets/chamber-red-arch.png'
import chamberFive from '../assets/chamber-five.png'
import corridorImg from '../assets/corridor-spaces.jpg'
import { buildWhatsAppBookingUrl } from '../config/contact'

const SLIDES = [
  {
    category: 'The Haveli',
    title: 'Carved Red Sandstone Facade',
    subtitle: '19th-Century Chhitar Jharokhas',
    desc: 'Hand-carved jharokhas filter the Jodhpur desert sun while original wooden roofs keep the chambers naturally cool.',
    image: facadeImg,
    alt: 'Carved red sandstone jharokha facade of Patwa Haveli',
  },
  {
    category: 'Chamber 01',
    title: 'The Red-Trimmed Arch Sanctuary',
    subtitle: 'Brass Vessel Niches • ₹14,500 / Night',
    desc: 'Framed by a carved terracotta archway and sheer saffron-red curtains with recessed black wooden shutters.',
    image: chamberRedArch,
    alt: 'Red-trimmed arched sanctuary suite at Patwa Haveli',
    chamberName: 'The Red-Trimmed Arch Sanctuary',
    tariff: '₹14,500',
  },
  {
    category: 'Chamber 05',
    title: 'Chamber Five — The Darwaza Room',
    subtitle: 'Studded Antique Doorway • ₹12,500 / Night',
    desc: 'Entered through a heavy studded antique wooden doorway marked with a brass numeral 5 and sunlit yellow drapes.',
    image: chamberFive,
    alt: 'Chamber 5 behind heavy studded antique wooden doorway',
    chamberName: 'Chamber Five — The Darwaza Room',
    tariff: '₹12,500',
  },
  {
    category: 'Spaces & Courtyards',
    title: 'Light, Lime & Quiet Corners',
    subtitle: 'Sunlit Lime-Washed Corridors',
    desc: 'Antique wooden doorways, red arched cutout transoms, and handcrafted terracotta sculptures bathed in afternoon light.',
    image: corridorImg,
    alt: 'Sunlit lime-washed corridor at Patwa Haveli',
  },
]

export default function EditorialShowcase() {
  const [index, setIndex] = useState(0)

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1))
  }, [])

  const next = useCallback(() => {
    setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1))
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [prev, next])

  const slide = SLIDES[index]

  return (
    <section className="w-full py-24 px-6 md:px-12 bg-[#EFE8DE] text-[#2B211E] border-b border-[#6B2D1A]/14">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-2">
              Editorial Monograph
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#6B2D1A]">
              Explore the <span className="italic">Haveli</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="p-2.5 border border-[#6B2D1A]/25 text-[#6B2D1A] hover:bg-[#9E472A] hover:text-[#F8F4EE] transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="p-2.5 border border-[#6B2D1A]/25 text-[#6B2D1A] hover:bg-[#9E472A] hover:text-[#F8F4EE] transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F8F4EE] border border-[#6B2D1A]/14 p-6 md:p-10">
          <div className="lg:col-span-7 overflow-hidden bg-[#EFE8DE]">
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full aspect-[16/10] object-cover transition-opacity duration-500"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-2">
                {slide.category}
              </p>
              <h3 className="font-serif text-3xl text-[#6B2D1A] leading-snug">{slide.title}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#6E625B]">
                {slide.subtitle}
              </p>
              <p className="mt-5 text-sm text-[#2B211E]/80 leading-[1.8]">{slide.desc}</p>

              {slide.chamberName && (
                <div className="mt-6">
                  <a
                    href={buildWhatsAppBookingUrl(slide.chamberName, slide.tariff)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#9E472A] pb-1 border-b border-[#9E472A] hover:text-[#6B2D1A] transition-colors"
                  >
                    Inquire on WhatsApp →
                  </a>
                </div>
              )}
            </div>

            {/* Slide Indicator Dots */}
            <div className="mt-10 pt-6 border-t border-[#6B2D1A]/14 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === index ? 'w-7 bg-[#9E472A]' : 'w-2 bg-[#6B2D1A]/25 hover:bg-[#6B2D1A]/50'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#6E625B]">
                0{index + 1} / 0{SLIDES.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
