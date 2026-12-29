import facadeImg from '../assets/facade-jharokha.jpg'
import fortTerraceNightImg from '../assets/IMG_9840.JPG'
import jaaliDuskImg from '../assets/IMG_9843.JPG'
import canopyEveningImg from '../assets/IMG_9874.JPG'
import bambooLampImg from '../assets/IMG_9890.JPG'
import brassBellsNicheImg from '../assets/IMG_9907.JPG'
import entranceDoorImg from '../assets/IMG_9912.JPG'
import woodenTotemImg from '../assets/IMG_9901.JPG'
import chamber104Img from '../assets/IMG_9888.JPG'
import twinArchesImg from '../assets/IMG_9885.JPG'
import fortMuralImg from '../assets/IMG_9880.JPG'
import redFanDaybedImg from '../assets/IMG_9895.JPG'
import timberBeamSuiteImg from '../assets/IMG_9896.JPG'
import fortRooftopImg from '../assets/hero-fort-rooftop.png'
import sunlitCourtyardImg from '../assets/hero-sunlit-courtyard.png'
import blueLanternSkylineImg from '../assets/hero-blue-lantern-skyline.png'

export const HERO_SLIDES = [
  {
    id: '01',
    tabLabel: '01 — The Facade',
    image: facadeImg,
    alt: 'Carved red sandstone jharokha facade of Patwa Haweli in Jodhpur',
    orientation: 'portrait',
    aspectRatio: '9/16',
    desktopObjectPosition: '50% 58%',
    mobileObjectPosition: '50% 42%',
    desktopScale: 1,
  },
  {
    id: '02',
    tabLabel: '02 — Fort Night Terrace',
    image: fortTerraceNightImg,
    alt: 'Rooftop terrace seating overlooking illuminated Mehrangarh Fort at night',
    orientation: 'portrait',
  },
  {
    id: '05',
    tabLabel: '05 — Jaali Parapet Dusk',
    image: jaaliDuskImg,
    alt: 'Lantern-lit carved jaali parapet wall and potted plants at dusk',
    orientation: 'portrait',
  },
  {
    id: '06',
    tabLabel: '06 — Evening Canopy',
    image: canopyEveningImg,
    alt: 'Evening rooftop canopy, arched doorway with stained-glass fanlight, and courtyard steps',
    orientation: 'portrait',
  },
  {
    id: '07',
    tabLabel: '07 — Bamboo Lantern Glow',
    image: bambooLampImg,
    alt: 'Woven bamboo pendant lamp casting warm radial light patterns across the ceiling',
    orientation: 'portrait',
  },
  {
    id: '08',
    tabLabel: '08 — Brass Bells Niche',
    image: brassBellsNicheImg,
    alt: 'Miniature Rajasthani painting niche framed by hanging brass bells',
    orientation: 'portrait',
  },
  {
    id: '09',
    tabLabel: '09 — Haweli Entrance Door',
    image: entranceDoorImg,
    alt: 'Heavy dark timber entrance door beneath PAAW lettering and warm light bands',
    orientation: 'portrait',
  },
  {
    id: '10',
    tabLabel: '10 — Courtyard Sculpture',
    image: woodenTotemImg,
    alt: 'Carved dark wooden sculpture in the lime-and-ochre courtyard',
    orientation: 'portrait',
  },
  {
    id: '11',
    tabLabel: '11 — Chamber 104 Doorway',
    image: chamber104Img,
    alt: 'Chamber 104 doorway with terracotta jaali fanlight and painted guardian niche',
    orientation: 'portrait',
  },
  {
    id: '12',
    tabLabel: '12 — Twin Scalloped Arches',
    image: twinArchesImg,
    alt: 'Twin scalloped arches, doorways 103 and 104, bamboo pendant shadow glow, and courtyard grate',
    orientation: 'portrait',
  },
  {
    id: '13',
    tabLabel: '13 — Mehrangarh Mural',
    image: fortMuralImg,
    alt: 'Mehrangarh Fort mural, woven cane chair, geometric jaali vents, and bamboo lamp light',
    orientation: 'portrait',
  },
  {
    id: '14',
    tabLabel: '14 — Courtyard Daybed',
    image: redFanDaybedImg,
    alt: 'Courtyard daybed with geometric jaali vent and red ceremonial fan',
    orientation: 'portrait',
  },
  {
    id: '15',
    tabLabel: '15 — Timber-Beamed Chamber',
    image: timberBeamSuiteImg,
    alt: 'Heritage chamber with exposed dark timber ceiling beams, carved corbels, and yellow bedding',
    orientation: 'portrait',
  },
  {
    id: '16',
    tabLabel: '16 — Mehrangarh Rooftop View',
    image: fortRooftopImg,
    alt: 'Mehrangarh Fort rising above sandstone walls and rooftop parapet at Patwa Haweli',
    orientation: 'portrait',
    desktopObjectPosition: '50% 62%',
    mobileObjectPosition: '50% 55%',
  },
  {
    id: '17',
    tabLabel: '17 — Sunlit Courtyard',
    image: sunlitCourtyardImg,
    alt: 'Sunlit terracotta courtyard with carved jaali fanlights, dark timber door, and potted plants',
    orientation: 'portrait',
    desktopObjectPosition: '50% 30%',
    mobileObjectPosition: '50% 35%',
  },
  {
    id: '18',
    tabLabel: '18 — Blue Lantern & Skyline',
    image: blueLanternSkylineImg,
    alt: 'Blue ceramic hanging lantern framing the Old City rooftops of Jodhpur',
    orientation: 'portrait',
    desktopObjectPosition: '50% 82%',
    mobileObjectPosition: '50% 65%',
  },
].filter((slide, idx, arr) => arr.findIndex((s) => s.image === slide.image) === idx)
