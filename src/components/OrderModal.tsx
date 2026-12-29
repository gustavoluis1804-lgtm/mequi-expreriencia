import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Bike, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

interface OrderModalProps {
  open: boolean
  onClose: () => void
}

export function OrderModal({ open, onClose }: OrderModalProps) {
  useEffect(() => {
    if (!open) return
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[98] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Escolha como pedir seu Méqui"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-[2rem] border border-white/15 bg-[#1B1B1B] p-7 sm:p-10 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="absolute top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/5 text-white hover:bg-[#FFC72C] hover:text-[#151515] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C]">
              Experiência de Pedido
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase mt-2">
              COMO VOCÊ QUER SEU MÉQUI?
            </h2>
            <p className="text-sm text-white/75 mt-2 max-w-lg">
              Escolha a modalidade e continue no canal oficial do McDonald’s Brasil. Não realizamos cobrança ou checkout simulado neste ambiente.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
              <Link
                to="/peca-e-retire"
                onClick={onClose}
                className="group rounded-[1.5rem] border border-white/15 bg-[#DA291C] p-6 transition-transform hover:-translate-y-1 flex flex-col justify-between min-h-[210px]"
              >
                <div className="flex items-center justify-between">
                  <ShoppingBag className="w-8 h-8 text-[#FFC72C]" />
                  <ArrowUpRight className="w-5 h-5 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h3 className="font-display text-3xl text-white uppercase">Peça e Retire</h3>
                  <p className="text-xs text-white/85 mt-1.5 leading-relaxed">
                    Peça pelo app oficial, escolha seu restaurante e retire sem esperar na fila.
                  </p>
                </div>
              </Link>

              <Link
                to="/mcdelivery"
                onClick={onClose}
                className="group rounded-[1.5rem] border border-white/15 bg-[#FFC72C] text-[#151515] p-6 transition-transform hover:-translate-y-1 flex flex-col justify-between min-h-[210px]"
              >
                <div className="flex items-center justify-between">
                  <Bike className="w-8 h-8 text-[#151515]" />
                  <ArrowUpRight className="w-5 h-5 text-[#151515] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h3 className="font-display text-3xl text-[#151515] uppercase">McDelivery</h3>
                  <p className="text-xs text-[#151515]/80 mt-1.5 leading-relaxed">
                    Receba seus favoritos no endereço desejado através do app ou parceiros oficiais.
                  </p>
                </div>
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-xs text-white/60">
              <ShieldCheck className="w-4 h-4 text-[#FFC72C] shrink-0" />
              <span>Para concluir pedidos com pagamento real, utilize sempre o aplicativo oficial do Méqui.</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
