/**
 * ============================================================================
 *  CONTEÚDO DO PORTFÓLIO — edite apenas este arquivo
 * ============================================================================
 *  Tudo o que aparece no site vem daqui. Troque os valores entre aspas e salve.
 *
 *  Marcações especiais nos textos longos:
 *    *palavra*    → fica em itálico serifado (destaque elegante)
 *    [poster:2]   → miniatura do projeto nº 2 no meio da frase (começa em 0)
 *
 *  Imagens: deixe '' para usar a arte gerada automaticamente, ou coloque o
 *  caminho de um arquivo, ex.: 'assets/projetos/aurora.jpg'.
 * ============================================================================
 */
export const CONTENT = {
  meta: {
    title: 'Seu Nome — Designer & Desenvolvedor Criativo',
    description: 'Portfólio de Seu Nome: identidade visual, interfaces e experiências digitais com movimento.',
    lang: 'pt-BR',
  },

  profile: {
    name: 'Seu Nome',
    initials: 'SN',
    role: 'Designer & Desenvolvedor Criativo',
    location: 'São Paulo, Brasil',
    timezone: 'America/Sao_Paulo', // fuso do relógio ao vivo
    availability: 'Disponível para projetos — 2026',
    // Foto principal: de preferência PNG com fundo transparente (recortada),
    // em preto e branco, com a pessoa centralizada. Troque o arquivo abaixo.
    portrait: 'assets/retrato.svg',
    portraitAlt: 'Retrato de Seu Nome',
  },

  hero: {
    kicker: 'Portfólio — Vol. 06',
    greeting: 'Olá, eu sou',
    badge: 'Portfólio ✦ Design ✦ Código ✦ Movimento ✦ ',
    intro: 'Crio marcas, interfaces e experiências que se mexem.',
    scrollHint: 'Role',
  },

  manifesto: {
    label: 'Manifesto',
    text: 'Acredito que um bom projeto *se sente* antes de ser entendido [poster:0]. Desenho identidades, interfaces e movimento para marcas que querem ser *lembradas* [poster:2] — com estratégia, cuidado obsessivo nos detalhes e muita curiosidade.',
  },

  /*
   * Projetos em destaque (viram as cartas do baralho). Recomendado: 4 a 8.
   *  poster: estilo da arte gerada → 'orbit' | 'eye' | 'grid' | 'block' | 'stripes' | 'type'
   *  cover:  imagem própria (substitui a arte gerada). Ex.: 'assets/projetos/aurora.jpg'
   */
  projects: {
    label: 'Trabalhos selecionados',
    items: [
      {
        title: 'Aurora',
        client: 'Empresa Alfa',
        year: 2026,
        category: 'Identidade & Site',
        tags: ['Branding', 'Web', 'Motion'],
        summary: 'Rebranding completo de uma plataforma de streaming independente.',
        description:
          'Nova identidade visual, sistema tipográfico e site institucional com navegação cinética. A marca ganhou uma linguagem de movimento própria aplicada do app às redes sociais.',
        role: 'Direção de arte, design e front-end',
        link: 'https://example.com',
        cover: '',
        poster: 'orbit',
      },
      {
        title: 'Glaciar',
        client: 'Marca Beta',
        year: 2025,
        category: 'E-commerce',
        tags: ['UI/UX', 'Shopify', 'GSAP'],
        summary: 'Loja de moda com navegação editorial e checkout em uma tela.',
        description:
          'Experiência de compra pensada como revista: coleções contadas em capítulos, provador de cores e checkout simplificado que aumentou a conversão.',
        role: 'Design de produto e desenvolvimento',
        link: 'https://example.com',
        cover: '',
        poster: 'eye',
      },
      {
        title: 'Nimbus',
        client: 'Startup Gama',
        year: 2025,
        category: 'Produto digital',
        tags: ['Design System', 'SaaS'],
        summary: 'Design system e dashboard para dados em tempo real.',
        description:
          'Criação de um design system com mais de 120 componentes e redesenho do painel principal, reduzindo pela metade o tempo das tarefas mais comuns.',
        role: 'Product design',
        link: '',
        cover: '',
        poster: 'grid',
      },
      {
        title: 'Boreal',
        client: 'Studio Delta',
        year: 2024,
        category: 'Campanha',
        tags: ['Motion', 'Social', '3D-free'],
        summary: 'Campanha de lançamento com vídeos curtos e peças animadas.',
        description:
          'Roteiro, direção de arte e animação de uma campanha para redes sociais com mais de 2 milhões de visualizações orgânicas na primeira semana.',
        role: 'Direção criativa e motion',
        link: 'https://example.com',
        cover: '',
        poster: 'block',
      },
      {
        title: 'Polaris',
        client: 'Instituto Épsilon',
        year: 2024,
        category: 'Site institucional',
        tags: ['Webflow', 'Editorial'],
        summary: 'Plataforma editorial para um instituto de pesquisa.',
        description:
          'Arquitetura de informação, design editorial e site gerenciável sem código, com buscas, filtros e páginas especiais para cada estudo publicado.',
        role: 'UX, UI e desenvolvimento',
        link: 'https://example.com',
        cover: '',
        poster: 'stripes',
      },
      {
        title: 'Vértice',
        client: 'Festival Zeta',
        year: 2023,
        category: 'Identidade visual',
        tags: ['Branding', 'Tipografia'],
        summary: 'Identidade tipográfica para um festival de música e arte.',
        description:
          'Sistema visual construído a partir de uma fonte variável que muda conforme o line-up — cartazes, sinalização, ingressos e site gerados a partir das mesmas regras.',
        role: 'Design de marca',
        link: '',
        cover: '',
        poster: 'type',
      },
    ],
  },

  /* Índice completo — lista com prévia que segue o cursor. */
  archive: {
    label: 'Índice',
    items: [
      { year: 2026, title: 'Aurora', client: 'Empresa Alfa', type: 'Branding' },
      { year: 2025, title: 'Glaciar', client: 'Marca Beta', type: 'E-commerce' },
      { year: 2025, title: 'Nimbus', client: 'Startup Gama', type: 'Produto' },
      { year: 2025, title: 'Atlas Mag', client: 'Editora Ômega', type: 'Editorial' },
      { year: 2024, title: 'Boreal', client: 'Studio Delta', type: 'Campanha' },
      { year: 2024, title: 'Polaris', client: 'Instituto Épsilon', type: 'Site' },
      { year: 2023, title: 'Vértice', client: 'Festival Zeta', type: 'Identidade' },
      { year: 2023, title: 'Monólito', client: 'Arquitetura Kappa', type: 'Site' },
    ],
  },

  /* Serviços — cartões que se empilham com o scroll. */
  services: {
    label: 'O que eu faço',
    items: [
      {
        title: 'Identidade visual',
        description: 'Marcas com personalidade: estratégia, logotipo, tipografia, cores e um sistema que funciona em qualquer lugar.',
        items: ['Estratégia de marca', 'Logotipo & símbolo', 'Sistema tipográfico', 'Guia de marca'],
      },
      {
        title: 'Design de interfaces',
        description: 'Sites e produtos digitais claros, bonitos e fáceis de usar — do wireframe ao protótipo navegável.',
        items: ['UX & arquitetura', 'UI design', 'Design system', 'Protótipos'],
      },
      {
        title: 'Desenvolvimento criativo',
        description: 'Código com cuidado artesanal: animações, transições e interações que fazem o site ser lembrado.',
        items: ['Front-end', 'Animação web', 'Webflow / CMS', 'Performance'],
      },
      {
        title: 'Motion & conteúdo',
        description: 'Vídeos curtos, peças animadas e campanhas pensadas para redes sociais.',
        items: ['Motion design', 'Social media', 'Direção de arte', 'Edição'],
      },
    ],
  },

  /* Letreiro de habilidades (duas linhas em sentidos opostos). */
  skills: ['Direção de arte', 'Branding', 'UI/UX', 'Motion', 'Front-end', 'Tipografia', 'Webflow', 'Figma', 'GSAP'],

  about: {
    label: 'Sobre',
    title: 'Designer de *formação*, desenvolvedor por *curiosidade*.',
    paragraphs: [
      'Há quase uma década ajudo marcas a encontrarem sua voz visual. Comecei no design gráfico, me apaixonei por código e hoje trabalho exatamente na fronteira entre os dois.',
      'Gosto de projetos com ambição, de times que discutem detalhes e de entregar coisas que fazem as pessoas pararem o scroll.',
    ],
    stats: [
      { value: 9, suffix: '+', label: 'Anos de experiência' },
      { value: 60, suffix: '+', label: 'Projetos entregues' },
      { value: 14, suffix: '', label: 'Prêmios e menções' },
      { value: 3, suffix: '', label: 'Países atendidos' },
    ],
    clients: ['Empresa Alfa', 'Marca Beta', 'Startup Gama', 'Studio Delta', 'Instituto Épsilon', 'Festival Zeta'],
  },

  contact: {
    label: 'Contato',
    title: 'Vamos criar algo *inesquecível*?',
    email: 'contato@seudominio.com',
    phone: '+55 (11) 90000-0000', // deixe '' para esconder
    cta: 'Escreva para mim',
    socials: [
      { label: 'Instagram', url: 'https://www.instagram.com/seu-usuario' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/seu-usuario' },
      { label: 'Behance', url: 'https://www.behance.net/seu-usuario' },
      { label: 'Dribbble', url: 'https://dribbble.com/seu-usuario' },
    ],
  },

  /* Textos da interface. */
  ui: {
    nav: { work: 'Trabalhos', about: 'Sobre', contact: 'Contato' },
    menu: 'Menu',
    close: 'Fechar',
    view: 'Ver',
    drag: 'Arraste',
    open: 'Abrir',
    copy: 'Copiar',
    copied: 'E-mail copiado!',
    viewProject: 'Ver projeto',
    visit: 'Visitar site',
    next: 'Próximo projeto',
    localTime: 'Hora local',
    themeDark: 'Modo escuro',
    themeLight: 'Modo claro',
    loading: 'Carregando portfólio',
    client: 'Cliente',
    year: 'Ano',
    role: 'Função',
    rights: 'Todos os direitos reservados.',
    backToTop: 'Voltar ao topo',
  },

  /* Cores (hexadecimal). */
  theme: {
    paper: '#E9E7E2',
    ink: '#0E0E0E',
    accent: '#FF3B1E',
  },
};
