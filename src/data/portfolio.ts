export interface Projeto {
  nome: string
  papel?: string
  descricao: string
  detalhe: string
  stack: string[]
  url?: string
  rotuloUrl?: string
}

export const perfil = {
  nome: 'Natã',
  sobrenome: 'Assis',
  titulo: 'Desenvolvedor Python Pleno',
  subtitulo: 'Automatizo operações com Python: APIs, robôs e agentes de IA com aprovação humana.',
  local: 'Salvador-BA',
  disponibilidade: 'Disponível para projetos freelance',
  sobre:
    'Transformo processos manuais e repetitivos em automações e sistemas confiáveis com Python. ' +
    'Trabalho com backend, RPA e integração de APIs para operações jurídicas e administrativas, ' +
    'com Azure, AWS, Docker e CI/CD no GitHub Actions — ' +
    'e construo soluções de IA com agentes, LLM, RAG e MCP, sempre com segurança e aprovação humana onde importa.',
  linkedin: 'https://www.linkedin.com/in/nataassis',
  github: 'https://github.com/natan33',
  github2: 'https://github.com/natanassis',
}

export const suiteOdisseu: Projeto[] = [
  {
    nome: 'odisseu-jud-mcp',
    papel: 'As mãos — consulta e petições',
    descricao:
      'Servidor MCP que conecta agentes de IA a fontes públicas da Justiça brasileira: consulta processual pelo número CNJ, publicações, explicação de movimentações em linguagem simples e geração de petições em massa a partir de planilha + modelo Word.',
    detalhe: '16 ferramentas e 3 prompts, testes automatizados e documentação honesta das limitações de cada fonte pública.',
    stack: ['Python', 'MCP', 'DataJud', 'DJEN', 'LibreOffice', 'pytest'],
    url: 'https://github.com/natan33/odisseu-jud-mcp',
    rotuloUrl: 'Ver no GitHub',
  },
  {
    nome: 'odisseu-rag',
    papel: 'A memória — documentos com citação',
    descricao:
      'RAG jurídico gratuito e local: baixa leis brasileiras em Markdown, indexa documentos e responde citando a fonte de cada trecho. Inclui corpus operacional de habilitação e diligências.',
    detalhe:
      'Busca híbrida BM25 + TF-IDF, avaliação recall@k/MRR e segurança para documento de cliente: mascaramento de CPF/e-mail, classificação público/interno/sigiloso e auditoria.',
    stack: ['Python', 'RAG', 'BM25 + TF-IDF', 'SQLite', 'MCP', 'pytest'],
    url: 'https://github.com/natan33/odisseu-rag',
    rotuloUrl: 'Ver no GitHub',
  },
  {
    nome: 'odisseu-agente',
    papel: 'O cérebro — orquestra com aprovação humana',
    descricao:
      'Agente de automação que recebe uma tarefa, monta um plano, orquestra os dois projetos irmãos via MCP, confere documentos, monta o pacote final e para antes de qualquer ação definitiva para aprovação humana.',
    detalhe:
      'LLM por regras, Ollama local ou chave de API (OpenAI, Anthropic, Gemini, OpenRouter), fila com prioridade por prazo, auditoria encadeada e guardrails.',
    stack: ['Python', 'Agentes de IA', 'LLM', 'MCP', 'RAG', 'pytest'],
    url: 'https://github.com/natan33/odisseu-agente-',
    rotuloUrl: 'Ver no GitHub',
  },
]

export const outrosProjetos: Projeto[] = [
  {
    nome: 'Studio Fun',
    descricao:
      'Sistema de gestão para uma academia: alunos, planos e cobranças, com tarefas assíncronas e testes realizados por QA.',
    detalhe: 'Projeto real em evolução, construído para o dia a dia de um negócio local.',
    stack: ['Python', 'Flask', 'Celery', 'Redis', 'PostgreSQL'],
  },
  {
    nome: 'selenium-gourmet',
    descricao:
      'CLI open source em Python, publicada no PyPI, que facilita automações web com Selenium de forma organizada e reutilizável.',
    detalhe: 'Biblioteca pública, instalável via pip.',
    stack: ['Python', 'Selenium', 'CLI', 'PyPI'],
    url: 'https://github.com/natan33/selenium-gourmet',
    rotuloUrl: 'Ver no GitHub',
  },
  {
    nome: 'Social Quentinhas',
    descricao:
      'Sistema de vendas para uma ação solidária: pedidos, controle e organização das entregas de quentinhas.',
    detalhe: 'Tecnologia a serviço de uma iniciativa social da comunidade.',
    stack: ['Python', 'Flask', 'PostgreSQL'],
  },
  {
    nome: 'Este portfólio',
    descricao:
      'Site pessoal em Vue 3 + TypeScript, estático e pronto para GitHub Pages — prova de front-end moderno além do backend em Python.',
    detalhe: 'CSS próprio, responsivo, acessível e com a identidade visual marinho/ciano.',
    stack: ['Vue 3', 'TypeScript', 'Vite', 'GitHub Pages'],
    url: 'https://github.com/natan33',
    rotuloUrl: 'Ver no GitHub',
  },
]

