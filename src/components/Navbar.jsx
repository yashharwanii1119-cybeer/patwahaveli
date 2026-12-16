import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { buildWhatsAppBookingUrl } from '../config/contact'

const NAV_LINKS = [
  { label: 'The Gates', href: '#gates' },
  { label: 'Old Jodhpur Map', href: '#map' },
  { label: 'Wooden Roofs', href: '#roofs' },
  { label: 'Chambers', href: '#chambers' },
]

export default function Navbar({ onScrollTo }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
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
          ? 'bg-[#1F130C]/92 backdrop-blur-md border-b border-[#D4A359]/30 py-3.5 shadow-lg'
          : 'bg-gradient-to-b from-[#1F130C]/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <a
          href="#gates"
          onClick={(e) => handleLink(e, '#gates')}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 border border-[#D4A359] bg-[#2C1B12] flex items-center justify-center rounded-t-full">
            <span className="font-display text-base text-[#E8B968] font-semibold">P</span>
          </div>
          <div>
            <span className="font-display text-lg md:text-xl tracking-[0.18em] text-[#E6D5BE] block leading-none">
              PATWA HAVELI
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4A359]">
              Walled City • Jodhpur
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              className="text-xs uppercase tracking-[0.2em] text-[#D4BC9A] hover:text-[#E8B968] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={buildWhatsAppBookingUrl('General Stay Inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#D4A359] text-[#1F130C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E8B968] transition-colors"
          >
            Book Stay
          </a>
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-[#E6D5BE]"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#1F130C] border-b border-[#D4A359]/30 px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              className="text-xs uppercase tracking-[0.2em] text-[#E6D5BE] py-2 border-b border-[#D4A359]/15"
            >
              {link.label}
            </a>
          ))}
          <a
            href={buildWhatsAppBookingUrl('General Stay Inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="w-full text-center py-3 bg-[#D4A359] text-[#1F130C] text-xs uppercase tracking-[0.2em] font-semibold"
          >
            Book Stay
          </a>
        </div>
      )}
    </header>
  )
}
