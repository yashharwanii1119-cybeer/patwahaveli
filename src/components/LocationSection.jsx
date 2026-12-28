import { MapPin, ExternalLink } from 'lucide-react'

const PROXIMITY = [
  { place: 'Pungalpada & Sarafon Ki Pole', time: 'Immediate locality' },
  { place: 'Ghanta Ghar & Sardar Market', time: '5 min walk' },
  { place: 'Mehrangarh Fort', time: '12 min walk' },
  { place: 'Umaid Bhawan Palace', time: '15 min drive' },
]

export default function LocationSection() {
  return (
    <section id="location" className="w-full py-28 px-6 md:px-12 bg-[#EFE8DE] text-[#2B211E]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
            Getting Here
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-tight">
            In the Old Walled City of <span className="italic">Jodhpur</span>
          </h2>
          <p className="mt-5 text-[#2B211E]/80 leading-[1.8] max-w-lg">
            Tucked beside Pungalpada and Sarafon Ki Pole inside Jodhpur’s historic six-gate walled city,
            Patwa Haweli offers views of Mehrangarh Fort and Umaid Bhawan Palace.
          </p>

          <div className="mt-8">
            <a
              href="https://maps.google.com/?q=Pungalpada+Jodhpur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#9E472A] pb-1 border-b border-[#9E472A] hover:text-[#6B2D1A] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#F8F4EE] border border-[#6B2D1A]/14 p-8 md:p-10">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#6E625B] pb-4 border-b border-[#6B2D1A]/14">
            <MapPin size={14} className="text-[#9E472A]" />
            <span>Old City Proximity</span>
          </div>

          <ul className="divide-y divide-[#6B2D1A]/14">
            {PROXIMITY.map((item) => (
              <li key={item.place} className="py-4 flex items-center justify-between text-sm">
                <span className="text-[#2B211E]">{item.place}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E625B]">
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
