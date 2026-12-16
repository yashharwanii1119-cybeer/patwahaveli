import { Phone, MessageCircle } from 'lucide-react'
import { buildWhatsAppBookingUrl } from '../config/contact'

export default function Footer() {
  return (
    <footer className="w-full bg-[#160D08] text-[#D4BC9A] py-14 px-6 md:px-12 border-t border-[#D4A359]/35">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-2xl font-bold text-[#E6D5BE] tracking-wider">
            PATWA HAVELI
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4A359] mt-1.5">
            Near Toorji Ka Jhalra • Old Walled City, Jodhpur, Rajasthan 342001
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={buildWhatsAppBookingUrl('General Stay Inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4A359] text-[#1F130C] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E8B968] transition-colors"
          >
            <MessageCircle size={15} />
            <span>WhatsApp Concierge</span>
          </a>
          <a
            href="tel:+912912600000"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D4A359]/50 text-[#E6D5BE] text-xs uppercase tracking-[0.18em] hover:bg-[#2C1B12] transition-colors"
          >
            <Phone size={15} className="text-[#D4A359]" />
            <span>+91 291 260 0000</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-[#D4A359]/15 text-xs text-[#D4BC9A]/60">
        © {new Date().getFullYear()} Patwa Haveli Heritage Hospitality. Built with Chhitar Sandstone &amp; Ancestral Timber.
      </div>
    </footer>
  )
}
