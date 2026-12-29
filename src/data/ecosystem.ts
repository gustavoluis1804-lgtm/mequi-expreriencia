export interface FaqItem {
  id: string
  topic: 'Pedidos' | 'App & Meu Méqui' | 'Produtos' | 'Restaurantes'
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    topic: 'Pedidos',
    question: 'Como faço um pedido pelo McDelivery ou Peça e Retire?',
    answer:
      'Os pedidos são realizados diretamente nos canais oficiais do McDonald’s Brasil, como o aplicativo do Méqui ou parceiros autorizados de entrega. Escolha sua modalidade, selecione a unidade ou endereço e acompanhe tudo pelo app.',
  },
  {
    id: 'faq-2',
    topic: 'App & Meu Méqui',
    question: 'Como consultar meus pontos no programa Meu Méqui?',
    answer:
      'Por segurança e privacidade, a consulta de saldo de pontos, histórico e resgates acontece exclusivamente dentro do aplicativo oficial do Méqui após autenticação da sua conta.',
  },
  {
    id: 'faq-3',
    topic: 'Produtos',
    question: 'Onde encontro a tabela nutricional e alergênicos dos produtos?',
    answer:
      'Todas as informações nutricionais oficiais, composição e lista de alergênicos são disponibilizadas e atualizadas diretamente em mcdonalds.com.br e no aplicativo oficial da marca.',
  },
  {
    id: 'faq-4',
    topic: 'Restaurantes',
    question: 'Como confirmar se um restaurante participa de um serviço ou horário específico?',
    answer:
      'Use o localizador oficial de restaurantes no app ou site do McDonald’s Brasil para verificar horários de funcionamento, Drive-Tudo, McCafé, Café da Manhã e participação em campanhas.',
  },
  {
    id: 'faq-5',
    topic: 'Pedidos',
    question: 'Como resolver dúvidas, cancelamentos ou problemas com pedidos?',
    answer:
      'Acesse a central oficial de atendimento do Méqui pelo aplicativo (na área de Ajuda do seu pedido) ou pelos canais de contato disponíveis no site oficial.',
  },
]

export const ECOSYSTEM_LINKS = [
  { label: 'Cardápio', to: '/cardapio', desc: 'Todas as 14 categorias oficiais.' },
  { label: 'Lançamentos', to: '/lancamentos', desc: 'Novidades e campanhas sazonais.' },
  { label: 'McLanche Feliz', to: '/mclanche-feliz', desc: 'Diversão e coleções para a família.' },
  { label: 'Méqui Box', to: '/mequi-box', desc: 'Combinações feitas para compartilhar.' },
  { label: 'App do Méqui', to: '/app', desc: 'Cupons, Peça e Retire e Meu Méqui.' },
  { label: 'Meu Méqui', to: '/meu-mequi', desc: 'Programa de fidelidade oficial.' },
  { label: 'McDelivery', to: '/mcdelivery', desc: 'Seu Méqui onde você estiver.' },
  { label: 'Peça e Retire', to: '/peca-e-retire', desc: 'Peça pelo app e retire sem espera.' },
  { label: 'Restaurantes', to: '/restaurantes', desc: 'Encontre a unidade mais próxima.' },
]

export interface InstitutionalContent {
  slug: string
  eyebrow: string
  title: string
  subtitle: string
  accent: 'red' | 'yellow' | 'dark'
  image: string
  sections: { heading: string; text: string }[]
  ctaLabel: string
  ctaUrl: string
}

