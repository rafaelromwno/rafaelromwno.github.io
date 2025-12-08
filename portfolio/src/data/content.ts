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
  'hero.title': { pt: 'Pesquisador & Desenvolvedor', en: 'Researcher & Developer' },
  'hero.description': { 
    pt: 'Sou um pesquisador focado em machine learning e engenharia de software. Atualmente explorando a interseção entre IA e fluxos de desenvolvimento.',
    en: "I'm a researcher focused on machine learning and software engineering. Currently exploring the intersection of AI and development workflows."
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
  'footer.copyright': { pt: '© 2025 Rafael Romano Silva', en: '© 2025 Rafael Romano Silva' },
};

// social links
export const socialLinks: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/rafaelromano' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/rafaelromano' },
  { label: 'Scholar', url: 'https://scholar.google.com' },
];

// publicacoes
export const publications: Publication[] = [
  {
    title: {
      pt: "Aplicações de Machine Learning no Desenvolvimento de Software Moderno",
      en: "Machine Learning Applications in Modern Software Development"
    },
    venue: "Journal of Computer Science",
    year: "2024",
    authors: "R. Romano, S. Chen, M. Rodriguez",
    link: "https://arxiv.org"
  },
  {
    title: {
      pt: "Frameworks de Testes Automatizados com Depuração Preditiva",
      en: "Automated Testing Frameworks with Predictive Debugging"
    },
    venue: "ICSE Conference",
    year: "2024",
    authors: "R. Romano, E. Watson",
    link: "https://arxiv.org"
  },
  {
    title: {
      pt: "Redes Neurais para Padrões de Otimização de Código",
      en: "Neural Networks for Code Optimization Patterns"
    },
    venue: "NeurIPS Workshop",
    year: "2023",
    authors: "R. Romano",
    link: "https://arxiv.org"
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
      pt: "Engenheiro de Software Sênior",
      en: "Senior Software Engineer"
    },
    company: "Tech Solutions Inc.",
    period: "2024–"
  },
  {
    role: {
      pt: "Desenvolvedor Full Stack",
      en: "Full Stack Developer"
    },
    company: "Digital Innovations",
    period: "2023–"
  }
];

// educacao
export const education: Education[] = [
  {
    degree: {
      pt: "Bacharelado em Ciência da Computação",
      en: "B.Sc. Computer Science"
    },
    institution: {
      pt: "Universidade de São Paulo",
      en: "University of São Paulo"
    },
    period: "2024–"
  }
];