export interface Publication {
  title: { pt: string; en: string };
  venue: string;
  year: string;
  authors: string;
  link: string;
}

export interface Project {
  title: { pt: string; en: string };
  description: { pt: string; en: string };
  tech: string[];
  link?: string;
  github?: string;
}

export interface Experience {
  role: { pt: string; en: string };
  company: string;
  period: string;
}

export interface Education {
  degree: { pt: string; en: string };
  institution: { pt: string; en: string };
  period: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export const translations = {

  // navigation
  'nav.projects': { pt: 'Projetos', en: 'Projects' },
  'nav.research': { pt: 'Pesquisa', en: 'Research' },
  'nav.about': { pt: 'Sobre', en: 'About' },
  
  // hero
  'hero.title': { pt: 'Estudante & Desenvolvedor', en: 'Student & Developer' },
  'hero.description': { 
    pt: 'Sou um estudante focado em machine learning e engenharia de software. Atualmente explorando a interseção entre IA e fluxos de desenvolvimento.',
    en: "I'm a student focused on machine learning and software engineering. Currently exploring the intersection of AI and development workflows."
  },
  
  // projetos
  'projects.title': { pt: 'Projetos', en: 'Projects' },
  
  // pesquisa
  'research.title': { pt: 'Publicações Selecionadas', en: 'Selected Publications' },
  
  // sobre
  'about.title': { pt: 'Sobre', en: 'About' },
  'about.bio': { 
    pt: 'Nascido em 2006 em Matão, São Paulo. Acredito que o desenvolvimento de software pode ser mais inovador, acessível e simples. Com a missão de criar soluções digitais funcionais e elegantes, busco explorar novas abordagens através da experimentação, sempre priorizando simplicidade e eficiência.',
    en: 'Born in 2006 in Matão, São Paulo. I believe software development can be more innovative, accessible, and simple. With the mission of creating functional and elegant digital solutions, I seek to explore new approaches through experimentation, always prioritizing simplicity and efficiency.'
  },
  'about.experience': { pt: 'Experiência', en: 'Experience' },
  'about.education': { pt: 'Educação', en: 'Education' },
  
  // footer
  'footer.location': { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
  'footer.copyright': { pt: '© 2026 Rafael Romano Silva', en: '© 2026 Rafael Romano Silva' },
};

// social links
export const socialLinks: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/rafaelromwno' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rafael-romano-silva/' },
  { label: 'Email', url: 'mailto:romanosilvarafael@gmail.com' },
];

// publicacoes
export const publications: Publication[] = [
  {
    title: {
      pt: "Cidade Integra: uma plataforma digital participativa de gestão de denúncias urbanas",
      en: "Cidade Integra: A Digital Platform for Participatory Management of Urban Complaints"
    },
    venue: "COPEX - Fatec Matão “Luiz Marchesan”",
    year: "2024",
    authors: "R. Romano, M. Miranda, J. Barbieri, P. Ferreira, V. Hugo, P. T. Palomino, D. Ribeiro",
    link: "https://cidadeintegra.web.app/article-cidade-integra.pdf"
  }
];

// projetos
export const projects: Project[] = [
  {
    title: {
      pt: "ML Pipeline Framework",
      en: "ML Pipeline Framework"
    },
    description: {
      pt: "Framework open-source para construir e implantar pipelines de machine learning com testes automatizados e monitoramento.",
      en: "An open-source framework for building and deploying machine learning pipelines with automated testing and monitoring."
    },
    tech: ["Python", "Docker", "Kubernetes"],
    github: "https://github.com/rafaelromano/ml-pipeline",
    link: "https://ml-pipeline.dev"
  },
  {
    title: {
      pt: "Code Analyzer",
      en: "Code Analyzer"
    },
    description: {
      pt: "Ferramenta de análise estática que usa redes neurais para detectar padrões de código e sugerir otimizações.",
      en: "Static analysis tool that uses neural networks to detect code patterns and suggest optimizations."
    },
    tech: ["TypeScript", "TensorFlow", "Node.js"],
    github: "https://github.com/rafaelromano/code-analyzer"
  },
  {
    title: {
      pt: "DevOps Dashboard",
      en: "DevOps Dashboard"
    },
    description: {
      pt: "Dashboard de monitoramento em tempo real para pipelines CI/CD com detecção preditiva de falhas.",
      en: "Real-time monitoring dashboard for CI/CD pipelines with predictive failure detection."
    },
    tech: ["React", "Go", "PostgreSQL"],
    link: "https://devops-dash.dev"
  }
];

// experiencias
export const experiences: Experience[] = [
  {
    role: {
      pt: "Estágio em Engenharia de Software",
      en: "Software Engineer Intern"
    },
    company: "Nubank",
    period: "01/2026 – present"
  },
  {
    role: {
      pt: "Estágio em Suporte de 2º Nível e Infraestrutura de TI",
      en: "L2 Support & IT Infrastructure Intern"
    },
    company: "Louis Dreyfus Company",
    period: "09/2025 – 01/2026"
  },
  {
    role: {
      pt: "Monitor de Algoritmos e Lógica de Programação",
      en: "Monitor of Algorithms and Logic Programming"
    },
    company: "FATEC Matão",
    period: "02/2025 – 12/2025"
  }
];

// educacao
export const education: Education[] = [
  {
    degree: {
      pt: "Tecnólogo em Desenvolvimento de Software Multiplataforma",
      en: "Technologist in Multiplatform Software Development"
    },
    institution: {
      pt: "FATEC Matão",
      en: "FATEC Matão"
    },
    period: "02/2024 – 12/2026"
  }
];