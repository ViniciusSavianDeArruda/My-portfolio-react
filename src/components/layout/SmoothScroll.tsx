"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    // Captura antes do <Link> do Next: se o Next também tratar o hash, ele salta direto e anula a suavização.
    function onAnchorClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;

      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;

      // Link para a própria página sem hash ("Início" na home): volta ao topo.
      if (!url.hash) {
        e.preventDefault();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0 });
        if (location.hash) history.pushState(null, "", url.pathname);
        return;
      }

      if (!lenis) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target);
      if (url.hash !== location.hash) history.pushState(null, "", url.hash);
    }

    function start() {
      if (lenis || reducedMotion.matches) return;
      lenis = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true });
    }

    function stop() {
      lenis?.destroy();
      lenis = null;
    }

    function onMotionPreference() {
      if (reducedMotion.matches) stop();
      else start();
    }

    // Overlay de entrada (IntroBlinds): sem rolagem enquanto ele roda.
    function pause() {
      lenis?.stop();
    }
    function resume() {
      lenis?.start();
    }

    start();
    if (document.documentElement.dataset.intro === "play") pause();
    window.addEventListener("intro:start", pause);
    window.addEventListener("intro:done", resume);
    reducedMotion.addEventListener("change", onMotionPreference);
    document.addEventListener("click", onAnchorClick, true);

    return () => {
      window.removeEventListener("intro:start", pause);
      window.removeEventListener("intro:done", resume);
      reducedMotion.removeEventListener("change", onMotionPreference);
      document.removeEventListener("click", onAnchorClick, true);
      stop();
    };
  }, []);

  return null;
}
