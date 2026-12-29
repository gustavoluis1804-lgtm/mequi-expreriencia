import { motion } from 'framer-motion'
import { ArrowUpRight, Tag } from 'lucide-react'
import { OFFERS } from '../data/offers'
import { MagneticButton } from '../components/MagneticButton'

export function OffersSection() {
  return (
    <section
      id="ofertas"
      className="relative w-full bg-[#151515] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#FFC72C] mb-4">
              <Tag className="w-3.5 h-3.5" />
              04 / Méqui Specials
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white uppercase leading-[0.88]">
              SEU PRÓXIMO FAVORITO{' '}
              <span className="text-[#DA291C]">PODE ESTAR AQUI.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-white/70 leading-relaxed">
            Ofertas e condições atualizadas nos canais oficiais do McDonald’s Brasil. Sem preços fictícios — sempre transparência total.
          </p>
        </div>

        {/* Asymmetric poster layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {OFFERS.map((offer, i) => {
            const isHero = i === 0
            const themeStyles = {
              red: 'bg-[#DA291C] text-white border-[#FF6B5B]/30',
              yellow: 'bg-[#FFC72C] text-[#151515] border-[#151515]/15',
              dark: 'bg-[#1F1F1F] text-white border-white/12',
            }

            return (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`${
                  isHero ? 'lg:col-span-7 lg:row-span-2 min-h-[500px]' : 'lg:col-span-5 min-h-[260px]'
                } group relative rounded-[2rem] border overflow-hidden p-7 sm:p-10 flex flex-col justify-between ${themeStyles[offer.theme]}`}
              >
                {/* Background image subtle blend */}
                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-22 mix-blend-luminosity transition-transform duration-700 group-hover:scale-105 group-hover:opacity-30 pointer-events-none"
                />
                <div
                  className={`absolute inset-0 pointer-events-none ${
                    offer.theme === 'yellow'
                      ? 'bg-gradient-to-br from-[#FFC72C]/92 via-[#FFC72C]/85 to-[#FFB000]/90'
                      : offer.theme === 'red'
                      ? 'bg-gradient-to-br from-[#DA291C]/92 via-[#B91C10]/85 to-[#6E0D07]/95'
                      : 'bg-gradient-to-br from-[#232323]/92 via-[#1A1A1A]/88 to-[#151515]/96'
                  }`}
                />

                <div className="relative z-10">
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                      offer.theme === 'yellow'
                        ? 'bg-[#151515] text-[#FFC72C]'
                        : 'bg-white/15 text-white border border-white/25'
                    }`}
                  >
                    {offer.tag}
                  </span>

                  <h3
                    className={`font-display uppercase mt-5 leading-[0.92] ${
                      isHero ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl'
                    }`}
                  >
                    {offer.title}
                  </h3>

                  <p
                    className={`mt-4 max-w-lg text-sm sm:text-base leading-relaxed ${
                      offer.theme === 'yellow' ? 'text-[#151515]/85' : 'text-white/85'
                    }`}
                  >
                    {offer.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-current/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <p
                    className={`text-[11px] max-w-xs leading-relaxed ${
                      offer.theme === 'yellow' ? 'text-[#151515]/70' : 'text-white/65'
                    }`}
                  >
                    {offer.conditions}
                  </p>

                  <MagneticButton
                    variant={offer.theme === 'yellow' ? 'dark' : 'yellow'}
                    cursorLabel="VER"
                    onClick={() =>
                      document.querySelector('#cardapio')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="shrink-0"
                  >
                    {offer.cta}
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
