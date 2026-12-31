import { z } from 'zod'
import {
  educationSchema,
  experienceSchema,
  languageSkillSchema,
  profileSchema,
  projectSchema,
  researchSchema,
  skillGroupSchema,
} from './schema'

export const profile = profileSchema.parse({
  name: 'Rafael Romano',
  handle: 'rafaelromwno',
  email: 'romanosilvarafael@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/rafaelromwno' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rafaelromwno/' },
  ],
  cv: {
    pt: '/cv/Rafael-Romano-Silva-CV-PT.pdf',
    en: '/cv/Rafael-Romano-Silva-CV-EN.pdf',
  },
  metrics: [
    {
      value: '9',
      label: {
        pt: 'telas no fluxo de renegociação lançado no México',
        en: 'screens in the renegotiation flow shipped in Mexico',
      },
    },
    {
      value: '2+ d → 14 min',
      label: {
        pt: 'para preparar clientes de teste em staging',
        en: 'to set up staging test customers',
      },
    },
    {
      value: '17',
      label: {
        pt: 'modelos de linguagem pequenos avaliados para celulares de 4 GB',
        en: 'small language models benchmarked for 4 GB phones',
      },
    },
  ],
})

export const experiences = z.array(experienceSchema).parse([
  {
    role: { pt: 'Estagiário de Engenharia de Software', en: 'Software Engineer Intern' },
    organization: 'Nubank',
    period: { pt: 'Jan 2026 - Presente', en: 'Jan 2026 - Present' },
    highlights: [
      {
        pt: 'Entreguei o fluxo de renegociação de late-lending para o México em Server-Driven UI: 9 telas, um BFF de entrada de pagamento e bloqueio por geolocalização.',
        en: 'Shipped the late-lending renegotiation flow for Mexico in Server-Driven UI: 9 screens, a payment-entry BFF and a geolocation gate.',
      },
      {
        pt: 'Reduzi o setup de clientes de teste em staging de mais de 2 dias para cerca de 14 minutos com um plugin de IA, hoje usado por outros times.',
        en: 'Cut staging test-customer setup from 2+ days to about 14 minutes with an AI plugin now used by other teams.',
      },
      {
        pt: 'Corrigi achados de ethical hacking em endpoints financeiros: checagem de propriedade (IDOR), rate limiting, validação mTLS e mensagens assinadas em consumers Kafka.',
        en: 'Fixed ethical-hacking findings on financial endpoints: ownership checks (IDOR), rate limiting, mTLS validation and signed messages on Kafka consumers.',
      },
      {
        pt: 'Evitei acordos de dívida indevidos em um rollout de 1% com uma correção em Clojure, nas primeiras 6 semanas após o onboarding.',
        en: 'Prevented invalid debt agreements in a 1% rollout with a Clojure fix, within 6 weeks of onboarding.',
      },
    ],
    tags: [
      'Clojure',
      'Datomic',
      'Apache Kafka',
      'Flutter',
      'TypeScript',
      'React',
      'AWS',
      'Event-Driven Architecture',
      'Hexagonal Architecture',
      'Server-Driven UI',
      'Application Security',
      'Observability',
    ],
  },
  {
    role: { pt: 'Bolsista de Iniciação Científica (CNPq)', en: 'Undergraduate Research Fellow (CNPq)' },
    organization: 'INCT IA.Edu | UFAL',
    period: { pt: 'Jun 2026 - Dez 2026', en: 'Jun 2026 - Dec 2026' },
    highlights: [
      {
        pt: 'Avaliei 17 SLMs abertos (135M a 4B parâmetros) em RAM, tokens/s e taxa de JSON válido, com 10 execuções de seed fixa e intervalos de confiança de 95%.',
        en: 'Benchmarked 17 open SLMs (135M to 4B parameters) on RAM, tokens/s and valid-JSON rate, with 10 fixed-seed runs and 95% confidence intervals.',
      },
      {
        pt: 'Co-desenhei o protocolo de avaliação de um Qwen3-4B ajustado com LoRA, com juiz LLM, notas de professores e métricas de concordância.',
        en: 'Co-designed the evaluation protocol for a LoRA-tuned Qwen3-4B, with an LLM judge, teacher ratings and agreement metrics.',
      },
      {
        pt: 'Construí o pipeline automatizado de LLM-as-a-judge, com checagens de contaminação e juiz selado com SHA-256 para reprodutibilidade.',
        en: 'Built the automated LLM-as-a-judge pipeline, with contamination checks and a SHA-256-sealed judge for reproducibility.',
      },
    ],
    tags: ['Python', 'DeepEval', 'Ollama', 'LoRA', 'Qwen3', 'GGUF', 'LLM-as-a-Judge', 'Benchmarking'],
  },
  {
    role: { pt: 'Estagiário de Suporte e Infraestrutura de TI (Nível 2)', en: 'IT Support & Infrastructure Intern (Level 2)' },
    organization: 'Louis Dreyfus Company',
    period: { pt: 'Set 2025 - Jan 2026', en: 'Sep 2025 - Jan 2026' },
    highlights: [
      {
        pt: 'Garanti SLA e segurança de TI para mais de 100 usuários, com gestão de acessos (IAM) via Active Directory e ServiceNow.',
        en: 'Kept SLAs and IT security for 100+ users, with identity and access management (IAM) via Active Directory and ServiceNow.',
      },
    ],
    tags: [],
  },
  {
    role: { pt: 'Monitor de Lógica de Programação e Algoritmos', en: 'Programming Logic and Algorithms Teaching Assistant' },
    organization: 'Fatec Matão',
    period: { pt: 'Fev 2025 - Dez 2025', en: 'Feb 2025 - Dec 2025' },
    highlights: [
      {
        pt: 'Mentorei um grupo de 6 a 7 alunos em lógica de programação com C#.',
        en: 'Mentored a group of 6 to 7 students in programming logic with C#.',
      },
    ],
    tags: [],
  },
])

