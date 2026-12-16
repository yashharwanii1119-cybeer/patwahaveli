import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CRAFTS = [
  {
    title: 'Hand-Rubbed Araish Lime',
    term: 'Chuna Plaster',
    note: 'Burnished with river-stone and jaggery water until the walls breathe with a cool, satin mineral sheen.',
    span: 'md:col-span-7',
  },
  {
    title: 'Brass Urlis & Marigolds',
    term: 'Chowk Ritual',
    note: 'Shallow beaten-brass vessels filled at dawn with fresh desert marigolds to cool the courtyard air.',
    span: 'md:col-span-5',
  },
  {
    title: 'Woven Panja Dhurries',
    term: 'Salawas Looms',
    note: 'Flat-woven cotton rugs in muted indigo and madder, laid across stone floors for barefoot quiet.',
    span: 'md:col-span-5',
  },
  {
    title: 'Heirloom Copperware',
    term: 'Rasoda Vessels',
    note: 'Tin-lined handis and lotas preserved from the family kitchen, still used for slow-simmered Marwari meals.',
    span: 'md:col-span-7',
  },
]

export default function HeritageCraftGrid() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, idx) => {
        if (!card) return
        gsap.fromTo(
          card,
          { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0, y: 20 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 1.1,
            delay: idx * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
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
      ref={sectionRef}
      className="w-full py-24 md:py-32 px-6 md:px-12 bg-[#EFE8DC]/55 text-[#1C1917] border-t border-[#1C1917]/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#9C7A54]">
              Tactile Heritage
            </span>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl font-light leading-tight">
              An Intimate Monograph of <span className="italic">Everyday Craft</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm md:text-base text-[#1C1917]/75 leading-relaxed font-light">
            Nothing here is staged for spectacle. Every surface—from the lime-washed alcoves to the
            beaten brass at the threshold—carries the quiet patina of lived Marwari memory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {CRAFTS.map((craft, idx) => (
            <article
              key={craft.title}
              ref={(el) => (cardsRef.current[idx] = el)}
              className={`${craft.span} border border-[#1C1917]/12 bg-[#F7F3EC] p-8 md:p-10 flex flex-col justify-between min-h-[220px]`}
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#5E3D26]">
                <span>0{idx + 1}</span>
                <span className="font-serif italic text-sm capitalize tracking-normal text-[#B59155]">
                  {craft.term}
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-serif text-2xl md:text-3xl text-[#1C1917]">{craft.title}</h3>
                <p className="mt-2.5 text-sm text-[#1C1917]/75 leading-relaxed font-light max-w-lg">
                  {craft.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
