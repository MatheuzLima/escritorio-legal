/**
 * @file contentData.js
 * @description Dados estáticos e configuráveis da landing page de advogados
 * Altere estes dados para personalizar a página para cada advogado ou escritório
 */

export const advogadoData = {
  // Informações pessoais
  nome: 'Dr. Rodrigo Ferreira Silva',
  oab: 'OAB/SP 123.456',
  especialidadePrincipal: 'Direito Civil e Empresarial',
  frase_autoridade: 'Atuação estratégica e personalizada em soluções jurídicas',
  
  // Foto profissional (coloque a URL ou importação da imagem)
  foto_profissional: 'https://via.placeholder.com/400x500/c9a961/001a4d?text=Advogado',
  
  // Contatos
  telefone: '(11) 3000-0000',
  whatsapp: '(11) 99999-9999',
  email: 'contato@advogadosilva.com.br',
  endereco: 'Av. Paulista, 1000 - Sala 1500 - São Paulo, SP',
  complemento_endereco: 'Edifício Márcio - Bela Vista',
  mapa_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1126458906!2d-46.65681!3d-23.561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzQ0LjQiJ1MgNDbCsDM5JzI4LjQiV!5e0!3m2!1spt-BR!2sbr!4v1000000000000',
  horario_atendimento: 'Segunda a sexta: 9h às 18h | Sábado: sob agendamento',
};

/**
 * Dados sobre o advogado
 */
export const sobreData = {
  titulo: 'Sobre o Advogado',
  subtitulo: 'Experiência, dedicação e excelência em cada caso',
  bio: 'Com mais de 15 anos de atuação no mercado jurídico, o Dr. Rodrigo Ferreira Silva é especialista em Direito Civil, Empresarial e Contencioso. Sua carreira é marcada pelo compromisso com a excelência, ética profissional e resultados comprovados para seus clientes.',
  tempo_atuacao: '15+',
  tempo_atuacao_texto: 'Anos de Experiência',
  casos_resolvidos: '500+',
  casos_resolvidos_texto: 'Casos Resolvidos',
  clientes_satisfeitos: '98%',
  clientes_satisfeitos_texto: 'Taxa de Satisfação',
  
  missao: 'Oferecer soluções jurídicas estratégicas, claras e acessíveis, que protejam os direitos e interesses de nossos clientes com total ética profissional.',
  valores: [
    'Ética profissional irrevogável',
    'Excelência em cada atendimento',
    'Transparência total com clientes',
    'Agilidade na resolução de casos',
    'Dedicação ao sucesso do cliente',
  ],
};

/**
 * Áreas de atuação
 */
export const areasData = [
  {
    id: 1,
    titulo: 'Direito Civil',
    descricao: 'Contratos, responsabilidade civil, propriedade, sucessão e questões relacionadas a direitos pessoais.',
    atendimento: [
      'Consultivo',
      'Contencioso',
      'Preventivo'
    ],
    icon: '⚖️'
  },
  {
    id: 2,
    titulo: 'Direito Trabalhista',
    descricao: 'Reclamações trabalhistas, rescisões, Acordos Coletivos e questões de vínculos laborais.',
    atendimento: [
      'Consultivo',
      'Contencioso'
    ],
    icon: '👔'
  },
  {
    id: 3,
    titulo: 'Direito de Família',
    descricao: 'Separações, divorcios, guarda de menores, pensões alimentícias e questões patrimoniais.',
    atendimento: [
      'Consultivo',
      'Contencioso',
      'Mediação'
    ],
    icon: '👨‍👩‍👧‍👦'
  },
  {
    id: 4,
    titulo: 'Direito Empresarial',
    descricao: 'Constituição de empresas, contratos comerciais, fusões, aquisições e consultoria empresarial.',
    atendimento: [
      'Consultivo',
      'Preventivo',
      'Contencioso'
    ],
    icon: '🏢'
  },
  {
    id: 5,
    titulo: 'Direito Imobiliário',
    descricao: 'Compra e venda de imóveis, contratos de locação, questões de vizinhança e propriedade.',
    atendimento: [
      'Consultivo',
      'Preventivo'
    ],
    icon: '🏠'
  },
  {
    id: 6,
    titulo: 'Direito Administrativo',
    descricao: 'Processos administrativos, desapropriações, atos administrativos e defesa contra a Administração.',
    atendimento: [
      'Consultivo',
      'Contencioso'
    ],
    icon: '📋'
  },
];

/**
 * Formação e qualificações
 */
export const formacaoData = {
  titulo: 'Formação e Qualificação',
  graduacao: [
    {
      titulo: 'Bacharel em Direito',
      instituicao: 'Universidade de São Paulo - USP',
      ano: '2008'
    }
  ],
  posGraduacao: [
    {
      titulo: 'Especialista em Direito Civil',
      instituicao: 'Instituto Brasileiro de Direito',
      ano: '2010'
    },
    {
      titulo: 'Especialista em Direito Empresarial',
      instituicao: 'Fundação Getulio Vargas - FGV',
      ano: '2012'
    }
  ],
  certificacoes: [
    {
      titulo: 'Mediador Certificado',
      instituicao: 'Conselho Nacional de Justiça',
      ano: '2015'
    },
    {
      titulo: 'Especialista em Arbitragem',
      instituicao: 'Câmara de Arbitragem do Brasil',
      ano: '2017'
    }
  ],
  cursos: [
    'Direto Processual Moderno',
    'Tecnologia e Inovação Jurídica',
    'Gestão de Conflitos',
    'Prática Jurídica Avançada'
  ]
};