export const research = z.array(researchSchema).parse([
  {
    title: {
      pt: 'MATHIA: benchmark de SLMs offline para geração de questões (BNCC)',
      en: 'MATHIA: offline SLM benchmark for question generation (BNCC)',
    },
    venue: {
      pt: 'INCT IA.Edu | UFAL. Artigo submetido ao LAK27',
      en: 'INCT IA.Edu | UFAL. Paper submitted to LAK27',
    },
    link: 'https://github.com/rafaelromwno/benchmark-SLMs-INCT',
  },
  {
    title: {
      pt: 'Cidade Integra: uma plataforma digital participativa de gestão de denúncias urbanas',
      en: 'Cidade Integra: A Digital Platform for Participatory Management of Urban Complaints',
    },
    venue: { pt: 'COPEX, Fatec Matão, 2024', en: 'COPEX, Fatec Matão, 2024' },
    link: 'https://cidadeintegra.web.app/article-cidade-integra.pdf',
  },
])

export const projects = z.array(projectSchema).parse([
  {
    title: {
      pt: 'Revisão de parceiros: Fatec Matão x University of Florida (COIL)',
      en: 'Partner review: Fatec Matão x University of Florida (COIL)',
    },
    description: {
      pt: 'Revisão de usabilidade, acessibilidade e segurança de dois produtos de estudantes dos EUA, em um time de 3. Abri 18 issues no GitHub e 14 foram resolvidas.',
      en: 'Usability, accessibility and security review of two US student products, in a team of 3. I opened 18 GitHub issues and 14 were resolved as completed.',
    },
    tags: ['OWASP', 'Nielsen Heuristics', 'Accessibility'],
    github: 'https://github.com/carsonful/SecondOpinion/issues?q=author%3Arafaelromwno',
    link: 'https://github.com/NicolasSlenko/Vistern/issues?q=author%3Arafaelromwno',
  },
  {
    title: {
      pt: 'Cidade Integra: plataforma colaborativa de gestão urbana',
      en: 'Cidade Integra: collaborative urban management platform',
    },
    description: {
      pt: 'Plataforma que conecta cidadãos e gestão pública para reportar e resolver problemas urbanos, alinhada ao ODS 11 da ONU. Liderei um time de 4 pessoas e chegamos a cerca de 20 beta testers ativos.',
      en: 'Platform connecting citizens and public management to report and resolve urban issues, aligned with UN SDG 11. I led a team of 4 and reached about 20 active beta testers.',
    },
    tags: ['React', 'Tailwind CSS', 'Firebase', 'Prometheus', 'Grafana'],
    github: 'https://github.com/cidade-integra',
    link: 'https://cidadeintegra.web.app',
  },
  {
    title: { pt: 'benchmark-SLMs-INCT', en: 'benchmark-SLMs-INCT' },
    description: {
      pt: 'Código e protocolo do benchmark de SLMs offline do projeto MATHIA, com execuções reprodutíveis e análise estatística.',
      en: 'Code and protocol for the MATHIA offline SLM benchmark, with reproducible runs and statistical analysis.',
    },
    tags: ['Python', 'Ollama', 'GGUF', 'DeepEval'],
    github: 'https://github.com/rafaelromwno/benchmark-SLMs-INCT',
  },
])

