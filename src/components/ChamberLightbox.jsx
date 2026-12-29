import { useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { buildWhatsAppBookingUrl } from '../config/contact'

export default function ChamberLightbox({ room, slideIndex, onChangeSlide, onClose }) {
  const touchStartX = useRef(null)

  const gallery = room?.images?.length
    ? room.images
    : room
    ? [{ src: room.image, alt: room.alt }]
    : []

  const active = gallery[slideIndex] || gallery[0]

  useEffect(() => {
    if (!room) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (gallery.length > 1 && e.key === 'ArrowLeft') {
        onChangeSlide?.(slideIndex === 0 ? gallery.length - 1 : slideIndex - 1)
      }
      if (gallery.length > 1 && e.key === 'ArrowRight') {
        onChangeSlide?.(slideIndex === gallery.length - 1 ? 0 : slideIndex + 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [room, slideIndex, gallery.length, onChangeSlide, onClose])

  if (!room || !active) return null

  const prev = () => onChangeSlide?.(slideIndex === 0 ? gallery.length - 1 : slideIndex - 1)
  const next = () => onChangeSlide?.(slideIndex === gallery.length - 1 ? 0 : slideIndex + 1)

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || gallery.length <= 1) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta > 40) prev()
    if (delta < -40) next()
    touchStartX.current = null
  }

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#2B211E]/92 backdrop-blur-sm flex flex-col justify-between p-4 md:p-8 text-[#F8F4EE]"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-[#B89352]/25"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B89352]">
            Chamber {room.num} • {slideIndex + 1} / {gallery.length}
          </span>
          <h3 className="font-serif text-xl md:text-2xl font-light text-[#F8F4EE]">
            {room.name}
          </h3>
        </div>

        <button
          type="button"
          aria-label="Close full image"
          onClick={onClose}
          className="p-2 border border-[#B89352]/40 text-[#F8F4EE] hover:bg-[#9E472A] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Uncropped Image */}
      <div
        className="relative flex-1 flex items-center justify-center my-4"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={active.src}
          alt={active.alt}
          className="object-contain max-h-[85vh] max-w-[92vw] w-auto mx-auto"
        />

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-2.5 bg-[#2B211E]/80 border border-[#B89352]/40 text-[#F8F4EE] hover:bg-[#9E472A] transition-colors cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-2.5 bg-[#2B211E]/80 border border-[#B89352]/40 text-[#F8F4EE] hover:bg-[#9E472A] transition-colors cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Bottom Action */}
      <div
        className="max-w-6xl w-full mx-auto flex items-center justify-between pt-3 border-t border-[#B89352]/25"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs text-[#F8F4EE]/75">{room.tariff} / Night</span>
        <a
          href={buildWhatsAppBookingUrl(room.name, room.tariff)}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 bg-[#9E472A] text-[#F8F4EE] text-[11px] uppercase tracking-[0.2em] hover:bg-[#6B2D1A] transition-colors"
        >
          Confirm via WhatsApp →
        </a>
      </div>
    </div>
  )
}
