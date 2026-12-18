"use client";

import { useLayoutEffect, useRef } from "react";
import { easeInOut, motion, motionValue, useMotionValue, useScroll, useTransform } from "motion/react";

/**
 * Liberação do texto da ScrollReveal: 0 = oculto, 1 = visível. Derivada do MESMO progresso de scroll
 * da transição de entrada (Hero → ScrollReveal): fica 0 até a cortina terminar de subir e sobe
 * depois disso. Como vem direto do scrollY (sem timeout), vale igual na descida e na subida.
 */
export const revealGate = motionValue(0);

// height: altura da faixa entre as duas seções.
// lead: onde (fração da tela, do topo) o topo da faixa precisa estar para o efeito começar.
// endAt: onde (fração da tela, do topo) a base da faixa precisa estar para o efeito terminar.
// from/to: janela do progresso bruto (0 a 1) em que a cortina sobe.
const CONFIG = {
  in: { height: "h-[clamp(150px,17vw,250px)]", lead: 0.75, endAt: 0.5, from: 0.15, to: 0.9 },
  out: { height: "h-[clamp(176px,22vw,320px)]", lead: 0.75, endAt: 0.55, from: 0.1, to: 0.85 },
};

/**
 * Faixa de transição entre duas seções: a cortina da seção seguinte sobe de baixo para cima e cobre a
 * anterior, que escurece um pouco enquanto é coberta (só transform e opacity, presos ao scroll).
 * "in" (claro → escuro): uma cortina escura sobe sobre o claro. "out" (escuro → claro): uma cortina
 * clara sobe sobre o escuro. Ao terminar, a cortina tem a cor da seção seguinte e a emenda some.
 * Com prefers-reduced-motion a faixa some por CSS (corte direto).
 */
export function BlindsTransition({
  direction = "in",
  controlsReveal = false,
}: {
  direction?: "in" | "out";
  /** Só a cortina Hero → ScrollReveal liberta o texto da ScrollReveal (revealGate). */
  controlsReveal?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const out = direction === "out";
  const cfg = CONFIG[direction];
  // Janela de scroll (em px) em que a faixa atua: começa quando o topo dela chega a 75% da tela
  // e termina quando a base chega ao ponto endAt. Se a faixa já está visível com a página no topo
  // (Hero curta, tela alta), o início é limitado a scrollY = 0: assim o progresso em scroll 0
  // é sempre 0 e nada aparece coberto antes de o usuário rolar.
  const { scrollY } = useScroll();
  const startY = useMotionValue(0);
  const endY = useMotionValue(1e9); // antes de medir: progresso 0 (SSR e primeiro render)
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // No celular a barra do navegador some ao rolar e o innerHeight muda uns 60–100 px: remedir com isso
    // faria a cortina pular no meio da rolagem. Só se mede de novo com outra largura ou outra altura grande
    // (giro da tela).
    let stableW = 0;
    let stableH = 0;
    function measure() {
      if (stableW !== window.innerWidth || Math.abs(window.innerHeight - stableH) > 200) {
        stableW = window.innerWidth;
        stableH = window.innerHeight;
      }
      const vh = stableH;
      const top = el!.getBoundingClientRect().top + window.scrollY;
      startY.set(Math.max(top - vh * cfg.lead, 0));
      // O fim da janela não pode passar do scroll máximo da página: uma faixa perto do rodapé
      // nunca terminaria de subir e deixaria a cortina parada pela metade.
      const maxScroll = document.documentElement.scrollHeight - vh;
      const end = Math.min(top + el!.offsetHeight - vh * cfg.endAt, maxScroll);
      endY.set(Math.max(end, startY.get() + 1));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [startY, endY, cfg.lead, cfg.endAt]);
  // Progresso bruto (sem limite) e o mesmo progresso limitado a 0–1.
  const rawProgress = useTransform([scrollY, startY, endY], ([y, s, e]: number[]) => (y - s) / (e - s));
  const scrollYProgress = useTransform(rawProgress, (v) => Math.min(Math.max(v, 0), 1));
  // A cortina termina em `to` (0,9 na entrada). O texto da ScrollReveal só começa depois disso e entra
  // ao longo de ~0,5 do progresso (além do fim da janela, por isso usa o progresso bruto).
  const gate = useTransform(rawProgress, [0.9, 1.4], [0, 1], { clamp: true });
  useLayoutEffect(() => {
    if (out || !controlsReveal) return; // só a entrada Hero → ScrollReveal controla o texto
    revealGate.set(gate.get());
    const stop = gate.on("change", (v) => revealGate.set(v));
    return stop;
  }, [gate, out, controlsReveal]);

  // Progresso da cortina, de 0 (abaixo da faixa) a 1 (cobrindo tudo), derivado direto do scroll:
  // acompanha a posição real nas duas direções e não pode ficar preso num estado antigo.
  const progress = useTransform(scrollYProgress, [cfg.from, cfg.to], [0, 1], { clamp: true, ease: easeInOut });
  const curtainY = useTransform(progress, [0, 1], ["100%", "0%"]);
  // A seção coberta escurece um pouco (só na entrada, onde ela é clara).
  const dim = useTransform(progress, [0, 1], [0, out ? 0 : 0.4]);
  // Com a cortina fechada a base também passa para a cor da seção seguinte: as bordas da cortina (que em
  // alturas fracionárias ficam semitransparentes) deixam de mostrar a cor antiga por baixo, uma linha de 1px.
  const nextColor = out ? "var(--color-bg)" : "var(--color-strong)";
  const baseColor = out ? "var(--color-strong)" : "var(--color-bg)";
  const bandBg = useTransform(progress, (p) => (p >= 0.995 ? nextColor : baseColor));

  return (
    // A base tem a cor da seção de cima e a cortina a da seção de baixo: quando a cortina termina de
    // subir, o que se vê é a cor sólida da seção seguinte, sem nenhum resquício.
    <motion.div
      ref={ref}
      aria-hidden="true"
      // -my-px: a faixa invade 1px de cada seção vizinha (que tem a mesma cor ali). Sem isso, alturas
      // fracionárias (telas com zoom e celulares) deixam uma costura de 1px com o fundo da página à mostra.
      className={`relative -my-px ${cfg.height} overflow-hidden motion-reduce:hidden`}
      style={{ backgroundColor: bandBg }}
    >
      <motion.div className="absolute inset-0 bg-strong" style={{ opacity: dim }} />
      {/* A cortina passa 1px da faixa nos dois lados (inset-y negativo) para não deixar a borda semitransparente
          dentro da faixa. A faixa tem overflow hidden, então o excesso não aparece. */}
      <motion.div
        className={`absolute inset-x-0 -inset-y-px ${out ? "bg-bg" : "bg-strong"}`}
        style={{ y: curtainY }}
      />
    </motion.div>
  );
}
