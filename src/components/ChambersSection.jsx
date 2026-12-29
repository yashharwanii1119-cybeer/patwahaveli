import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import chamberFive from '../assets/chamber-five.png'
import chamberOneImg from '../assets/IMG_9902.JPG'
import familyCourtyardImg from '../assets/IMG_9906.JPG'
import redArchSanctuaryImg from '../assets/IMG_9899.JPG'
import { buildWhatsAppBookingUrl } from '../config/contact'

gsap.registerPlugin(ScrollTrigger)

const CHAMBERS = [
  {
    num: '01',
    name: 'The Deluxe Heritage Suite',
    subtitle: 'Hand-Dyed Fabrics • Box Wooden Ceiling',
    image: chamberOneImg,
    alt: 'Deluxe Suite at Patwa Haweli with traditional Rajasthani textiles and carved niches',
    desc: 'Themed in warm Rajasthani hues with turban-woven curtains, box wooden ceilings, and coloured glass ventilators casting dynamic light patterns.',
    tariff: '₹14,500',
  },
  {
    num: '02',
    name: 'The Family Courtyard Suite',
    subtitle: 'Carved Jharokha • Hidden Timber Storage',
    image: familyCourtyardImg,
    alt: 'Family Suite at Patwa Haweli with carved hanging balconies and ancestral wooden details',
    desc: 'Spacious family chamber featuring carved hanging balconies, antique brass artefacts, and direct views toward the open central dining space.',
    tariff: '₹16,500',
  },
  {
    num: '03',
    name: 'The Red-Trimmed Arch Sanctuary',
    subtitle: 'Brass Vessel Niches • Wooden Shutters',
    image: redArchSanctuaryImg,
    alt: 'Red-trimmed arched sanctuary suite with brass vessel niches and recessed black wooden shutter window',
    desc: 'Framed by a carved terracotta archway and sheer saffron-red curtains, this quiet suite features recessed black wooden shutters and lime-washed alcoves.',
    tariff: '₹14,500',
  },
  {
    num: '05',
    name: 'Chamber Five — The Darwaza Room',
    subtitle: 'Studded Antique Doorway • Sunlit Niches',
    image: chamberFive,
    alt: 'Chamber 5 behind a heavy studded dark antique wooden doorway with golden numeral 5 and sunlit yellow curtains',
    desc: 'Entered through a heavy studded antique wooden doorway marked with a brass numeral 5, opening into bright lime-washed walls and sunlit yellow drapes.',
    tariff: '₹12,500',
  },
]

export default function ChambersSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      sectionRef.current.querySelectorAll('.chamber-row').forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="chambers"
      ref={sectionRef}
      className="w-full py-28 px-6 md:px-12 bg-[#F8F4EE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
            The 10-Room Collection
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A]">
            Intimate <span className="italic">Chambers</span>
          </h2>
        </div>

        <div className="flex flex-col gap-24">
          {CHAMBERS.map((chamber, idx) => (
            <article
              key={chamber.num}
              className="chamber-row grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
            >
              <div className={`lg:col-span-7 overflow-hidden bg-[#EFE8DE] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={chamber.image}
                  alt={chamber.alt}
                  className="w-full aspect-[4/3] object-cover object-[center_35%] transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-serif text-2xl text-[#B89352]">{chamber.num}</span>
                  <span className="h-[1px] w-10 bg-[#6B2D1A]/20" />
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#6E625B]">
                    {chamber.tariff} / Night
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#6B2D1A] leading-snug">
                  {chamber.name}
                </h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#B85A3A]">
                  {chamber.subtitle}
                </p>
                <p className="mt-5 text-[#2B211E]/80 leading-[1.8]">{chamber.desc}</p>

                <div className="mt-8">
                  <a
                    href={buildWhatsAppBookingUrl(chamber.name, chamber.tariff)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#9E472A] pb-1 border-b border-[#9E472A] hover:text-[#6B2D1A] hover:border-[#6B2D1A] transition-colors"
                  >
                    Inquire on WhatsApp →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
