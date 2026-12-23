import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { buildWhatsAppBookingUrl } from '../config/contact'

export default function Navbar({ onScrollTo }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    onScrollTo?.(href)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F8F4EE]/95 backdrop-blur-md border-b border-[#6B2D1A]/14 py-3.5 text-[#2B211E]'
          : 'bg-transparent py-6 text-[#F8F4EE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-3 items-center">
        {/* Left Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#story"
            onClick={(e) => handleLink(e, '#story')}
            className="text-[11px] uppercase tracking-[0.22em] hover:opacity-70 transition-opacity"
          >
            The Haveli
          </a>
          <a
            href="#chambers"
            onClick={(e) => handleLink(e, '#chambers')}
            className="text-[11px] uppercase tracking-[0.22em] hover:opacity-70 transition-opacity"
          >
            Chambers
          </a>
          <a
            href="#spaces"
            onClick={(e) => handleLink(e, '#spaces')}
            className="text-[11px] uppercase tracking-[0.22em] hover:opacity-70 transition-opacity"
          >
            Spaces
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>

        {/* Centered Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLink(e, '#hero')}
          className="text-center justify-self-center"
        >
          <span className="font-serif text-lg md:text-xl tracking-[0.24em] uppercase block leading-none">
            Patwa Haveli
          </span>
          <span
            className={`text-[9px] uppercase tracking-[0.3em] block mt-1 ${
              scrolled ? 'text-[#6E625B]' : 'text-[#F8F4EE]/80'
            }`}
          >
            Jodhpur
          </span>
        </a>

        {/* Right Actions */}
        <div className="flex items-center justify-end gap-7">
          <a
            href="#location"
            onClick={(e) => handleLink(e, '#location')}
            className="hidden md:inline-block text-[11px] uppercase tracking-[0.22em] hover:opacity-70 transition-opacity"
          >
            Location
          </a>
          <a
            href={buildWhatsAppBookingUrl('General Stay Inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#9E472A] text-[#F8F4EE] text-[11px] uppercase tracking-[0.22em] hover:bg-[#6B2D1A] transition-colors"
          >
            Reserve
          </a>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F8F4EE] text-[#2B211E] border-b border-[#6B2D1A]/14 px-6 py-6 flex flex-col gap-4 mt-3">
          <a href="#story" onClick={(e) => handleLink(e, '#story')} className="text-[11px] uppercase tracking-[0.22em] py-1 border-b border-[#6B2D1A]/10">
            The Haveli
          </a>
          <a href="#chambers" onClick={(e) => handleLink(e, '#chambers')} className="text-[11px] uppercase tracking-[0.22em] py-1 border-b border-[#6B2D1A]/10">
            Chambers
          </a>
          <a href="#spaces" onClick={(e) => handleLink(e, '#spaces')} className="text-[11px] uppercase tracking-[0.22em] py-1 border-b border-[#6B2D1A]/10">
            Spaces
          </a>
          <a href="#location" onClick={(e) => handleLink(e, '#location')} className="text-[11px] uppercase tracking-[0.22em] py-1">
            Location
          </a>
        </div>
      )}
    </header>
  )
}
