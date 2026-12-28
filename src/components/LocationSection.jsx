import { useState } from 'react'
import { MapPin, ExternalLink, Copy, Check } from 'lucide-react'
import { AGODA_INFO } from '../data/agodaInfo'

export default function LocationSection() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(AGODA_INFO.address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="location" className="w-full py-28 px-6 md:px-12 bg-[#EFE8DE] text-[#2B211E]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
            Address &amp; Getting Here
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-tight">
            In the Old Walled City of <span className="italic">Jodhpur</span>
          </h2>

          <div className="mt-6 p-5 bg-[#F8F4EE] border border-[#6B2D1A]/14">
            <p className="text-sm text-[#2B211E] leading-relaxed">{AGODA_INFO.address}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#9E472A] hover:text-[#6B2D1A] cursor-pointer"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'Address Copied' : 'Copy Address'}</span>
              </button>
              <a
                href="https://maps.google.com/?q=Tapadiyon+ki+Gali,+Pungal+Para,+Nai+Sarak,+Jodhpur,+Rajasthan+342001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#9E472A] hover:text-[#6B2D1A]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="mt-8 bg-[#F8F4EE] border border-[#6B2D1A]/14 p-6">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#6E625B] pb-3 border-b border-[#6B2D1A]/14">
              <MapPin size={14} className="text-[#9E472A]" />
              <span>Landmark Distances</span>
            </div>
            <ul className="divide-y divide-[#6B2D1A]/14">
              {AGODA_INFO.landmarks.map((item) => (
                <li key={item.place} className="py-3 flex items-center justify-between text-sm">
                  <span className="text-[#2B211E]">{item.place}</span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E625B]">
                    {item.dist}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Responsive Google Maps Iframe */}
        <div className="lg:col-span-6 bg-[#F8F4EE] border border-[#6B2D1A]/20 p-3">
          <iframe
            title="Patwa Haweli Jodhpur Location Map"
            src="https://www.google.com/maps?q=Tapadiyon+ki+Gali,+Pungal+Para,+Nai+Sarak,+Jodhpur,+Rajasthan+342001&output=embed"
            className="w-full h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
