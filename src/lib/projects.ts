// Projetos da página (lista e ficha). Para adicionar um, veja "Como adicionar um projeto" no README.

export interface TechItem {
  category: string;
  items: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  /** Qual parte da foto aparece no celular, onde ela é cortada em 4:3 (CSS object-position). Padrão: canto esquerdo. */
  mobilePosition?: string;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  type: string;
  description: string;
  /** Site no ar. Aparece na ficha como "Ver o site ao vivo". */
  url?: string;
  /** Repositório de demonstração. Aparece na ficha como "Ver o código no GitHub". */
  repo?: string;
  status?: "live" | "development";
  statusLabel?: string;
  tags: string[];
  /** Fotos da ficha (carrossel). Com mais de uma, aparecem as setas e as bolinhas. */
  gallery?: ProjectImage[];
  /** Texto "Sobre o projeto": o primeiro parágrafo é o destaque. Sem isso, o projeto não abre a ficha. */
  about?: string[];
  stack?: TechItem[];
}

export const PROJECTS: Project[] = [
  {
    slug: "facilita-oab",
    title: "Facilita OAB",
    year: "2026",
    type: "Web app",
    description:
      "Plataforma de estudos para a 1ª fase da OAB, com simulados, plano de estudos adaptativo e um chat com mentor jurídico em tempo real.",
    // Uso pessoal, sem site público: a ficha aponta para o repositório de demonstração.
    repo: "https://github.com/ViniciusSavianDeArruda/facilita-oab-showcase",
    tags: ["React", "TypeScript", "Tailwind", "Python", "FastAPI"],
    gallery: [
      {
        src: "/images/projects/facilita-oab/painel.webp",
        alt: "Painel inicial do Facilita OAB, com o plano do dia, as questões resolvidas e o aproveitamento",
        caption: "Painel",
      },
      {
        src: "/images/projects/facilita-oab/simulado.webp",
        alt: "Simulado em andamento, com o enunciado de uma questão de Direito Constitucional e as alternativas",
        caption: "Simulado",
        mobilePosition: "50% 0",
      },
      {
        src: "/images/projects/facilita-oab/chat-mentor.webp",
        alt: "Conversa com o mentor jurídico por IA, com uma resposta sobre recursos e um botão para salvar no caderno",
        caption: "Mentor jurídico",
        mobilePosition: "50% 0",
      },
      {
        src: "/images/projects/facilita-oab/caderno-de-erros.webp",
        alt: "Caderno de erros, com a lista de questões para revisar e a questão aberta com o gabarito",
        caption: "Caderno de erros",
      },
      {
        src: "/images/projects/facilita-oab/estatisticas.webp",
        alt: "Tela de estatísticas, com o número de simulados, o gráfico da evolução das notas e o acerto por matéria",
        caption: "Estatísticas",
      },
    ],
    about: [
      "Um lugar para organizar os estudos, praticar e acompanhar a evolução para a 1ª fase da OAB.",
      "O desafio era reunir uma rotina de estudos antes dispersa entre PDFs, cadernos e sites. Desenvolvi o aplicativo completo, do banco de dados à interface, com navegação adaptada ao computador e ao celular.",
      "O app reúne plano de estudos, mentor jurídico por IA e simulados. Um caderno de erros apoia a revisão, enquanto as estatísticas ajudam a identificar as matérias que pedem mais atenção.",
    ],
    stack: [
      { category: "Interface", items: ["React 18 · Vite", "Tailwind CSS"] },
      { category: "API e IA", items: ["FastAPI · SQLAlchemy", "Google Gemini"] },
      { category: "Dados", items: ["PostgreSQL (Neon)", "Alembic"] },
      { category: "Publicação", items: ["Vercel · Render", "GitHub Actions"] },
    ],
  },
  {
    slug: "site-juridico",
    title: "Site jurídico",
    year: "2026",
    type: "Site institucional",
    description:
      "Site institucional para apresentação profissional na área do Direito, com foco em credibilidade e navegação clara. Projeto em construção.",
    status: "development",
    statusLabel: "Disponível em breve",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

