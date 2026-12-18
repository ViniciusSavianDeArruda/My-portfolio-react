"use client";

import { useEffect, type RefObject } from "react";

/**
 * Chama `onSeen` uma única vez, quando o topo do elemento entra na tela (descontando `bottomMargin` da base).
 * Usado para disparar as entradas das seções (classe `.in`, estado `seen`).
 */
export function useOnceInView(ref: RefObject<Element | null>, onSeen: () => void, bottomMargin = "12%") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        onSeen();
        io.disconnect();
      },
      { threshold: 0, rootMargin: `0px 0px -${bottomMargin} 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
    // onSeen é estável por intenção: só roda uma vez, na montagem.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, bottomMargin]);
}
