export type CertItem = { name: string; source: string };
export type CertTrack = { track: string; count: number; items: CertItem[] };

const certificates: CertTrack[] = [
  {
    track: 'C# / .NET',
    count: 8,
    items: [
      { name: 'Fundamentos de C#', source: 'Rocketseat' },
      { name: 'ASP.NET Core — API RESTful', source: 'Rocketseat' },
      { name: 'Entity Framework Core', source: 'Rocketseat' },
      { name: 'Arquitetura em camadas com C#', source: 'Rocketseat' },
    ],
  },
  {
    track: 'Next.js',
    count: 6,
    items: [
      { name: 'Next.js App Router e Testes', source: 'mai 2025' },
      { name: 'Server e Client Components', source: 'Rocketseat' },
      { name: 'Masterizando o Tailwind', source: 'mai 2024' },
    ],
  },
  {
    track: 'React',
    count: 5,
    items: [
      { name: 'Conceitos fundamentais do React', source: 'Rocketseat' },
      { name: 'Hooks customizados', source: 'Rocketseat' },
    ],
  },
  {
    track: 'Banco de dados',
    count: 3,
    items: [
      { name: 'Modelagem de dados relacional', source: 'Rocketseat' },
      { name: 'MySQL na prática', source: 'Rocketseat' },
    ],
  },
  {
    track: 'Outros',
    count: 2,
    items: [{ name: 'Git e GitHub na prática', source: 'Rocketseat' }],
  },
];

export default certificates;
