/** Conteúdo editável do portfólio. Use *texto* para itálico e [poster:0] para uma miniatura no manifesto. */
const linkedin = 'https://www.linkedin.com/in/matheus-agoveia/';
const github = 'https://github.com/MatheusAGoveia';
const devgroupx = 'https://pt.linkedin.com/posts/devgroupx_devgroupx-programa%C3%A7%C3%A3o-projetos-activity-7517652669268733952-8wt4';

const projects = [
  {
    title: 'Street Doces',
    year: 2026,
    category: 'E-commerce',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'GSAP'],
    summary: 'Loja de doces com catálogo, carrinho e acompanhamento de pedidos.',
    description:
      'A loja recebe pedidos para retirada ou entrega. O painel de gestão reúne pedidos, produtos, estoque, produção e encomendas, e permite que a equipe acompanhe cada pedido da entrada à entrega.',
    role: 'Desenvolvimento da loja e do painel',
    link: 'https://street-doces-pag.vercel.app/',
    source: `${github}/StreetDocesPag`,
    poster: 'stripes',
  },
  {
    title: 'DocGov',
    year: 2026,
    category: 'Gestão documental',
    tags: ['PHP', 'PostgreSQL', 'Active Directory'],
    summary: 'Portal interno para organizar procedimentos e documentos de trabalho.',
    description:
      'Desenvolvi o portal para reunir orientações que estavam dispersas entre as equipes. O sistema oferece permissões por usuário ou equipe, autenticação pelo Active Directory e um fluxo de revisão antes de publicar documentos.',
    role: 'Desenvolvimento da aplicação',
    poster: 'grid',
  },
  {
    title: 'ADManagement',
    year: 2026,
    category: 'Automação de TI',
    tags: ['PHP', 'GLPI', 'FormManager', 'LDAPS'],
    summary: 'Plugin que integra chamados do GLPI a rotinas de contas no Active Directory.',
    description:
      'A ferramenta reúne as solicitações do FormManager para o técnico revisar e confirmar operações como renovação e bloqueio de contas. O plugin usa LDAPS para a integração e registra as operações realizadas.',
    role: 'Desenvolvimento do plugin',
    link: `${github}/admanagement`,
    linkLabel: 'Ver código no GitHub',
    poster: 'type',
  },
  {
    title: 'DevGroupX',
    year: 2026,
    category: 'Comunidade de programação',
    tags: ['Programação', 'Colaboração', 'Projetos em equipe'],
    summary: 'Comunidade de estudos em programação com uma plataforma própria de inscrição.',
    description:
      'Fundei a comunidade para que estudantes aprendam a programar construindo projetos em equipe. Também desenvolvi a plataforma de inscrição, com perfis, acompanhamento de candidaturas e um painel administrativo.',
    role: 'Fundador e desenvolvedor da plataforma',
    link: devgroupx,
    linkLabel: 'Conhecer o DevGroupX no LinkedIn',
    poster: 'orbit',
  },
  {
    title: 'EcoColeta',
    year: 2025,
    category: 'Projeto acadêmico',
    tags: ['JavaScript', 'Node.js', 'Geolocalização'],
    summary: 'Plataforma web para encontrar ecopontos e incentivar a reciclagem.',
    description:
      'Desenvolvido em equipe no Trabalho Interdisciplinar de Aplicações Web da PUC Minas, o projeto reúne um mapa interativo de pontos de coleta e recursos de educação ambiental. O EcoColeta ficou em primeiro lugar na premiação dos trabalhos da disciplina no primeiro semestre de 2025.',
    role: 'Desenvolvimento web em equipe',
    link: `${github}/2025-1-p1-tiaw-ecocoleta`,
    linkLabel: 'Ver código no GitHub',
    poster: 'eye',
  },
  {
    title: 'Barbearia Oliveira',
    year: 2026,
    category: 'Landing page',
    tags: ['Web', 'Responsividade', 'Agendamento'],
    summary: 'Site da barbearia do Cleidson em Mateus Leme, MG.',
    description:
      'O site apresenta os serviços e o trabalho da barbearia, com acesso direto ao agendamento. A página se adapta a telas de celular e desktop.',
    role: 'Desenvolvimento do site',
    link: 'https://cleidson-barbeiro.vercel.app/',
    poster: 'type',
  },
  {
    title: 'Traço',
    year: 2026,
    category: 'Aplicação web 3D',
    tags: ['JavaScript', 'Three.js', 'WebGL'],
    summary: 'Editor no navegador para desenhar móveis e planejar sua disposição em um ambiente.',
    description:
      'O editor permite definir medidas, posição e rotação de peças, alternar entre vistas 2D e acompanhar o resultado em 3D. Os projetos podem ser salvos em JSON e a lista de peças pode ser exportada em CSV.',
    role: 'Desenvolvimento web',
    link: 'https://traco-snowy.vercel.app/',
    source: `${github}/traco`,
    poster: 'block',
  },
  {
    title: 'Viks Man',
    year: 2026,
    category: 'Aplicativo de agendamento',
    tags: ['React Native', 'Expo', 'Supabase'],
    summary: 'MVP de agendamento para barbearia, com versões para web e celular.',
    description:
      'O aplicativo reúne catálogo de serviços, escolha do profissional e consulta de horários. A recepção tem um painel para acompanhar reservas, organizar encaixes e bloquear horários.',
    role: 'Desenvolvimento do aplicativo',
    link: 'https://viks-man-aplicativo.vercel.app/',
    source: `${github}/viksManApp`,
    poster: 'eye',
  },
];

