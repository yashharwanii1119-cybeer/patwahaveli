import chamberRedArch from '../assets/chamber-red-arch.png'
import chamberFive from '../assets/chamber-five.png'
import canopyEveningImg from '../assets/IMG_9874.JPG'
import terraceImg from '../assets/terrace.jpg'
import fortTerraceNightImg from '../assets/IMG_9840.JPG'
import jaaliDuskImg from '../assets/IMG_9843.JPG'
import chamberOneImg from '../assets/IMG_9902.JPG'
import chamberOneLoungeImg from '../assets/IMG_9904.JPG'
import familyCourtyardImg from '../assets/IMG_9906.JPG'
import redArchSanctuaryImg from '../assets/IMG_9899.JPG'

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
    images: [
      { src: familyCourtyardImg, alt: 'The Family Courtyard Suite with crimson arch, dark timber wall shutters, iron bedframe, and woven cane armchair' },
      { src: jaaliDuskImg, alt: 'Lantern-lit carved jaali parapet wall outside The Family Courtyard Suite' },
    ],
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
      { src: chamberRedArch, alt: 'Carved terracotta archway and brass vessel niches inside The Red-Trimmed Arch Sanctuary' },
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
    image: fortTerraceNightImg,
    alt: 'Rooftop terrace seating overlooking illuminated Mehrangarh Fort at night',
    desc: 'Direct access to the evening rooftop terrace overlooking illuminated Mehrangarh Fort.',
  },
  {
    id: 'chamber-05',
    num: '05',
    name: 'Chamber Five — The Darwaza Room',
    theme: 'Marigold Yellow • Studded Antique Door',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹12,500',
    image: chamberFive,
    alt: 'Chamber Five at Patwa Haweli',
    desc: 'Behind a heavy studded antique wooden doorway marked with a brass numeral 5.',
  },
  {
    id: 'chamber-06',
    num: '06',
    name: 'The Brass Artefact Alcove',
    theme: 'Indigo & Ochre • Hand-Painted Walls',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹12,000',
    image: canopyEveningImg,
    alt: 'Brass Artefact Alcove at Patwa Haweli',
    desc: 'Quiet ground-level chamber with Rajasthani wall paintings and heirloom brass decoratives.',
  },
  {
    id: 'chamber-07',
    num: '07',
    name: 'The Chhatri Terrace Chamber',
    theme: 'Sandstone Ochre • Rooftop Access',
    specs: '2 Guests • En-suite Bath • AC',
    tariff: '₹15,500',
    image: terraceImg,
    alt: 'Chhatri Terrace Chamber at Patwa Haweli',
    desc: 'Upper-floor sanctuary with direct access to the Al-Fresco rooftop dining terrace.',
  },
]
