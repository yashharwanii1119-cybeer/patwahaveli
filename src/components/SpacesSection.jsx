import { useEffect, useRef } from 'react'
import fortTerraceNightImg from '../assets/IMG_9840.JPG'
import jaaliDuskImg from '../assets/IMG_9843.JPG'
import canopyEveningImg from '../assets/IMG_9874.JPG'
import bambooLampImg from '../assets/IMG_9890.JPG'
import twinArchesImg from '../assets/IMG_9885.JPG'
import spacesCourtyardVideo from '../assets/spaces-courtyard-loop.mp4'
import spacesCourtyardPoster from '../assets/spaces-courtyard-poster.jpg'

const SPACES_GALLERY = [
  { src: canopyEveningImg, alt: 'Evening rooftop canopy and courtyard steps at Patwa Haweli' },
  { src: bambooLampImg, alt: 'Woven bamboo pendant lamp casting warm radial light patterns at Patwa Haweli' },
  { src: twinArchesImg, alt: 'Twin scalloped arches and courtyard glow at Patwa Haweli' },
  { src: fortTerraceNightImg, alt: 'Rooftop terrace seating overlooking illuminated Mehrangarh Fort at night' },
  { src: jaaliDuskImg, alt: 'Lantern-lit carved jaali parapet wall and potted plants at dusk' },
].filter((item, index, arr) => arr.findIndex((t) => t.src === item.src) === index)

export default function SpacesSection() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const ensurePlaying = () => {
      video.muted = true
      video.defaultMuted = true
      if (video.paused) {
        video.play().catch(() => {})
      }
    }

    ensurePlaying()
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        ensurePlaying()
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <section
      id="spaces"
      className="w-full py-28 px-6 md:px-12 bg-[#F8F4EE] text-[#2B211E] border-b border-[#6B2D1A]/14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B85A3A] mb-3">
              Spaces &amp; Courtyards
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#6B2D1A] leading-tight">
              Noarah Courtyard &amp; <span className="italic">Al-Fresco Terraces</span>
            </h2>
            <p className="mt-6 text-[#2B211E]/80 leading-[1.8]">
              An illuminated tunnel entrance opens into the central <em>noarah</em> courtyard—dressed
              with sheer voile curtains, hanging bamboo lights, handmade colourful durries, and antique
              brass artefacts—ascending to two thermal-insulated rooftop terraces for Al-Fresco dining.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[9/16] w-full max-w-[380px] mx-auto overflow-hidden rounded-sm bg-[#2B211E]">
              <video
                ref={videoRef}
                src={spacesCourtyardVideo}
                poster={spacesCourtyardPoster}
                autoPlay
                loop
                muted
                playsInline
                disableRemotePlayback
                controls={false}
                onEnded={(e) => {
                  e.currentTarget.currentTime = 0
                  e.currentTarget.play().catch(() => {})
                }}
                onPause={(e) => {
                  if (document.visibilityState === 'visible') {
                    e.currentTarget.play().catch(() => {})
                  }
                }}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPACES_GALLERY.map((item) => (
            <div key={item.src} className="overflow-hidden bg-[#EFE8DE]">
              <img
                src={item.src}
                alt={item.alt}
                className="w-full aspect-[4/3] object-cover object-center haweli-photo-glow"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
