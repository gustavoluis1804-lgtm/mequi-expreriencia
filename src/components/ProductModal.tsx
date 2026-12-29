import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, ArrowRight, Info } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Product } from '../data/products'
import { PRODUCTS } from '../data/products'
import { MagneticButton } from './MagneticButton'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onSelectProduct: (product: Product) => void
}

export function ProductModal({ product, onClose, onSelectProduct }: ProductModalProps) {
  const navigate = useNavigate()

  useEffect(() => {
    if (!product) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [product, onClose])

  const related = product
    ? PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3)
    : []

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
        >
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.92, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-white/15 bg-[#1B1B1B] shadow-[0_40px_120px_rgba(0,0,0,0.75)]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do produto"
              data-cursor="FECHAR"
              className="absolute top-5 right-5 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 text-white border border-white/20 backdrop-blur-md transition-colors hover:bg-[#FFC72C] hover:text-[#151515] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Image column */}
              <div className="relative lg:col-span-6 min-h-[300px] sm:min-h-[420px] bg-[#151515] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#1B1B1B]/60" />
                {product.badge && (
                  <span className="absolute top-6 left-6 inline-flex items-center gap-1.5 rounded-full bg-[#FFC72C] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#151515]">
                    <Sparkles className="w-3.5 h-3.5" />
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Details column */}
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C]">
                    {product.category}
                  </span>
                  <h2
                    id="modal-product-title"
                    className="font-display text-5xl sm:text-6xl text-white mt-2"
                  >
                    {product.name}
                  </h2>
                  <p className="text-base text-white/80 leading-relaxed mt-5">
                    {product.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-7 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                      Destaques da Experiência
                    </p>
                    <ul className="space-y-2">
                      {product.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-3 text-sm text-white/90">
                          <span className="w-2 h-2 rounded-full bg-[#FFC72C] shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Official info notice */}
                  <div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <Info className="w-4 h-4 text-[#FFC72C] shrink-0 mt-0.5" />
                    <p className="text-xs text-white/70 leading-relaxed">
                      {product.availabilityNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton
                    variant="yellow"
                    cursorLabel="APP"
                    onClick={() => {
                      onClose()
                      navigate('/ofertas')
                    }}
                  >
                    Ver no Universo de Ofertas
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Related products */}
            <div className="border-t border-white/10 p-7 sm:p-10 bg-[#151515]/80">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C] mb-5">
                Também combinam com o seu momento
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    data-cursor="ABRIR"
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#1E1E1E] p-3 text-left transition-all hover:border-[#FFC72C]/60 hover:bg-[#252525] cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFC72C]">
                        {item.category}
                      </span>
                      <span className="block font-display text-xl text-white truncate">
                        {item.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
