import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GoldenArchesLogo } from './GoldenArchesLogo'

export function Footer() {
  return (
    <footer className="relative w-full bg-[#0E0E0E] text-white pt-20 pb-12 overflow-hidden border-t border-white/10">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[240px] rounded-full bg-[#FFC72C]/12 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GoldenArchesLogo className="w-16 h-14 drop-shadow-[0_12px_32px_rgba(255,199,44,0.38)]" />
          </motion.div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase text-white mt-5 leading-[0.9] max-w-4xl">
            VOLTE SEMPRE AO SEU <span className="text-[#FFC72C]">MÉQUI.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-y border-white/10 py-12 text-sm">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFC72C] mb-4">
              Cardápio & Destaques
            </p>
            <ul className="space-y-2.5 text-white/75">
              <li><Link to="/cardapio" className="hover:text-[#FFC72C] transition-colors">Cardápio Completo</Link></li>
              <li><Link to="/lancamentos" className="hover:text-[#FFC72C] transition-colors">Lançamentos</Link></li>
              <li><Link to="/mclanche-feliz" className="hover:text-[#FFC72C] transition-colors">McLanche Feliz</Link></li>
              <li><Link to="/mequi-box" className="hover:text-[#FFC72C] transition-colors">Méqui Box</Link></li>
              <li><Link to="/ofertas" className="hover:text-[#FFC72C] transition-colors">Ofertas e Promoções</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFC72C] mb-4">
              Serviços
            </p>
            <ul className="space-y-2.5 text-white/75">
              <li><Link to="/app" className="hover:text-[#FFC72C] transition-colors">App do Méqui</Link></li>
              <li><Link to="/meu-mequi" className="hover:text-[#FFC72C] transition-colors">Meu Méqui</Link></li>
              <li><Link to="/mcdelivery" className="hover:text-[#FFC72C] transition-colors">McDelivery</Link></li>
              <li><Link to="/peca-e-retire" className="hover:text-[#FFC72C] transition-colors">Peça e Retire</Link></li>
              <li><Link to="/restaurantes" className="hover:text-[#FFC72C] transition-colors">Restaurantes</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFC72C] mb-4">
              Institucional
            </p>
            <ul className="space-y-2.5 text-white/75">
              <li><Link to="/quem-somos" className="hover:text-[#FFC72C] transition-colors">Quem Somos</Link></li>
              <li><Link to="/franquias" className="hover:text-[#FFC72C] transition-colors">Franquias</Link></li>
              <li><Link to="/trabalhe-conosco" className="hover:text-[#FFC72C] transition-colors">Trabalhe Conosco</Link></li>
              <li><Link to="/sustentabilidade" className="hover:text-[#FFC72C] transition-colors">Sustentabilidade</Link></li>
              <li><Link to="/publicidade-responsavel" className="hover:text-[#FFC72C] transition-colors">Publicidade Responsável</Link></li>
              <li><Link to="/portas-abertas" className="hover:text-[#FFC72C] transition-colors">Portas Abertas</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFC72C] mb-4">
              Atendimento & Legal
            </p>
            <ul className="space-y-2.5 text-white/75">
              <li><Link to="/contato" className="hover:text-[#FFC72C] transition-colors">Contato & FAQ</Link></li>
              <li><Link to="/privacidade" className="hover:text-[#FFC72C] transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/termos" className="hover:text-[#FFC72C] transition-colors">Termos e Condições</Link></li>
              <li><Link to="/cookies" className="hover:text-[#FFC72C] transition-colors">Preferências de Cookies</Link></li>
              <li>
                <a
                  href="https://www.mcdonalds.com.br/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#FFC72C] hover:underline"
                >
                  Site Oficial
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Méqui — Beyond The Experience. Projeto conceitual de redesign.</p>
          <p className="uppercase tracking-[0.2em] font-semibold text-white/60">
            Um universo de sabores.
          </p>
        </div>
      </div>
    </footer>
  )
}
