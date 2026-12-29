import { useState } from 'react'
import { MapPin, Search, ArrowUpRight, Info } from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'

export function RestaurantsPage() {
  const [query, setQuery] = useState('')

  return (
    <div className="min-h-screen bg-[#151515] text-white pt-28 sm:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C] mb-4">
          <MapPin className="w-3.5 h-3.5" />
          Localizador
        </span>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88]">
          ENCONTRE O SEU <span className="text-[#FFC72C]">MÉQUI.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-white/75 leading-relaxed">
          Pesquise por cidade, CEP ou endereço. Para garantir endereços e horários 100% reais, direcionamos a consulta ao localizador oficial do McDonald’s Brasil.
        </p>

        {/* Search box */}
        <div className="mt-10 rounded-[2rem] border border-white/15 bg-[#1C1C1C] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-white/45 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Digite cidade, CEP ou endereço..."
                aria-label="Pesquisar restaurante por cidade, CEP ou endereço"
                className="w-full rounded-full border border-white/15 bg-[#151515] pl-12 pr-5 py-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFC72C]"
              />
            </div>

            <MagneticButton
              href={`https://www.mcdonalds.com.br/restaurantes${query ? `?q=${encodeURIComponent(query)}` : ''}`}
              target="_blank"
              rel="noreferrer"
              variant="yellow"
              className="w-full md:w-auto"
            >
              Buscar Oficial
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>

        </div>

        {/* Honest map placeholder notice */}
        <div className="mt-8 rounded-[2rem] border border-white/12 bg-[#1B1B1B] p-10 text-center flex flex-col items-center justify-center min-h-[280px]">
          <Info className="w-8 h-8 text-[#FFC72C] mb-4" />
          <h2 className="font-display text-3xl text-white uppercase">
            Dados sempre atualizados e reais
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/70 leading-relaxed">
            Não exibimos endereços, telefones ou horários fictícios. Use a busca acima para abrir o localizador oficial do McDonald’s Brasil e consultar unidades e serviços disponíveis.
          </p>
        </div>
      </div>
    </div>
  )
}
