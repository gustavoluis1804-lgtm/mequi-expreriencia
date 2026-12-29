import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Crown, MapPin } from 'lucide-react'
import { GoldenArchesLogo } from '../components/GoldenArchesLogo'
import { MagneticButton } from '../components/MagneticButton'

const SESAME_SEEDS = [
  { x: '49%', y: '18%', rot: -20, delay: 0.1 },
  { x: '54%', y: '27%', rot: 14, delay: 0.35 },
  { x: '48%', y: '44%', rot: -32, delay: 0.6 },
  { x: '52%', y: '60%', rot: 24, delay: 0.2 },
  { x: '94%', y: '42%', rot: -15, delay: 0.5 },
]

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setMouse({ x, y })
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#060303] flex flex-col justify-between pt-24 sm:pt-28"
    >
      {/* Dramatic black + crimson studio background (100% coded) */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(122deg, #4E0502 0%, #070404 28%, #060303 65%, #4A0502 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-[460px] h-[240px] rounded-full bg-[#DA291C]/50 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-[28%] w-[520px] h-[220px] rounded-full bg-[#DA291C]/42 blur-[100px]"
        />

        {/* Real coded diagonal red light ribbons at bottom */}
        <div
          aria-hidden="true"
          className="absolute -bottom-10 left-[-5%] w-[65%] h-[110px] bg-gradient-to-r from-[#DA291C]/70 via-[#DA291C]/35 to-transparent blur-[28px] -rotate-3"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-8 right-[-4%] w-[45%] h-[120px] bg-gradient-to-l from-[#DA291C]/80 via-[#9B160D]/40 to-transparent blur-[24px] -rotate-6"
        />

        {/* Giant glowing Golden Arches SVG STRICTLY BEHIND burger */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.55, 0.72, 0.55] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[3%] lg:right-[6%] top-[6%] z-0 pointer-events-none select-none"
          style={{
            transform: `translate3d(${mouse.x * -12}px, ${mouse.y * -6}px, 0)`,
          }}
        >
          <svg
            viewBox="0 0 400 340"
            className="w-[320px] sm:w-[520px] lg:w-[640px] h-auto drop-shadow-[0_0_80px_rgba(255,199,44,0.9)]"
            fill="none"
          >
            <path
              d="M36 320C36 140 84 28 136 28C174 28 192 98 200 185C208 98 226 28 264 28C316 28 364 140 364 320"
              stroke="url(#archGlowCoded)"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="archGlowCoded" x1="0" y1="0" x2="400" y2="320" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFE17D" />
                <stop offset="0.55" stopColor="#FFC72C" />
                <stop offset="1" stopColor="#DA291C" stopOpacity="0.18" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Real studio burger photography ABOVE the arches with 4-edge seamless mask */}
        <img
          src="/images/hero-bigmac-dark.jpg"
          alt=""
          aria-hidden="true"
          className="hero-product-image absolute right-[-28%] bottom-[10%] z-[1] h-[48%] w-[110%] object-contain object-right opacity-90 transition-transform duration-200 ease-out sm:right-0 sm:bottom-auto sm:top-[8%] sm:h-[88%] sm:w-[72%] sm:object-bottom sm:opacity-100 lg:mr-[1%] lg:top-[6%] lg:h-[92svh] lg:w-[min(62vw,92svh)] lg:object-center"
          style={{
            transform: `translate3d(${mouse.x * 10}px, ${mouse.y * 6}px, 0)`,
            WebkitMaskImage:
              'radial-gradient(ellipse 58% 74% at 52% 52%, #000 38%, transparent 86%)',
            maskImage:
              'radial-gradient(ellipse 58% 74% at 52% 52%, #000 38%, transparent 86%)',
          }}
        />

        {/* Left-to-right dark fade so text always pops cleanly */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2]"
          style={{
            background:
              'linear-gradient(90deg, #060303 0%, #060303 36%, rgba(6,3,3,0.82) 48%, rgba(6,3,3,0.08) 64%, rgba(6,3,3,0.18) 100%)',
          }}
        />
      </div>

      {/* Floating coded sesame seeds */}
      {SESAME_SEEDS.map((s, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          animate={{ y: [0, -10, 0], rotate: [s.rot, s.rot + 8, s.rot] }}
          transition={{ duration: 4.5 + idx * 0.4, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute w-3 h-1.5 rounded-full bg-gradient-to-br from-[#FBE7BB] to-[#C88F3B] shadow-md pointer-events-none"
          style={{ left: s.x, top: s.y }}
        />
      ))}

      {/* Main Two-Column Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 my-auto flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full py-10 lg:py-0">
          {/* Left Typography Column */}
          <div className="lg:col-span-6 lg:pb-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FFC72C]/75 bg-black/55 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFC72C] mb-6"
            >
              <Crown className="w-3.5 h-3.5 fill-[#FFC72C]" />
              Um Universo de Sabores
            </motion.div>

            <h1 className="font-display uppercase leading-[0.87] tracking-[-0.015em]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[15vw] sm:text-[10.5vw] lg:text-[7.2vw] xl:text-[116px] text-white"
                >
                  HOJE É DIA
                </motion.span>
              </span>
              <span className="block overflow-hidden relative">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[15vw] sm:text-[10.5vw] lg:text-[7.2vw] xl:text-[116px] text-[#FFC72C]"
                >
                  DE MÉQUI.
                </motion.span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 380 20"
                  className="w-[70%] max-w-[330px] h-3 sm:h-4 mt-1 text-[#DA291C]"
                  fill="none"
                >
                  <path
                    d="M4 15C110 4 250 3 376 11"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-5 max-w-md text-sm sm:text-base text-white/85 leading-relaxed"
            >
              Seu momento favorito começa aqui. Sabor inconfundível, textura irresistível e uma experiência digital feita para despertar os sentidos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46 }}
              className="mt-8 flex flex-wrap items-center gap-3 lg:gap-2"
            >
              <MagneticButton
                to="/cardapio"
                variant="yellow"
                cursorLabel="CARDÁPIO"
                className="normal-case tracking-normal text-sm px-7 py-3.5 lg:px-5 lg:py-3"
              >
                Explorar Cardápio
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <Link
                to="/restaurantes"
                data-cursor="MAPA"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/45 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:border-[#FFC72C] hover:text-[#FFC72C] lg:px-4 lg:py-3 lg:text-xs"
              >
                <MapPin className="w-4 h-4 text-[#FFC72C]" />
                Encontre seu Méqui
              </Link>
            </motion.div>
          </div>

          {/* Right-side product highlights */}
          <div className="hidden sm:flex lg:col-span-6 relative min-h-[380px] lg:min-h-[520px] flex-col justify-end items-end">
            {/* Yellow 100% MUITO MÉQUI seal with 3 rays */}
            <div className="hidden sm:block absolute right-0 lg:-right-6 top-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 60 40"
                className="absolute -top-7 -right-2 w-12 h-8 text-[#FFC72C]"
                fill="none"
              >
                <path d="M12 34L6 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M30 30L34 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M46 34L56 16" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex flex-col items-center justify-center w-24 h-24 rounded-full bg-[#FFC72C] text-[#151515] shadow-[0_18px_45px_rgba(0,0,0,0.45)] rotate-6"
              >
                <span className="font-display text-2xl leading-none">100%</span>
                <span className="text-[9px] font-extrabold uppercase tracking-[0.12em] mt-0.5 text-center leading-tight">
                  Muito<br />Méqui
                </span>
              </motion.div>
            </div>

            {/* Clean Big Mac® + CLÁSSICO badge with dark readable pill */}
            <div className="relative z-10 inline-flex max-w-full items-center gap-2 sm:gap-4 rounded-2xl border border-white/15 bg-[#0B0706]/95 px-4 sm:px-5 py-2.5 backdrop-blur-xl shadow-2xl mb-1 lg:-mb-3 mr-0 lg:mr-2">
              <span className="font-display text-2xl sm:text-4xl text-white">
                Big Mac<sup className="text-xs font-sans font-bold ml-0.5">®</sup>
              </span>
              <span className="rounded-full border border-[#FFC72C]/65 bg-black/60 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFC72C]">
                Clássico
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom dark metrics bar */}
      <div className="relative z-20 w-full bg-[#090606]/95 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-5 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl sm:text-5xl text-[#FFC72C] leading-none">14</span>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-white/85 leading-tight">
                Categorias<br />Oficiais
              </span>
            </div>

            <span className="hidden sm:block w-px h-8 bg-white/15" />

            <div className="flex items-center gap-3">
              <span className="font-display text-4xl sm:text-5xl text-white leading-none">100%</span>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-white/85 leading-tight">
                Experiência Méqui
              </span>
            </div>

            <span className="hidden sm:block w-px h-8 bg-white/15" />

            <Link to="/mcdelivery" className="group flex items-center gap-3">
              <GoldenArchesLogo className="w-8 h-7" />
              <div className="leading-tight">
                <span className="block text-xs font-extrabold text-white group-hover:text-[#FFC72C] transition-colors">
                  McDELIVERY
                </span>
                <span className="block text-[10px] uppercase tracking-[0.12em] text-white/65">
                  Peça sem sair de casa
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
