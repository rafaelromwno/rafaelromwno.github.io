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
  period: {pt: string; en: string};
}

export interface Education {
  degree: { pt: string; en: string };
  institution: { pt: string; en: string };
  period: {pt: string; en: string};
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
    pt: 'Sou um estudante focado em engenharia de software e machine learning. Atualmente explorando a interseção entre IA e fluxos de desenvolvimento.',
    en: "I'm a student focused on software engineering and machine learning. Currently exploring the intersection of AI and development workflows."
  },
  
  // projetos
  'projects.title': { pt: 'Projetos', en: 'Projects' },
  
  // pesquisa
  'research.title': { pt: 'Publicações Selecionadas', en: 'Selected Publications' },
  
  // sobre
  'about.title': { pt: 'Sobre', en: 'About' },
    'about.bio': {
    pt: 'Nascido em 2006 em Matão, São Paulo. Acredito que tecnologia deve ser simples, acessível e feita para pessoas. Da monitoria de Algoritmos ao suporte a +100 colaboradores, transformo conceitos em clareza. Hoje, expandindo conhecimento no Nubank, sigo criando e simplificando =D',
    en: 'Born in 2006 in Matão, São Paulo. I believe technology should be simple, accessible, and people-oriented. From Algorithm tutoring to supporting +100 collaborators, I turn concepts into clarity. Now expanding my knowledge at Nubank, I keep creating and simplifying =D'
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
      pt: "Cidade Integra: Plataforma Colaborativa de Gestão Urbana",
      en: "Cidade Integra: Collaborative Urban Management Platform"
    },
    description: {
      pt: "Plataforma digital que conecta cidadãos e autoridades para reportar e resolver problemas urbanos. Promove participação social e cidades mais seguras e sustentáveis, alinhada ao ODS 11 da ONU.",
      en: "Digital platform connecting citizens and authorities to report and resolve urban issues. Enhances civic engagement and supports safer, more sustainable cities aligned with UN SDG 11."
    },
    tech: ["React.js", "Firebase", "C#", "Docker", "Prometheus", "Grafana"],
    github: "https://github.com/cidade-integra",
    link: "https://cidadeintegra.web.app"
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
    period: {
      pt: "Jan 2026 – Atual",
      en: "Jan 2026 – Present"
    } 
  },
  {
    role: {
      pt: "Estágio em Suporte de 2º Nível e Infraestrutura de TI",
      en: "IT Support & Infrastructure Intern (Level 2)"
    },
    company: "Louis Dreyfus Company",
    period: {
      pt: "Set 2025 – Jan 2026",
      en: "Sep 2025 – Jan 2026"
    }
  },
  {
    role: {
      pt: "Monitor de Algoritmos e Lógica de Programação",
      en: "Monitor of Algorithms and Logic Programming"
    },
    company: "FATEC Matão",
    period: {
      pt: "Fev 2025 – Dez 2025",
      en: "Feb 2025 – Dec 2025"
    }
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
    period: {
      pt: "Fev 2024 – Dez 2026",
      en: "Feb 2024 – Dec 2026"
    }
  }
];