import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Compass, MapPin, ExternalLink } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const WAYPOINTS = [
  {
    id: 'fort',
    title: 'Mehrangarh Fort Ridge',
    dist: 'Towering above the Blue City',
    x: 110,
    y: 90,
  },
  {
    id: 'clock',
    title: 'Ghanta Ghar & Sardar Market',
    dist: '5 mins away',
    x: 310,
    y: 235,
  },
  {
    id: 'stepwell',
    title: 'Toorji Ka Jhalra Stepwell',
    dist: '2 mins walk through sandstone pols',
    x: 495,
    y: 160,
  },
  {
    id: 'haveli',
    title: 'PATWA HAVELI',
    dist: 'You Have Arrived • Heart of Old Jodhpur',
    x: 675,
    y: 245,
    isFinal: true,
  },
]

export default function MapNavigationScroll({ onExploreHaveli }) {
  const sectionRef = useRef(null)
  const routeRef = useRef(null)
  const travelerRef = useRef(null)
  const arrivalCardRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = routeRef.current
      if (!path) return
      const length = path.getTotalLength()

      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress
            const idx = p < 0.28 ? 0 : p < 0.58 ? 1 : p < 0.85 ? 2 : 3
            setActiveIdx(idx)

            const pt = path.getPointAtLength(p * length)
            if (travelerRef.current) {
              travelerRef.current.setAttribute('transform', `translate(${pt.x}, ${pt.y})`)
            }
          },
        },
      })

      tl.to(path, { strokeDashoffset: 0, ease: 'none', duration: 0.9 }, 0)
        .fromTo(
          arrivalCardRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          0.78
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="map"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#2C1B12] text-[#E6D5BE] py-16 md:py-20 px-6 md:px-12 flex items-center border-t border-[#D4A359]/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Vintage Parchment-Brown 2D Cartography SVG */}
        <div className="lg:col-span-8 bg-[#1F130C] border-2 border-[#D4A359]/50 p-4 md:p-6 shadow-2xl relative">
          <div className="flex items-center justify-between border-b border-[#D4A359]/25 pb-3 mb-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4A359] font-semibold">
              <Compass size={15} /> Old Jodhpur Walled City Cartography
            </span>
            <span className="text-[11px] font-mono text-[#D4BC9A]">26.2981° N, 73.0218° E</span>
          </div>

          <svg viewBox="0 0 780 330" className="w-full h-auto" aria-label="Illustrated route through Old Jodhpur to Patwa Haveli">
            {/* Engraved Map Grid & Sandstone Pol Blocks */}
            <g stroke="#D4BC9A" strokeOpacity="0.14" strokeWidth="1" fill="#4A2C18" fillOpacity="0.2">
              <rect x="45" y="45" width="130" height="80" />
              <rect x="230" y="185" width="140" height="90" />
              <rect x="425" y="105" width="125" height="95" />
              <rect x="605" y="185" width="130" height="95" />
              <line x1="0" y1="165" x2="780" y2="165" />
              <line x1="390" y1="0" x2="390" y2="330" />
            </g>

            {/* Illuminated Golden Route Line */}
            <path
              ref={routeRef}
              d="M 110 90 Q 200 185 310 235 T 495 160 Q 590 190 675 245"
              fill="none"
              stroke="#E8B968"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Waypoint Markers */}
            {WAYPOINTS.map((wp, idx) => (
              <g key={wp.id}>
                {wp.isFinal && activeIdx === 3 && (
                  <circle cx={wp.x} cy={wp.y} r="22" fill="#E8B968" fillOpacity="0.25" className="animate-ping" />
                )}
                <circle
                  cx={wp.x}
                  cy={wp.y}
                  r={wp.isFinal ? 10 : 7}
                  fill={idx <= activeIdx ? '#E8B968' : '#2C1B12'}
                  stroke="#D4A359"
                  strokeWidth="2.5"
                />
                <text
                  x={wp.x}
                  y={wp.y - 16}
                  textAnchor="middle"
                  className="fill-[#E6D5BE] text-[12px] font-display font-semibold"
                >
                  {wp.title}
                </text>
              </g>
            ))}

            {/* Animated Brass Lantern / Compass Pin Traveling Along Route */}
            <g ref={travelerRef} transform="translate(110, 90)">
              <circle cx="0" cy="0" r="12" fill="#E8B968" fillOpacity="0.3" />
              <circle cx="0" cy="0" r="6" fill="#E8B968" stroke="#1F130C" strokeWidth="2" />
            </g>
          </svg>
        </div>

        {/* Right: Waypoint Narrative & Arrival Card */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <span className="text-xs uppercase tracking-[0.28em] text-[#D4A359] font-semibold">
            Navigate the Pols
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-[#E6D5BE] leading-tight">
            Through Old Jodhpur
          </h2>

          <div className="flex flex-col gap-2.5 mt-2">
            {WAYPOINTS.map((wp, idx) => {
              const active = idx === activeIdx
              return (
                <div
                  key={wp.id}
                  className={`p-3.5 border transition-all duration-300 ${
                    active
                      ? 'bg-[#4A2C18] border-[#D4A359] shadow-md'
                      : 'bg-[#1F130C]/60 border-[#D4A359]/20 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E8B968]">
                    <MapPin size={13} />
                    <span>{wp.title}</span>
                  </div>
                  <p className="text-xs text-[#D4BC9A] mt-1">{wp.dist}</p>
                </div>
              )
            })}
          </div>

          {/* Interactive Arrival Card */}
          <div
            ref={arrivalCardRef}
            className="mt-2 p-5 bg-[#E6D5BE] text-[#1F130C] border-2 border-[#D4A359] shadow-xl opacity-0"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E4226] font-bold">
              You Have Arrived • Heart of Old Jodhpur
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#1F130C]">
              Patwa Haveli, Near Toorji Ka Jhalra
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onExploreHaveli}
                className="px-4 py-2 bg-[#1F130C] text-[#E8B968] text-[11px] uppercase tracking-[0.18em] font-semibold cursor-pointer"
              >
                Explore the Haveli
              </button>
              <a
                href="https://maps.google.com/?q=Toorji+Ka+Jhalra+Jodhpur"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#4A2C18] text-[#4A2C18] text-[11px] uppercase tracking-[0.15em] font-semibold"
              >
                Google Maps <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
