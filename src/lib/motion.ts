/** Só no cliente (eventos e efeitos): o visitante pediu menos movimento no sistema. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
