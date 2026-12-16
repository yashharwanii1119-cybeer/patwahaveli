export default function WoodenRoofsSection() {
  const pillars = [
    {
      num: '01',
      title: 'Hand-Hewn Sagon Teak Rafters',
      sub: 'Kadi-Patta Ceilings',
      desc: 'Exposed Burma and Marwar teak joists laid overhead by master carpenters, flexing naturally with the desert seasons.',
    },
    {
      num: '02',
      title: 'Thick Chhitar Sandstone Walls',
      sub: 'Thermal Mass Masonry',
      desc: '24-inch hand-dressed Jodhpur sandstone bound in slaked lime mortar, trapping cool night air through scorching afternoons.',
    },
    {
      num: '03',
      title: 'Cool Jharokha Breezes',
      sub: 'Central Chowk Ventilation',
      desc: 'Carved latticed stone balconies draw evening breezes inward while warm air rises out of the open courtyard.',
    },
    {
      num: '04',
      title: 'Lantern-Lit Marwari Evenings',
      sub: 'Authentic Old-Time Living',
      desc: 'Brass mashals, low wooden bajot seating, and home-style Jodhpur kitchen recipes shared beneath the timbered verandah.',
    },
  ]

  return (
    <section
      id="roofs"
      className="w-full py-24 md:py-32 px-6 md:px-12 bg-[#1F130C] text-[#E6D5BE] border-t border-[#D4A359]/25"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.28em] text-[#D4A359] font-semibold">
              Roots of Old Jodhpur
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#E6D5BE] leading-tight">
              Beneath the Ancestral Wooden Roofs
            </h2>
            <p className="mt-4 font-serif italic text-xl text-[#D4BC9A]">
              How old-time Jodhpur families lived in harmony with the Thar desert—sheltered by teak, sandstone, and shade.
            </p>
          </div>

          {/* Realistic Wooden Roof Cross-Section Plate */}
          <div className="lg:col-span-6 bg-[#2C1B12] border border-[#D4A359]/45 p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D4A359]/25 pb-2.5 mb-4">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4A359] font-semibold">
                Sectional Cut • Kadi-Patta &amp; Chhitar Masonry
              </span>
              <span className="text-[11px] font-mono text-[#D4BC9A]">1892</span>
            </div>

            <svg viewBox="0 0 560 260" className="w-full h-auto" aria-label="Wooden roof architectural cross-section">
              <defs>
                <linearGradient id="roofEarthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4BC9A" />
                  <stop offset="100%" stopColor="#A67449" />
                </linearGradient>
                <linearGradient id="plankGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5E3D26" />
                  <stop offset="50%" stopColor="#4A2C18" />
                  <stop offset="100%" stopColor="#3B2314" />
                </linearGradient>
                <linearGradient id="stoneSectionGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8C5E3C" />
                  <stop offset="100%" stopColor="#4A2C18" />
                </linearGradient>
                <filter id="aoShadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#0D0704" floodOpacity="0.65" />
                </filter>
              </defs>

              {/* Earthen Mitti & Chuna Lime Thermal Bed */}
              <rect x="40" y="34" width="480" height="28" fill="url(#roofEarthGrad)" stroke="#D4A359" strokeWidth="1" />
              <line x1="40" y1="48" x2="520" y2="48" stroke="#6E4226" strokeWidth="1" strokeDasharray="4 4" />

              {/* Hand-Split Wooden Planks */}
              <rect x="40" y="62" width="480" height="14" fill="url(#plankGrad)" stroke="#1F130C" strokeWidth="1" />

              {/* Kadi-Patta Sagon Teak Joists with Cast Shadows */}
              <g filter="url(#aoShadow)">
                {Array.from({ length: 11 }).map((_, i) => (
                  <rect
                    key={i}
                    x={56 + i * 42}
                    y="76"
                    width="16"
                    height="24"
                    fill="#5E3D26"
                    stroke="#D4A359"
                    strokeWidth="0.9"
                  />
                ))}
              </g>

              {/* Thick Chhitar Sandstone Walls */}
              <rect x="40" y="100" width="44" height="135" fill="url(#stoneSectionGrad)" stroke="#D4A359" strokeWidth="1.2" />
              <rect x="476" y="100" width="44" height="135" fill="url(#stoneSectionGrad)" stroke="#D4A359" strokeWidth="1.2" />

              {/* Ground Plinth */}
              <line x1="20" y1="235" x2="540" y2="235" stroke="#D4A359" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item) => (
            <div
              key={item.num}
              className="p-8 bg-[#2C1B12] border border-[#D4A359]/35 hover:border-[#E8B968] transition-colors duration-300 shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-[#D4A359]/20 pb-3 mb-5">
                <span className="font-mono text-xs text-[#E8B968] font-semibold">{item.num}</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359]">{item.sub}</span>
              </div>
              <h3 className="font-display text-xl md:text-2xl text-[#E6D5BE] mb-3">{item.title}</h3>
              <p className="text-sm text-[#D4BC9A] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
