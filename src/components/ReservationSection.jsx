import { useState, useEffect } from 'react'
import { Calendar, Users, CheckCircle2, Phone, MessageCircle, Mail } from 'lucide-react'
import {
  WHATSAPP_NUMBER,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  CONTACT_EMAIL_HREF,
} from '../config/contact'

const SUITE_OPTIONS = [
  'The Timber-Beam Tibari Suite',
  'The Jharokha Courtyard Chamber',
  'The Blue City Chhatri Room',
  'The Ancestral Pol Alcove',
]

export default function ReservationSection({ selectedSuite }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    suite: selectedSuite || SUITE_OPTIONS[0],
    requests: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (selectedSuite) {
      setFormData((prev) => ({ ...prev, suite: selectedSuite }))
    }
  }, [selectedSuite])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reserve" className="w-full py-24 md:py-32 px-6 md:px-12 bg-[#1B3022] text-[#F5EFE6]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Concierge & Direct Contact */}
        <div className="lg:col-span-5">
          <span className="text-xs uppercase tracking-[0.28em] text-[#C59B4E] font-semibold">
            Direct Haveli Hospitality
          </span>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold leading-tight">
            Reserve Your Stay
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#F5EFE6]/80 leading-relaxed">
            Every stay includes morning kulhad chai in the chowk, a guided architectural walk of our Kadi-Patta timber roofs, and home-style Marwari breakfast.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 px-5 py-3.5 bg-[#C59B4E] text-[#1B3022] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#EDE2D2] transition-colors"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Haweli Concierge</span>
            </a>
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex items-center justify-center gap-3 px-5 py-3.5 border border-[#C59B4E]/50 text-[#F5EFE6] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#F5EFE6]/10 transition-colors"
            >
              <Phone size={16} className="text-[#C59B4E]" />
              <span>Call {CONTACT_PHONE}</span>
            </a>
            <a
              href={CONTACT_EMAIL_HREF}
              className="inline-flex items-center justify-center gap-3 px-5 py-3.5 border border-[#C59B4E]/50 text-[#F5EFE6] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#F5EFE6]/10 transition-colors"
            >
              <Mail size={16} className="text-[#C59B4E]" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>

        {/* Right: Inquiry Form */}
        <div className="lg:col-span-7 bg-[#F5EFE6] text-[#1B3022] p-7 md:p-10 border border-[#C59B4E]">
          {submitted ? (
            <div className="py-10 text-center flex flex-col items-center">
              <CheckCircle2 size={44} className="text-[#1B3022] mb-4" />
              <h3 className="font-serif text-3xl font-semibold">Khamma Ghani, {formData.name || 'Guest'}</h3>
              <p className="mt-3 max-w-md text-sm text-[#1B3022]/80 leading-relaxed">
                Your stay inquiry for <strong className="text-[#6B2D2B]">{formData.suite}</strong> has been received. Our family host in Jodhpur will confirm availability within 2 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 px-5 py-2.5 bg-[#1B3022] text-[#F5EFE6] text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C3A21] font-semibold mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Aarav Singhvi"
                  className="w-full px-3.5 py-2.5 bg-[#EDE2D2]/60 border border-[#5C3A21]/25 text-sm focus:outline-none focus:border-[#C59B4E]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C3A21] font-semibold mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="guest@example.com"
                  className="w-full px-3.5 py-2.5 bg-[#EDE2D2]/60 border border-[#5C3A21]/25 text-sm focus:outline-none focus:border-[#C59B4E]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#5C3A21] font-semibold mb-1.5">
                  <Calendar size={13} /> Check-In
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkIn}
                  onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#EDE2D2]/60 border border-[#5C3A21]/25 text-sm focus:outline-none focus:border-[#C59B4E]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#5C3A21] font-semibold mb-1.5">
                  <Calendar size={13} /> Check-Out
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkOut}
                  onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#EDE2D2]/60 border border-[#5C3A21]/25 text-sm focus:outline-none focus:border-[#C59B4E]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#5C3A21] font-semibold mb-1.5">
                  <Users size={13} /> Guests
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#EDE2D2]/60 border border-[#5C3A21]/25 text-sm focus:outline-none focus:border-[#C59B4E]"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C3A21] font-semibold mb-1.5">
                  Preferred Suite
                </label>
                <select
                  value={formData.suite}
                  onChange={(e) => setFormData({ ...formData, suite: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#EDE2D2]/60 border border-[#5C3A21]/25 text-sm focus:outline-none focus:border-[#C59B4E]"
                >
                  {SUITE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#5C3A21] font-semibold mb-1.5">
                  Special Requests (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.requests}
                  onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                  placeholder="Airport transfer from Jodhpur (JDH), dietary preferences, or early check-in..."
                  className="w-full px-3.5 py-2.5 bg-[#EDE2D2]/60 border border-[#5C3A21]/25 text-sm focus:outline-none focus:border-[#C59B4E]"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#6B2D2B] text-[#F5EFE6] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#1B3022] transition-colors cursor-pointer"
                >
                  Request Reservation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
