"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { SiGithub } from "react-icons/si";

import { SITE } from "@/lib/constants";
import type { Project } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/motion";
import { ArrowUpRight } from "@/components/ui/ArrowIcon";

// Ficha do projeto em um <dialog> modal (foco preso, Esc e inert do resto da página vêm do navegador).
// Animação e estilos: .pm-* em globals.css. Abrir: a ficha cresce do retângulo da linha clicada até a tela
// inteira (clip-path, 420ms). Fechar: encolhe de volta para a linha (300ms); por teclado (Esc) 160ms.
// O fim vem do transitionend do painel, com um tempo-limite de reserva.
// O botão voltar do navegador também fecha (uma entrada de histórico por ficha, com #slug na URL: recarregar
// a página reabre a ficha, ver Projects.tsx). O Lenis ignora rolagem dentro do modal por causa de data-lenis-prevent.

type Phase = "enter" | "open" | "closing";

const CLOSE_MS = 300;
const CLOSE_KEY_MS = 160;
const CLOSE_REDUCED_MS = 150;

const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n));

// Recorte (clip-path) que cobre só a linha de origem. Sem linha (ficha aberta por link), um retângulo no meio.
function fromClip(origin: HTMLElement | null | undefined) {
  if (!origin || !origin.isConnected) return "inset(46% 8% 40% 8% round 10px)";
  const r = origin.getBoundingClientRect();
  const top = Math.max(0, r.top);
  const right = Math.max(0, window.innerWidth - r.right);
  const bottom = Math.max(0, window.innerHeight - r.bottom);
  const left = Math.max(0, r.left);
  return `inset(${top}px ${right}px ${bottom}px ${left}px round 10px)`;
}

