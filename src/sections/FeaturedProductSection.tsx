import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Rotate3D, ArrowUpRight } from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'
import { PRODUCTS } from '../data/products'
import type { Product } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

interface FeaturedProductSectionProps {
  onSelectProduct: (product: Product) => void
}

const ANGLES = [
  { id: 'front', label: 'Frontal', rotateY: 0, rotateX: 0, scale: 1 },
  { id: 'tilt', label: 'Inclinado', rotateY: -18, rotateX: 8, scale: 1.04 },
  { id: 'detail', label: 'Close-Up', rotateY: 14, rotateX: -6, scale: 1.12 },
] as const

export function FeaturedProductSection({ onSelectProduct }: FeaturedProductSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [angle, setAngle] = useState<(typeof ANGLES)[number]>(ANGLES[0])

  const bigMac = PRODUCTS[0]

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current || !stageRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { scale: 0.86, rotate: -6, y: 50 },
        {
          scale: 1,
          rotate: 0,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'center center',
            scrub: 1.2,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FFC72C] text-[#151515] py-24 sm:py-32 overflow-hidden"
    >
      {/* Giant watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-12 pointer-events-none select-none overflow-hidden flex justify-center"
      >
        <span className="font-display text-[22vw] text-black/[0.06] leading-none whitespace-nowrap">
          BIG MAC
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left copy */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#151515] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFC72C] mb-6">
              <Rotate3D className="w-3.5 h-3.5" />
              03 / Showcase Dimensional
            </span>

            <h2 className="font-display text-5xl sm:text-7xl text-[#151515] uppercase leading-[0.88]">
              UM CLÁSSICO NÃO PRECISA DE APRESENTAÇÃO.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#151515]/80 font-medium leading-relaxed">
              Camadas que atravessam gerações. Explore diferentes perspectivas do ícone absoluto do Méqui em uma composição visual criada como campanha de cinema.
            </p>

            {/* Angle selector */}
            <div className="mt-8 flex flex-wrap gap-2">
              {ANGLES.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAngle(a)}
                  data-cursor="ÂNGULO"
                  className={`rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    angle.id === a.id
                      ? 'bg-[#151515] text-[#FFC72C]'
                      : 'border border-[#151515]/25 text-[#151515] hover:bg-[#151515]/10'
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>

            <div className="mt-9">
              <MagneticButton
                variant="dark"
                cursorLabel="ABRIR"
                onClick={() => onSelectProduct(bigMac)}
              >
                Conheça o Produto
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Right 3D perspective showcase */}
          <div className="lg:col-span-7 flex items-center justify-center perspective-1200">
            <div ref={stageRef} className="relative w-full max-w-[540px] aspect-square flex items-center justify-center">
              {/* Orbit rings */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border-2 border-dashed border-[#151515]/25 animate-orbit pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-12 rounded-full border border-[#DA291C]/35 pointer-events-none"
              />

              {/* Main product card with controlled 3D transform */}
              <div
                className="relative w-[82%] h-[82%] rounded-[3rem] overflow-hidden shadow-[0_40px_90px_rgba(21,21,21,0.38)] border-4 border-[#151515] transition-transform duration-700 ease-out preserve-3d"
                style={{
                  transform: `rotateY(${angle.rotateY}deg) rotateX(${angle.rotateX}deg) scale(${angle.scale})`,
                }}
              >
                <img
                  src={bigMac.image}
                  alt="Big Mac em perspectiva tridimensional"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Orbiting editorial callouts */}
              <span className="absolute top-6 left-4 sm:left-8 rounded-full bg-[#DA291C] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white shadow-xl animate-float-slow">
                Molho Especial
              </span>
              <span className="absolute bottom-10 right-2 sm:right-6 rounded-full bg-[#151515] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FFC72C] shadow-xl animate-float-reverse">
                Pão com Gergelim
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
