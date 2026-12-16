// Replace with Patwa Haveli's official WhatsApp number (digits only, with country code 91)
export const WHATSAPP_NUMBER = '919829000000'

export function buildWhatsAppBookingUrl(chamberName, tariff) {
  const chamberLabel = tariff ? `${chamberName} (${tariff} / night)` : chamberName
  const message = `Namaste Patwa Haveli (Jodhpur), I would like to book the chamber: ${chamberLabel}. Please share availability and booking details.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
