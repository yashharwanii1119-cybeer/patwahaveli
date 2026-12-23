import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function StorySection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current.querySelectorAll('.reveal-item'),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="w-full py-28 px-6 md:px-12 bg-[#F8F4EE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7 reveal-item">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-4">
            Heritage &amp; Architecture
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-[1.15]">
            Carved in red sandstone, shaped by <span className="italic">stillness.</span>
          </h2>
          <p className="mt-6 text-[#2B211E]/85 leading-[1.8] max-w-2xl">
            Built in the 19th century within Jodhpur’s historic walled city, Patwa Haveli preserves the quiet
            rhythm of ancestral Marwari living. Hand-carved Chhitar sandstone jharokhas filter the desert sun,
            while original wooden roofs and lime-washed walls keep every chamber naturally cool and serene.
          </p>
        </div>

        <div className="lg:col-span-5 reveal-item border-t border-[#6B2D1A]/14 lg:border-t-0 lg:border-l lg:pl-12 pt-8 lg:pt-0 flex flex-col gap-8">
          <div className="pb-6 border-b border-[#6B2D1A]/14">
            <span className="font-serif text-4xl text-[#6B2D1A]">07</span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E625B] mt-1">
              Intimate Chambers
            </p>
          </div>
          <div className="pb-6 border-b border-[#6B2D1A]/14">
            <span className="font-serif text-3xl text-[#6B2D1A]">Sandstone</span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E625B] mt-1">
              Carved Jharokhas &amp; Arches
            </p>
          </div>
          <div>
            <span className="font-serif text-3xl text-[#6B2D1A]">Old City</span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E625B] mt-1">
              Jodhpur, Rajasthan
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
