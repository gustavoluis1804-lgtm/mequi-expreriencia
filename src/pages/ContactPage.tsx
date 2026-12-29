import { useState } from 'react'
import { ChevronDown, Search, ArrowUpRight, MessageSquare } from 'lucide-react'
import { FAQ_ITEMS } from '../data/ecosystem'
import { MagneticButton } from '../components/MagneticButton'

export function ContactPage() {
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  const filtered = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase()) ||
      item.topic.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#151515] text-white pt-28 sm:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C] mb-4">
          <MessageSquare className="w-3.5 h-3.5" />
          Central de Ajuda
        </span>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88]">
          CONTATO & <span className="text-[#FFC72C]">FAQ.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-white/75 leading-relaxed">
          Busque por assunto ou acesse os canais oficiais de atendimento do McDonald’s Brasil para pedidos, pagamentos e informações de produtos.
        </p>

        {/* Search bar */}
        <div className="mt-10 relative max-w-xl">
          <Search className="w-5 h-5 text-white/45 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar dúvida por assunto (ex: pontos, pedido, tabela)..."
            aria-label="Buscar perguntas frequentes"
            className="w-full rounded-full border border-white/15 bg-[#1C1C1C] pl-12 pr-5 py-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFC72C]"
          />
        </div>

        {/* Accordion FAQ */}
        <div className="mt-10 space-y-4 max-w-4xl">
          {filtered.map((item) => {
            const isOpen = openId === item.id
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/12 bg-[#1C1C1C] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC72C]">
                      {item.topic}
                    </span>
                    <span className="block text-base sm:text-lg font-bold text-white mt-1">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FFC72C] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-white/75 leading-relaxed border-t border-white/10 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
          {filtered.length === 0 && (
            <p className="text-sm text-white/60 py-6">Nenhuma pergunta encontrada para essa busca.</p>
          )}
        </div>

        <div className="mt-14">
          <MagneticButton
            href="https://www.mcdonalds.com.br/contato"
            target="_blank"
            rel="noreferrer"
            variant="yellow"
          >
            Acessar Atendimento Oficial
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  )
}