/**
 * Diferenciais do escritório
 */
export const diferenciaisData = [
  {
    id: 1,
    titulo: 'Atendimento Personalizado',
    descricao: 'Cada cliente é único. Oferecemos soluções personalizadas conforme sua necessidade específica.',
    icon: '🎯'
  },
  {
    id: 2,
    titulo: 'Ética Profissional Irrepreensível',
    descricao: 'Atuamos com total transparência, honestidade e de acordo com os mais altos padrões da OAB.',
    icon: '✨'
  },
  {
    id: 3,
    titulo: 'Transparência Total',
    descricao: 'Informações claras sobre custos, prazos e estratégias. Você sempre saberá o que acontece em seu caso.',
    icon: '💼'
  },
  {
    id: 4,
    titulo: 'Agilidade na Resolução',
    descricao: 'Processos ágeis e eficientes sem comprometer a qualidade do atendimento jurídico.',
    icon: '⚡'
  },
  {
    id: 5,
    titulo: 'Comunicação Clara',
    descricao: 'Explicações em linguagem simples, sem jargões desnecessários. Você sempre entenderá tudo.',
    icon: '💬'
  },
  {
    id: 6,
    titulo: 'Tecnologia Moderna',
    descricao: 'Ferramentas digitais para facilitar a comunicação e acompanhamento dos seus processos.',
    icon: '💻'
  },
];

/**
 * Depoimentos de clientes (fictícios mas realistas)
 */
export const depoimentosData = [
  {
    id: 1,
    nome: 'Marina Costa',
    cidade: 'São Paulo, SP',
    profissao: 'Empresária',
    depoimento: 'Excelente profissional! Resolveu meu caso de forma clara e rápida. Recomendo fortemente seus serviços jurídicos.',
    nota: 5,
    imagem: 'https://via.placeholder.com/80x80/c9a961/001a4d?text=MC'
  },
  {
    id: 2,
    nome: 'Carlos Mendes',
    cidade: 'São Paulo, SP',
    profissao: 'Empresário',
    depoimento: 'Profissionalismo impecável. O Dr. Rodrigo entendeu minha situação e me passou segurança desde o primeiro atendimento.',
    nota: 5,
    imagem: 'https://via.placeholder.com/80x80/c9a961/001a4d?text=CM'
  },
  {
    id: 3,
    nome: 'Patricia Oliveira',
    cidade: 'São Paulo, SP',
    profissao: 'Advogada',
    depoimento: 'Competência e humanidade em um só profissional. Muito satisfeita com o resultado obtido no meu processo.',
    nota: 5,
    imagem: 'https://via.placeholder.com/80x80/c9a961/001a4d?text=PO'
  },
  {
    id: 4,
    nome: 'Roberto Silva',
    cidade: 'São Paulo, SP',
    profissao: 'Empresário',
    depoimento: 'Transparência e eficiência. O advogado explicou tudo de forma clara e conseguiu o melhor resultado possível.',
    nota: 5,
    imagem: 'https://via.placeholder.com/80x80/c9a961/001a4d?text=RS'
  },
];

/**
 * Processo de atendimento
 */
export const processoData = [
  {
    titulo: 'Primeiro Contato',
    descricao: 'Você entra em contato conosco por telefone, WhatsApp ou formulário. Agendamos uma consulta inicial.',
    numero: '01'
  },
  {
    titulo: 'Análise do Caso',
    descricao: 'Na consulta, discutimos seu caso detalhadamente. Analisamos documentos e entendemos sua situação.',
    numero: '02'
  },
  {
    titulo: 'Orientação Jurídica',
    descricao: 'Explanamos as opções legais, estratégia recomendada, prazos e custos envolvidos no processo.',
    numero: '03'
  },
  {
    titulo: 'Acompanhamento',
    descricao: 'Mantemos você informado de cada passo, tramitação processual e desenvolvimentos do seu caso.',
    numero: '04'
  },
];

/**
 * Informações de contato para formulário
 */
export const contatoData = {
  titulo: 'Fale com o Advogado',
  subtitulo: 'Estamos prontos para ajudá-lo com suas questões jurídicas',
  descricao: 'Preencha o formulário abaixo ou entre em contato conosco diretamente. Responderemos em até 24 horas.',
};

/**
 * Redes sociais e referências externas
 */
export const linkData = {
  whatsapp_link: 'https://wa.me/5511999999999',
  email_mailto: 'mailto:contato@advogadosilva.com.br',
  instagram: '#',
  linkedin: '#',
  facebook: '#',
};
