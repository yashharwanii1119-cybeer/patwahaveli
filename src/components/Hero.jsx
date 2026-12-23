import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import facadeImg from '../assets/facade-jharokha.jpg'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      )

      gsap.fromTo(
        imgRef.current,
        { scale: 1.04 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[620px] overflow-hidden flex items-center justify-center bg-[#2B211E]"
    >
      <img
        ref={imgRef}
        src={facadeImg}
        alt="Carved red sandstone jharokha facade of Patwa Haveli in Jodhpur"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Subtle warm dark gradient scrims for crisp legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(43,33,30,0.58) 0%, rgba(43,33,30,0.28) 45%, rgba(43,33,30,0.68) 100%)',
        }}
      />

      <div ref={textRef} className="relative z-10 max-w-3xl mx-auto px-6 text-center text-[#F8F4EE]">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#F8F4EE]/85 mb-5">
          Old Walled City • Jodhpur
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light leading-[1.1] tracking-wide">
          Living <span className="italic">History</span> in the Heart of the Blue City
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-sm sm:text-base text-[#F8F4EE]/85 font-light leading-relaxed">
          An intimate seven-room ancestral haveli carved in red sandstone, sheltered beneath hand-hewn wooden roofs.
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-center">
        <span className="text-[10px] uppercase tracking-[0.28em] text-[#F8F4EE]/80">
          Scroll to Explore
        </span>
      </div>
    </section>
  )
}
