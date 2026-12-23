import corridorImg from '../assets/corridor-spaces.jpg'

export default function SpacesSection() {
  return (
    <section
      id="spaces"
      className="w-full py-28 px-6 md:px-12 bg-[#F8F4EE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
            Spaces &amp; Courtyards
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-tight">
            Light, Lime &amp; <span className="italic">Quiet Corners</span>
          </h2>
          <p className="mt-6 text-[#2B211E]/80 leading-[1.8]">
            Sunlit lime-washed corridors connect the haveli’s seven chambers—framed by antique wooden
            doorways, red arched cutout transoms, handcrafted terracotta sculptures, and warm afternoon shadows.
          </p>
        </div>

        <div className="lg:col-span-7 overflow-hidden bg-[#EFE8DE]">
          <img
            src={corridorImg}
            alt="Sunlit lime-washed corridor at Patwa Haveli with wooden doorway, red arched transoms, and terracotta horse sculpture"
            className="w-full aspect-[16/10] object-cover"
          />
        </div>
      </div>
    </section>
  )
}
