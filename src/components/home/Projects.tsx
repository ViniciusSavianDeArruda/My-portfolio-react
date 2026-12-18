"use client";

import { useOnceInView } from "@/hooks/useOnceInView";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { PROJECTS } from "@/lib/projects";
import { ArrowRight } from "@/components/ui/ArrowIcon";
import { ProjectModal } from "@/components/home/ProjectModal";
import { useIntroReady } from "@/hooks/useIntroReady";

// Lista de projetos em linhas (numeral fino, título grande, tipo/ano). Clicar abre a ficha em um modal,
// na mesma tela. Projetos sem `about` ainda não têm ficha e aparecem como "Em breve", sem clique.
// A entrada é CSS (.proj-*, em globals.css): o título sobe de dentro de uma faixa e os traços se desenham,
// disparada uma vez quando a lista aparece.
export function Projects() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const rowsRef = useRef<HTMLOListElement>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  // A linha clicada: a ficha cresce dela e volta para ela (ProjectModal).
  const [origin, setOrigin] = useState<HTMLElement | null>(null);

  // Dispara quando o topo da seção (o título) acaba de entrar na tela, não quando a lista já está visível.
  useOnceInView(wrapRef, () => {
    headRef.current?.classList.add("in");
    rowsRef.current?.classList.add("in");
  });

  // Link direto: abrir a página com #slug (ou recarregar com a ficha aberta) reabre a ficha, depois da persiana de entrada.
  const introReady = useIntroReady();
  useEffect(() => {
    if (!introReady) return;
    const slug = window.location.hash.slice(1);
    if (!slug || !PROJECTS.some((p) => p.slug === slug && p.about)) return;
    const raf = requestAnimationFrame(() => setActiveSlug(slug));
    return () => cancelAnimationFrame(raf);
  }, [introReady]);

  const activeIndex = PROJECTS.findIndex((p) => p.slug === activeSlug);
  const active = activeIndex >= 0 ? PROJECTS[activeIndex] : null;

  return (
    <section
      id="projetos"
      className="mx-[var(--gutter)] py-[clamp(52px,7vw,96px)]"
      aria-label="Projetos"
    >
      <div ref={wrapRef} className="max-w-[1160px] mx-auto">
        <h2
          ref={headRef}
          className="proj-head mb-[clamp(24px,3.6vw,48px)] max-w-[16ch] text-balance text-[clamp(2.75rem,1.7rem+4.4vw,5.5rem)] font-semibold tracking-[-0.05em] leading-[1] text-strong"
        >
          <span className="proj-mk proj-mk--head">
            <span className="proj-hd">O que já saiu do papel.</span>
          </span>
        </h2>

        <ol ref={rowsRef} className="proj-rows m-0 list-none p-0">
          {PROJECTS.map((project, i) => {
            const hasCase = Boolean(project.about);
            const body = (
              <>
                <span className="proj-num">{i + 1}</span>
                <span className="proj-mk">
                  <span className="proj-ttl">{project.title}</span>
                </span>
                <span className="proj-meta">
                  {hasCase ? (
                    <>
                      {project.type}
                      <br />
                      {project.year}
                    </>
                  ) : (
                    <b>{project.statusLabel ?? "Em breve"}</b>
                  )}
                </span>
                <span className="proj-go" aria-hidden="true">
                  {hasCase && <ArrowRight className="size-4" />}
                </span>
              </>
            );
            return (
              <li key={project.slug} style={{ "--r": i } as CSSProperties}>
                {hasCase ? (
                  <button
                    type="button"
                    className="proj-row"
                    aria-haspopup="dialog"
                    onClick={(e) => {
                      setOrigin(e.currentTarget);
                      setActiveSlug(project.slug);
                    }}
                  >
                    {body}
                  </button>
                ) : (
                  <div className="proj-row proj-soon" role="group" aria-label={`${project.title}, ${project.statusLabel ?? "em breve"}`}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <p className="mt-[clamp(20px,2.4vw,32px)] flex items-center gap-2.5 text-[0.9375rem] font-medium tracking-[-0.005em] text-body">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--color-highlight)" />
          Mais projetos chegando em breve.
        </p>
      </div>

      {active && (
        <ProjectModal
          key={active.slug}
          project={active}
          next={PROJECTS[activeIndex + 1]}
          origin={origin}
          onClose={() => {
            setActiveSlug(null);
            setOrigin(null);
          }}
        />
      )}
    </section>
  );
}
