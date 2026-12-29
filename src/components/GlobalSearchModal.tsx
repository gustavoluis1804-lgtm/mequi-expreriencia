import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowUpRight } from 'lucide-react'
import { MENU_CATEGORIES, PRODUCTS } from '../data/products'
import { ECOSYSTEM_LINKS, FAQ_ITEMS } from '../data/ecosystem'

interface GlobalSearchModalProps {
  open: boolean
  onClose: () => void
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const q = query.trim().toLowerCase()

  const matchedProducts = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      ).slice(0, 6)
    : PRODUCTS.slice(0, 4)

  const matchedCategories = q
    ? MENU_CATEGORIES.filter(
        (c) => c.slug !== 'todos' && c.name.toLowerCase().includes(q)
      ).slice(0, 5)
    : MENU_CATEGORIES.slice(1, 5)

  const matchedPages = q
    ? ECOSYSTEM_LINKS.filter(
        (l) =>
          l.label.toLowerCase().includes(q) || l.desc.toLowerCase().includes(q)
      )
    : ECOSYSTEM_LINKS.slice(0, 4)

  const matchedFaqs = q
    ? FAQ_ITEMS.filter(
        (f) =>
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q)
      ).slice(0, 3)
    : []

  const hasAny =
    matchedProducts.length > 0 ||
    matchedCategories.length > 0 ||
    matchedPages.length > 0 ||
    matchedFaqs.length > 0

  const go = (to: string) => {
    onClose()
    navigate(to)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[99] flex items-start justify-center bg-black/82 p-4 pt-20 sm:pt-28 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Busca global do Méqui"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[76vh] overflow-hidden rounded-[2rem] border border-white/15 bg-[#191919] shadow-2xl flex flex-col"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
              <Search className="w-5 h-5 text-[#FFC72C] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar produtos, categorias, serviços ou dúvidas..."
                className="w-full bg-transparent text-base text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar busca"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-white/75 hover:bg-[#FFC72C] hover:text-[#151515] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="overflow-y-auto p-6 space-y-6">
              {!hasAny && (
                <div className="py-10 text-center">
                  <p className="font-display text-2xl text-white uppercase">
                    Nenhum resultado encontrado
                  </p>
                  <p className="text-sm text-white/60 mt-2">
                    Tente buscar por “Big Mac”, “McFritas”, “McCafé”, “App” ou “Restaurantes”.
                  </p>
                </div>
              )}

              {matchedProducts.length > 0 && (
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C] mb-3">
                    Produtos
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchedProducts.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => go(`/cardapio/${p.categorySlug}`)}
                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-left hover:border-[#FFC72C]/50 hover:bg-white/[0.06] cursor-pointer"
                      >
                        <img src={p.image} alt={p.name} className="w-11 h-11 rounded-lg object-cover shrink-0" />
                        <div className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-white truncate group-hover:text-[#FFC72C]">
                            {p.name}
                          </span>
                          <span className="block text-[11px] text-white/55 truncate">{p.category}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#FFC72C]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedCategories.length > 0 && (
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C] mb-3">
                    Categorias do Cardápio
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchedCategories.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => go(`/cardapio/${c.slug}`)}
                        className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-[#FFC72C] hover:text-[#151515] transition-colors cursor-pointer"
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedPages.length > 0 && (
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C] mb-3">
                    Páginas & Serviços
                  </p>
                  <div className="space-y-1.5">
                    {matchedPages.map((l) => (
                      <button
                        key={l.to}
                        type="button"
                        onClick={() => go(l.to)}
                        className="w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left hover:bg-white/[0.06] cursor-pointer"
                      >
                        <div>
                          <span className="text-sm font-bold text-white">{l.label}</span>
                          <span className="block text-xs text-white/55">{l.desc}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#FFC72C]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedFaqs.length > 0 && (
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C] mb-3">
                    Perguntas Frequentes
                  </p>
                  <div className="space-y-2">
                    {matchedFaqs.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => go('/contato')}
                        className="w-full text-left rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 hover:border-[#FFC72C]/50 cursor-pointer"
                      >
                        <span className="block text-sm font-semibold text-white">{f.question}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
