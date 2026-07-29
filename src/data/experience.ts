export type Job = {
  period: string;
  role: string;
  org: string;
  description: string;
  stack?: string;
};

const experience: Job[] = [
  {
    period: 'jun 2023 — atual',
    role: 'Desenvolvedor Full Stack & Gestão de Projetos',
    org: 'Nexus Advanced Analytics',
    description:
      'Desenvolvimento full stack do Gauss Capacity Planning e da Gauss Academy — APIs RESTful, otimização de queries e resolução de concorrência em transações. Também responsável pela gestão de projetos de desenvolvimento: priorização, requisitos e acompanhamento de equipe.',
    stack: 'C# · ASP.NET Core · Entity Framework Core · Next.js · TypeScript · Angular',
  },
  {
    period: 'jan 2025 — jul 2027',
    role: 'Análise e Desenvolvimento de Sistemas',
    org: 'USCS — Universidade Municipal de São Caetano do Sul',
    description:
      'Curso superior de tecnologia com foco em desenvolvimento de software, banco de dados e engenharia de sistemas, cursado em paralelo à atuação profissional.',
  },
];

export default experience;
