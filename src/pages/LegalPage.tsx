import { ShieldCheck, ArrowUpRight } from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'

type LegalMode = 'privacidade' | 'termos' | 'cookies'

interface LegalPageProps {
  mode: LegalMode
}

const LEGAL_DATA: Record<LegalMode, { title: string; subtitle: string; body: string[]; url: string }> = {
  privacidade: {
    title: 'POLÍTICA DE PRIVACIDADE',
    subtitle: 'Transparência sobre tratamento de dados pessoais e direitos dos titulares conforme a LGPD.',
    body: [
      'Este ambiente digital conceitual não coleta, armazena nem processa dados pessoais em servidores próprios.',
      'Para consultar a Política de Privacidade oficial e atualizada do McDonald’s Brasil, acesse o portal oficial da marca.',
    ],
    url: 'https://www.mcdonalds.com.br/privacidade',
  },
  termos: {
    title: 'TERMOS E CONDIÇÕES',
    subtitle: 'Informações legais e diretrizes de utilização dos canais digitais da marca.',
    body: [
      'O uso de serviços reais, promoções, cupons e programa Meu Méqui é regido exclusivamente pelos Termos e Condições oficiais publicados pela Arcos Dorados / McDonald’s Brasil.',
    ],
    url: 'https://www.mcdonalds.com.br/termos-e-condicoes',
  },
  cookies: {
    title: 'POLÍTICA E PREFERÊNCIAS DE COOKIES',
    subtitle: 'Gerencie como os cookies funcionam durante sua navegação.',
    body: [
      'Este projeto usa apenas armazenamento local essencial para lembrar se a introdução já foi exibida e se o aviso de privacidade foi dispensado. Não carregamos cookies de análise ou personalização.',
    ],
    url: 'https://www.mcdonalds.com.br/',
  },
}

export function LegalPage({ mode }: LegalPageProps) {
  const data = LEGAL_DATA[mode]

  return (
    <div className="min-h-screen bg-[#151515] text-white pt-28 sm:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 max-w-4xl">
        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C] mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Legal & Transparência
        </span>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.9]">
          {data.title}
        </h1>
        <p className="mt-4 text-base text-white/75 leading-relaxed">{data.subtitle}</p>

        <div className="mt-10 space-y-4">
          {data.body.map((p) => (
            <p key={p} className="rounded-2xl border border-white/10 bg-[#1C1C1C] p-6 text-sm text-white/80 leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        {mode === 'cookies' && (
          <div className="mt-8 rounded-2xl border border-white/15 bg-[#1C1C1C] p-6 space-y-4">
            <h2 className="font-display text-2xl uppercase text-[#FFC72C]">Armazenamento utilizado</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Apenas armazenamento essencial: a introdução é lembrada durante a sessão do navegador e o aviso de privacidade fica dispensado neste dispositivo.
            </p>
          </div>
        )}

        <div className="mt-10">
          <MagneticButton href={data.url} target="_blank" rel="noreferrer" variant="yellow">
            Ver Documento Oficial
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  )
}