export const CONTENT = {
  meta: {
    title: 'Matheus Goveia | Desenvolvimento de software e automação de TI',
    description: 'Portfólio de Matheus Augusto Alves Goveia Damião, de Betim, MG. Projetos de desenvolvimento web, integração de sistemas e automação de TI.',
    lang: 'pt-BR',
  },

  profile: {
    name: 'Matheus Goveia',
    initials: 'MG',
    role: 'Desenvolvimento de software e automação de TI',
    location: 'Betim, Minas Gerais',
    timezone: 'America/Sao_Paulo',
    portrait: 'assets/retrato-matheus.png',
    portraitAlt: 'Retrato de Matheus Goveia em preto e branco, com óculos esportivos',
  },

  hero: {
    kicker: 'Portfólio',
    greeting: 'Olá, eu sou',
    badge: 'Portfólio ✦ Projetos ✦ Código ✦ ',
    intro: 'Crio aplicações web, de lojas online a ferramentas para a rotina de equipes de TI.',
    scrollHint: 'Role',
  },

  manifesto: {
    label: 'Como trabalho',
    text: 'Gosto de desenvolver software em torno de uma tarefa concreta, como acompanhar um pedido [poster:0] ou encontrar um ecoponto [poster:4]. No DevGroupX, compartilho esse processo com quem está aprendendo a programar.',
  },

  projects: {
    label: 'Projetos em destaque',
    items: projects,
  },

  archive: {
    label: 'Índice',
    items: [
      ...projects.map(({ year, title, client, category }) => ({ year, title, client, type: category })),
      { year: 2026, title: 'BS Barbearia', type: 'Landing page', link: 'https://bs-barbearia-betim.vercel.app/' },
      { year: 2026, title: 'Pablo de França', type: 'Landing page', link: 'https://pablo-de-franca-barbearia.vercel.app/' },
      { year: 2026, title: 'CasaFeita', type: 'Aplicativo desktop', link: `${github}/CasaFeita` },
      { year: 2026, title: 'Estuda Club', type: 'Aplicação web', link: 'https://estudaclub.vercel.app/' },
      { year: 2026, title: 'Monte sua árvore', type: 'Aplicação educacional', link: 'https://treino-arvores-aed.vercel.app/' },
    ],
  },

  services: {
    label: 'Áreas de atuação',
    items: [
      {
        title: 'Sites e landing pages',
        description: 'Desenvolvo páginas para apresentar serviços, organizar informações e facilitar o contato com clientes.',
        items: ['HTML e CSS', 'Interfaces responsivas', 'Publicação'],
      },
      {
        title: 'Aplicações web',
        description: 'Desenvolvo aplicações com formulários, visualização de dados e painéis para acompanhar informações.',
        items: ['React e Node.js', 'PHP e PostgreSQL', 'Integração com APIs'],
      },
      {
        title: 'Automação e suporte de TI',
        description: 'Integro sistemas para reduzir tarefas manuais, com experiência em suporte técnico e redes.',
        items: ['GLPI', 'Active Directory', 'Redes de computadores'],
      },
    ],
  },

  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'PHP', 'PostgreSQL', 'Git', 'GLPI', 'Active Directory'],

  about: {
    label: 'Sobre',
    title: 'Desenvolvimento, *redes* e aprendizado em equipe.',
    paragraphs: [
      'Sou Matheus Augusto Alves Goveia Damião, de Betim, MG. Curso Sistemas de Informação na PUC Minas, com conclusão prevista para 2029. Na Prefeitura de Betim, ganhei experiência em redes e desenvolvi ferramentas internas de gestão documental e automação de chamados.',
      'Fundei o DevGroupX para aprender programação em comunidade. Também cofundei a Axial Tecnologia, onde cuido da parte técnica dos projetos, do planejamento à publicação e à manutenção.',
    ],
    stats: [
      { value: 1, suffix: 'º', label: 'Lugar do EcoColeta no TIAW da PUC Minas, 2025' },
    ],
  },

  contact: {
    label: 'Contato',
    title: 'Vamos *conversar*?',
    email: 'matheusaagd2@gmail.com',
    cta: 'Fale comigo no LinkedIn',
    ctaUrl: linkedin,
    socials: [
      { label: 'LinkedIn', url: linkedin },
      { label: 'GitHub', url: github },
      { label: 'DevGroupX', url: devgroupx },
    ],
  },

  ui: {
    nav: { work: 'Projetos', about: 'Sobre', contact: 'Contato' },
    menu: 'Menu',
    close: 'Fechar',
    view: 'Ver',
    drag: 'Arraste',
    open: 'Abrir',
    copy: 'Copiar',
    copied: 'E-mail copiado!',
    viewProject: 'Ver projeto',
    visit: 'Acessar projeto',
    source: 'Ver código no GitHub',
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

  theme: {
    paper: '#E9E7E2',
    ink: '#0E0E0E',
    accent: '#FF3B1E',
  },
};
