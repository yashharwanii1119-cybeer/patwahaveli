import { ArrowUpRight, Maximize2, Wind, Eye } from 'lucide-react'
import { buildWhatsAppBookingUrl } from '../config/contact'

const SUITES = [
  {
    id: 'tibari',
    name: 'The Teak-Beam Tibari Suite',
    tagline: 'Original 1892 Sagon Teak Rafters',
    ceiling: '13.5 ft Kadi-Patta Roof',
    view: 'Central Chowk & Arches',
    ventilation: 'Triple-aspect Jali Breeze',
    tariff: '₹14,500',
    desc: 'Ground-level heritage suite featuring exposed hand-hewn teak joists, warm chuna lime walls, and direct verandah access.',
  },
  {
    id: 'jharokha',
    name: 'The Jharokha Courtyard Chamber',
    tagline: 'Carved Sandstone Bay Window',
    ceiling: '12 ft Timber-Plank Roof',
    view: 'Old City Pol & Courtyard',
    ventilation: 'Projecting Jharokha Alcove',
    tariff: '₹12,500',
    desc: 'Cushioned bay seating inside an authentic carved Chhitar sandstone jharokha overlooking the quiet walled-city lane.',
  },
  {
    id: 'darwaza',
    name: 'The Darwaza Heritage Room',
    tagline: 'Above the Carved Pol Entrance',
    ceiling: '12 ft Teak & Sandstone',
    view: 'Pol Darwaza & Blue Lanes',
    ventilation: 'Cross-Ventilated Casements',
    tariff: '₹11,500',
    desc: 'Set directly above the grand entrance archway, featuring antique brass hardware, woven dhurries, and warm lantern lighting.',
  },
  {
    id: 'chhatri',
    name: 'The Chhatri Rooftop Alcove',
    tagline: 'Upper-Terrace Fort Sanctuary',
    ceiling: '11.5 ft Insulated Timber',
    view: 'Mehrangarh Fort Ridge',
    ventilation: 'Private Sunset Terrace',
    tariff: '₹16,500',
    desc: 'Perched on the upper level with an exclusive sandstone chhatri sit-out facing Mehrangarh Fort at golden hour.',
  },
]

export default function SuitesSection() {
  return (
    <section
      id="chambers"
      className="w-full py-24 md:py-32 px-6 md:px-12 bg-[#2C1B12] text-[#E6D5BE] border-t border-[#D4A359]/25"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-[#D4A359] font-semibold">
              Heritage Chambers &amp; Suites
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#E6D5BE]">
              Sanctuaries of Teak &amp; Sandstone
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#D4BC9A]">
            Fourteen decades of Marwari craftsmanship, restored with breathable lime plaster and original timber roofs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SUITES.map((suite, idx) => (
            <article
              key={suite.id}
              className="bg-[#E6D5BE] text-[#1F130C] border-2 border-[#D4A359] p-7 md:p-9 flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#4A2C18]/20 pb-4 mb-5">
                  <span className="font-mono text-xs text-[#6E4226] font-bold tracking-widest">
                    CHAMBER 0{idx + 1}
                  </span>
                  <span className="font-display text-xl font-bold text-[#1F130C]">
                    {suite.tariff}{' '}
                    <span className="font-sans text-xs font-normal text-[#4A2C18]">/ night</span>
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#1F130C]">{suite.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6E4226] font-semibold">
                  {suite.tagline}
                </p>
                <p className="mt-4 text-sm text-[#2C1B12] leading-relaxed">{suite.desc}</p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-[#4A2C18]/20 text-xs text-[#2C1B12] font-medium">
                  <div className="flex items-center gap-2">
                    <Maximize2 size={14} className="text-[#6E4226] shrink-0" />
                    <span>{suite.ceiling}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye size={14} className="text-[#6E4226] shrink-0" />
                    <span>{suite.view}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind size={14} className="text-[#6E4226] shrink-0" />
                    <span>{suite.ventilation}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-4">
                <a
                  href={buildWhatsAppBookingUrl(suite.name, suite.tariff)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#1F130C] text-[#E8B968] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#4A2C18] transition-colors"
                >
                  <span>Book This Chamber</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
