import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LAYERS = [
  {
    index: '01 / 03',
    title: 'Hand-Hewn Sagon Teak Joists & Wooden Planks',
    term: 'Kadi-Patta',
    note: 'Authentic exposed timber rafters laid by master carpenters generations ago to breathe with Rajasthan’s extreme seasons.',
  },
  {
    index: '02 / 03',
    title: 'Earthen Mitti & Chuna Thermal Roof Bed',
    term: 'Lime & Clay Insulation',
    note: 'A traditional insulating bed resting above the wooden planks, keeping chambers naturally cool in May heat and warm on winter nights.',
  },
  {
    index: '03 / 03',
    title: 'Load-Bearing Chhitar Sandstone & Jali Ventilation',
    term: 'Chowk Stack Effect',
    note: 'Delicate airflow streamlines drift through latticed stone windows into the open central courtyard, drawing warm air upward.',
  },
]

export default function WoodenRoofAnatomy() {
  const sectionRef = useRef(null)
  const [activeLayer, setActiveLayer] = useState(0)

  const layer1Ref = useRef(null)
  const layer2Ref = useRef(null)
  const layer3Ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prepStroke = (el) => {
        if (!el) return
        el.querySelectorAll('path, rect, line').forEach((node) => {
          if (typeof node.getTotalLength === 'function') {
            const len = node.getTotalLength()
            gsap.set(node, { strokeDasharray: len, strokeDashoffset: len })
          }
        })
      }

      prepStroke(layer1Ref.current)
      prepStroke(layer2Ref.current)
      prepStroke(layer3Ref.current)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=220%',
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(2, Math.floor(self.progress * 3))
            setActiveLayer(idx)
          },
        },
      })

      const drawGroup = (el) => {
        if (!el) return
        return gsap.to(el.querySelectorAll('path, rect, line'), {
          strokeDashoffset: 0,
          duration: 1,
          stagger: 0.04,
          ease: 'none',
        })
      }

      tl.add(drawGroup(layer1Ref.current))
        .add(drawGroup(layer2Ref.current))
        .add(drawGroup(layer3Ref.current))
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#F7F3EC] text-[#1C1917] py-16 md:py-24 px-6 md:px-12 flex items-center border-t border-[#1C1917]/12"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column (60%): Museum-Grade 2D Architectural Cross-Section */}
        <div className="lg:col-span-7 border border-[#1C1917]/12 bg-[#EFE8DC]/45 p-6 md:p-10">
          <div className="flex items-center justify-between border-b border-[#1C1917]/12 pb-3 mb-6">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#5E3D26]">
              Plate I — Anatomy of the Wooden Roofs
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#1C1917]/50">
              Section A–A′
            </span>
          </div>

          <svg viewBox="0 0 640 380" className="w-full h-auto" aria-label="Architectural cross-section of Patwa Haveli">
            {/* Base Plinth */}
            <line x1="24" y1="340" x2="616" y2="340" stroke="#1C1917" strokeWidth="1.2" strokeOpacity="0.3" />

            {/* LAYER 01: Hand-Hewn Sagon Teak Joists & Wooden Planks */}
            <g ref={layer1Ref} stroke="#5E3D26" strokeWidth="1.3" fill="none">
              <rect x="64" y="88" width="512" height="12" />
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x={82 + i * 42} y="100" width="14" height="22" />
              ))}
            </g>

            {/* LAYER 02: Earthen Mitti & Chuna Thermal Roof Bed */}
            <g ref={layer2Ref} stroke="#9C7A54" strokeWidth="1.2" fill="none">
              <rect x="64" y="60" width="512" height="28" />
              <line x1="64" y1="74" x2="576" y2="74" />
            </g>

            {/* LAYER 03: Load-Bearing Chhitar Sandstone & Jali Ventilation */}
            <g ref={layer3Ref} stroke="#1C1917" strokeWidth="1.2" fill="none">
              {/* Left Sandstone Wall */}
              <rect x="64" y="122" width="46" height="218" />
              {/* Right Sandstone Wall with Jali */}
              <rect x="530" y="122" width="46" height="78" />
              <rect x="530" y="266" width="46" height="74" />
              <rect x="538" y="200" width="30" height="66" stroke="#B59155" />
              <line x1="553" y1="200" x2="553" y2="266" stroke="#B59155" />
              <line x1="538" y1="233" x2="568" y2="233" stroke="#B59155" />

              {/* Delicate Airflow Streamlines */}
              <path d="M604 233 Q470 233 385 268 T250 245" stroke="#1A2E26" strokeWidth="1.1" />
              <path d="M250 245 Q215 180 225 128" stroke="#1A2E26" strokeWidth="1.1" />
            </g>
          </svg>
        </div>

        {/* Right Column (40%): Editorial Narrative Chapters */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#9C7A54]">
              Structural Monograph
            </span>
            <h2 className="mt-2 font-serif text-3xl md:text-5xl font-light text-[#1C1917] leading-tight">
              Anatomy of the <span className="italic">Wooden Roofs</span>
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-[#1C1917]/12 border-t border-b border-[#1C1917]/12">
            {LAYERS.map((layer, idx) => {
              const isActive = idx === activeLayer
              return (
                <div
                  key={layer.index}
                  className={`py-5 transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#5E3D26] mb-1.5">
                    <span>{layer.index}</span>
                    <span className="italic font-serif text-sm tracking-normal capitalize text-[#B59155]">
                      {layer.term}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl text-[#1C1917]">
                    {layer.title}
                  </h3>
                  {isActive && (
                    <p className="mt-2 text-sm text-[#1C1917]/75 leading-relaxed font-light">
                      {layer.note}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
