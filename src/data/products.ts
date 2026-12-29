export interface CategoryMeta {
  slug: string
  name: string
  shortName: string
  description: string
}

export const MENU_CATEGORIES: CategoryMeta[] = [
  { slug: 'todos', name: 'Todos', shortName: 'Todos', description: 'Explore o cardápio completo do Méqui.' },
  { slug: 'lancamentos', name: 'Lançamentos', shortName: 'Lançamentos', description: 'Novidades e campanhas sazonais em destaque.' },
  { slug: 'sanduiches-de-carne-bovina', name: 'Sanduíches de Carne Bovina', shortName: 'Carne Bovina', description: 'Os clássicos hambúrgueres bovinos que marcaram gerações.' },
  { slug: 'familia-tasty', name: 'Família Tasty', shortName: 'Família Tasty', description: 'Sabor marcante com o icônico molho Tasty.' },
  { slug: 'sanduiches-de-frango', name: 'Sanduíches de Frango', shortName: 'Frango', description: 'Crocância dourada e leveza em cada mordida.' },
  { slug: 'mequi-1000', name: 'Méqui 1000', shortName: 'Méqui 1000', description: 'Seleção especial com receitas e acompanhamentos exclusivos.' },
  { slug: 'acompanhamentos', name: 'Acompanhamentos', shortName: 'Acompanhamentos', description: 'As clássicas McFritas e opções perfeitas para combinar.' },
  { slug: 'sobremesas', name: 'Sobremesas', shortName: 'Sobremesas', description: 'Cremosidade e doçura para transformar qualquer pausa.' },
  { slug: 'bebidas-frias', name: 'Bebidas Frias', shortName: 'Bebidas Frias', description: 'Refrescância gelada na medida certa.' },
  { slug: 'cafe-da-manha', name: 'Café da Manhã', shortName: 'Café da Manhã', description: 'Para começar o dia com energia e sabor.' },
  { slug: 'bebidas-quentes', name: 'Bebidas Quentes', shortName: 'Bebidas Quentes', description: 'Aromas selecionados servidos sempre quentinhos.' },
  { slug: 'mequi-box', name: 'Méqui Box', shortName: 'Méqui Box', description: 'Combinações generosas para compartilhar com quem você gosta.' },
  { slug: 'mccafe', name: 'McCafé', shortName: 'McCafé', description: 'Cafés especiais, doces e salgados com preparo cuidadoso.' },
  { slug: 'mclanche-feliz', name: 'McLanche Feliz', shortName: 'McLanche Feliz', description: 'Sabor e diversão reunidos em uma experiência para a família.' },
  { slug: 'mcoferta', name: 'McOferta', shortName: 'McOferta', description: 'Seu sanduíche favorito acompanhado de McFritas e bebida.' },
]

export type ProductCategory = string

export interface Product {
  id: string
  name: string
  category: string
  categorySlug: string
  shortDescription: string
  description: string
  image: string
  badge?: string
  accent: 'red' | 'yellow' | 'dark'
  highlights: string[]
  availabilityNote: string
}

