"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionStyle } from "motion/react";
import { revealGate } from "./BlindsTransition";

const TEXT =
  "Seu site é a primeira impressão antes de qualquer reunião. Se ele parece amador, a confiança já começa quebrada. Eu construo interfaces que fazem esse primeiro contato valer a pena.";

// O parágrafo inteiro é UM elemento de texto pintado por um linear-gradient (background-clip: text,
// definido em globals.css como .scroll-gradient): branco (já varrido) → laranja (faixa atual, estreita)
// → cinza (ainda não alcançado). O scroll só move a posição da faixa (--b, em px ao longo do gradiente),
// então a cor muda no meio de palavras e atravessa as quebras de linha de forma contínua.
//
// O gradiente é inclinado (ANGLE em globals.css deve ser o mesmo valor): a linha de cor constante cai
// ~1 linha de texto ao longo da largura, e por isso dentro de cada linha o lado esquerdo acende
// antes do direito.
const ANGLE = 176; // graus (CSS): 180 = de cima para baixo
const SIN = Math.abs(Math.sin((ANGLE * Math.PI) / 180));
const COS = Math.abs(Math.cos((ANGLE * Math.PI) / 180));
// Extensão da faixa em em (relativa ao centro --b): branco até -0.8, laranja de -0.5 a +0.1,
// cinza a partir de +0.45. Os limites abaixo garantem tudo cinza em p = 0 e tudo branco em p = 1.
const BAND_BEFORE = 0.85;
const BAND_AFTER = 0.5;

export function ScrollReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  // Progresso do parágrafo inteiro: 0 quando o topo dele está a 40% da tela, 1 quando a base está.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.4", "end 0.4"] });
  // Posição da faixa ao longo da linha do gradiente, em px (medida depois de montar).
  const bStart = useMotionValue(-100);
  const bEnd = useMotionValue(1e6);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    function measure() {
      const em = parseFloat(getComputedStyle(el!).fontSize) || 16;
      const length = el!.clientWidth * SIN + el!.clientHeight * COS; // comprimento da linha do gradiente
      bStart.set(-BAND_AFTER * em);
      bEnd.set(length + BAND_BEFORE * em);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [bStart, bEnd]);

  const band = useTransform([scrollYProgress, bStart, bEnd], ([p, s, e]: number[]) => `${s + p * (e - s)}px`);

  return (
    <section
      aria-label="Primeira impressão"
      className="bg-strong mx-0 px-(--gutter) pt-[clamp(56px,8vw,112px)] pb-[clamp(96px,14vw,200px)]"
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* revealGate: o texto só entra depois que as lâminas da transição terminam (ver BlindsTransition).
            A opacidade fica num envoltório: no Safari do iPhone, animar opacity no mesmo elemento de um
            background-clip: text pode fazer o texto (e a área em volta) sumir. */}
        <motion.div style={{ opacity: revealGate }} className="scroll-gate">
          <motion.p
            ref={ref}
            style={{ "--b": band } as MotionStyle}
            className="scroll-gradient m-0 text-left text-[clamp(2rem,1rem+4.2vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.04em]"
          >
            {TEXT}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
