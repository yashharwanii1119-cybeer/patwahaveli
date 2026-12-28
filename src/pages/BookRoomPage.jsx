import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Calendar, Users, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { ROOMS } from '../data/rooms'
import { AGODA_INFO } from '../data/agodaInfo'
import { buildWhatsAppBookingUrl } from '../config/contact'
import ChamberLightbox from '../components/ChamberLightbox'

export default function BookRoomPage({ initialRoomId, onBackHome }) {
  const [selectedId, setSelectedId] = useState(initialRoomId || ROOMS[0].id)
  const [slideIdx, setSlideIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [requests, setRequests] = useState('')
  const touchStartX = useRef(null)

  useEffect(() => {
    if (initialRoomId && ROOMS.some((r) => r.id === initialRoomId)) {
      setSelectedId(initialRoomId)
      setSlideIdx(0)
    }
  }, [initialRoomId])

  const room = ROOMS.find((r) => r.id === selectedId) || ROOMS[0]
  const gallery = room.images?.length
    ? room.images
    : room.image
    ? [{ src: room.image, alt: room.alt }]
    : []
  const activeSlide = gallery[slideIdx] || gallery[0]

  const prevSlide = () => setSlideIdx((i) => (i === 0 ? gallery.length - 1 : i - 1))
  const nextSlide = () => setSlideIdx((i) => (i === gallery.length - 1 ? 0 : i + 1))

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || gallery.length <= 1) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta > 40) prevSlide()
    if (delta < -40) nextSlide()
    touchStartX.current = null
  }

  const buildBookingHref = () => {
    const details = [
      `${room.name} (${room.tariff} / night)`,
      checkIn ? `Check-in: ${checkIn}` : null,
      checkOut ? `Check-out: ${checkOut}` : null,
      `Guests: ${guests}`,
      requests ? `Notes: ${requests}` : null,
    ]
      .filter(Boolean)
      .join(' | ')
    return buildWhatsAppBookingUrl(details)
  }

  return (
    <div className="min-h-screen bg-[#F8F4EE] text-[#2B211E] pt-28 pb-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#9E472A] hover:text-[#6B2D1A] mb-8 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Patwa Haweli</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Slideable Room Gallery & Room Switcher */}
          <div className="lg:col-span-6 space-y-6">
            {activeSlide && (
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative overflow-hidden bg-[#EFE8DE] border border-[#6B2D1A]/14 select-none"
              >
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="w-full aspect-[4/3] object-cover object-[center_35%] haweli-photo-glow"
                />

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2B211E]/80 text-[#F8F4EE] border border-[#B89352]/40 text-[10px] uppercase tracking-[0.18em] hover:bg-[#9E472A] transition-colors cursor-pointer"
                >
                  <Maximize2 size={11} />
                  <span>View Full Image</span>
                </button>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous room photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#F8F4EE]/90 text-[#6B2D1A] border border-[#6B2D1A]/20 hover:bg-[#9E472A] hover:text-[#F8F4EE] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next room photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#F8F4EE]/90 text-[#6B2D1A] border border-[#6B2D1A]/20 hover:bg-[#9E472A] hover:text-[#F8F4EE] transition-colors cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#2B211E]/70 px-3 py-1.5 rounded-full">
                    {gallery.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        aria-label={`View photo ${i + 1}`}
                        onClick={() => setSlideIdx(i)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          i === slideIdx ? 'w-5 bg-[#B89352]' : 'w-1.5 bg-[#F8F4EE]/60'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
              </div>
            )}

            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A]">
                Chamber {room.num} • {room.tariff} / Night
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#6B2D1A]">{room.name}</h1>
              <p className="mt-2 text-xs text-[#6E625B]">{room.specs}</p>
              <p className="mt-4 text-sm text-[#2B211E]/80 leading-relaxed">{room.desc}</p>
            </div>

            <div className="pt-4 border-t border-[#6B2D1A]/14">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E625B] mb-3">
                Switch Chamber
              </p>
              <div className="flex flex-wrap gap-2">
                {ROOMS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(r.id)
                      setSlideIdx(0)
                    }}
                    className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                      r.id === room.id
                        ? 'bg-[#9E472A] text-[#F8F4EE] border-[#9E472A]'
                        : 'bg-[#EFE8DE] text-[#2B211E] border-[#6B2D1A]/20 hover:border-[#9E472A]'
                    }`}
                  >
                    {r.num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Stay Details & WhatsApp Handoff */}
          <div className="lg:col-span-6 bg-[#EFE8DE] border border-[#6B2D1A]/14 p-7 md:p-10 space-y-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A]">
                Direct Reservation
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[#6B2D1A]">Complete Your Inquiry</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6E625B] mb-1.5">
                  <Calendar size={13} /> Check-In
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F8F4EE] border border-[#6B2D1A]/20 text-sm"
                />
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6E625B] mb-1.5">
                  <Calendar size={13} /> Check-Out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F8F4EE] border border-[#6B2D1A]/20 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6E625B] mb-1.5">
                <Users size={13} /> Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8F4EE] border border-[#6B2D1A]/20 text-sm"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6E625B] mb-1.5">
                Special Requests
              </label>
              <textarea
                rows={3}
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                placeholder="Arrival time, airport pickup, or dietary notes..."
                className="w-full px-3.5 py-2.5 bg-[#F8F4EE] border border-[#6B2D1A]/20 text-sm"
              />
            </div>

            <div className="p-4 bg-[#F8F4EE] border border-[#6B2D1A]/14 text-xs text-[#6E625B] space-y-1">
              <p>
                Check-in from {AGODA_INFO.checkIn} • Check-out until {AGODA_INFO.checkOut} • Reception open until {AGODA_INFO.receptionUntil}.
              </p>
              <p>Government taxes applicable at checkout. Infants 0–2 stay free with existing bedding.</p>
            </div>

            <a
              href={buildBookingHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-3.5 bg-[#9E472A] text-[#F8F4EE] text-[11px] uppercase tracking-[0.22em] hover:bg-[#6B2D1A] transition-colors"
            >
              Confirm via WhatsApp →
            </a>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <ChamberLightbox
          room={room}
          slideIndex={slideIdx}
          onChangeSlide={setSlideIdx}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  )
}