export const gruposProjetos: { grupo: string; projetos: Projeto[] }[] = [
  { grupo: 'Sistemas e APIs', projetos: outrosProjetos },
  {
    grupo: 'Mais sistemas e APIs',
    projetos: [
      {
        nome: 'juridico_api',
        descricao: 'API de sistema jurídico em Flask seguindo Arquitetura Limpa: domínio, casos de uso e infraestrutura separados, com JWT e SQLAlchemy.',
        detalhe: 'Regras de negócio independentes de framework e banco, pensadas para manutenção e testes.',
        stack: ['Python', 'Flask', 'Clean Architecture', 'JWT', 'SQLAlchemy'],
        url: 'https://github.com/natan33/juridico_api', rotuloUrl: 'Ver no GitHub',
      },
      {
        nome: 'barberShop',
        descricao: 'Sistema web para barbearia construído com Django, organizado em apps.',
        detalhe: 'Projeto de sistema de gestão para negócio local, com estrutura clássica Django.',
        stack: ['Python', 'Django'],
        url: 'https://github.com/natan33/barberShop', rotuloUrl: 'Ver no GitHub',
      },
      {
        nome: 'oauth2-microsoft-flask',
        descricao: 'Tutorial Flask de login OAuth2/OIDC com Microsoft Entra ID usando MSAL e PKCE.',
        detalhe: 'Configuração só por variáveis de ambiente, sessão segura e testes offline com mock.',
        stack: ['Python', 'Flask', 'OAuth2', 'Microsoft Entra ID', 'MSAL'],
        url: 'https://github.com/natan33/oauth2-microsoft-flask', rotuloUrl: 'Ver no GitHub',
      },
      {
        nome: 'api-autores',
        descricao: 'API de autores com autenticação JWT.',
        detalhe: 'CRUD protegido por token, no segundo GitHub (natanassis).',
        stack: ['Python', 'API REST', 'JWT'],
        url: 'https://github.com/natanassis/api-autores', rotuloUrl: 'Ver no GitHub',
      },
    ],
  },
  {
    grupo: 'Automações e bots',
    projetos: [
      {
        nome: 'bot-telegram',
        descricao: 'Bot de Telegram para pedidos de pizzaria.',
        detalhe: 'Automação de atendimento e pedidos pelo Telegram.',
        stack: ['Python', 'Telegram Bot'],
        url: 'https://github.com/natan33/bot-telegram', rotuloUrl: 'Ver no GitHub',
      },
      {
        nome: 'Dashboard de vendas — cachorro_quente_social',
        descricao: 'Dashboard de vendas em Flask com contadores de vendas pagas/pendentes, filtros por data, status, produto e vendedor, e envio de relatório Excel por e-mail.',
        detalhe: 'Front com Bootstrap 5 e DataTables, assets compilados com Vite.',
        stack: ['Python', 'Flask', 'Bootstrap 5', 'DataTables', 'Vite'],
        url: 'https://github.com/natan33/cachorro_quente_social', rotuloUrl: 'Ver no GitHub',
      },
    ],
  },
  {
    grupo: 'Tutoriais e estudos publicados',
    projetos: [
      {
        nome: 'Descomplicando Blob Azure',
        descricao: 'Guia prático e classe Python para Azure Blob Storage: criar contêiner, enviar, listar e baixar arquivos.',
        detalhe: 'Material de estudo publicado, citado também no LinkedIn.',
        stack: ['Python', 'Azure Blob Storage'],
        url: 'https://github.com/natan33/descomplicando-blob-azure', rotuloUrl: 'Ver no GitHub',
      },
      {
        nome: 'Descomplicando Docker',
        descricao: 'Tutorial de Docker em português claro: containers, comandos essenciais, métricas e logs.',
        detalhe: 'Material de estudo publicado, citado também no LinkedIn.',
        stack: ['Docker', 'Tutorial'],
        url: 'https://github.com/natan33/descomplicando-docker-turtorial', rotuloUrl: 'Ver no GitHub',
      },
    ],
  },
]

