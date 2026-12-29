import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MENU_CATEGORIES, PRODUCTS } from '../data/products'
import type { Product } from '../data/products'

interface MenuPageProps {
  onSelectProduct: (product: Product) => void
}

export function MenuPage({ onSelectProduct }: MenuPageProps) {
  const { categoria } = useParams()
  const activeSlug = categoria || 'todos'

  if (categoria && !MENU_CATEGORIES.some((category) => category.slug === categoria)) {
    return <Navigate to="/cardapio" replace />
  }

  const activeMeta =
    MENU_CATEGORIES.find((c) => c.slug === activeSlug) || MENU_CATEGORIES[0]

  const filtered =
    activeSlug === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categorySlug === activeSlug)

  return (
    <div className="min-h-screen bg-[#151515] pt-28 sm:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#FFC72C]">
          Cardápio Oficial • 14 Categorias
        </span>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white uppercase mt-3 leading-[0.88]">
          {activeMeta.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">
          {activeMeta.description}
        </p>

        {/* All 14 Category Navigation Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5 pb-6 border-b border-white/10">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = cat.slug === activeSlug
            return (
              <Link
                key={cat.slug}
                to={cat.slug === 'todos' ? '/cardapio' : `/cardapio/${cat.slug}`}
                className={`rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] transition-all ${
                  isActive
                    ? 'bg-[#FFC72C] text-[#151515]'
                    : 'border border-white/15 bg-white/5 text-white/80 hover:border-[#FFC72C]/60 hover:text-white'
                }`}
              >
                {cat.shortName}
              </Link>
            )
          })}
        </div>

        {/* Product Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => onSelectProduct(product)}
                data-cursor="DETALHES"
                className="group relative min-h-[380px] rounded-[2rem] overflow-hidden border border-white/12 bg-[#1A1A1A] cursor-pointer flex flex-col justify-end"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/55 to-transparent" />

                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="rounded-full bg-black/50 border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFC72C] backdrop-blur-md">
                    {product.badge || product.category}
                  </span>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white border border-white/20 group-hover:bg-[#FFC72C] group-hover:text-[#151515] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="relative z-10 p-7">
                  <h2 className="font-display text-3xl sm:text-4xl text-white">{product.name}</h2>
                  <p className="text-sm text-white/75 mt-2 leading-relaxed">{product.shortDescription}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
