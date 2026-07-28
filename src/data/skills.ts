export type SkillItem = { text: string; bold?: true };
export type Skill = { category: string; items: SkillItem[] };

const skills: Skill[] = [
  {
    category: 'Backend',
    items: [
      { text: 'C#', bold: true },
      { text: ', ' },
      { text: 'ASP.NET Core', bold: true },
      { text: ', ' },
      { text: 'Entity Framework Core', bold: true },
      { text: ', MySQL, Node.js' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { text: 'Next.js 15', bold: true },
      { text: ', ' },
      { text: 'TypeScript', bold: true },
      { text: ', Angular, Tailwind CSS, React' },
    ],
  },
  {
    category: 'Arquitetura',
    items: [
      { text: 'Clean Architecture, princípios SOLID, arquitetura em camadas' },
    ],
  },
  {
    category: 'Ferramentas',
    items: [{ text: 'Docker, Git, Cypress' }],
  },
];

export default skills;
