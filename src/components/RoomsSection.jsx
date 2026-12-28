import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { ROOMS } from '../data/rooms'
import ChamberLightbox from './ChamberLightbox'

export default function RoomsSection({ onBookRoom }) {
  const [lightboxRoom, setLightboxRoom] = useState(null)
  const [lightboxIdx, setLightboxIdx] = useState(0)
  return (
    <section
      id="chambers"
      className="w-full py-28 px-6 md:px-12 bg-[#F8F4EE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
            The Seven-Room Collection
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A]">
            Curated <span className="italic">Chambers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.map((room) => (
            <article
              key={room.id}
              className="bg-[#EFE8DE]/60 border border-[#6B2D1A]/14 flex flex-col justify-between transition-colors hover:bg-[#EFE8DE]"
            >
              <div>
                {room.image && (
                  <div className="relative overflow-hidden bg-[#EFE8DE]">
                    <img
                      src={room.image}
                      alt={room.alt}
                      className="w-full aspect-[4/3] object-cover object-[center_35%] haweli-photo-glow transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setLightboxRoom(room)
                        setLightboxIdx(0)
                      }}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2B211E]/80 text-[#F8F4EE] border border-[#B89352]/40 text-[10px] uppercase tracking-[0.18em] hover:bg-[#9E472A] transition-colors cursor-pointer"
                    >
                      <Maximize2 size={11} />
                      <span>View Full Image</span>
                    </button>
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#6E625B] mb-2">
                    <span className="font-serif text-lg text-[#B89352]">Chamber {room.num}</span>
                    <span>{room.tariff} / Night</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#6B2D1A] leading-snug">{room.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#B85A3A]">
                    {room.theme}
                  </p>
                  <p className="mt-3 text-sm text-[#2B211E]/80 leading-relaxed">{room.desc}</p>
                  <p className="mt-3 text-xs text-[#6E625B]">{room.specs}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onBookRoom?.(room.id)}
                  className="w-full py-3 bg-[#9E472A] text-[#F8F4EE] text-[11px] uppercase tracking-[0.22em] hover:bg-[#6B2D1A] transition-colors cursor-pointer"
                >
                  Select &amp; Book
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ChamberLightbox
        room={lightboxRoom}
        slideIndex={lightboxIdx}
        onChangeSlide={setLightboxIdx}
        onClose={() => setLightboxRoom(null)}
      />
    </section>
  )
}
