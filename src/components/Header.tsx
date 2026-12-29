import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, ArrowRight, ArrowUpRight, ShoppingBag, Search } from 'lucide-react'
import { GoldenArchesLogo } from './GoldenArchesLogo'

interface HeaderProps {
  onOpenOrder: () => void
  onOpenSearch: () => void
}

const MEGA_GROUPS = [
  {
    title: 'Cardápio & Destaques',
    links: [
      { label: 'Cardápio Completo', to: '/cardapio', desc: 'Todas as 14 categorias oficiais.' },
      { label: 'Lançamentos', to: '/lancamentos', desc: 'Novidades e campanhas sazonais.' },
      { label: 'McLanche Feliz', to: '/mclanche-feliz', desc: 'Diversão para toda a família.' },
      { label: 'Méqui Box', to: '/mequi-box', desc: 'Combos para compartilhar.' },
    ],
  },
  {
    title: 'Serviços & Vantagens',
    links: [
      { label: 'Ofertas e Promoções', to: '/ofertas', desc: 'Campanhas e cupons no app.' },
      { label: 'App do Méqui', to: '/app', desc: 'Tudo em um só aplicativo.' },
      { label: 'Meu Méqui', to: '/meu-mequi', desc: 'Programa de fidelidade oficial.' },
      { label: 'McDelivery', to: '/mcdelivery', desc: 'Peça e receba onde estiver.' },
      { label: 'Peça e Retire', to: '/peca-e-retire', desc: 'Retire seu pedido com agilidade.' },
    ],
  },
  {
    title: 'Marca & Atendimento',
    links: [
      { label: 'Restaurantes', to: '/restaurantes', desc: 'Localizador e serviços.' },
      { label: 'Quem Somos', to: '/quem-somos', desc: 'História e valores da marca.' },
      { label: 'Trabalhe Conosco', to: '/trabalhe-conosco', desc: 'Carreiras e oportunidades.' },
      { label: 'Franquias', to: '/franquias', desc: 'Seja um franqueado.' },
      { label: 'Contato & FAQ', to: '/contato', desc: 'Atendimento e dúvidas.' },
    ],
  },
]

const MOBILE_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Cardápio', to: '/cardapio' },
  { label: 'Lançamentos', to: '/lancamentos' },
  { label: 'Ofertas', to: '/ofertas' },
  { label: 'App & Meu Méqui', to: '/app' },
  { label: 'McDelivery', to: '/mcdelivery' },
  { label: 'Peça e Retire', to: '/peca-e-retire' },
  { label: 'Restaurantes', to: '/restaurantes' },
  { label: 'Quem Somos', to: '/quem-somos' },
  { label: 'Contato & FAQ', to: '/contato' },
]

export function Header({ onOpenOrder, onOpenSearch }: HeaderProps) {
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10"
      >
        {/* Floating dark pill bar matching reference */}
        <div className="mx-auto max-w-[1400px] rounded-full border border-white/15 bg-[#0D0807]/90 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[0_14px_45px_rgba(0,0,0,0.55)] flex items-center justify-between gap-4">
          {/* Logo M | Méqui */}
          <Link to="/" data-cursor="HOME" className="inline-flex items-center gap-3 group shrink-0">
            <GoldenArchesLogo className="w-8 h-7 transition-transform duration-300 group-hover:scale-110" />
            <span className="h-5 w-px bg-white/25 hidden sm:block" />
            <span className="font-sans text-sm sm:text-base font-extrabold tracking-tight text-white hidden sm:block">
              Méqui
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-4 xl:gap-7">
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[11px] xl:text-[13px] font-semibold text-white/90 hover:text-[#FFC72C] transition-colors cursor-pointer"
            >
              Explorar Ecossistema
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180 text-[#FFC72C]' : ''}`} />
            </button>
            <Link to="/cardapio" className="text-[11px] xl:text-[13px] font-semibold text-white/85 hover:text-[#FFC72C] transition-colors">
              Cardápio
            </Link>
            <Link to="/lancamentos" className="text-[11px] xl:text-[13px] font-semibold text-white/85 hover:text-[#FFC72C] transition-colors">
              Lançamentos
            </Link>
            <Link to="/ofertas" className="text-[11px] xl:text-[13px] font-semibold text-white/85 hover:text-[#FFC72C] transition-colors">
              Ofertas
            </Link>
            <Link to="/restaurantes" className="text-[11px] xl:text-[13px] font-semibold text-white/85 hover:text-[#FFC72C] transition-colors">
              Restaurantes
            </Link>
            <Link to="/contato" className="text-[11px] xl:text-[13px] font-semibold text-white/85 hover:text-[#FFC72C] transition-colors">
              Atendimento
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Abrir busca global"
              data-cursor="BUSCA"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white hover:border-[#FFC72C] hover:text-[#FFC72C] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenOrder}
              data-cursor="PEDIR"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FFC72C] px-5 py-2.5 text-xs font-extrabold text-[#151515] hover:bg-white transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Pedir Agora
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/5 text-white hover:border-[#FFC72C] hover:text-[#FFC72C] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="hidden lg:block mx-auto max-w-[1400px] mt-3 rounded-3xl bg-[#120D0C]/98 backdrop-blur-2xl border border-white/12 shadow-2xl overflow-hidden"
            >
              <div className="px-10 py-8 grid grid-cols-12 gap-8">
                {MEGA_GROUPS.map((group) => (
                  <div key={group.title} className="col-span-3">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#FFC72C] mb-4">
                      {group.title}
                    </p>
                    <ul className="space-y-2.5">
                      {group.links.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className="group block rounded-xl p-2 -mx-2 transition-colors hover:bg-white/5"
                          >
                            <span className="flex items-center justify-between text-sm font-bold text-white group-hover:text-[#FFC72C]">
                              {item.label}
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </span>
                            <span className="block text-xs text-white/55 mt-0.5">{item.desc}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="col-span-3">
                  <Link
                    to="/lancamentos"
                    className="group relative block h-full min-h-[200px] rounded-2xl overflow-hidden border border-white/15"
                  >
                    <img
                      src="/images/hero-burger.jpg"
                      alt="Lançamentos do Méqui"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#FFC72C]">
                        Em Destaque
                      </span>
                      <p className="font-display text-2xl text-white mt-1">
                        Descubra os Lançamentos
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#DA291C] px-6 pt-24 pb-8 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação mobile"
          >
            <nav className="flex flex-col gap-2">
              {MOBILE_LINKS.map((item, idx) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="font-display text-3xl sm:text-4xl text-white hover:text-[#FFC72C] transition-colors flex items-center gap-3 py-1"
                >
                  <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#FFC72C]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 pt-5 border-t border-white/25 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenOrder()
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFC72C] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#151515]"
              >
                <ShoppingBag className="w-4 h-4" />
                Pedir Agora
              </button>
              <GoldenArchesLogo className="w-11 h-9" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
