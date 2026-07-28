export type Project = {
  name: string;
  kind: string;
  description: string;
  stack: string;
  link: string;
  linkLabel: string;
};

const projects: Project[] = [
  {
    name: 'GAUSS Capacity Planning',
    kind: 'Produto em produção',
    description:
      'Plataforma de planejamento e gestão de capacidade operacional para o setor de Call Center. Atuação em backend, frontend e gestão do projeto.',
    stack: 'C# · ASP.NET Core · Entity Framework Core · MySQL',
    link: 'https://gausscapacityplanning.com/',
    linkLabel: 'gausscapacityplanning.com →',
  },
  {
    name: 'Gauss Academy',
    kind: 'Produto em produção',
    description:
      'Plataforma de ensino online voltada ao mercado de Call Centers, no modelo de cursos self-service.',
    stack: 'Next.js · Node.js · Docker',
    link: 'https://gaussacademy.com.br/',
    linkLabel: 'gaussacademy.com.br →',
  },
  {
    name: 'Nexus Advanced Analytics',
    kind: 'Produto em produção',
    description:
      'Site institucional da empresa, com foco em apresentação de produtos e captação de clientes.',
    stack: 'Next.js · Tailwind CSS',
    link: 'https://www.nexusaa.com.br/',
    linkLabel: 'nexusaa.com.br →',
  },
  {
    name: 'API de gerenciamento de tarefas',
    kind: 'Estudo aplicado',
    description:
      'API RESTful em C# estruturada em camadas — apresentação, aplicação e comunicação — separando responsabilidades de forma explícita.',
    stack: 'C# · ASP.NET Core',
    link: 'https://github.com/VitorNasBr',
    linkLabel: 'Ver no GitHub →',
  },
  {
    name: 'Next.js App Router com testes E2E',
    kind: 'Estudo aplicado',
    description:
      'Aplicação explorando App Router, Server e Client Components e Tailwind CSS, com testes end-to-end via Cypress.',
    stack: 'Next.js · Cypress · Tailwind CSS',
    link: 'https://github.com/VitorNasBr',
    linkLabel: 'Ver no GitHub →',
  },
];

export default projects;
