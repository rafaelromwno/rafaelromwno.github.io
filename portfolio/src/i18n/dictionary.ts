const pt = {
  'nav.experience': 'Experiência',
  'nav.research': 'Pesquisa',
  'nav.projects': 'Projetos',
  'nav.about': 'Sobre',

  'hero.role': 'Software Engineer Intern no Nubank',
  'hero.subtitle':
    'Construo sistemas financeiros distribuídos em Clojure, Datomic e Apache Kafka, e pesquiso modelos de linguagem pequenos para educação.',
  'hero.now': 'Agora: Debt Resolution no Nubank, com foco em Clojure, Kafka e ferramentas de IA.',
  'hero.cv': 'Baixar CV',

  'section.experience': 'Experiência',
  'section.research': 'Pesquisa e publicações',
  'section.projects': 'Projetos',
  'section.about': 'Sobre',
  'section.skills': 'Habilidades',
  'section.education': 'Educação',
  'section.languages': 'Idiomas',

  'about.bio':
    'Sou de Matão, no interior de São Paulo. Comecei explicando Algoritmos como monitor e depois dei suporte a mais de 100 colaboradores. Foi assim que aprendi a ouvir o problema antes de pensar na solução. Hoje levo esse hábito para a engenharia no Nubank.',

  'palette.hint': 'Atalhos',
  'palette.placeholder': 'Buscar seção ou ação...',
  'palette.empty': 'Nada encontrado.',
  'palette.navigate': 'Ir para',
  'palette.actions': 'Ações',
  'palette.links': 'Links',
  'palette.home': 'Início',
  'palette.toggleLanguage': 'Mudar para English',
  'palette.toggleTheme': 'Alternar tema',
  'palette.downloadCv': 'Baixar CV (PDF)',
  'palette.email': 'Enviar e-mail',

  'a11y.skip': 'Pular para o conteúdo',
  'a11y.toggleLanguage': 'Mudar idioma',
  'a11y.toggleTheme': 'Alternar tema',
  'a11y.scrollTop': 'Voltar ao topo',
  'a11y.openMenu': 'Abrir menu',
  'a11y.repo': 'Repositório no GitHub',
  'a11y.demo': 'Abrir projeto',
  'a11y.avatar': 'Caricatura de Rafael Romano',

  'footer.location': 'São Paulo, Brasil',
  'footer.copyright': '© 2026 Rafael Romano',

  'seo.title': 'Rafael Romano | Software Engineer Intern no Nubank',
  'seo.description':
    'Engenheiro de software focado em sistemas distribuídos (Clojure, Kafka, Flutter) e IA aplicada. Estagiário no Nubank e pesquisador em modelos de linguagem pequenos.',
} as const

export type TranslationKey = keyof typeof pt

const en: Record<TranslationKey, string> = {
  'nav.experience': 'Experience',
  'nav.research': 'Research',
  'nav.projects': 'Projects',
  'nav.about': 'About',

  'hero.role': 'Software Engineer Intern at Nubank',
  'hero.subtitle':
    'I build distributed financial systems in Clojure, Datomic and Apache Kafka, and research small language models for education.',
  'hero.now': 'Now: Debt Resolution at Nubank, focused on Clojure, Kafka and AI tooling.',
  'hero.cv': 'Download CV',

  'section.experience': 'Experience',
  'section.research': 'Research and publications',
  'section.projects': 'Projects',
  'section.about': 'About',
  'section.skills': 'Skills',
  'section.education': 'Education',
  'section.languages': 'Languages',

  'about.bio':
    'I am from Matão, a town in the countryside of São Paulo. I started out explaining Algorithms as a teaching assistant and later supported more than 100 employees. That is how I learned to listen to the problem before thinking about the solution. Today I bring that habit to engineering at Nubank.',

  'palette.hint': 'Shortcuts',
  'palette.placeholder': 'Search a section or action...',
  'palette.empty': 'Nothing found.',
  'palette.navigate': 'Go to',
  'palette.actions': 'Actions',
  'palette.links': 'Links',
  'palette.home': 'Top',
  'palette.toggleLanguage': 'Mudar para Português',
  'palette.toggleTheme': 'Toggle theme',
  'palette.downloadCv': 'Download CV (PDF)',
  'palette.email': 'Send an email',

  'a11y.skip': 'Skip to content',
  'a11y.toggleLanguage': 'Change language',
  'a11y.toggleTheme': 'Toggle theme',
  'a11y.scrollTop': 'Back to top',
  'a11y.openMenu': 'Open menu',
  'a11y.repo': 'GitHub repository',
  'a11y.demo': 'Open project',
  'a11y.avatar': 'Cartoon portrait of Rafael Romano',

  'footer.location': 'São Paulo, Brazil',
  'footer.copyright': '© 2026 Rafael Romano',

  'seo.title': 'Rafael Romano | Software Engineer Intern at Nubank',
  'seo.description':
    'Software engineer focused on distributed systems (Clojure, Kafka, Flutter) and applied AI. Intern at Nubank and researcher on small language models.',
}

export const dictionary = { pt, en } as const
