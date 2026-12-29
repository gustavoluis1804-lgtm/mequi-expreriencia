import { ArrowUpRight, Sparkles } from 'lucide-react'
import { OFFERS } from '../data/offers'
import { MagneticButton } from '../components/MagneticButton'

type CampaignMode = 'lancamentos' | 'mclanche-feliz' | 'mequi-box' | 'ofertas'

interface CampaignsPageProps {
  mode: CampaignMode
}

const CONFIG: Record<CampaignMode, { eyebrow: string; title: string; subtitle: string; bg: string; image: string; highlights: string[]; ctaLink: string; ctaLabel: string }> = {
  lancamentos: {
    eyebrow: 'Campanhas & Novidades',
    title: 'LANÇAMENTOS DO MÉQUI',
    subtitle: 'Descubra as novidades e edições sazonais em destaque no McDonald’s Brasil. Consulte disponibilidade no app oficial.',
    bg: 'bg-[#DA291C]',
    image: '/images/hero-burger.jpg',
    highlights: ['Big Mac BLT', 'Novidades de sobremesa e bebidas', 'Edições por tempo limitado'],
    ctaLink: '/cardapio/lancamentos',
    ctaLabel: 'Ver no Cardápio',
  },
  'mclanche-feliz': {
    eyebrow: 'Diversão & Família',
    title: 'MCLANCHE FELIZ',
    subtitle: 'Uma experiência divertida, colorida e pensada para compartilhar momentos em família.',
    bg: 'bg-[#FFC72C]',
    image: '/images/menu-fries.jpg',
    highlights: ['Coleções temáticas e livros', 'Combinações ajustáveis', 'Disponível enquanto durarem os estoques'],
    ctaLink: '/cardapio/mclanche-feliz',
    ctaLabel: 'Explorar Opções',
  },
  'mequi-box': {
    eyebrow: 'Para Compartilhar',
    title: 'MÉQUI BOX',
    subtitle: 'Mais sabor para dividir com amigos ou família em uma caixa cheia de favoritos.',
    bg: 'bg-[#151515]',
    image: '/images/exp-friends.jpg',
    highlights: ['Ideal para grupos', 'Combinações com sanduíches e acompanhamentos', 'Consulte opções no app'],
    ctaLink: '/cardapio/mequi-box',
    ctaLabel: 'Ver Combinações',
  },
  ofertas: {
    eyebrow: 'Méqui Specials',
    title: 'OFERTAS E PROMOÇÕES',
    subtitle: 'Cupons, campanhas e condições atualizadas exclusivamente nos canais oficiais do McDonald’s Brasil.',
    bg: 'bg-[#151515]',
    image: '/images/menu-mcflurry.jpg',
    highlights: ['Cupons no App do Méqui', 'Válido em restaurantes participantes', 'Sem preços fictícios'],
    ctaLink: '/app',
    ctaLabel: 'Conhecer o App',
  },
}

export function CampaignsPage({ mode }: CampaignsPageProps) {
  const c = CONFIG[mode]
  const isYellow = mode === 'mclanche-feliz'

  return (
    <div className={`min-h-screen ${c.bg} ${isYellow ? 'text-[#151515]' : 'text-white'} pt-28 sm:pt-36 pb-24`}>
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] mb-6 ${isYellow ? 'bg-[#151515] text-[#FFC72C]' : 'bg-white/15 text-[#FFC72C]'}`}>
              <Sparkles className="w-3.5 h-3.5" />
              {c.eyebrow}
            </span>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88]">
              {c.title}
            </h1>
            <p className={`mt-6 max-w-xl text-base sm:text-lg leading-relaxed ${isYellow ? 'text-[#151515]/80' : 'text-white/85'}`}>
              {c.subtitle}
            </p>
            <ul className="mt-8 space-y-2.5">
              {c.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-sm font-semibold">
                  <span className={`w-2 h-2 rounded-full ${isYellow ? 'bg-[#DA291C]' : 'bg-[#FFC72C]'}`} />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <MagneticButton to={c.ctaLink} variant={isYellow ? 'dark' : 'yellow'}>
                {c.ctaLabel}
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl aspect-[4/3]">
              <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Related offers strip */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFERS.map((offer) => (
            <div
              key={offer.id}
              className={`rounded-[1.8rem] border p-7 ${isYellow ? 'border-[#151515]/15 bg-white/60 text-[#151515]' : 'border-white/15 bg-black/25 text-white'}`}
            >
              <span className={`text-[10px] font-extrabold uppercase tracking-[0.22em] ${isYellow ? 'text-[#DA291C]' : 'text-[#FFC72C]'}`}>
                {offer.tag}
              </span>
              <h2 className="font-display text-3xl mt-2 uppercase">{offer.title}</h2>
              <p className={`text-sm mt-3 leading-relaxed ${isYellow ? 'text-[#151515]/80' : 'text-white/75'}`}>
                {offer.description}
              </p>
              <p className={`text-[11px] mt-4 pt-4 border-t border-current/15 ${isYellow ? 'text-[#151515]/65' : 'text-white/55'}`}>
                {offer.conditions}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
