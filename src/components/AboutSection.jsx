import { AGODA_INFO } from '../data/agodaInfo'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-24 px-6 md:px-12 bg-[#EFE8DE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
              About Us • Est. {AGODA_INFO.opened}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-tight">
              Two Centuries of <span className="italic">Marwari Living</span>
            </h2>
          </div>

          <div className="lg:col-span-7 text-[#2B211E]/85 leading-[1.8] space-y-4">
            <p>
              Originally opened in {AGODA_INFO.opened} and thoughtfully refreshed in {AGODA_INFO.renovated},
              Patwa Haweli is a 100+ year old traditional walled-city residence spanning 1,024 sq. ft. near
              Pungalpada &amp; Sarafon Ki Pole. Restored by Ravi &amp; Nupur Architects, the haweli
              preserves its central <em>noarah</em> courtyard, carved <em>jharokhas</em>, and rooftop
              terraces overlooking Mehrangarh Fort and Umaid Bhawan Palace.
            </p>
          </div>
        </div>

        {/* Compact Spec Strip */}
        <div className="mt-12 pt-8 border-t border-[#6B2D1A]/14 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.2em] text-[#6E625B]">
          <span>Check-in {AGODA_INFO.checkIn}</span>
          <span>•</span>
          <span>Check-out {AGODA_INFO.checkOut}</span>
          <span>•</span>
          <span>Reception till {AGODA_INFO.receptionUntil}</span>
          <span>•</span>
          <span>{AGODA_INFO.floors}</span>
          <span>•</span>
          <span>{AGODA_INFO.dining}</span>
        </div>
      </div>
    </section>
  )
}
