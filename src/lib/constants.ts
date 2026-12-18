
const WHATSAPP_NUMBER = "5555999849561";

/** Monta um link wa.me com mensagem pré-preenchida. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE = {
  /** Endereço público do site (canonical, sitemap, robots). Troque aqui se o domínio mudar. */
  url: "https://viniciusarruda.dev",
  name: "Vinicius Arruda",
  role: "Full Stack Developer",
  location: "Santa Maria, RS",
  whatsapp: {
    url: waLink("Olá, Vinicius! Vi seu portfólio e gostaria de conversar."),
    label: "Chamar no WhatsApp",
  },
} as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/ViniciusSavianDeArruda",
  linkedin: "https://www.linkedin.com/in/arrudavinicius/",
} as const;

export const NAV_LINKS = [
  { label: "Projetos", href: "/#projetos" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Contato", href: "/#contato" },
] as const;

export interface Service {
  num: string;
  name: string;
  description: string;
  /** Conteúdo do <path> do ícone, viewBox 0 0 24 24 */
  iconPath: string;
}

export const SERVICES: Service[] = [
  {
    num: "01",
    name: "Landing Pages",
    description:
      "Páginas estratégicas para apresentar produtos e serviços e incentivar novos contatos.",
    iconPath: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9h18"/>',
  },
  {
    num: "02",
    name: "Sites Institucionais",
    description:
      "Sites profissionais e responsivos para apresentar marcas, profissionais e seus serviços.",
    iconPath:
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3.2 2.6 3.2 15.4 0 18M12 3c-3.2 2.6-3.2 15.4 0 18"/>',
  },
  {
    num: "03",
    name: "Aplicações Web",
    description:
      "Sistemas personalizados para organizar processos, informações e funcionalidades de um negócio.",
    iconPath: '<path d="M9 8l-4 4 4 4"/><path d="M15 8l4 4-4 4"/>',
  },
];

export interface Plan {
  slug: string;
  number: string;
  name: string;
  /** Pequeno qualificador em mono (ex.: "Entrega rápida") — não é preço. */
  qualifier: string;
  /** Frase de abertura, em destaque, antes da lista de itens. */
  lead: string;
  items: string[];
  whatsappMessage: string;
}

export const PLANS: Plan[] = [
  {
    slug: "landing-page",
    number: "01",
    name: "Landing page",
    qualifier: "Entrega rápida",
    lead: "Uma página focada em converter visitantes",
    items: [
      "Textos pensados para a venda",
      "Botão e integração direta com o WhatsApp",
      "Design responsivo e carregamento rápido",
    ],
    whatsappMessage: "Olá, Vinicius! Tenho interesse em uma landing page.",
  },
  {
    slug: "site-completo",
    number: "02",
    name: "Site completo",
    qualifier: "Presença completa",
    lead: "Várias páginas (institucional, portfólio, catálogo)",
    items: [
      "Formulários de contato",
      "SEO básico para aparecer no Google",
      "Painel para você editar o conteúdo",
    ],
    whatsappMessage: "Olá, Vinicius! Tenho interesse em um site completo.",
  },
  {
    slug: "sistema-web",
    number: "03",
    name: "Sistema web / app",
    qualifier: "Sob medida",
    lead: "Aplicação feita para o seu processo",
    items: [
      "Login e painel administrativo",
      "Banco de dados e relatórios",
      "Integrações e API",
    ],
    whatsappMessage: "Olá, Vinicius! Tenho interesse em um sistema ou app.",
  },
];