export const skills = z.array(skillGroupSchema).parse([
  { group: { pt: 'Linguagens', en: 'Languages' }, items: ['Clojure', 'C#', 'Python', 'JavaScript/TypeScript', 'Dart'] },
  { group: { pt: 'Frameworks', en: 'Frameworks' }, items: ['Flutter', 'React', '.NET', 'Tailwind CSS'] },
  {
    group: { pt: 'Dados e arquitetura', en: 'Data & architecture' },
    items: ['Datomic', 'Apache Kafka', 'Distributed Systems', 'Microservices', 'Event-Driven Architecture', 'Hexagonal Architecture', 'Functional Programming'],
  },
  { group: { pt: 'Cloud e DevOps', en: 'Cloud & DevOps' }, items: ['AWS', 'Docker', 'CI/CD', 'Prometheus', 'Grafana'] },
  {
    group: { pt: 'IA e pesquisa', en: 'AI & research' },
    items: ['LLM Evaluation', 'Small Language Models', 'LoRA', 'Claude Code', 'Codex', 'Grok Build (formerly Cursor)'],
  },
  { group: { pt: 'Segurança', en: 'Security' }, items: ['OWASP', 'IDOR', 'Rate limiting', 'mTLS'] },
])

export const education = z.array(educationSchema).parse([
  {
    title: {
      pt: 'Tecnólogo em Desenvolvimento de Software Multiplataforma',
      en: 'Technologist in Cross-Platform Software Development',
    },
    institution: 'Fatec Matão',
    period: { pt: 'Fev 2024 - Dez 2026', en: 'Feb 2024 - Dec 2026' },
    note: { pt: 'Graduado. Nota 9,62/10.', en: 'Graduated. GPA 9.62/10.' },
  },
  {
    title: { pt: 'Programa intensivo de inglês', en: 'Intensive English program' },
    institution: 'ILSC Language Schools, Toronto',
    period: { pt: 'Set 2026 - Out 2026', en: 'Sep 2026 - Oct 2026' },
    note: {
      pt: 'Bolsa por mérito do Centro Paula Souza (Arinter).',
      en: 'Merit scholarship from Centro Paula Souza (Arinter).',
    },
  },
])

export const languageSkills = z.array(languageSkillSchema).parse([
  { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
  {
    name: { pt: 'Inglês', en: 'English' },
    level: {
      pt: 'B2 (TOEIC 4 Skills, nov 2026: Listening C1, Writing B2, Reading B2, Speaking B1)',
      en: 'B2 (TOEIC 4 Skills, Nov 2026: Listening C1, Writing B2, Reading B2, Speaking B1)',
    },
  },
])
