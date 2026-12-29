import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MENU_CATEGORIES, PRODUCTS } from '../data/products'
import type { Product, ProductCategory } from '../data/products'

const CATEGORIES = MENU_CATEGORIES.slice(0, 7).map((c) => c.name)

interface MenuSectionProps {
  onSelectProduct: (product: Product) => void
}

export function MenuSection({ onSelectProduct }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Todos')

  const filtered =
    activeCategory === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory)

  return (
    <section
      id="cardapio"
      className="relative w-full bg-[#151515] py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#DA291C]/15 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Editorial header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#FFC72C] mb-4">
              02 / Food Experience
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white uppercase leading-[0.9]">
              QUAL VAI SER{' '}
              <span className="text-[#FFC72C]">O SEU HOJE?</span>
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/75 leading-relaxed">
            Os clássicos, os favoritos e aquelas novidades que surpreendem. Explore o cardápio editorial do Méqui.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Categorias do cardápio"
          className="flex flex-wrap gap-2.5 mb-12"
        >
          {CATEGORIES.map((category) => {
            const active = category === activeCategory
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                data-cursor="FILTRO"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer ${
                  active
                    ? 'bg-[#FFC72C] text-[#151515] shadow-[0_10px_28px_rgba(255,199,44,0.28)]'
                    : 'border border-white/15 bg-white/5 text-white/80 hover:border-[#FFC72C]/55 hover:text-white'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Asymmetric editorial grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => {
              const colSpan =
                activeCategory === 'Todos'
                  ? index === 0
                    ? 'lg:col-span-7'
                    : index === 1
                    ? 'lg:col-span-5'
                    : index === 4
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5'
                  : 'lg:col-span-6'

              const bgMap = {
                red: 'from-[#6E0D07]/95 via-[#1C1C1C]/80 to-[#151515]',
                yellow: 'from-[#FFC72C]/30 via-[#1C1C1C]/85 to-[#151515]',
                dark: 'from-[#1E1E1E]/95 via-[#151515]/85 to-[#151515]',
              }

              return (
                <motion.article
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onSelectProduct(product)}
                  data-cursor="DETALHES"
                  className={`${colSpan} group relative min-h-[380px] sm:min-h-[430px] rounded-[2rem] overflow-hidden border border-white/12 bg-[#1A1A1A] cursor-pointer flex flex-col justify-end`}
                >
                  {/* Full-bleed photography */}
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${bgMap[product.accent]} opacity-90 transition-opacity duration-500 group-hover:opacity-95`}
                  />

                  {/* Top badge + action arrow */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <span className="rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC72C] backdrop-blur-md">
                      {product.badge || product.category}
                    </span>
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-md transition-all duration-300 group-hover:bg-[#FFC72C] group-hover:text-[#151515] group-hover:scale-110">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Bottom content */}
                  <div className="relative z-10 p-7 sm:p-9 transform transition-transform duration-500 group-hover:-translate-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/60">
                      {product.category}
                    </span>
                    <h3 className="font-display text-4xl sm:text-5xl text-white mt-1.5">
                      {product.name}
                    </h3>
                    <p className="mt-3 max-w-md text-sm sm:text-base text-white/80 leading-relaxed">
                      {product.shortDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC72C]">
                      Ver detalhes do produto
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
