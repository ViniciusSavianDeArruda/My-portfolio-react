"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

import { SITE, SOCIAL_LINKS } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { LogoMark } from "@/components/ui/LogoMark";
import { useIntroReady } from "@/hooks/useIntroReady";
import { useClock } from "@/hooks/useClock";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const ROLE = "Desenvolvedor Full Stack";
const PITCH = "Eu desenho e programo, então tudo funciona dos dois lados da tela.";

const SOCIALS = [
  { label: "GitHub", href: SOCIAL_LINKS.github, icon: SiGithub },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: FaLinkedinIn },
  { label: "WhatsApp", href: SITE.whatsapp.url, icon: WhatsAppIcon },
] as const;

// Cada letra sobe de dentro de uma faixa, da esquerda para a direita (.roll-*, em globals.css).
// O texto inteiro fica num span só para leitor de tela; as letras são só visuais. No mouse, passar por cima repete.
function RollText({ text, go, delayMs }: { text: string; go: boolean; delayMs: number }) {
  const [run, setRun] = useState(0);
  const lock = useRef(false);

  const replay = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !go || lock.current) return;
    lock.current = true;
    setRun((r) => r + 1);
    window.setTimeout(() => (lock.current = false), 1000);
  };

  let n = 0;
  return (
    <p
      className="hero-role max-[359px]:text-[1.3rem] text-[clamp(1.625rem,1.1rem+1.7vw,2.625rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-strong"
      data-go={go}
      style={{ "--roll-delay": `${run > 0 ? 0 : delayMs}ms` } as CSSProperties}
      onPointerEnter={replay}
    >
      <span className="sr-only">{text}</span>
      <span key={run} aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w} className="roll-w">
            {[...word].map((ch) => {
              const i = n++;
              return (
                <span key={i} className="roll-m">
                  <span className="roll-c" style={{ "--i": i } as CSSProperties}>
                    {ch}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </p>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  // Espera o fim do overlay de entrada (IntroBlinds); sem overlay, libera na hora.
  const ready = useIntroReady();
  const time = useClock();

  // Ao rolar, o nome se abre (cada linha para um lado), a foto desce um pouco e escurece, até a persiana assumir.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const rm = !!shouldReduceMotion;
  // Em telas estreitas o nome já ocupa a largura toda: abrir 16% jogaria o fim das palavras para fora da tela.
  // Em 0 de scroll o valor é "0%" nos dois casos, então não há diferença entre servidor e cliente.
  const split = typeof window !== "undefined" && window.innerWidth < 768 ? 5 : 16;
  const line1X = useTransform(scrollYProgress, [0, 1], ["0%", rm ? "0%" : `-${split}%`]);
  const line2X = useTransform(scrollYProgress, [0, 1], ["0%", rm ? "0%" : `${split}%`]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : 56]);
  const dim = useTransform(scrollYProgress, [0, 0.9], [0, rm ? 0 : 0.6]);

  // Entrada em cascata depois da foto e do nome.
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 10 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: rm ? 0 : 0.7, ease: EASE_OUT_EXPO, delay: rm ? 0 : delay },
  });

  return (
    <section ref={sectionRef} id="topo" className="relative mx-(--gutter) pt-7" aria-label="Apresentação">
      {/* Cantos de cima: status e hora de Santa Maria */}
      <div className="mb-6 flex items-center justify-between gap-4 text-[0.9375rem] font-medium tracking-[-0.005em] text-body">
        <motion.div className="hero-fade inline-flex items-center gap-2.5" {...rise(0.35)}>
          <span className="relative flex size-2.5 items-center justify-center" aria-hidden="true">
            <span className="status-ping absolute inset-0 rounded-full bg-(--color-highlight)" />
            <span className="status-ping status-ping--late absolute inset-0 rounded-full bg-(--color-highlight)" />
            <span className="relative size-2.5 rounded-full bg-(--color-highlight)" />
          </span>
          Disponível para novos projetos
        </motion.div>

        <motion.div className="hero-fade tabular-nums whitespace-nowrap" {...rise(0.45)}>
          <span className="max-[540px]:hidden">{SITE.location} · </span>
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
        </motion.div>
      </div>

      {/* Stage: foto + nome centralizados */}
      <div className="hero-stage isolate bg-bg">
        {/* Bloco preto com a foto */}
        <motion.div
          className="hero-block bg-strong group"
          style={{ y: photoY }}
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={ready ? { clipPath: "inset(0)" } : undefined}
          transition={{ duration: rm ? 0 : 1, ease: EASE_OUT_EXPO }}
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ duration: rm ? 0 : 1, ease: EASE_OUT_EXPO }}
          >
            {/* Duas camadas: a cinza fica fixa e a colorida aparece com opacity no hover (filter repintaria a foto toda). */}
            <Image
              src="/images/Home-foto.jpeg"
              alt=""
              fill
              sizes="(max-width: 1140px) 330px, 560px"
              className="object-cover object-[50%_32%] grayscale contrast-[1.02]"
              priority
            />
            <Image
              src="/images/Home-foto.jpeg"
              alt=""
              fill
              sizes="(max-width: 1140px) 330px, 560px"
              loading="eager"
              className="object-cover object-[50%_32%] opacity-0 transition-opacity duration-400 ease-out group-hover:opacity-100"
            />
          </motion.div>
          <span className="hero-crop-mark hero-crop-mark--tl" />
          <span className="hero-crop-mark hero-crop-mark--tr" />
          <span className="hero-crop-mark hero-crop-mark--bl" />
          <span className="hero-crop-mark hero-crop-mark--br" />
          <div className="absolute inset-0 bg-linear-to-b from-strong/50 via-strong/15 to-strong/45" />
          <motion.div className="absolute inset-0 bg-strong" style={{ opacity: dim }} />
        </motion.div>

        {/* Nome com mix-blend-mode: difference */}
        <h1 className="hero-name">
          <motion.span className="block overflow-hidden py-[0.04em]" style={{ x: line1X }}>
            <motion.span
              className="block"
              initial={{ y: "108%" }}
              animate={ready ? { y: 0 } : undefined}
              transition={{ duration: rm ? 0 : 0.9, ease: EASE_OUT_EXPO, delay: 0 }}
            >
              Sites e
            </motion.span>
          </motion.span>
          <motion.span className="block overflow-hidden py-[0.04em]" style={{ x: line2X }}>
            <motion.span
              className="block"
              initial={{ y: "108%" }}
              animate={ready ? { y: 0 } : undefined}
              transition={{ duration: rm ? 0 : 0.9, ease: EASE_OUT_EXPO, delay: 0.12 }}
            >
              Sistemas
            </motion.span>
          </motion.span>
        </h1>
      </div>

      {/* Cantos de baixo: cargo e proposta à esquerda, redes à direita */}
      <div className="mt-6 grid gap-y-6 pb-6 min-[900px]:grid-cols-[1fr_auto] min-[900px]:items-end min-[900px]:gap-x-10">
        <div>
          <div className="flex items-center gap-3.5 min-[900px]:gap-4">
            <motion.div className="hero-fade flex items-center" {...rise(0.5)}>
              <LogoMark className="h-[clamp(30px,2.6vw,42px)] w-auto text-strong" />
            </motion.div>
            <span aria-hidden="true" className="h-[clamp(30px,2.6vw,42px)] w-px bg-strong/40" />
            <RollText text={ROLE} go={ready} delayMs={550} />
          </div>
          <motion.p
            className="hero-fade mt-3 max-w-[36ch] text-[clamp(1rem,0.92rem+0.4vw,1.25rem)] font-light leading-snug tracking-[-0.01em] text-body"
            {...rise(0.85)}
          >
            {PITCH}
          </motion.p>
        </div>

        <motion.div className="hero-fade flex flex-col gap-3 min-[900px]:items-end" {...rise(0.95)}>
          <div className="hero-socials" aria-label="Redes sociais">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" className="hero-social-link group">
                  <Icon
                    aria-hidden="true"
                    className="size-4.5 shrink-0 transition-transform duration-300 ease-out-expo group-hover:scale-110"
                  />
                  <span>{s.label}</span>
                </a>
              );
            })}
          </div>
          <a href="#projetos" className="hero-cue group">
            Role para ver os projetos
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5">
              <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
