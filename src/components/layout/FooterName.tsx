"use client";

import { useEffect, useRef } from "react";

// Nome gigante do rodapé, cortado pela borda de baixo. Começa apagado e se enche de branco de baixo para cima
// quando o rodapé entra na tela (.ft.in); no fim "ARRUDA" fica laranja. Estilos em .ft-big* (globals.css).
// O tamanho da fonte é ajustado para o nome ocupar exatamente a largura da coluna.

export function FooterName() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const fit = () => {
      const probe = box.querySelector<HTMLElement>(".ft-big");
      if (!probe) return;
      box.style.setProperty("--fs", "100px");
      const natural = probe.getBoundingClientRect().width;
      const width = box.clientWidth;
      if (natural && width) box.style.setProperty("--fs", `${(width / natural) * 100}px`);
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="ft-name" aria-hidden="true">
      <div ref={boxRef} className="ft-big-box">
        <div className="ft-big ft-big--dim">
          <span className="w1">Vinicius</span> <span className="w2">Arruda</span>
        </div>
        <div className="ft-big ft-big--fill">
          <span className="w1">Vinicius</span> <span className="w2">Arruda</span>
        </div>
      </div>
    </div>
  );
}