export const PRODUCTS: Product[] = [
  {
    id: 'big-mac',
    name: 'Big Mac',
    category: 'Sanduíches de Carne Bovina',
    categorySlug: 'sanduiches-de-carne-bovina',
    shortDescription: 'Dois hambúrgueres, alface, queijo, molho especial, cebola e picles.',
    description:
      'O ícone absoluto do Méqui. Uma combinação inconfundível de dois hambúrgueres suculentos, alface americana crocante, queijo sabor cheddar, molho especial exclusivo, cebola e picles em pão com gergelim.',
    image: '/images/hero-burger.jpg',
    badge: 'Clássico Eterno',
    accent: 'red',
    highlights: ['Receita icônica mundial', 'Molho especial exclusivo', 'Pão com gergelim'],
    availabilityNote: 'Consulte informações nutricionais, alergênicos e valores atualizados em mcdonalds.com.br ou no app do Méqui.',
  },
  {
    id: 'big-mac-blt',
    name: 'Big Mac BLT',
    category: 'Lançamentos',
    categorySlug: 'lancamentos',
    shortDescription: 'O clássico Big Mac com toque especial em edição de lançamento.',
    description:
      'Uma releitura que amplia a experiência do Big Mac tradicional dentro da seleção de lançamentos do McDonald’s Brasil.',
    image: '/images/hero-burger.jpg',
    badge: 'Lançamento',
    accent: 'red',
    highlights: ['Edição de campanha', 'Receita inspirada no ícone', 'Disponível por tempo limitado'],
    availabilityNote: 'Disponibilidade sujeita à praça e período vigente da campanha oficial.',
  },
  {
    id: 'big-tasty',
    name: 'Big Tasty',
    category: 'Família Tasty',
    categorySlug: 'familia-tasty',
    shortDescription: 'O marcante molho Tasty em um sanduíche de presença inconfundível.',
    description:
      'Para quem ama personalidade no paladar. Integrante da Família Tasty, com sabor defumado característico e presença marcante.',
    image: '/images/hero-burger.jpg',
    badge: 'Família Tasty',
    accent: 'dark',
    highlights: ['Molho Tasty inconfundível', 'Combinação generosa', 'Favorito dos fãs da marca'],
    availabilityNote: 'Consulte composição e alergênicos nos canais oficiais do McDonald’s Brasil.',
  },
  {
    id: 'mcchicken',
    name: 'McChicken',
    category: 'Sanduíches de Frango',
    categorySlug: 'sanduiches-de-frango',
    shortDescription: 'Frango empanado crocante, alface fresca e maionese suave.',
    description:
      'Equilíbrio exato entre crocância e suavidade. Filé de frango empanado dourado, acompanhado por alface americana fresquinha e molho cremoso.',
    image: '/images/menu-chicken.jpg',
    accent: 'dark',
    highlights: ['Empanado dourado e crocante', 'Alface fresca selecionada', 'Textura leve e marcante'],
    availabilityNote: 'Consulte tabela nutricional e alergênicos diretamente no site ou app oficial.',
  },
  {
    id: 'supermc',
    name: 'SuperMc',
    category: 'Méqui 1000',
    categorySlug: 'mequi-1000',
    shortDescription: 'Item clássico da seleção especial Méqui 1000.',
    description:
      'Parte da experiência exclusiva Méqui 1000, reunindo combinações pensadas para quem aprecia a história da marca.',
    image: '/images/hero-burger.jpg',
    badge: 'Méqui 1000',
    accent: 'yellow',
    highlights: ['Exclusivo Méqui 1000', 'Receita tradicional', 'Ideal para fãs da marca'],
    availabilityNote: 'Verifique disponibilidade de itens da linha Méqui 1000 no restaurante participante.',
  },
  {
    id: 'mcfries',
    name: 'McFritas',
    category: 'Acompanhamentos',
    categorySlug: 'acompanhamentos',
    shortDescription: 'Douradas, crocantes por fora e macias por dentro.',
    description:
      'Aquelas que todo mundo reconhece pelo aroma. Batatas cortadas em formato clássico, preparadas na hora e finalizadas com sal na medida certa.',
    image: '/images/menu-fries.jpg',
    badge: 'Favorita',
    accent: 'dark',
    highlights: ['Crocância inconfundível', 'Preparadas sob demanda', 'Diferentes tamanhos'],
    availabilityNote: 'Informações nutricionais completas disponíveis nos canais oficiais da marca.',
  },
  {
    id: 'mcflurry',
    name: 'McFlurry',
    category: 'Sobremesas',
    categorySlug: 'sobremesas',
    shortDescription: 'Cremosidade gelada com cobertura e pedaços crocantes.',
    description:
      'A sobremesa que transforma qualquer pausa em celebração. Combina base cremosa sabor baunilha com caldas e toppings especiais.',
    image: '/images/menu-mcflurry.jpg',
    badge: 'Momento Doce',
    accent: 'yellow',
    highlights: ['Textura cremosa signature', 'Combinações sazonais', 'Perfeita para compartilhar'],
    availabilityNote: 'Sabores e edições especiais variam conforme região e campanha.',
  },
  {
    id: 'bebida-gelada',
    name: 'Refrigerante Gelado',
    category: 'Bebidas Frias',
    categorySlug: 'bebidas-frias',
    shortDescription: 'Refrescância máxima servida na temperatura ideal.',
    description:
      'O par inseparável do seu pedido. Servido bem gelado, com gás na medida certa e opções com e sem açúcar.',
    image: '/images/menu-drink.jpg',
    accent: 'red',
    highlights: ['Temperatura ideal', 'Opções zero açúcar', 'Diversos tamanhos'],
    availabilityNote: 'Consulte o cardápio de bebidas disponível no restaurante ou delivery.',
  },
  {
    id: 'cafe-manha',
    name: 'Opções de Café da Manhã',
    category: 'Café da Manhã',
    categorySlug: 'cafe-da-manha',
    shortDescription: 'Comece o dia no seu ritmo com o café da manhã do Méqui.',
    description:
      'Combinações leves e práticas preparadas para a primeira refeição do dia em restaurantes participantes.',
    image: '/images/menu-chicken.jpg',
    accent: 'yellow',
    highlights: ['Horário matinal em lojas participantes', 'Combina com café quentinho', 'Praticidade no seu trajeto'],
    availabilityNote: 'Horários de café da manhã variam por unidade.',
  },
  {
    id: 'bebida-quente',
    name: 'Café & Bebidas Quentes',
    category: 'Bebidas Quentes',
    categorySlug: 'bebidas-quentes',
    shortDescription: 'Aromas marcantes para acompanhar qualquer hora do dia.',
    description:
      'Seleção de bebidas quentes ideais para uma pausa reconfortante no balcão ou para viagem.',
    image: '/images/menu-drink.jpg',
    accent: 'dark',
    highlights: ['Preparo cuidadoso', 'Ideal para acompanhar sobremesas', 'Disponível em unidades participantes'],
    availabilityNote: 'Consulte o cardápio completo no restaurante mais próximo.',
  },
  {
    id: 'mequi-box-item',
    name: 'Méqui Box',
    category: 'Méqui Box',
    categorySlug: 'mequi-box',
    shortDescription: 'Mais sabor para dividir com a galera ou a família.',
    description:
      'O Méqui Box reúne sanduíches, acompanhamentos e bebidas em opções pensadas para momentos compartilhados.',
    image: '/images/exp-friends.jpg',
    badge: 'Para Dividir',
    accent: 'red',
    highlights: ['Ideal para grupos', 'Combinações versáteis', 'Experiência compartilhada'],
    availabilityNote: 'Confira composições e regras vigentes no app oficial do Méqui.',
  },
  {
    id: 'mccafe-item',
    name: 'Experiência McCafé',
    category: 'McCafé',
    categorySlug: 'mccafe',
    shortDescription: 'Cafés especiais, doces e salgados selecionados.',
    description:
      'Um espaço dedicado aos apaixonados por café, com bebidas elaboradas e acompanhamentos irresistíveis.',
    image: '/images/menu-mcflurry.jpg',
    accent: 'dark',
    highlights: ['Espaço dedicado', 'Bebidas especiais', 'Combinações doces e salgadas'],
    availabilityNote: 'Disponível nas unidades com estrutura McCafé.',
  },
  {
    id: 'mclanche-feliz-item',
    name: 'McLanche Feliz',
    category: 'McLanche Feliz',
    categorySlug: 'mclanche-feliz',
    shortDescription: 'Uma experiência divertida para compartilhar em família.',
    description:
      'O clássico infantil que une refeição equilibrada e coleções temáticas cheias de imaginação.',
    image: '/images/menu-fries.jpg',
    badge: 'Família',
    accent: 'yellow',
    highlights: ['Brinquedos ou livros temáticos', 'Opções combináveis', 'Diversão para todas as idades'],
    availabilityNote: 'Coleções disponíveis enquanto durarem os estoques.',
  },
  {
    id: 'mcoferta-big-mac',
    name: 'McOferta Big Mac',
    category: 'McOferta',
    categorySlug: 'mcoferta',
    shortDescription: 'Sanduíche + McFritas + Bebida gelada na experiência completa.',
    description:
      'Quando a vontade pede o clássico inteiro: sanduíche icônico acompanhado de McFritas e bebida à sua escolha.',
    image: '/images/hero-burger.jpg',
    badge: 'Combo Clássico',
    accent: 'red',
    highlights: ['Sanduíche + Acompanhamento + Bebida', 'Personalização no app', 'A combinação perfeita do Méqui'],
    availabilityNote: 'Consulte opções de personalização e valores nos canais oficiais.',
  },
]