export interface Experiencia {
  cargo: string
  organizacao: string
  periodo: string
  descricao: string
  destaque?: boolean
}

export const experiencias: Experiencia[] = [
  {
    cargo: 'Desenvolvedor de Sistemas Pleno',
    organizacao: 'Freire, Gerbasi & Bittencourt Advogados',
    periodo: '2023 — atual · pleno desde nov/2024',
    descricao:
      'Sistemas internos, automações RPA e integrações de APIs para operações jurídicas e administrativas: aplicações web e APIs REST, robôs com Selenium/SeleniumBase, pipelines e tarefas agendadas, armazenamento de documentos no Azure Blob, deploy em Linux e testes com pytest.',
    destaque: true,
  },
  {
    cargo: 'Instrutor de Aprendizagem Digital (IA e Tecnologias Digitais)',
    organizacao: 'Projeto Marsúpio',
    periodo: 'ago — nov/2026 · Salvador-BA',
    descricao:
      'Experiência recente de ensino em inclusão digital e autonomia tecnológica, detalhada na seção Ensino abaixo.',
  },
]

export interface Formacao {
  curso: string
  instituicao: string
  periodo: string
  descricao: string
}

export const formacoes: Formacao[] = [
  {
    curso: 'Análise e Desenvolvimento de Sistemas',
    instituicao: 'UniFatecie',
    periodo: 'Graduação · concluída em 2024',
    descricao: 'Formação superior em desenvolvimento de sistemas, base da atuação com backend, automações e integrações.',
  },
  {
    curso: 'Técnico em Desenvolvimento de Sistemas',
    instituicao: 'SENAI',
    periodo: 'Curso técnico · 2018–2019',
    descricao: 'Formação técnica em desenvolvimento de sistemas, início da trajetória na área de tecnologia.',
  },
]

export const marsupio = {
  rotulo: 'Ensino · experiência recente',
  titulo: 'Professor no Projeto Marsúpio',
  periodo: 'ago — nov/2026 · Salvador-BA',
  intro:
    'Como Instrutor de Aprendizagem Digital (IA e Tecnologias Digitais), dei aulas de inclusão digital ' +
    'com foco em autonomia tecnológica: usar a tecnologia no dia a dia, com confiança, e aplicar ' +
    'esse conhecimento em pequenos negócios. Foi uma experiência muito boa — ensinar também ' +
    'afina o jeito de construir sistemas pensando em quem vai usar.',
  temas: [
    {
      titulo: 'Inclusão digital',
      descricao: 'Primeiros passos e autonomia no uso de celular, computador e serviços digitais do dia a dia.',
    },
    {
      titulo: 'Inteligência artificial',
      descricao: 'O que a IA pode fazer na prática, com exemplos simples e uso responsável das ferramentas.',
    },
    {
      titulo: 'Canva e Instagram',
      descricao: 'Criação de artes e presença digital para divulgar produtos e serviços de pequenos negócios.',
    },
    {
      titulo: 'QR Codes e Pix',
      descricao: 'Pagamentos e recebimentos digitais com segurança, aplicados à rotina de quem vende.',
    },
    {
      titulo: 'Segurança da informação',
      descricao: 'Senhas, golpes comuns e cuidados básicos para proteger contas, dados e dinheiro.',
    },
    {
      titulo: 'Feira de empreendedorismo',
      descricao: 'Preparação prática para apresentar e vender na feira, juntando tudo o que foi aprendido.',
    },
  ],
}

export const competencias: { grupo: string; itens: string[] }[] = [
  { grupo: 'Backend & Automação', itens: ['Python', 'Flask', 'APIs REST', 'RPA', 'Selenium / SeleniumBase', 'SQLAlchemy'] },
  { grupo: 'Nuvem, DevOps & Automação', itens: ['Azure', 'AWS', 'Docker', 'CI/CD', 'GitHub Actions', 'Linux', 'Automações'] },
  { grupo: 'Dados & Qualidade', itens: ['PostgreSQL', 'Redis / Celery', 'pytest'] },
  { grupo: 'Inteligência Artificial', itens: ['Agentes de IA', 'LLM', 'RAG', 'MCP', 'Pipelines de IA'] },
  { grupo: 'Front-end & Ensino', itens: ['Vue 3', 'TypeScript', 'Educação digital', 'Inclusão digital'] },
]
