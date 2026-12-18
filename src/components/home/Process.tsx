"use client";

import { useRef } from "react";
import { motion, useScroll, type MotionStyle } from "motion/react";

import { waLink } from "@/lib/constants";

// Seção "Processo": o scroll vertical da seção move uma trilha horizontal de cards.
//
// Técnica (a mesma do resto do projeto): UM MotionValue (--p, o progresso da seção, 0 → 1) escrito numa
// variável CSS no palco. O CSS (.proc-*, em globals.css) calcula daí o translateX da trilha e o tracinho
// ativo do indicador. Sem setState e sem JS por frame além da escrita de --p.
//
// Sem reduced motion (celular e desktop): a seção é alta (420svh no celular, 500svh a partir de 768px) e o
// palco fica sticky; rolar para baixo move a trilha, sem gesto horizontal.
// Reduced motion: sem sticky, título no fluxo e a trilha vira scroll horizontal nativo com scroll-snap.
// Tudo isso é CSS (media queries), sem ramificar em JS, então não há erro de hidratação.

const STEPS = [
  {
    num: "1",
    eyebrow: "Estratégia",
    title: "Briefing",
    text: "Entendo o objetivo, o público e o que o site precisa entregar. Definimos escopo e prazo antes de começar.",
  },
  {
    num: "2",
    eyebrow: "Planejamento",
    title: "Estrutura",
    text: "Organizo o conteúdo e o fluxo das páginas antes de desenhar, para cada tela ter um motivo de existir.",
  },
  {
    num: "3",
    eyebrow: "Design",
    title: "Visual e experiência",
    text: "Identidade visual e experiência de uso pensadas juntas: legível, consistente e com a cara do seu negócio.",
  },
  {
    num: "4",
    eyebrow: "Desenvolvimento",
    title: "Código",
    text: "Código limpo, rápido e responsivo, que funciona bem em qualquer tela e carrega sem fazer o cliente esperar.",
  },
  {
    num: "5",
    eyebrow: "Lançamento",
    title: "No ar",
    text: "Publicação, testes finais e entrega. Você recebe o site funcionando e sabe como mantê-lo.",
  },
] as const;

const TOTAL = STEPS.length + 1; // 5 cards numerados + o card final de CTA
const CTA_LINK = waLink("Olá, Vinicius! Vi seu portfólio e quero começar um projeto.");

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section ref={ref} id="processo" aria-label="Processo" className="proc-section relative bg-bg">
      <motion.div
        style={{ "--p": scrollYProgress } as MotionStyle}
        className="proc-stage relative"
      >
        <div className="proc-title flex shrink-0 items-end justify-between gap-6">
          <h2 className="m-0 text-[clamp(2.25rem,1rem+5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.05em] text-strong">
            Da ideia ao
            <br />
            site no ar.
          </h2>
          <p className="m-0 max-w-[22ch] pb-2 text-right text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] font-light leading-snug tracking-[-0.01em] text-body max-[767px]:hidden">
            Role e veja como eu trabalho, passo a passo.
          </p>
        </div>

        <div className="proc-window">
          <ol className="proc-track m-0 list-none p-0">
            {STEPS.map((step, i) => {
              // ímpares (1, 3, 5): escuros; pares (2, 4): claros
              const dark = i % 2 === 0;
              return (
                <li
                  key={step.num}
                  className={`proc-card flex flex-col justify-between p-5 min-[1024px]:p-6 ${
                    dark ? "bg-strong text-bg" : "bg-[var(--color-diff)] text-strong"
                  }`}
                >
                  <span className="text-[clamp(3rem,2rem+3.6vw,5.5rem)] font-light leading-none tracking-[-0.04em]">
                    {step.num}
                  </span>
                  <div className="grid gap-1.5">
                    <p className={`m-0 text-[0.75rem] leading-none ${dark ? "text-bg/50" : "text-body"}`}>{step.eyebrow}</p>
                    <h3 className="m-0 text-[clamp(1.125rem,0.95rem+0.7vw,1.5rem)] font-bold leading-[1.05] tracking-[-0.04em]">
                      {step.title}
                    </h3>
                    <p className={`m-0 text-[0.8125rem] leading-[1.45] ${dark ? "text-bg/65" : "text-body"}`}>{step.text}</p>
                  </div>
                </li>
              );
            })}

            {/* Card final: CTA em laranja cheio, sem número */}
            <li className="proc-card flex flex-col justify-between bg-highlight p-5 text-strong min-[1024px]:p-6">
              <span aria-hidden="true" />
              <div className="grid gap-5">
                <h3 className="m-0 text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.045em]">
                  Seu projeto pode ser o próximo.
                </h3>
                <a
                  href={CTA_LINK}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-strong px-5 text-[0.9375rem] font-medium text-bg transition-opacity duration-300 hover:opacity-85"
                >
                  Quero começar
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          </ol>
        </div>

        {/* Indicador de progresso: um tracinho por card; o ativo é mais longo e laranja (tudo via --p). */}
        <div aria-hidden="true" className="proc-progress">
          {Array.from({ length: TOTAL }, (_, i) => (
            <span key={i} className="proc-tick" style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
