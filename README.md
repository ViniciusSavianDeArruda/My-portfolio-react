# Portfólio — Vinicius Arruda

Portfólio pessoal de Vinicius Arruda, estudante de Sistemas de Informação e desenvolvedor Full Stack em Santa Maria, RS. Uma página só, em português, que apresenta projetos, serviços e o processo de trabalho, com foco em animação ligada à rolagem e acessibilidade.

## Destaques

- **Animações presas ao scroll**: transições entre seções (cortina que sobe), nome da Hero que se abre ao rolar e a seção "Processo" com cards que correm na horizontal enquanto a página rola na vertical.
- **Ficha de projeto em modal**: cresce a partir da linha clicada, tem galeria com setas, teclado e bolinhas, abre por link direto (`/#slug`) e fecha com `Esc` ou voltar do navegador.
- **Rolagem suave** com Lenis, sem mexer no scroll nativo do toque.
- **Acessibilidade**: respeita `prefers-reduced-motion` (animações viram corte direto ou só fade), navegação por teclado, foco gerenciado no modal e alvos de toque com pelo menos 44 px.
- **Responsivo** de 320 px a telas largas, testado a 390 e 1440 px.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS v4 + CSS próprio em `globals.css` |
| Animação | [Motion](https://motion.dev) e CSS (`clip-path`, `transform`, `opacity`) |
| Scroll | [Lenis](https://lenis.darkroom.engineering) |
| Ícones | react-icons |
| Fonte | Inter Tight (via `next/font`) |

## Estrutura

```text
src/
├── app/                  # Layout, página única, ícones e globals.css
├── components/
│   ├── home/             # Seções da página: Hero, Projects, Services, Process…
│   ├── layout/           # Cabeçalho, rodapé, entrada animada e rolagem suave
│   └── ui/               # Ícones e peças reutilizáveis
├── hooks/                # useClock, useIntroReady
└── lib/                  # constants.ts (contato, navegação, serviços), projects.ts (projetos), fontes e helpers

public/images/            # Foto da Hero e imagens dos projetos (WebP)
scripts/                  # optimize-images.mjs: converte prints para WebP
```

A página é montada em `src/app/page.tsx`, na ordem: Hero → ScrollReveal → Projetos → Sobre → Serviços → Processo → rodapé, com `BlindsTransition` entre as seções.

## Rodar localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Serve o build de produção |
| `npm run lint` | ESLint |

Antes de publicar, rode `npm run lint` e `npm run build`. O CI do GitHub faz as duas coisas a cada push e pull request.

## Como adicionar um projeto

Os projetos ficam em `PROJECTS`, no arquivo `src/lib/projects.ts`. Cada um é um objeto com `slug`, `title`, `year`, `type`, `description` e `tags`.

- Sem o campo `about`, a linha aparece na lista como "Em breve" e não abre a ficha.
- Com `about`, a linha vira um botão que abre o modal. O primeiro parágrafo é o destaque.
- Campos opcionais: `url` (site ao vivo), `repo` (GitHub), `stack` (tecnologias por categoria) e `gallery` (fotos).
- Em `gallery`, `mobilePosition` define qual parte da imagem aparece no celular, onde ela é cortada em 4:3 (ex.: `"50% 0"`).

## Imagens dos projetos

Para manter a qualidade e o peso baixo, os prints são convertidos para WebP:

1. Salve os prints em `fotos-projetos/` (pasta ignorada pelo git), com o nome `<slug>--<nome>.png`. Por exemplo, `facilita-oab--painel.png`.
2. Rode:

   ```bash
   node scripts/optimize-images.mjs --width 2400
   ```

3. Os arquivos saem em `public/images/projects/<slug>/<nome>.webp`, prontos para o `gallery`.

Dica: capture a 2x (DevTools com DPR 2) para a imagem ficar nítida em telas de alta densidade.
