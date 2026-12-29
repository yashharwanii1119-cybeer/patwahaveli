import fortTerraceNightImg from '../assets/IMG_9840.JPG'
import jaaliDuskImg from '../assets/IMG_9843.JPG'
import canopyEveningImg from '../assets/IMG_9874.JPG'
import bambooLampImg from '../assets/IMG_9890.JPG'

export default function SpacesSection() {
  return (
    <section
      id="spaces"
      className="w-full py-28 px-6 md:px-12 bg-[#F8F4EE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
              Spaces &amp; Courtyards
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-tight">
              Noarah Courtyard &amp; <span className="italic">Al-Fresco Terraces</span>
            </h2>
            <p className="mt-6 text-[#2B211E]/80 leading-[1.8]">
              An illuminated tunnel entrance opens into the central <em>noarah</em> courtyard—dressed
              with sheer voile curtains, hanging bamboo lights, handmade colourful durries, and antique
              brass artefacts—ascending to two thermal-insulated rooftop terraces for Al-Fresco dining.
            </p>
          </div>

          <div className="lg:col-span-7 overflow-hidden bg-[#EFE8DE]">
            <img
              src={fortTerraceNightImg}
              alt="Rooftop terrace seating overlooking illuminated Mehrangarh Fort at night"
              className="w-full aspect-[16/10] object-cover object-[center_35%] haweli-photo-glow"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="overflow-hidden bg-[#EFE8DE]">
            <img
              src={canopyEveningImg}
              alt="Evening rooftop canopy and courtyard steps at Patwa Haweli"
              className="w-full aspect-[4/3] object-cover object-[center_35%] haweli-photo-glow"
            />
          </div>
          <div className="overflow-hidden bg-[#EFE8DE]">
            <img
              src={bambooLampImg}
              alt="Woven bamboo pendant lamp casting warm radial light patterns at Patwa Haweli"
              className="w-full aspect-[4/3] object-cover object-[center_35%] haweli-photo-glow"
            />
          </div>
          <div className="overflow-hidden bg-[#EFE8DE]">
            <img
              src={bambooLampImg}
              alt="Woven bamboo pendant lamp casting warm radial light patterns at Patwa Haweli"
              className="w-full aspect-[4/3] object-cover object-[center_35%] haweli-photo-glow"
            />
          </div>
          <div className="overflow-hidden bg-[#EFE8DE]">
            <img
              src={fortTerraceNightImg}
              alt="Rooftop terrace seating overlooking illuminated Mehrangarh Fort at night"
              className="w-full aspect-[4/3] object-cover object-[center_35%] haweli-photo-glow"
            />
          </div>
          <div className="overflow-hidden bg-[#EFE8DE]">
            <img
              src={jaaliDuskImg}
              alt="Lantern-lit carved jaali parapet wall and potted plants at dusk"
              className="w-full aspect-[4/3] object-cover object-[center_35%] haweli-photo-glow"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
