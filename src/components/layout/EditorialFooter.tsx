"use client";

import { useOnceInView } from "@/hooks/useOnceInView";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";

import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/lib/constants";
import { prefersReducedMotion } from "@/lib/motion";
import { useClock } from "@/hooks/useClock";
import { ArrowUpRight } from "@/components/ui/ArrowIcon";
import { FooterName } from "@/components/layout/FooterName";

// Rodapé escuro: frase gigante com marcador, chamada para o WhatsApp, colunas de links e o nome gigante cortado pela borda
// (FooterName, que se enche de branco). A entrada acontece uma vez, quando o rodapé aparece na tela (.ft.in, estilos .ft-* em globals.css).
// O id="contato" fica aqui: o "Contato" do menu rola até o fim da página.

const NAV = NAV_LINKS.filter((l) => l.label !== "Contato").map((l) => ({
  label: l.href === "/#sobre" ? "Sobre mim" : l.label,
  href: l.href,
}));

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

export function EditorialFooter() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [year, setYear] = useState(2026);
  const time = useClock();

  useEffect(() => {
    // Intencional: calcular o ano no cliente evita mismatch de hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  useOnceInView(ref, () => setSeen(true), "18%");

  function scrollToTop(e: React.MouseEvent) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  }

  return (
    <footer ref={ref} id="contato" className={`ft${seen ? " in" : ""}`}>
      <div className="ft-in">
        <h2 className="ft-hd">
          <span className="ft-ln">
            <span style={d(0)}>Vamos criar</span>
          </span>
          <span className="ft-ln">
            <span style={d(90)}>
              algo <span className="ft-mk">juntos?</span>
            </span>
          </span>
        </h2>

        <div className="ft-row">
          <p className="ft-lead ft-fade" style={d(420)}>
            Me conte o que você precisa. Respondo pelo WhatsApp, normalmente no mesmo dia.
          </p>
          <a className="ft-cta ft-fade" style={d(520)} href={SITE.whatsapp.url} target="_blank" rel="noopener">
            {SITE.whatsapp.label}
            <ArrowUpRight className="size-4.5" />
          </a>
        </div>

        <div className="ft-cols ft-fade" style={d(600)}>
          <div>
            <p className="ft-nm">{SITE.name}</p>
            <p className="ft-rl">{SITE.role}</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <p className="ft-ch">Ir para</p>
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className="ft-a">
                {l.label}
              </Link>
            ))}
          </nav>
          <div>
            <p className="ft-ch">Falar comigo</p>
            <a className="ft-a" href={SITE.whatsapp.url} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <p className="ft-a ft-a--text">{SITE.location}</p>
          </div>
          <div>
            <p className="ft-ch">Me achar</p>
            <a className="ft-a" href={SOCIAL_LINKS.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <a className="ft-a" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="ft-meta ft-fade" style={d(680)}>
          <span>
            © {year} {SITE.name}
          </span>
          <span className="ft-meta-r">
            <span className="inline-flex items-center gap-2 tabular-nums">
              <span className="relative flex size-2 items-center justify-center" aria-hidden="true">
                <span className="status-ping absolute inset-0 rounded-full bg-(--color-highlight)" />
                <span className="status-ping status-ping--late absolute inset-0 rounded-full bg-(--color-highlight)" />
                <span className="relative size-2 rounded-full bg-(--color-highlight)" />
              </span>
              <span>
                {SITE.location.split(",")[0]} ·{" "}
                <span className="inline-flex">
                  {time && <span className="sr-only">Hora local {time}</span>}
                  {time ? (
                    [...time].map((ch, i) => (
                      <span key={`${i}${ch}`} className="clock-d" aria-hidden="true">
                        {ch}
                      </span>
                    ))
                  ) : (
                    <span className="opacity-0" aria-hidden="true">
                      00:00
                    </span>
                  )}
                </span>
              </span>
            </span>
            <button onClick={scrollToTop} className="ft-top group" type="button">
              Voltar ao topo
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-250 ease-out-expo group-hover:-translate-y-0.75"
              >
                ↑
              </span>
            </button>
          </span>
        </div>
      </div>

      <FooterName />
    </footer>
  );
}
