// Replace with Patwa Haweli's official WhatsApp number (digits only, with country code 91)
export const WHATSAPP_NUMBER = '919829024666'
export const CONTACT_EMAIL = 'patwahaweli@gmail.com'
export const CONTACT_PHONE = '+91 9829028864'
export const CONTACT_PHONE_HREF = 'tel:+919829028864'
export const CONTACT_EMAIL_HREF = 'mailto:patwahaweli@gmail.com'

export const HAWELI_LOCATION = {
  lat: 26.292058,
  lng: 73.015030,
  dms: '26°17\'31.4"N 73°00\'54.1"E',
  plusCode: '72R8+R2C Jodhpur, Rajasthan',
  streetAddress: 'Cloth Market Road, Jodhpur, RJ',
  landmark: 'Old Ghanshyam Ji Mandir',
  locality: 'Juni Mandi',
  bazaar: 'Sarafa Bazaar',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Patwa+Haweli,+Cloth+Market+Road,+Jodhpur,+RJ',
  mapsEmbedUrl: 'https://www.google.com/maps?q=Patwa+Haweli,+Cloth+Market+Road,+Jodhpur,+RJ&z=17&output=embed',
}

export function buildWhatsAppBookingUrl(chamberName, tariff) {
  const chamberLabel = tariff ? `${chamberName} (${tariff} / night)` : chamberName
  const message = `Namaste Patwa Haweli (Jodhpur), I would like to book the chamber: ${chamberLabel}. Please share availability and booking details.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
