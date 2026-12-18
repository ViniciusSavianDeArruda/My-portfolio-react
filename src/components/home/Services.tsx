"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { motion, useScroll, type MotionStyle } from "motion/react";
import { FaCode, FaRegBuilding, FaRocket } from "react-icons/fa6";

import { PLANS, waLink } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

// Serviços em 3 estágios guiados pelo scroll:
//   1. Entrada: as categorias empilhadas, em texto grande, centralizadas.
//   2. Transição: as letras se estilhaçam (espalham pela tela, giram e esmaecem).
//   3. Saída: as letras voltam, perdem a rotação e convergem para o título de cada card; os cards
//      entram e o título "de verdade" assume no lugar das letras.
// A seção é alta (400svh; o texto fica parado cerca de 1 tela de rolagem antes de estilhaçar) e o palco fica "sticky" (CSS nativo, compatível com o Lenis). O palco nasce
// 50svh acima do topo da seção (margem negativa), para o texto aparecer colado ao fim da persiana
// que vem antes, sem um vazio de rolagem; ele é transparente e não captura cliques fora dos cards.
//
// Técnica: UM MotionValue, --t (0 → 1, o progresso da seção). O CSS (.svc-stage, globals.css) deriva
// dele as fases (--e estilhaço, --c convergência, --x troca letras/título, --card entrada dos cards).
// Cada letra tem valores próprios, todos fixos: --r e --fade (sementes) e, medidos uma vez por
// redimensionamento, --ax/--ay (origem → ponto espalhado), --bx/--by (espalhado → título) e --k
// (escala até o tamanho do título). Sem MotionValue por letra e sem estado.

const SERVICES = [
  {
    name: "Landing Pages",
    description: "Páginas estratégicas para apresentar produtos e serviços e incentivar novos contatos.",
  },
  {
    name: "Sites Institucionais",
    description: "Sites profissionais e responsivos para apresentar marcas, profissionais e seus serviços.",
  },
  {
    name: "Aplicações Web",
    description: "Sistemas personalizados para organizar processos, informações e funcionalidades de um negócio.",
  },
] as const;

// Posições em zigue-zague, ocupando a largura da seção (3 colunas a partir de 960px): Landing Pages no
// canto superior esquerdo, Sites Institucionais no meio (mais baixo) e Aplicações Web no canto superior
// direito. Abaixo de 960px os cards empilham.
const CARD_ORDER = [0, 1, 2] as const;
const PLACEMENT = [
  "min-[960px]:col-start-1",
  "min-[960px]:col-start-2 min-[960px]:mt-20",
  "min-[960px]:col-start-3",
] as const;

// Ícones (react-icons, o mesmo sistema do Hero), na ordem dos serviços.
const ICONS = [FaRocket, FaRegBuilding, FaCode] as const;

// Estilo dos cards (os três iguais): fundo escuro um pouco mais claro que --color-strong, texto claro e
// o laranja (--color-highlight) só como acento, no ícone e nos marcadores. Só tokens do projeto.
const THEME = {
  card: "border-bg/10 bg-[color-mix(in_srgb,var(--color-strong)_93%,var(--color-bg))]",
  icon: "text-highlight",
  title: "text-bg",
  text: "text-bg/85",
  muted: "text-bg/60",
  marker: "bg-highlight",
} as const;

// PRNG determinístico (mulberry32, só aritmética inteira): servidor e cliente geram exatamente os
// mesmos números, sem Math.random e sem risco de divergência de hidratação.
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type LetterSeed = { char: string; u: number; v: number; vars: CSSProperties };

const rand = mulberry32(20240601);
const signed = (min: number, max: number) => (rand() < 0.5 ? -1 : 1) * (min + rand() * (max - min));
// Para cada serviço: as palavras e, em cada letra, a posição espalhada (u, v em 0–1 dentro da área
// segura do palco) e a rotação/esmaecimento. Gerado uma vez, no módulo.
const LAYOUT = SERVICES.map((service) => ({
  ...service,
  words: service.name.split(" ").map((word) =>
    Array.from(word).map((char): LetterSeed => ({
      char,
      u: Number(rand().toFixed(3)),
      v: Number(rand().toFixed(3)),
      vars: {
        "--r": signed(18, 100).toFixed(1), // graus
        "--fade": (rand() * 0.55).toFixed(2), // quanto a letra esmaece enquanto está espalhada
      } as CSSProperties,
    })),
  ),
}));

