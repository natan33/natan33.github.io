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
  subtitulo: 'Backend, RPA e Integração de APIs',
  local: 'Salvador-BA',
  disponibilidade: 'Disponível para projetos freelance',
  sobre:
    'Transformo processos manuais e repetitivos em automações e sistemas confiáveis com Python. ' +
    'Trabalho com backend, RPA e integração de APIs para operações jurídicas e administrativas — ' +
    'e construo soluções de IA com agentes, LLM, RAG e MCP, sempre com segurança e aprovação humana onde importa.',
  linkedin: 'https://www.linkedin.com/in/nataassis',
  github: 'https://github.com/natan33',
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
      'Aulas de inclusão digital e autonomia tecnológica: inteligência artificial, Canva, Instagram, QR Codes/Pix e segurança da informação, com aplicação prática para pequenos negócios. Uma experiência recente e muito boa de ensino.',
  },
  {
    cargo: 'Formação',
    organizacao: 'UniFatecie · SENAI',
    periodo: '2024 · 2018–2019',
    descricao:
      'Graduação em Análise e Desenvolvimento de Sistemas (UniFatecie, 2024) e curso técnico em Desenvolvimento de Sistemas (SENAI).',
  },
]

export const competencias: { grupo: string; itens: string[] }[] = [
  { grupo: 'Backend & Automação', itens: ['Python', 'Flask', 'APIs REST', 'RPA', 'Selenium / SeleniumBase', 'SQLAlchemy'] },
  { grupo: 'Dados & Infra', itens: ['PostgreSQL', 'Redis / Celery', 'Azure', 'Linux', 'GitHub Actions', 'pytest'] },
  { grupo: 'Inteligência Artificial', itens: ['Agentes de IA', 'LLM', 'RAG', 'MCP', 'Pipelines de IA'] },
  { grupo: 'Front-end & Ensino', itens: ['Vue 3', 'TypeScript', 'Educação digital', 'Inclusão digital'] },
]
