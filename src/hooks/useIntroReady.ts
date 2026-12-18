"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("intro:done", onChange);
  return () => window.removeEventListener("intro:done", onChange);
}

// <html data-intro> é marcado pelo script inline do layout antes da primeira pintura.
// "play" = o IntroBlinds ainda está tocando; "skip" (mesma sessão / reduced-motion) e "done" = liberado.
function getSnapshot() {
  return document.documentElement.dataset.intro !== "play";
}

/**
 * `true` quando a página já pode fazer suas animações de entrada: imediatamente se o overlay
 * de entrada não toca, ou assim que ele termina (evento `intro:done`). No servidor devolve `false`;
 * o React reavalia no cliente sem erro de hidratação.
 */
export function useIntroReady() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
