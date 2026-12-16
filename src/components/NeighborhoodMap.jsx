import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Footprints } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const LANDMARKS = [
  { name: 'Patwa Haveli', time: '0 min', note: 'Your ancestral starting point in the walled city', x: 110, y: 270, highlight: true },
  { name: 'Toorji Ka Jhalra', time: '4 min walk', note: '18th-century rose-sandstone stepwell', x: 260, y: 205 },
  { name: 'Ghanta Ghar', time: '7 min walk', note: 'Clock Tower & Sardar Market spice lanes', x: 410, y: 265 },
  { name: 'Navchokiya Blue Lanes', time: '9 min walk', note: 'Indigo-washed Brahmin quarters', x: 540, y: 165 },
  { name: 'Mehrangarh Fort', time: '14 min walk', note: '15th-century citadel on the rocky ridge', x: 675, y: 95 },
]

export default function NeighborhoodMap() {
  const sectionRef = useRef(null)
  const routePathRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = routePathRef.current
      if (!path) return
      const length = path.getTotalLength()

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      })

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="roots" ref={sectionRef} className="w-full py-24 md:py-32 px-6 md:px-12 bg-[#EDE2D2] text-[#1B3022]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.28em] text-[#6B2D2B] font-semibold">
            Jodhpur Roots
          </span>
          <h2 className="mt-3 font-serif text-4xl md:text-6xl font-semibold">
            Walk the Walled City
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#1B3022]/80">
            Step outside our teak-framed gate into living history—stepwells, spice bazaars, and the indigo lanes leading up to Mehrangarh.
          </p>
        </div>

        {/* 2D Illustrated Walking Route SVG */}
        <div className="bg-[#F5EFE6] border border-[#C59B4E]/50 p-4 md:p-8 shadow-sm overflow-x-auto">
          <svg viewBox="0 0 780 340" className="w-full min-w-[540px] h-auto" aria-label="Walking trail from Patwa Haveli to Mehrangarh Fort">
            {/* Subtle Blue City Grid Lines */}
            <g stroke="#1E2F4D" strokeOpacity="0.08" strokeWidth="1">
              <line x1="0" y1="90" x2="780" y2="90" />
              <line x1="0" y1="180" x2="780" y2="180" />
              <line x1="0" y1="270" x2="780" y2="270" />
              <line x1="160" y1="0" x2="160" y2="340" />
              <line x1="360" y1="0" x2="360" y2="340" />
              <line x1="560" y1="0" x2="560" y2="340" />
            </g>

            {/* Dotted Gold Walking Path */}
            <path
              ref={routePathRef}
              d="M 110 270 Q 185 215 260 205 T 410 265 Q 485 220 540 165 T 675 95"
              fill="none"
              stroke="#C59B4E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Landmark Nodes */}
            {LANDMARKS.map((lm) => (
              <g key={lm.name}>
                <circle
                  cx={lm.x}
                  cy={lm.y}
                  r={lm.highlight ? 10 : 7}
                  fill={lm.highlight ? '#6B2D2B' : '#1B3022'}
                  stroke="#C59B4E"
                  strokeWidth="2.5"
                />
                <text
                  x={lm.x}
                  y={lm.y - 18}
                  textAnchor="middle"
                  className="fill-[#1B3022] text-[12px] font-serif font-semibold"
                >
                  {lm.name}
                </text>
                <text
                  x={lm.x}
                  y={lm.y + 24}
                  textAnchor="middle"
                  className="fill-[#6B2D2B] text-[10px] font-mono uppercase"
                >
                  {lm.time}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Landmark Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {LANDMARKS.map((lm) => (
            <div
              key={lm.name}
              className={`p-4 border ${
                lm.highlight
                  ? 'bg-[#1B3022] text-[#F5EFE6] border-[#C59B4E]'
                  : 'bg-[#F5EFE6] text-[#1B3022] border-[#C59B4E]/35'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="inline-flex items-center gap-1 font-mono text-[#C59B4E]">
                  <Footprints size={13} />
                  {lm.time}
                </span>
                <MapPin size={13} className="text-[#C59B4E]" />
              </div>
              <h3 className="font-serif text-lg font-semibold">{lm.name}</h3>
              <p className={`mt-1 text-xs leading-relaxed ${lm.highlight ? 'text-[#F5EFE6]/80' : 'text-[#1B3022]/75'}`}>
                {lm.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
