"use client";

import { useEffect, useState } from "react";

const STRIPS = 6;
const STAGGER = 0.11; // s entre faixas
const START_DELAY = 0.1; // s antes da primeira sair
// 0,1 + 5 × 0,11 + 0,55 = 1,2 s no total

/**
 * Overlay de entrada em faixas. Renderizado no servidor já cobrindo a tela; a animação de saída
 * é CSS puro (ver globals.css). O JS só cuida do que o CSS não faz: pausar o Lenis, deixar a página
 * `inert` enquanto roda e tirar o overlay do DOM ao terminar.
 */
export function IntroBlinds() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") return;

    const covered = document.querySelectorAll("header, main");
    covered.forEach((el) => el.setAttribute("inert", ""));
    window.dispatchEvent(new Event("intro:start"));

    // Rede de segurança: se o animationend não vier, não deixa a página presa.
    const fallback = window.setTimeout(finish, 2500);
    function finish() {
      window.clearTimeout(fallback);
      covered.forEach((el) => el.removeAttribute("inert"));
      root.dataset.intro = "done";
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    }
    window.addEventListener("intro:finish", finish, { once: true });

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("intro:finish", finish);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro-blinds" aria-hidden="true">
      {Array.from({ length: STRIPS }, (_, i) => {
        // De baixo para cima: a faixa de baixo sai primeiro, a do topo por último.
        const delay = START_DELAY + (STRIPS - 1 - i) * STAGGER;
        return (
          <div className="intro-strip" key={i}>
            <span
              style={{ animationDelay: `${delay}s` }}
              onAnimationEnd={i === 0 ? () => window.dispatchEvent(new Event("intro:finish")) : undefined}
            />
          </div>
        );
      })}
    </div>
  );
}