// Centro de um elemento relativo ao palco, a partir de offsetLeft/offsetTop: ignora transforms
// (o que importa, já que as letras estão sendo movidas pelo CSS).
function centerIn(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let n: HTMLElement | null = el; n && n !== root; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  // Progresso do palco fixo: 0 quando o topo da seção chega a 58% da tela (um pouco antes de o palco, puxado
  // 50svh para cima, grudar no topo, que é quando a persiana termina de abrir), 1 quando a base chega à base.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 0.58", "end end"] });

  // Mede origem, ponto espalhado e destino de cada letra (px) e a escala final.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const layer = lettersRef.current;
    if (!stage || !layer) return;

    // Linha pontilhada que liga os 3 cards (zigue-zague): sai do topo de cada card, por trás dele, faz um
    // arco por cima e entra no topo do seguinte. Desenhada em px a partir da posição real dos cards.
    function drawLine() {
      const wrap = gridRef.current;
      const path = pathRef.current;
      const svg = svgRef.current;
      if (!wrap || !path || !svg || getComputedStyle(svg).display === "none") return;
      const cards = wrap.querySelectorAll("ol > li");
      if (cards.length < 3) return;
      const base = wrap.getBoundingClientRect();
      const p = Array.from(cards).map((card) => {
        const r = card.getBoundingClientRect();
        return { x: r.left + r.width / 2 - base.left, y: r.top - base.top };
      });
      const IN = 24; // quanto a linha entra no card (fica escondida atrás dele)
      path.setAttribute(
        "d",
        `M ${p[0].x} ${p[0].y + IN} C ${p[0].x} ${p[0].y - 22}, ${p[1].x} ${p[1].y - 50}, ${p[1].x} ${p[1].y + IN} ` +
          `C ${p[1].x} ${p[1].y - 50}, ${p[2].x} ${p[2].y - 22}, ${p[2].x} ${p[2].y + IN}`,
      );
    }

    function measure() {
      drawLine();
      // Em reduced motion a camada de letras fica display: none (CSS): nada a medir.
      if (getComputedStyle(layer!).display === "none") return;
      const W = stage!.clientWidth;
      const H = stage!.clientHeight;
      const headerH = document.querySelector("header")?.getBoundingClientRect().height ?? 64;

      LAYOUT.forEach((service, s) => {
        const from = stage!.querySelectorAll<HTMLElement>(`[data-stack="${s}"]`);
        const to = stage!.querySelectorAll<HTMLElement>(`[data-target="${s}"]`);
        if (!from.length || from.length !== to.length) return;
        const fontFrom = parseFloat(getComputedStyle(from[0]).fontSize);
        const fontTo = parseFloat(getComputedStyle(to[0]).fontSize);
        // Margem que mantém a letra inteira (mesmo girada) dentro do palco e abaixo do header.
        const m = fontFrom * 0.75;
        const minX = m;
        const maxX = W - m;
        const minY = headerH + m;
        const maxY = H - m;
        const seeds = service.words.flat();
        from.forEach((el, j) => {
          const a = centerIn(el, stage!);
          const b = centerIn(to[j], stage!);
          const sx = minX + seeds[j].u * (maxX - minX);
          const sy = minY + seeds[j].v * (maxY - minY);
          el.style.setProperty("--ax", `${(sx - a.x).toFixed(1)}px`);
          el.style.setProperty("--ay", `${(sy - a.y).toFixed(1)}px`);
          el.style.setProperty("--bx", `${(b.x - sx).toFixed(1)}px`);
          el.style.setProperty("--by", `${(b.y - sy).toFixed(1)}px`);
          el.style.setProperty("--k", (fontTo / fontFrom).toFixed(4));
        });
      });
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    // As fontes mudam a largura das letras: remede quando terminarem de carregar.
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicos"
      aria-label="Serviços"
      // Em reduced motion não há altura extra nem sticky: os cards aparecem direto, em fluxo normal.
      className="relative mt-[clamp(24px,4vw,64px)] flow-root h-[400svh] bg-bg text-strong motion-reduce:h-auto"
    >
      <motion.div
        ref={stageRef}
        style={{ "--t": scrollYProgress } as MotionStyle}
        className="svc-stage pointer-events-none sticky top-0 -mt-[50svh] flex h-svh flex-col justify-center overflow-hidden px-(--gutter) pt-[76px] pb-6 motion-reduce:pointer-events-auto motion-reduce:static motion-reduce:mt-0 motion-reduce:h-auto motion-reduce:py-[clamp(72px,10vw,140px)]"
      >
        {/* Estágios 1 e 2: as letras. Ficam por cima dos cards enquanto viajam. */}
        <div
          ref={lettersRef}
          aria-hidden="true"
          className="svc-letters pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-(--gutter)"
        >
          {/* A legenda fica absoluta acima do bloco: assim o bloco continua exatamente centralizado no palco. */}
          <div className="relative w-full max-w-[1160px]">
          <p className="svc-label absolute inset-x-0 bottom-full m-0 mb-[clamp(16px,2.4vw,28px)] text-center text-[clamp(1.125rem,0.9rem+1.2vw,1.875rem)] font-light tracking-[-0.02em] text-body">
            Posso te ajudar com
          </p>
          <ul className="m-0 flex w-full list-none flex-col items-center gap-[0.18em] p-0 text-center text-[clamp(2rem,6vw,5.25rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em]">
            {LAYOUT.map(({ name, words }, s) => (
              <li key={name} className="flex flex-wrap justify-center gap-x-[0.28em]">
                {words.map((letters, w) => (
                  <span key={w} className="inline-block whitespace-nowrap">
                    {letters.map(({ char, vars }, i) => (
                      <span key={i} data-stack={s} className="shatter-letter inline-block" style={vars}>
                        {char}
                      </span>
                    ))}
                  </span>
                ))}
              </li>
            ))}
          </ul>
          </div>
        </div>

        {/* Estágio 3: cabeçalho e cards. */}
        <div className="mx-auto w-full max-w-[1160px]">
          <div className="svc-card mb-[clamp(12px,2.2vw,32px)]">
            <h2 className="m-0 text-[clamp(1.5rem,1.1rem+1.9vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em] text-strong">
              Como eu posso ajudar
            </h2>
            <p className="mt-2 max-w-[96ch] text-[clamp(1.0625rem,0.95rem+0.5vw,1.375rem)] font-light leading-snug tracking-[-0.01em] text-body max-[719px]:hidden [@media(max-height:820px)]:hidden">
              Rápido, bem desenhado e pensado para trazer cliente.
            </p>
          </div>

          <div ref={gridRef} className="relative">
          {/* Linha pontilhada atrás dos cards (os cards são relative e vêm depois, então ficam por cima) */}
          <svg
            ref={svgRef}
            aria-hidden="true"
            className="svc-card pointer-events-none absolute inset-0 h-full w-full overflow-visible max-[959px]:hidden"
          >
            <path
              ref={pathRef}
              fill="none"
              stroke="var(--color-muted)"
              strokeOpacity="0.45"
              strokeWidth="1.25"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
          </svg>
          <ol className="pointer-events-auto m-0 grid list-none grid-cols-1 gap-3 p-0 min-[960px]:grid-cols-3 min-[960px]:items-start min-[960px]:gap-6">
            {CARD_ORDER.map((s) => {
              const { name, description, words } = LAYOUT[s];
              const plan = PLANS[s];
              const Icon = ICONS[s];
              return (
                <li
                  key={name}
                  className={[
                    "svc-card relative flex w-full flex-col gap-2 rounded-xl border p-4 min-[720px]:max-w-[26rem] min-[720px]:p-5 min-[960px]:max-w-none",
                    PLACEMENT[s],
                    THEME.card,
                  ].join(" ")}
                >
                  {/* crop-marks (os mesmos traços em L da foto da Hero), nos cantos superiores, em laranja */}
                  <span aria-hidden="true" className="hero-crop-mark hero-crop-mark--tl crop-accent" />
                  <span aria-hidden="true" className="hero-crop-mark hero-crop-mark--tr crop-accent" />
                  <Icon aria-hidden="true" className={`-mb-1.5 size-4 self-end ${THEME.icon}`} />

                  <h3 className={`m-0 -mt-1 text-[clamp(1.125rem,0.8rem+1vw,1.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em] ${THEME.title}`}>
                    <span className="sr-only">{name}</span>
                    <span aria-hidden="true" className="svc-title block">
                      {words.map((letters, w) => (
                        <span key={w} className="inline-block whitespace-nowrap">
                          {letters.map(({ char }, i) => (
                            <span key={i} data-target={s} className="inline-block">
                              {char}
                            </span>
                          ))}
                          {w < words.length - 1 ? " " : null}
                        </span>
                      ))}
                    </span>
                  </h3>

                  <p className={`m-0 text-[0.875rem] leading-[1.5] max-[719px]:hidden [@media(max-height:820px)]:hidden ${THEME.muted}`}>
                    {description}
                  </p>

                  <ul className={`m-0 flex list-none flex-col gap-1 p-0 text-[0.8125rem] leading-snug ${THEME.text}`}>
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        {/* marcador: travessão fino */}
                        <span aria-hidden="true" className={`mt-[0.53rem] h-px w-3 shrink-0 ${THEME.marker}`} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(plan.whatsappMessage)}
                    target="_blank"
                    rel="noopener"
                    className={`mt-1 inline-flex min-h-11 w-fit items-center gap-2.5 whitespace-nowrap text-[0.9375rem] font-medium underline decoration-(--color-highlight) decoration-2 underline-offset-[5px] transition-opacity duration-300 hover:opacity-70 ${THEME.title}`}
                  >
                    <WhatsAppIcon className="size-4.5 shrink-0" />
                    Chamar no WhatsApp
                  </a>
                </li>
              );
            })}
          </ol>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
