export interface OfferItem {
  id: string
  tag: string
  title: string
  description: string
  conditions: string
  cta: string
  image: string
  theme: 'red' | 'yellow' | 'dark'
  featured?: boolean
}

export const OFFERS: OfferItem[] = [
  {
    id: 'app-exclusivos',
    tag: 'No App do Méqui',
    title: 'Cupons que combinam com a sua fome.',
    description:
      'Acesse benefícios exclusivos diretamente pelo aplicativo oficial do Méqui. Escolha seus favoritos e aproveite no balcão, Drive-Tudo ou Peça e Retire.',
    conditions: 'Condições, validade e restaurantes participantes disponíveis exclusivamente no aplicativo oficial McDonald’s Brasil.',
    cta: 'EXPLORAR NO APP',
    image: '/images/hero-burger.jpg',
    theme: 'red',
    featured: true,
  },
  {
    id: 'dupla-iconica',
    tag: 'Combos & Momentos',
    title: 'Quando a pausa pede o clássico.',
    description:
      'Monte sua combinação ideal com McOfertas selecionadas para compartilhar com quem transforma qualquer encontro em um bom momento.',
    conditions: 'Sujeito à disponibilidade de itens e regras vigentes nos canais oficiais da marca.',
    cta: 'VER CARDÁPIO',
    image: '/images/menu-fries.jpg',
    theme: 'dark',
  },
  {
    id: 'hora-da-sobremesa',
    tag: 'Pausa Doce',
    title: 'Um toque de amarelo para adoçar o dia.',
    description:
      'Descubra as sobremesas cremosas e edições sazonais do Méqui perfeitas para fechar a refeição ou aproveitar no meio da tarde.',
    conditions: 'Disponibilidade de sabores sazonais varia conforme praça e estoque do restaurante.',
    cta: 'CONHECER SOBREMESAS',
    image: '/images/menu-mcflurry.jpg',
    theme: 'yellow',
  },
]
