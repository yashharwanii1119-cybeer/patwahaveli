import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function GateHeroScroll() {
  const containerRef = useRef(null)
  const leftDoorRef = useRef(null)
  const rightDoorRef = useRef(null)
  const courtyardRef = useRef(null)
  const revealTextRef = useRef(null)
  const promptRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=180%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })

      tl.to(promptRef.current, { opacity: 0, y: 12, duration: 0.25 }, 0)

      tl.to(
        leftDoorRef.current,
        {
          xPercent: -82,
          scaleX: 0.48,
          rotateY: 28,
          transformOrigin: 'left center',
          ease: 'power2.inOut',
          duration: 0.75,
        },
        0
      )
      tl.to(
        rightDoorRef.current,
        {
          xPercent: 82,
          scaleX: 0.48,
          rotateY: -28,
          transformOrigin: 'right center',
          ease: 'power2.inOut',
          duration: 0.75,
        },
        0
      )

      tl.to(
        courtyardRef.current,
        {
          scale: 1.08,
          ease: 'none',
          duration: 1,
        },
        0
      )

      tl.fromTo(
        revealTextRef.current,
        { opacity: 0, y: 28, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out' },
        0.45
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="gates"
      ref={containerRef}
      className="relative w-full h-screen min-h-[640px] overflow-hidden bg-[#1F130C] flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      {/* INNER COURTYARD (CHOWK) REVEAL LAYER */}
      <div
        ref={courtyardRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(232,185,104,0.42) 0%, rgba(166,116,73,0.22) 36%, rgba(44,27,18,0.92) 70%, rgba(22,13,8,1) 100%)',
        }}
      >
        {/* Depth-Layered Inner Chowk Arches & Potted Greenery */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="chowkArchGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A67449" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#2C1B12" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M460 900 V430 C460 310 570 250 720 250 C870 250 980 310 980 430 V900"
            fill="none"
            stroke="url(#chowkArchGrad)"
            strokeWidth="18"
          />
          {/* Potted Courtyard Greenery */}
          <g fill="#1A2E26" opacity="0.85">
            <ellipse cx="470" cy="760" rx="34" ry="44" />
            <ellipse cx="970" cy="760" rx="34" ry="44" />
          </g>
          <g fill="#8B4513" opacity="0.9">
            <polygon points="448,795 492,795 484,845 456,845" />
            <polygon points="948,795 992,795 984,845 956,845" />
          </g>
        </svg>

        {/* Ancestral Kadi-Patta Wooden Roof Beams Casting Shadow */}
        <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#160D08] to-[#2C1B12] border-b-2 border-[#D4A359]/45 flex justify-around items-end pb-2 pointer-events-none shadow-[0_18px_35px_rgba(0,0,0,0.65)]">
          {Array.from({ length: 14 }).map((_, i) => (
            <div
              key={i}
              className="w-4 md:w-6 h-14 bg-gradient-to-b from-[#5E3D26] to-[#2C1B12] border border-[#D4A359]/40 shadow-[4px_8px_14px_rgba(0,0,0,0.6)]"
            />
          ))}
        </div>

        {/* Royal Courtyard Typography */}
        <div ref={revealTextRef} className="relative z-10 max-w-4xl mx-auto opacity-0">
          <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-[#E8B968] font-semibold mb-4 drop-shadow">
            Est. Old Walled City • Jodhpur
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider text-[#E6D5BE] leading-[1.08] drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
            WELCOME TO
            <span className="block text-[#E8B968] mt-1">PATWA HAVELI</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto font-serif italic text-xl sm:text-2xl text-[#D4BC9A] drop-shadow">
            Step into authentic old-time Jodhpur living beneath hand-hewn wooden roofs.
          </p>
        </div>
      </div>

      {/* TWIN CURVED CARVED TEAK DOORS (POL DARWAZA) WITH REALISTIC MATERIALITY */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            {/* Aged Sagon Teak Gradient */}
            <linearGradient id="teakSlab" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5E3D26" />
              <stop offset="45%" stopColor="#4A2C18" />
              <stop offset="100%" stopColor="#2C1B12" />
            </linearGradient>

            {/* Recessed Carved Panel Gradient */}
            <linearGradient id="teakRecess" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1F130C" />
              <stop offset="50%" stopColor="#2C1B12" />
              <stop offset="100%" stopColor="#3B2314" />
            </linearGradient>

            {/* Chhitar Sandstone Gradient */}
            <linearGradient id="sandstoneWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3A2416" />
              <stop offset="50%" stopColor="#2C1B12" />
              <stop offset="100%" stopColor="#1F130C" />
            </linearGradient>

            {/* Specular Antique Brass */}
            <radialGradient id="brassStud" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF0C2" />
              <stop offset="45%" stopColor="#D4A359" />
              <stop offset="100%" stopColor="#6E4226" />
            </radialGradient>

            {/* Subtle Wood & Stone Grain */}
            <filter id="materialGrain" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise" />
              <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
              <feBlend mode="multiply" in="SourceGraphic" in2="grayNoise" />
            </filter>

            {/* Lantern Amber Bloom */}
            <filter id="lanternBloom" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Carved Relief Drop Shadow */}
            <filter id="carvedShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0D0704" floodOpacity="0.75" />
            </filter>
          </defs>

          {/* LEFT CURVED TEAK DOOR */}
          <g ref={leftDoorRef} filter="url(#carvedShadow)">
            <path
              d="M360 900 V360 C360 185 520 110 720 110 V900 Z"
              fill="url(#teakSlab)"
              stroke="#D4A359"
              strokeWidth="2.5"
            />
            <path
              d="M392 490 V365 C392 222 525 152 690 152 V490 Z"
              fill="url(#teakRecess)"
              stroke="#D4A359"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            <path
              d="M406 476 V368 C406 238 530 168 676 168 V476 Z"
              fill="none"
              stroke="#E8B968"
              strokeWidth="1"
              strokeOpacity="0.38"
            />
            <path
              d="M392 840 V555 C470 525 600 525 690 555 V840 Z"
              fill="url(#teakRecess)"
              stroke="#D4A359"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            <path
              d="M406 824 V568 C476 542 595 542 676 568 V824 Z"
              fill="none"
              stroke="#E8B968"
              strokeWidth="1"
              strokeOpacity="0.32"
            />
            {/* Brass Kheel Studs & Central Knocker Ring */}
            <circle cx="430" cy="522" r="5" fill="url(#brassStud)" />
            <circle cx="520" cy="512" r="5" fill="url(#brassStud)" />
            <circle cx="615" cy="512" r="5" fill="url(#brassStud)" />
            <circle cx="675" cy="522" r="16" fill="none" stroke="url(#brassStud)" strokeWidth="4" />
            <circle cx="675" cy="505" r="5.5" fill="url(#brassStud)" />
          </g>

          {/* RIGHT CURVED TEAK DOOR */}
          <g ref={rightDoorRef} filter="url(#carvedShadow)">
            <path
              d="M720 110 C920 110 1080 185 1080 360 V900 H720 Z"
              fill="url(#teakSlab)"
              stroke="#D4A359"
              strokeWidth="2.5"
            />
            <path
              d="M750 152 C915 152 1048 222 1048 365 V490 H750 Z"
              fill="url(#teakRecess)"
              stroke="#D4A359"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            <path
              d="M764 168 C910 168 1034 238 1034 368 V476 H764 Z"
              fill="none"
              stroke="#E8B968"
              strokeWidth="1"
              strokeOpacity="0.38"
            />
            <path
              d="M750 555 C840 525 970 525 1048 555 V840 H750 Z"
              fill="url(#teakRecess)"
              stroke="#D4A359"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            <path
              d="M764 568 C845 542 964 542 1034 568 V824 H764 Z"
              fill="none"
              stroke="#E8B968"
              strokeWidth="1"
              strokeOpacity="0.32"
            />
            {/* Brass Kheel Studs & Central Knocker Ring */}
            <circle cx="1010" cy="522" r="5" fill="url(#brassStud)" />
            <circle cx="920" cy="512" r="5" fill="url(#brassStud)" />
            <circle cx="825" cy="512" r="5" fill="url(#brassStud)" />
            <circle cx="765" cy="522" r="16" fill="none" stroke="url(#brassStud)" strokeWidth="4" />
            <circle cx="765" cy="505" r="5.5" fill="url(#brassStud)" />
          </g>

          {/* Outer Sandstone Arch Frame with Cast Shadow */}
          <path
            d="M0 0 H1440 V900 H1080 V360 C1080 185 920 110 720 110 C520 110 360 185 360 360 V900 H0 Z"
            fill="url(#sandstoneWall)"
            stroke="#D4A359"
            strokeWidth="3"
          />
          <path
            d="M360 900 V360 C360 185 520 110 720 110 C920 110 1080 185 1080 360 V900"
            fill="none"
            stroke="#A67449"
            strokeWidth="12"
            strokeOpacity="0.4"
          />

          {/* Left Mashal Brass Lantern with Amber Bloom */}
          <g filter="url(#lanternBloom)">
            <circle cx="290" cy="390" r="34" fill="#E8B968" fillOpacity="0.32" />
            <rect x="278" y="370" width="24" height="36" rx="3" fill="url(#brassStud)" stroke="#1F130C" strokeWidth="2" />
            <circle cx="290" cy="388" r="8" fill="#FFF0C2" />
          </g>

          {/* Right Mashal Brass Lantern with Amber Bloom */}
          <g filter="url(#lanternBloom)">
            <circle cx="1150" cy="390" r="34" fill="#E8B968" fillOpacity="0.32" />
            <rect x="1138" y="370" width="24" height="36" rx="3" fill="url(#brassStud)" stroke="#1F130C" strokeWidth="2" />
            <circle cx="1150" cy="388" r="8" fill="#FFF0C2" />
          </g>
        </svg>
      </div>

      {/* Scroll Prompt */}
      <div
        ref={promptRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 text-center"
      >
        <span className="px-4 py-1.5 bg-[#1F130C]/90 border border-[#D4A359]/60 text-[11px] uppercase tracking-[0.26em] text-[#E8B968] shadow-lg">
          Scroll to Open the Gates
        </span>
        <ChevronDown size={18} className="text-[#E8B968] animate-bounce" />
      </div>
    </section>
  )
}
