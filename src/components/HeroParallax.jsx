import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroParallax() {
  const sectionRef = useRef(null)
  const farLayerRef = useRef(null)
  const midLayerRef = useRef(null)
  const raftersRef = useRef(null)
  const lockupRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Unhurried entrance fade-up
      const items = lockupRef.current?.querySelectorAll('.hero-stagger')
      if (items?.length) {
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.3, stagger: 0.18, ease: 'power3.out', delay: 0.15 }
        )
      }

      // Differential yPercent parallax on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      tl.to(raftersRef.current, { yPercent: -35, ease: 'none' }, 0)
        .to(midLayerRef.current, { yPercent: -14, ease: 'none' }, 0)
        .to(farLayerRef.current, { yPercent: -6, ease: 'none' }, 0)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[640px] bg-[#F7F3EC] p-4 md:p-6"
    >
      {/* 24px Ivory Mat Frame */}
      <div className="relative w-full h-full border border-[#1C1917]/12 bg-[#EFE8DC]/55 overflow-hidden flex items-center justify-center">
        {/* FOREGROUND TOP FRAME: Kadi-Patta Wooden Ceiling Rafters */}
        <div ref={raftersRef} className="pointer-events-none absolute top-0 inset-x-0 z-20">
          <svg viewBox="0 0 1440 84" preserveAspectRatio="none" className="w-full h-14 md:h-20" aria-hidden="true">
            <line x1="0" y1="16" x2="1440" y2="16" stroke="#5E3D26" strokeWidth="1.3" strokeOpacity="0.45" />
            <line x1="0" y1="68" x2="1440" y2="68" stroke="#5E3D26" strokeWidth="1.1" strokeOpacity="0.25" />
            {Array.from({ length: 24 }).map((_, i) => (
              <g key={i}>
                <rect
                  x={i * 60 + 22}
                  y={0}
                  width="14"
                  height="68"
                  fill="#5E3D26"
                  fillOpacity="0.08"
                  stroke="#5E3D26"
                  strokeWidth="1.1"
                  strokeOpacity="0.4"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* FAR LAYER: Mehrangarh Fort Silhouette on the Ridge at Dawn */}
        <div ref={farLayerRef} className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%]">
          <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" className="w-full h-full" aria-hidden="true">
            <path
              d="M0 390 L210 360 L340 285 L390 225 L430 225 L435 195 L490 195 L498 175 L545 175 L552 195 L615 195 L625 170 L670 170 L682 210 L750 215 L790 275 L960 340 L1220 325 L1440 370"
              fill="#9C7A54"
              fillOpacity="0.07"
              stroke="#1C1917"
              strokeWidth="1.1"
              strokeOpacity="0.22"
            />
          </svg>
        </div>

        {/* MID LAYER: Carved Chhitar Sandstone Jharokhas & Scalloped Arches */}
        <div ref={midLayerRef} className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%]">
          <svg viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" className="w-full h-full" aria-hidden="true">
            {/* Left Jharokha */}
            <g stroke="#5E3D26" strokeWidth="1.2" strokeOpacity="0.38" fill="#F7F3EC" fillOpacity="0.35">
              <rect x="85" y="130" width="180" height="330" />
              <path d="M125 220 Q175 180 225 220 L225 290 L125 290 Z" />
              <line x1="110" y1="290" x2="240" y2="290" />
            </g>

            {/* Right Jharokha */}
            <g stroke="#5E3D26" strokeWidth="1.2" strokeOpacity="0.38" fill="#F7F3EC" fillOpacity="0.35">
              <rect x="1175" y="130" width="180" height="330" />
              <path d="M1215 220 Q1265 180 1315 220 L1315 290 L1215 290 Z" />
              <line x1="1200" y1="290" x2="1330" y2="290" />
            </g>

            {/* Central Scalloped Courtyard Arch */}
            <path
              d="M420 460 L420 260 C420 175 540 130 720 130 C900 130 1020 175 1020 260 L1020 460"
              fill="none"
              stroke="#5E3D26"
              strokeWidth="1.3"
              strokeOpacity="0.32"
            />
            <path
              d="M460 460 L460 275 C460 205 565 165 720 165 C875 165 980 205 980 275 L980 460"
              fill="none"
              stroke="#B59155"
              strokeWidth="1.1"
              strokeOpacity="0.45"
            />
          </svg>
        </div>

        {/* Centered Editorial Typography Lockup */}
        <div ref={lockupRef} className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="hero-stagger text-[11px] uppercase tracking-[0.26em] text-[#5E3D26] mb-6">
            Jodhpur • Old Walled City
          </p>
          <h1 className="hero-stagger font-serif text-4xl sm:text-6xl md:text-7xl font-light text-[#1C1917] leading-[1.08] tracking-tight">
            Where Ancestral Timber Shelters the Desert Sky
          </h1>
          <p className="hero-stagger mt-7 max-w-xl mx-auto text-sm md:text-base text-[#1C1917]/75 leading-relaxed font-light">
            An intimate 19th-century Jodhpur haveli preserved in raw sandstone, lime plaster, and
            hand-hewn wooden roofs—inviting you to inhabit the quiet rhythm of old Marwar.
          </p>
        </div>
      </div>
    </section>
  )
}
