# Vitor Medina — Portfólio

Site pessoal e portfólio de Vitor Medina, desenvolvedor full stack em C#/.NET e Next.js.

**No ar em: [vitormedina.dev](https://vitormedina.dev)**

## Sobre

Construído com Next.js (App Router) e Tailwind CSS, reunindo experiência profissional, projetos, stack técnica e certificações concluídas. Tema claro/escuro com preferência salva no navegador, animações de entrada por scroll e navegação responsiva com menu mobile.

## Stack técnica do site

- [Next.js](https://nextjs.org) (App Router, Turbopack)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- Deploy contínuo na [Vercel](https://vercel.com)

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura

```
src/
  app/            # layout, página principal e estilos globais
  components/     # seções da página (Hero, Sobre, Skills, Experiência, Projetos, Certificados, Contato)
  data/           # conteúdo do site (perfil, skills, experiência, projetos, certificados)
```

O conteúdo (textos, experiências, projetos e certificados) fica centralizado em `src/data/`, sem necessidade de mexer nos componentes para atualizar informações.

## Deploy

Todo push na branch `master` gera um deploy automático de produção na Vercel.

## Contato

- LinkedIn: [linkedin.com/in/vmedina02](https://www.linkedin.com/in/vmedina02/)
- GitHub: [github.com/VitorNasBr](https://github.com/VitorNasBr)
