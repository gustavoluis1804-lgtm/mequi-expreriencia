import { ArrowUpRight, Smartphone, Award, Bike, ShoppingBag, ShieldCheck } from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'

type ServiceMode = 'app' | 'meu-mequi' | 'mcdelivery' | 'peca-e-retire'

interface ServicesPageProps {
  mode: ServiceMode
}

const SERVICE_CONFIG: Record<ServiceMode, {
  eyebrow: string
  title: string
  subtitle: string
  icon: typeof Smartphone
  steps: { num: string; title: string; desc: string }[]
  notice: string
  cta: string
  url: string
}> = {
  app: {
    eyebrow: 'Aplicativo Oficial',
    title: 'APP DO MÉQUI',
    subtitle: 'Cupons exclusivos, Peça e Retire, McDelivery e Meu Méqui reunidos em uma única experiência mobile.',
    icon: Smartphone,
    steps: [
      { num: '01', title: 'Baixe o app oficial', desc: 'Disponível nas lojas oficiais iOS e Android.' },
      { num: '02', title: 'Ative seus cupons', desc: 'Escolha vantagens válidas nos restaurantes participantes.' },
      { num: '03', title: 'Peça do seu jeito', desc: 'Balcão, Drive-Tudo, Peça e Retire ou McDelivery.' },
    ],
    notice: 'Downloads, ofertas e transações ocorrem exclusivamente no aplicativo oficial McDonald’s Brasil.',
    cta: 'Acessar Canal Oficial',
    url: 'https://www.mcdonalds.com.br/apps',
  },
  'meu-mequi': {
    eyebrow: 'Programa de Fidelidade',
    title: 'MEU MÉQUI',
    subtitle: 'Acumule pontos nas compras elegíveis pelo app oficial e troque por produtos participantes.',
    icon: Award,
    steps: [
      { num: '01', title: 'Participe pelo app', desc: 'Faça login na área Meu Méqui dentro do aplicativo oficial.' },
      { num: '02', title: 'Acumule pontos', desc: 'Identifique-se nos pedidos elegíveis para somar pontos.' },
      { num: '03', title: 'Troque por favoritos', desc: 'Consulte o catálogo vigente de resgates no app.' },
    ],
    notice: 'Por segurança, não exibimos nem simulamos saldos pessoais aqui. Consulte seus pontos reais diretamente no app oficial.',
    cta: 'Consultar Regras Oficiais',
    url: 'https://www.mcdonalds.com.br/meumequi',
  },
  mcdelivery: {
    eyebrow: 'Entrega',
    title: 'MCDELIVERY',
    subtitle: 'Seus clássicos favoritos entregues com agilidade no endereço que você escolher.',
    icon: Bike,
    steps: [
      { num: '01', title: 'Informe seu endereço', desc: 'Confirme a área de cobertura na sua região.' },
      { num: '02', title: 'Monte seu pedido', desc: 'Escolha sanduíches, acompanhamentos, bebidas e sobremesas.' },
      { num: '03', title: 'Acompanhe em tempo real', desc: 'Finalize e acompanhe pelo app oficial ou parceiro autorizado.' },
    ],
    notice: 'Não realizamos checkout ou simulação de pagamento nesta interface. Use o aplicativo oficial para concluir seu pedido.',
    cta: 'Ir para McDelivery Oficial',
    url: 'https://www.mcdonalds.com.br/mcdelivery',
  },
  'peca-e-retire': {
    eyebrow: 'Agilidade',
    title: 'PEÇA E RETIRE',
    subtitle: 'Faça o pedido pelo aplicativo oficial, escolha a unidade mais próxima e retire com praticidade.',
    icon: ShoppingBag,
    steps: [
      { num: '01', title: 'Escolha o restaurante', desc: 'Selecione uma unidade participante próxima de você.' },
      { num: '02', title: 'Pague pelo aplicativo', desc: 'Conclua o pagamento com segurança diretamente no app.' },
      { num: '03', title: 'Retire seu pedido', desc: 'Passe no ponto indicado (balcão ou Drive-Tudo).' },
    ],
    notice: 'A disponibilidade do serviço Peça e Retire varia conforme o restaurante selecionado.',
    cta: 'Acessar Peça e Retire',
    url: 'https://www.mcdonalds.com.br/pecaeretire',
  },
}

export function ServicesPage({ mode }: ServicesPageProps) {
  const s = SERVICE_CONFIG[mode]
  const Icon = s.icon

  return (
    <div className="min-h-screen bg-[#151515] text-white pt-28 sm:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="rounded-[2.5rem] bg-[#DA291C] p-8 sm:p-14 border border-white/15">
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FFC72C] text-[#151515]">
              <Icon className="w-6 h-6" />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#FFC72C]">
              {s.eyebrow}
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88]">
            {s.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-white/90 leading-relaxed">
            {s.subtitle}
          </p>
          <div className="mt-8">
            <MagneticButton href={s.url} target="_blank" rel="noreferrer" variant="yellow">
              {s.cta}
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Timeline steps */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {s.steps.map((step) => (
            <div key={step.num} className="rounded-[2rem] border border-white/12 bg-[#1C1C1C] p-8">
              <span className="font-display text-5xl text-[#FFC72C]">{step.num}</span>
              <h2 className="font-display text-2xl text-white uppercase mt-4">{step.title}</h2>
              <p className="text-sm text-white/75 mt-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Official notice */}
        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-white/12 bg-white/5 p-5 max-w-3xl">
          <ShieldCheck className="w-5 h-5 text-[#FFC72C] shrink-0 mt-0.5" />
          <p className="text-sm text-white/75 leading-relaxed">{s.notice}</p>
        </div>
      </div>
    </div>
  )
}
