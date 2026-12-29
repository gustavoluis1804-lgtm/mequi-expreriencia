import { motion } from 'framer-motion'
import { GoldenArchesLogo } from '../components/GoldenArchesLogo'

const SWATCHES = [
  { name: 'Vermelho Méqui', hex: '#DA291C', text: 'text-white' },
  { name: 'Amarelo Dourado', hex: '#FFC72C', text: 'text-[#151515]' },
  { name: 'Preto Profundo', hex: '#151515', text: 'text-white' },
  { name: 'Vermelho Escuro', hex: '#6E0D07', text: 'text-white' },
]

export function BrandUniverseSection() {
  return (
    <section
      id="universo"
      className="relative w-full bg-[#DA291C] text-white py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#FFC72C] mb-4">
              06 / Nosso Universo
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88]">
              ISSO É{' '}
              <span className="text-[#FFC72C]">MUITO MÉQUI.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/85 leading-relaxed">
            Arcos reconhecíveis em qualquer lugar do mundo, cores que despertam memória afetiva e uma linguagem feita para quem vive o agora.
          </p>
        </div>

        {/* Interactive visual mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Golden Arches emblem */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.35 }}
            data-cursor="ÍCONE"
            className="md:col-span-5 min-h-[300px] rounded-[2rem] bg-[#151515] p-8 sm:p-10 flex flex-col justify-between border border-white/10"
          >
            <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C]">
              Assinatura Visual
            </span>
            <div className="my-6 flex items-center justify-center">
              <GoldenArchesLogo className="w-36 h-28 drop-shadow-[0_14px_40px_rgba(255,199,44,0.35)]" />
            </div>
            <p className="text-sm text-white/75">
              Um símbolo global que traduz proximidade, energia e encontro em duas curvas douradas.
            </p>
          </motion.div>

          {/* Card 2: Photography block */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.35 }}
            data-cursor="CAMPANHA"
            className="md:col-span-7 relative min-h-[300px] rounded-[2rem] overflow-hidden border border-white/15"
          >
            <img
              src="/images/menu-drink.jpg"
              alt="Bebida gelada com iluminação dramática"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/85 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 right-7">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C]">
                Direção de Arte
              </span>
              <p className="font-display text-3xl sm:text-4xl text-white mt-1">
                Sabor que se vê antes da primeira mordida.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Color Palette Swatches */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SWATCHES.map((s) => (
              <motion.div
                key={s.hex}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className={`rounded-[1.6rem] p-5 min-h-[160px] flex flex-col justify-between border border-black/15 shadow-lg ${s.text}`}
                style={{ backgroundColor: s.hex }}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">
                  {s.name}
                </span>
                <span className="font-display text-2xl tracking-wide">{s.hex}</span>
              </motion.div>
            ))}
          </div>

          {/* Card 4: Crispy detail */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.35 }}
            className="md:col-span-4 relative min-h-[160px] rounded-[1.6rem] overflow-hidden border border-white/15"
          >
            <img
              src="/images/menu-chicken.jpg"
              alt="Sanduíche de frango crocante"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
            <span className="absolute bottom-4 left-5 font-display text-2xl text-[#FFC72C]">
              Textura & Contraste
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
