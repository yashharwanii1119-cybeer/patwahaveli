import { AGODA_INFO } from '../data/agodaInfo'
import { ABOUT_CHAPTERS } from '../data/aboutHaweli'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-24 px-6 md:px-12 bg-[#EFE8DE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
            About Us • Est. {AGODA_INFO.opened} • Refreshed {AGODA_INFO.renovated}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-tight">
            Two Centuries of <span className="italic">Marwari Living</span>
          </h2>
          <p className="mt-4 text-sm text-[#6E625B]">
            Restored by Ravi &amp; Nupur Architects • 1,024 sq. ft. Walled-City Footprint
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ABOUT_CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.id}
              className={`bg-[#F8F4EE] border border-[#6B2D1A]/14 p-7 md:p-9 ${
                idx === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89352] mb-2">
                {chapter.eyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#6B2D1A] mb-3">
                {chapter.title}
              </h3>
              <p className="text-sm sm:text-base text-[#2B211E]/85 leading-[1.8]">
                {chapter.body}
              </p>
            </article>
          ))}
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
