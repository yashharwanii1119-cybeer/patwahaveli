import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CHAPTERS = [
  {
    time: '06:00',
    phase: 'Brahma Muhurta',
    title: 'Temple Bells & Cardamom Chai in the Chowk',
    desc: 'Mist ivory light settles into the courtyard. Earthen kulhads of cardamom chai arrive as pigeons circle the indigo rooftops of Old Jodhpur.',
    bg: '#F7F3EC',
    text: '#1C1917',
  },
  {
    time: '12:30',
    phase: 'High Noon Beneath the Timber',
    title: 'Cool Shade & Slow Marwari Thali',
    desc: 'Beneath thick Sagon teak beams and 24-inch Chhitar sandstone walls, the afternoon heat softens into quiet conversation and home-cooked recipes.',
    bg: '#EFE8DC',
    text: '#1C1917',
  },
  {
    time: '17:45',
    phase: 'Golden Hour at the Chhatri',
    title: 'Sunset Light Grazing Mehrangarh Fort',
    desc: 'On the upper sandstone terrace, burnished ochre light sweeps across the fort ramparts as the desert breeze rises over the walled city.',
    bg: '#E8DEC8',
    text: '#1C1917',
  },
  {
    time: '21:00',
    phase: 'Lantern-Lit Courtyard',
    title: 'Whispered Folk Melodies & Desert Starlight',
    desc: 'Brass lanterns cast warm shadows along the scalloped arches. The haveli settles into deep espresso stillness beneath the Rajasthan sky.',
    bg: '#1C1917',
    text: '#F7F3EC',
  },
]

export default function DayInJodhpurScroll() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      CHAPTERS.forEach((chapter, idx) => {
        const card = cardsRef.current[idx]
        if (!card) return

        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => {
            gsap.to(sectionRef.current, {
              backgroundColor: chapter.bg,
              color: chapter.text,
              duration: 0.9,
              ease: 'power3.out',
            })
          },
          onEnterBack: () => {
            gsap.to(sectionRef.current, {
              backgroundColor: chapter.bg,
              color: chapter.text,
              duration: 0.9,
              ease: 'power3.out',
            })
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-[#F7F3EC] text-[#1C1917] border-t border-[#1C1917]/12"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-20">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59155]">
            Living Rhythm
          </span>
          <h2 className="mt-3 font-serif text-3xl md:text-5xl font-light leading-tight">
            Rhythm of a <span className="italic">Jodhpur Day</span>
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-current/15 border-t border-b border-current/15">
          {CHAPTERS.map((ch, idx) => (
            <article
              key={ch.time}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-4 flex flex-col gap-1">
                <span className="font-serif text-2xl text-[#B59155]">{ch.time}</span>
                <span className="text-[11px] uppercase tracking-[0.22em] opacity-65">
                  {ch.phase}
                </span>
              </div>
              <div className="md:col-span-8">
                <h3 className="font-serif text-2xl md:text-3xl font-light mb-3">{ch.title}</h3>
                <p className="text-sm md:text-base leading-relaxed opacity-75 font-light max-w-xl">
                  {ch.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
