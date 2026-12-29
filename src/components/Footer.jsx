import {
  buildWhatsAppBookingUrl,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  WHATSAPP_NUMBER,
} from '../config/contact'

export default function Footer() {
  return (
    <footer className="w-full bg-[#6B2D1A] text-[#F8F4EE] py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F8F4EE]/15">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl tracking-[0.22em] uppercase">Patwa Haweli</p>
          <p className="text-xs text-[#F8F4EE]/75 mt-2">www.patwaHawelijodhpur.com</p>
          <p className="text-sm font-medium text-[#F8F4EE] mt-4 leading-relaxed max-w-sm">
            at Sarafa Bazaar &amp; Pungal Pada, Old Walled City, Jodhpur, Rajasthan 342001
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#F8F4EE]/65">
            Contact &amp; Reservations
          </span>
          <a
            href={CONTACT_PHONE_HREF}
            className="text-sm text-[#F8F4EE] tabular-nums hover:underline underline-offset-4 decoration-[#B89352] w-fit"
          >
            Call: {CONTACT_PHONE}
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#F8F4EE] tabular-nums hover:underline underline-offset-4 decoration-[#B89352] w-fit"
          >
            WhatsApp: +91 {WHATSAPP_NUMBER.slice(2)}
          </a>
          <a
            href={CONTACT_EMAIL_HREF}
            className="text-sm text-[#F8F4EE] break-all hover:underline underline-offset-4 decoration-[#B89352] w-fit"
          >
            Email: {CONTACT_EMAIL}
          </a>
          <a
            href={buildWhatsAppBookingUrl('General Stay Inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 text-sm text-[#F8F4EE] underline underline-offset-4 decoration-[#B89352] hover:opacity-80 transition-opacity w-fit"
          >
            Inquire via WhatsApp →
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#F8F4EE]/65">
            Connect
          </span>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#F8F4EE]/85 hover:text-[#F8F4EE] transition-colors w-fit"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F4EE]/65">
        <span>© {new Date().getFullYear()} Patwa Haweli, Jodhpur. All rights reserved.</span>
        <span className="uppercase tracking-[0.2em] text-[10px]">Managed by VECTORA</span>
      </div>
    </footer>
  )
}