export function ProjectModal({
  project,
  next,
  origin,
  onClose,
}: {
  project: Project;
  next?: Project;
  /** A linha que abriu a ficha: dela nasce a animação de abrir e para ela volta a de fechar. */
  origin?: HTMLElement | null;
  onClose: () => void;
}) {
  const slug = project.slug;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const viaKeyRef = useRef(false);
  const [phase, setPhase] = useState<Phase>("enter");
  const [viaKey, setViaKey] = useState(false);
  const [index, setIndex] = useState(0);
  const [showTitle, setShowTitle] = useState(false);

  const gallery = project.gallery ?? [];
  const many = gallery.length > 1;
  const last = gallery.length - 1;

  const finish = useCallback(
    (byKey: boolean) => {
      if (closing.current) return;
      closing.current = true;
      dialogRef.current?.style.setProperty("--pm-from", fromClip(origin)); // a linha pode ter mudado de lugar
      setViaKey(byKey);
      setPhase("closing");
      const reduced = prefersReducedMotion();
      const ms = reduced ? CLOSE_REDUCED_MS : byKey ? CLOSE_KEY_MS : CLOSE_MS;
      // Fecha quando o painel termina de sumir (transitionend). O tempo-limite cobre aba em segundo plano
      // e qualquer caso em que o evento não venha.
      const panel = panelRef.current;
      let done = false;
      let timer = 0;
      const end = () => {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        panel?.removeEventListener("transitionend", onEnd);
        // Ficha aberta por link (#slug) sem entrada de histórico própria: limpa a URL.
        if (window.location.hash === `#${slug}`) {
          window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
        }
        dialogRef.current?.close(); // devolve o foco para a linha que abriu a ficha
        onClose();
      };
      function onEnd(e: Event) {
        if (e.target === panel) end();
      }
      panel?.addEventListener("transitionend", onEnd);
      timer = window.setTimeout(end, ms + 120);
    },
    [onClose, slug, origin],
  );

  // Pede para fechar: se a ficha tem sua entrada de histórico, volta nela (o popstate fecha).
  const requestClose = useCallback(
    (byKey: boolean) => {
      viaKeyRef.current = byKey;
      // Começa a animar na hora e desfaz a entrada de histórico em paralelo: esperar o popstate atrasava o fim.
      finish(byKey);
      if (window.history.state?.proj === slug) window.history.back();
    },
    [finish, slug],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.style.setProperty("--pm-from", fromClip(origin));
    dialog.showModal();
    // O autoFocus do React roda antes do showModal e não pega: o foco inicial iria para o painel rolável.
    dialog.querySelector<HTMLElement>(".pm-btn")?.focus({ preventScroll: true });
    if (window.history.state?.proj !== slug) window.history.pushState({ proj: slug }, "", `#${slug}`);
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => setPhase((p) => (p === "enter" ? "open" : p))),
    );
    const onPop = () => {
      if (window.history.state?.proj !== slug) finish(viaKeyRef.current);
    };
    window.addEventListener("popstate", onPop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("popstate", onPop);
      if (dialog.open) dialog.close();
    };
    // origin só vale na abertura: mudar a linha depois não deve reabrir a ficha
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, finish]);

  // O título pequeno da barra só aparece depois que o h2 grande sai de baixo da barra.
  useEffect(() => {
    const title = titleRef.current;
    const panel = panelRef.current;
    if (!title || !panel) return;
    const io = new IntersectionObserver(([entry]) => setShowTitle(!entry.isIntersecting), {
      root: panel,
      rootMargin: "-60px 0px 0px 0px",
    });
    io.observe(title);
    return () => io.disconnect();
  }, []);

  // Passar a foto. Por teclado a troca é instantânea.
  const go = useCallback(
    (i: number, instant = false) => {
      const track = trackRef.current;
      if (track && instant) {
        track.style.transition = "none";
        requestAnimationFrame(() => requestAnimationFrame(() => (track.style.transition = "")));
      }
      setIndex(clamp(i, last));
    },
    [last],
  );

  useEffect(() => {
    if (!many) return;
    const onKey = (e: KeyboardEvent) => {
      if (closing.current) return;
      if (e.key === "ArrowRight") go(index + 1, true);
      if (e.key === "ArrowLeft") go(index - 1, true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [many, index, go]);

  // Arrastar: a foto acompanha o dedo; solta por distância (20%) ou velocidade (> 0,11 px/ms).
  const drag = useRef({ active: false, x: 0, t: 0, dx: 0 });
  const onPointerDown = (e: React.PointerEvent) => {
    if (!many || (e.target as HTMLElement).closest("button")) return;
    drag.current = { active: true, x: e.clientX, t: performance.now(), dx: 0 };
    heroRef.current?.setPointerCapture(e.pointerId);
    trackRef.current?.classList.add("pm-dragging");
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    d.dx = e.clientX - d.x;
    const edge = (index === 0 && d.dx > 0) || (index === last && d.dx < 0);
    trackRef.current?.style.setProperty("--pm-drag", `${edge ? d.dx * 0.25 : d.dx}px`);
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    const width = heroRef.current?.clientWidth ?? 1;
    const speed = Math.abs(d.dx) / Math.max(1, performance.now() - d.t);
    const step = Math.abs(d.dx) > width * 0.2 || speed > 0.11 ? (d.dx < 0 ? 1 : -1) : 0;
    trackRef.current?.classList.remove("pm-dragging");
    trackRef.current?.style.removeProperty("--pm-drag");
    go(index + step);
  };

  const stagger = (ms: number) => ({ "--d": ms }) as CSSProperties;
  const [lead, ...rest] = project.about ?? [];

  return (
    <dialog
      ref={dialogRef}
      className="pm"
      data-state={phase}
      data-key={viaKey ? "1" : undefined}
      data-lenis-prevent
      aria-labelledby={`pm-title-${slug}`}
      onCancel={(e) => {
        e.preventDefault();
        requestClose(true);
      }}
    >
      <div className="pm-scrim" onClick={() => requestClose(false)} />
      <div className="pm-shell">
        <div ref={panelRef} className="pm-panel">
          <div className="pm-top" data-title={showTitle ? "1" : undefined}>
            <span className="pm-cnt" aria-hidden="true">
              {project.title}
            </span>
            <span className="pm-sp" />
            <button type="button" className="pm-btn" onClick={() => requestClose(false)}>
              Fechar <kbd>Esc</kbd>
            </button>
          </div>

          <div className="pm-body">
            {gallery.length > 0 && (
              <div
                ref={heroRef}
                className="pm-hero pm-stg"
                style={stagger(0)}
                role="group"
                aria-roledescription={many ? "carrossel" : undefined}
                aria-label="Fotos do projeto"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <div ref={trackRef} className="pm-track" style={{ "--i": index } as CSSProperties}>
                  {gallery.map((image, i) => (
                    <div key={image.src} className="pm-slide">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1100px) 1036px, 100vw"
                        className="object-cover object-top"
                        style={image.mobilePosition ? ({ "--pm-pos": image.mobilePosition } as CSSProperties) : undefined}
                        draggable={false}
                        priority={i === 0}
                      />
                      {image.caption && <span className="pm-cap">{image.caption}</span>}
                    </div>
                  ))}
                </div>
                <span className="hero-crop-mark hero-crop-mark--tl crop-accent" />
                <span className="hero-crop-mark hero-crop-mark--tr crop-accent" />
                <span className="hero-crop-mark hero-crop-mark--bl crop-accent" />
                <span className="hero-crop-mark hero-crop-mark--br crop-accent" />

                {many && (
                  <>
                    <button
                      type="button"
                      className="pm-arrow pm-arrow--prev"
                      aria-label="Foto anterior"
                      disabled={index === 0}
                      onClick={() => go(index - 1)}
                    >
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 3L5 8l5 5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="pm-arrow pm-arrow--next"
                      aria-label="Próxima foto"
                      disabled={index === last}
                      onClick={() => go(index + 1)}
                    >
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 3l5 5-5 5" />
                      </svg>
                    </button>
                    <div className="pm-dots">
                      {gallery.map((image, i) => (
                        <button
                          key={image.src}
                          type="button"
                          aria-label={`Foto ${i + 1}`}
                          aria-current={i === index}
                          onClick={() => go(i)}
                        />
                      ))}
                      <span className="pm-n" aria-live="polite">
                        {index + 1}/{gallery.length}
                      </span>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="pm-head">
              <div className="pm-stg" style={stagger(50)}>
                <h2 ref={titleRef} id={`pm-title-${slug}`}>
                  {project.title}
                </h2>
                <span className="pm-meta">
                  {project.type} que criei em {project.year}.
                </span>
              </div>
              <div className="pm-stg" style={stagger(90)}>
                <p>{project.description}</p>
                {/* As tags só entram quando não há "O que usei": a stack já diz o mesmo com mais detalhe. */}
                {!project.stack && (
                  <ul className="pm-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                {(project.repo || project.url) && (
                  <div className="pm-links">
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener">
                        Ver o site ao vivo
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener">
                        <SiGithub aria-hidden="true" className="size-4" />
                        Ver o código no GitHub
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {lead && (
              <div className="pm-sec pm-stg" style={stagger(130)}>
                <span className="pm-mono">Como nasceu.</span>
                <div>
                  <p className="pm-lead">{lead}</p>
                  {rest.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {project.stack && (
              <div className="pm-sec pm-stg" style={stagger(170)}>
                <span className="pm-mono">O que usei.</span>
                <dl className="pm-stack">
                  {project.stack.map((group) => (
                    <div key={group.category}>
                      <dt>{group.category}</dt>
                      <dd>
                        <ul>
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="pm-next pm-stg" style={stagger(210)}>
              {next ? (
                <div>
                  <span className="pm-mono">O que vem depois.</span>
                  <b>{next.title}</b>
                  <span className="pm-sub">{next.statusLabel ?? "Em breve"}</span>
                </div>
              ) : (
                <span />
              )}
              <a className="pm-cta" href={SITE.whatsapp.url} target="_blank" rel="noopener">
                Vamos conversar
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