export const INSTITUTIONAL_PAGES: Record<string, InstitutionalContent> = {
  'quem-somos': {
    slug: 'quem-somos',
    eyebrow: 'Institucional',
    title: 'QUEM SOMOS',
    subtitle: 'Uma história construída em torno de encontros, qualidade e presença no dia a dia de milhões de pessoas no Brasil.',
    accent: 'red',
    image: '/images/exp-friends.jpg',
    sections: [
      {
        heading: 'Nossa Presença',
        text: 'O McDonald’s Brasil — carinhosamente chamado de Méqui — faz parte da cultura cotidiana, conectando pessoas através de experiências acolhedoras, agilidade e sabor reconhecido.',
      },
      {
        heading: 'Qualidade & Transparência',
        text: 'Processos rigorosos de seleção de ingredientes, padrão de preparo e canais abertos para quem deseja conhecer mais sobre o funcionamento da marca.',
      },
    ],
    ctaLabel: 'Acessar Site Oficial',
    ctaUrl: 'https://www.mcdonalds.com.br/quemsomos',
  },
  franquias: {
    slug: 'franquias',
    eyebrow: 'Negócios',
    title: 'FRANQUIAS',
    subtitle: 'Conheça o modelo de franquia de uma das marcas mais reconhecidas do mundo.',
    accent: 'dark',
    image: '/images/hero-burger.jpg',
    sections: [
      {
        heading: 'Modelo de Parceria',
        text: 'Informações oficiais sobre pré-requisitos, etapas de seleção e suporte oferecido aos interessados em se tornar franqueados.',
      },
      {
        heading: 'Canal Oficial',
        text: 'Todas as candidaturas e informações financeiras atualizadas são tratadas exclusivamente pelos canais oficiais da Arcos Dorados / McDonald’s Brasil.',
      },
    ],
    ctaLabel: 'Ver Informações Oficiais',
    ctaUrl: 'https://www.mcdonalds.com.br/franquias',
  },
  'trabalhe-conosco': {
    slug: 'trabalhe-conosco',
    eyebrow: 'Carreiras',
    title: 'TRABALHE CONOSCO',
    subtitle: 'Oportunidades em restaurantes e áreas corporativas em um ambiente focado em desenvolvimento e diversidade.',
    accent: 'yellow',
    image: '/images/exp-friends.jpg',
    sections: [
      {
        heading: 'Cultura & Inclusão',
        text: 'Um espaço de aprendizado contínuo, valorização de diferentes trajetórias e crescimento profissional real.',
      },
      {
        heading: 'Como se Candidatar',
        text: 'As vagas abertas para restaurantes e escritório corporativo ficam disponíveis nas plataformas oficiais de recrutamento da marca.',
      },
    ],
    ctaLabel: 'Ver Vagas Oficiais',
    ctaUrl: 'https://www.mcdonalds.com.br/trabalhe-conosco',
  },
  sustentabilidade: {
    slug: 'sustentabilidade',
    eyebrow: 'Impacto',
    title: 'DESENVOLVIMENTO SUSTENTÁVEL',
    subtitle: 'Iniciativas voltadas à responsabilidade ambiental, social e cadeia de suprimentos consciente.',
    accent: 'dark',
    image: '/images/menu-fries.jpg',
    sections: [
      {
        heading: 'Compromisso Contínuo',
        text: 'Projetos dedicados à redução de impacto, embalagens responsáveis e eficiência energética nas operações.',
      },
      {
        heading: 'Impacto Social',
        text: 'Apoio a causas de impacto social, educação e fortalecimento das comunidades onde o Méqui está presente.',
      },
    ],
    ctaLabel: 'Saiba Mais no Site Oficial',
    ctaUrl: 'https://www.mcdonalds.com.br/sustentabilidade',
  },
  'publicidade-responsavel': {
    slug: 'publicidade-responsavel',
    eyebrow: 'Compromisso',
    title: 'PUBLICIDADE RESPONSÁVEL',
    subtitle: 'Diretrizes claras de comunicação ética, transparente e respeitosa com todos os públicos.',
    accent: 'red',
    image: '/images/menu-mcflurry.jpg',
    sections: [
      {
        heading: 'Diretrizes de Comunicação',
        text: 'Compromisso com práticas responsáveis de publicidade, clareza de informações e cuidado especial na comunicação voltada ao público infantil.',
      },
    ],
    ctaLabel: 'Consultar Diretrizes',
    ctaUrl: 'https://www.mcdonalds.com.br/',
  },
  'portas-abertas': {
    slug: 'portas-abertas',
    eyebrow: 'Transparência',
    title: 'PORTAS ABERTAS',
    subtitle: 'Conheça de perto os processos, cuidados de higiene e preparo dentro da cozinha do Méqui.',
    accent: 'yellow',
    image: '/images/menu-chicken.jpg',
    sections: [
      {
        heading: 'Por Dentro da Cozinha',
        text: 'Um convite à transparência para que visitantes conheçam a rotina de segurança alimentar, qualidade e preparo dos pedidos.',
      },
    ],
    ctaLabel: 'Conhecer Programa Oficial',
    ctaUrl: 'https://www.mcdonalds.com.br/',
  },
}
