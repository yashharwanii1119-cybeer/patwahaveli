import chamberFive from '../assets/chamber-five.png'
import canopyEveningImg from '../assets/IMG_9874.JPG'
import fortTerraceNightImg from '../assets/IMG_9840.JPG'
import chamberOneImg from '../assets/IMG_9902.JPG'
import chamberOneLoungeImg from '../assets/IMG_9904.JPG'
import familyCourtyardImg from '../assets/IMG_9906.JPG'
import redArchSanctuaryImg from '../assets/IMG_9899.JPG'
import chamberFourImg1 from '../assets/WhatsApp Image 2026-12-29 at 12.05.30 PM.jpeg'
import chamberFourImg2 from '../assets/WhatsApp Image 2026-12-29 at 12.05.30 PM (1).jpeg'
import chamberFourImg3 from '../assets/WhatsApp Image 2026-12-29 at 12.05.31 PM.jpeg'
import chamberFiveRestoredImg from '../assets/gemini-clear-ae0d1d58-2b15-4e83-9d8a-b82af3d9e307.webp'
import chamberSixImg1 from '../assets/IMG_9864.JPG'
import chamberSixImg2 from '../assets/IMG_9865.JPG'
import chamberSevenRestoredImg from '../assets/gemini-clear-df99f9db-8fd2-4c5f-ad0c-e9a8221c89e5.webp'

export const ROOMS = [
  {
    id: 'chamber-01',
    num: '01',
    name: 'The Bamboo Lantern Suite',
    theme: 'Rajasthani Crimson • Woven Bamboo Glow',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹14,500',
    image: chamberOneImg,
    images: [
      { src: chamberOneImg, alt: 'The Bamboo Lantern Suite with crimson arch, woven bamboo pendant, dark shutters, and bed' },
      { src: chamberOneLoungeImg, alt: 'The Bamboo Lantern Suite sitting and dining room with cane lounge chairs and dark timber shutters' },
    ],
    alt: 'The Bamboo Lantern Suite with crimson arch, woven bamboo pendant, dark shutters, and bed at Patwa Haweli',
    desc: 'Warm woven bamboo lighting, hand-dyed Rajasthani fabrics, and coloured glass ventilators.',
  },
  {
    id: 'chamber-02',
    num: '02',
    name: 'The Family Courtyard Suite',
    theme: 'Saffron & Teak • Carved Jharokha',
    specs: '4 Guests • En-suite Bath • AC',
    tariff: '₹16,500',
    image: familyCourtyardImg,
    alt: 'Family Courtyard Suite at Patwa Haweli',
    desc: 'Carved hanging balconies, hidden timber storage, and views toward the central dining space.',
  },
  {
    id: 'chamber-03',
    num: '03',
    name: 'The Red-Trimmed Arch Sanctuary',
    theme: 'Terracotta Arch • Brass Vessel Niches',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹14,500',
    image: redArchSanctuaryImg,
    images: [
      { src: redArchSanctuaryImg, alt: 'The Red-Trimmed Arch Sanctuary with dark timber beamed ceiling, red-trimmed windows, and teal floral bedding' },
    ],
    alt: 'Red-Trimmed Arch Sanctuary at Patwa Haweli',
    desc: 'Carved terracotta archway, sheer saffron curtains, and recessed black wooden shutters.',
  },
  {
    id: 'chamber-04',
    num: '04',
    name: 'The Fort View Terrace Suite',
    theme: 'Mehrangarh Horizon • Evening Seating',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹15,000',
    image: chamberFourImg1,
    images: [
      { src: chamberFourImg1, alt: 'The Fort View Terrace Suite interior at Patwa Haweli' },
      { src: chamberFourImg2, alt: 'The Fort View Terrace Suite seating and heritage details at Patwa Haweli' },
      { src: chamberFourImg3, alt: 'The Fort View Terrace Suite view at Patwa Haweli' },
    ],
    alt: 'The Fort View Terrace Suite at Patwa Haweli',
    desc: 'Direct access to the evening rooftop terrace overlooking illuminated Mehrangarh Fort.',
  },
  {
    id: 'chamber-05',
    num: '05',
    name: 'Chamber Five — The Darwaza Room',
    theme: 'Marigold Yellow • Studded Antique Door',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹12,500',
    image: chamberFiveRestoredImg,
    images: [
      {
        src: chamberFiveRestoredImg,
        alt: 'Chamber Five — The Darwaza Room with dark timber beamed ceiling, rust curtains, red-trimmed shutters, and crisp white linens at Patwa Haweli',
      },
    ],
    alt: 'Chamber Five — The Darwaza Room with dark timber beamed ceiling, rust curtains, red-trimmed shutters, and crisp white linens at Patwa Haweli',
    desc: 'Behind a heavy studded antique wooden doorway marked with a brass numeral 5.',
  },
  {
    id: 'chamber-06',
    num: '06',
    name: 'The Heritage Jharokha Suite',
    theme: 'Traditional Timber & Marwar Textiles',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹12,000',
    image: chamberSixImg1,
    images: [
      {
        src: chamberSixImg1,
        alt: 'The Heritage Jharokha Suite with timber-beamed ceiling, golden-to-rust bedding, patterned pillows, red-framed shutters, and woven stool at Patwa Haweli',
      },
      {
        src: chamberSixImg2,
        alt: 'The Heritage Jharokha Suite with terracotta bedcover, folded quilt, red-framed shutters, and hanging Rajasthani puppets at Patwa Haweli',
      },
    ],
    alt: 'The Heritage Jharokha Suite at Patwa Haweli',
    desc: 'Quiet ground-level chamber with Rajasthani wall paintings and heirloom brass decoratives.',
  },
  {
    id: 'chamber-07',
    num: '07',
    name: 'The Chhatri Terrace Chamber',
    theme: 'Sandstone Ochre • Rooftop Access',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹15,500',
    image: chamberSevenRestoredImg,
    images: [
      {
        src: chamberSevenRestoredImg,
        alt: 'The Chhatri Terrace Chamber with dark timber beamed ceiling, brass fan wall decor, rust curtains, red-trimmed shutters, crisp white linens, and geometric crimson-and-black floor inlay at Patwa Haweli',
      },
    ],
    alt: 'The Chhatri Terrace Chamber at Patwa Haweli',
    desc: 'Upper-floor sanctuary with direct access to the Al-Fresco rooftop dining terrace.',
  },
]
