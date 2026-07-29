export type CertItem = { name: string; source: string; date: string; link: string; };
export type CertTrack = { track: string; count: number; items: CertItem[] };

const certificates: CertTrack[] = [
  {
    track: 'C# / .NET',
    count: 11,
    items: [
      { name: 'Fundamentos de C#', source: 'Rocketseat', date: '07 de maio de 2024', link: 'https://app.rocketseat.com.br/certificates/d10d1bc5-6ae6-454e-8869-8204605adefd' },
      { name: 'Fundamentos do .NET', source: 'Rocketseat', date: '07 de maio de 2024', link: 'https://app.rocketseat.com.br/certificates/9cd5acf1-7fe9-4787-a762-154e6b48f5b5' },
      { name: 'C# parte 1: primeiros passos', source: 'Alura', date: '01 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/d6f11f19-959d-4919-99c2-6bd914cdad7e?lang=pt_BR' },
      { name: 'C# parte 2: Entendendo a Orientação a Objetos', source: 'Alura', date: '01 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/e84e2f9f-451e-4488-890a-da9b23c50f64?lang=pt_BR' },
      { name: 'C# parte 3: entendendo herança e interface', source: 'Alura', date: '02 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/0d10f131-7f3c-40b6-837f-4b5f42796b4c?lang=pt_BR' },
      { name: 'C# parte 4: entendendo exceções', source: 'Alura', date: '10 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/42e1c891-f1b5-40fd-a3db-14e426f9935f?lang=pt_BR' },
      { name: 'C# parte 5: bibliotecas DLLs, documentação e usando o NuGet', source: 'Alura', date: '13 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/ec29412c-03ec-4c45-b87c-c4fa21cb22f6?lang=pt_BR' },
      { name: 'C# parte 6: Strings, expressões regulares e a classe Object', source: 'Alura', date: '14 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/b188bf9d-0af3-4ed0-bb54-a09c814d360c?lang=pt_BR' },
      { name: 'C# parte 7: Array e tipos genéricos', source: 'Alura', date: '16 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/55cb3a33-c8a5-42fe-972a-66b01ba9607c?lang=pt_BR' },
      { name: 'C# parte 8: List, lambda, linq', source: 'Alura', date: '17 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/3ce2a0fc-3259-40ea-b311-14d33a702496?lang=pt_BR' },
      { name: 'C# Parte 9: entrada e saída (I/O) com streams', source: 'Alura', date: '17 de maio de 2021', link: 'https://cursos.alura.com.br/certificate/b6655a54-f18f-4c63-93a6-80948d416e43?lang=pt_BR' },
    ],
  },

  {
    track: 'React / Next.js',
    count: 3,
    items: [
      { name: 'Fundamentos do React', source: 'Rocketseat', date: '23 de junho de 2024', link: 'https://app.rocketseat.com.br/certificates/f2da72ad-de39-4b24-a51b-0b2a4bc4812a' },
      { name: 'Next.js App Router e Testes', source: 'Rocketseat', date: '23 de maio de 2024', link: 'https://app.rocketseat.com.br/certificates/13f4be9b-e093-48b0-a177-9de2a041e9aa' },
      { name: 'Masterizando o Tailwind', source: 'Rocketseat', date: '24 de maio de 2024', link: 'https://app.rocketseat.com.br/certificates/f911a2ca-f965-4354-b995-6de523af53d2' },
    ],
  },

  {
    track: 'Javascript',
    count: 5,
    items: [
      { name: 'JavaScript: explorando a linguagem', source: 'Alura', date: '26 de março de 2021', link: 'https://cursos.alura.com.br/certificate/a983e52b-8ecd-46a5-b1b2-ab387963934d?lang=pt_BR' },
      { name: 'JavaScript e HTML: pratique lógica com desenhos, animações e um jogo', source: 'Alura', date: '26 de março de 2021', link: 'https://cursos.alura.com.br/certificate/036346e6-4845-4670-9155-e940ef08d0f7?lang=pt_BR' },
      { name: 'jQuery: domine a biblioteca mais popular do mercado parte 1', source: 'Alura', date: '08 de abril de 2021', link: 'https://cursos.alura.com.br/certificate/12b6e006-8eb1-46f5-9a85-3f60e3677ffc?lang=pt_BR' },
      { name: 'JavaScript na Web: manipule o DOM com JavaScript', source: 'Alura', date: '02 de abril de 2021', link: 'https://cursos.alura.com.br/certificate/c804e7d6-5cb3-4d21-a87c-239433e57e4a?lang=pt_BR' },
      { name: 'JavaScript e HTML: desenvolva um jogo e pratique lógica de programação', source: 'Alura', date: '25 de março de 2021', link: 'https://cursos.alura.com.br/certificate/8f451977-9f19-48cd-a746-18707dba85f7?lang=pt_BR' },
    ],
  },

  {
    track: 'Outros',
    count: 4,
    items: [
      { name: 'O básico de Git e GitHub', source: 'Rocketseat', date: '03 de fevereiro de 2025', link: 'https://app.rocketseat.com.br/certificates/0e4ae17d-af71-432a-9e23-c3e58561a1ae' },
      { name: 'Go: a linguagem do Google', source: 'Rocketseat', date: '01 de março de 2022', link: 'https://cursos.alura.com.br/certificate/014f09a6-7314-4522-b698-5985c4792903?lang=pt_BR' },
      { name: 'HTML5 e CSS3 parte 1: crie uma página da Web', source: 'Alura', date: '20 de abril de 2021', link: 'https://cursos.alura.com.br/certificate/f74cc7de-8e24-44d1-be76-5da415451556?lang=pt_BR' },
      { name: 'HTML5 e CSS3 parte 2: posicionamento, listas e navegação', source: 'Alura', date: '27 de abril de 2021', link: 'https://cursos.alura.com.br/certificate/e9241bef-5d60-42e4-8c18-cded70e4f72f?lang=pt_BR' },
    ],
  },
];

export default certificates;
