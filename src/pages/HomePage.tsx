import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { HeroSection } from '../sections/HeroSection'
import { MenuSection } from '../sections/MenuSection'
import { FeaturedProductSection } from '../sections/FeaturedProductSection'
import { OffersSection } from '../sections/OffersSection'
import { ExperiencesSection } from '../sections/ExperiencesSection'
import { BrandUniverseSection } from '../sections/BrandUniverseSection'
import { ECOSYSTEM_LINKS, FAQ_ITEMS } from '../data/ecosystem'
import type { Product } from '../data/products'

interface HomePageProps {
  onSelectProduct: (product: Product) => void
}

export function HomePage({ onSelectProduct }: HomePageProps) {
  return (
    <>
      <HeroSection />

      {/* Ecosystem Portal Strip */}
      <section className="w-full bg-[#151515] border-b border-white/10 py-14">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C]">
                Ecossistema Completo
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-white uppercase mt-1">
                TUDO DO MÉQUI, EM UM SÓ LUGAR.
              </h2>
            </div>
            <Link
              to="/cardapio"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC72C] hover:text-white"
            >
              Ver todas as 14 categorias
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ECOSYSTEM_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-cursor="ABRIR"
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-[#FFC72C]/60 hover:bg-white/[0.06] flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-2xl text-white group-hover:text-[#FFC72C] transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-xs text-white/65 mt-1">{item.desc}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-[#FFC72C] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MenuSection onSelectProduct={onSelectProduct} />
      <FeaturedProductSection onSelectProduct={onSelectProduct} />
      <OffersSection />
      <ExperiencesSection />
      <BrandUniverseSection />

      {/* FAQ Preview */}
      <section className="w-full bg-[#151515] py-20 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C]">
                Dúvidas Frequentes
              </span>
              <h2 className="font-display text-4xl sm:text-6xl text-white uppercase mt-1">
                PRECISA DE AJUDA?
              </h2>
            </div>
            <Link
              to="/contato"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC72C] hover:text-white"
            >
              Ver central completa
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQ_ITEMS.slice(0, 4).map((faq) => (
              <div key={faq.id} className="rounded-2xl border border-white/10 bg-[#1B1B1B] p-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC72C]">
                  {faq.topic}
                </span>
                <h3 className="text-base font-bold text-white mt-2">{faq.question}</h3>
                <p className="text-sm text-white/70 mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
