"use client";

import { useReveal } from "@/hooks/useReveal";
import { SITE, waLink } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Mono } from "@/components/ui/Mono";

const FACTS = [
  { label: "Formação", value: "Sistemas de Informação · UFN" },
  { label: "Local", value: SITE.location },
] as const;

export function Intro() {
  const sectionRef = useReveal();

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="
        grid grid-cols-12 gap-x-6 gap-y-14
        mx-(--gutter)
        py-[clamp(72px,10vw,140px)] pb-[clamp(64px,8vw,112px)]
      "
      aria-label="Sobre"
    >
      {/* Label */}
      <div
        className="col-span-full min-[900px]:col-[1/4] flex items-center gap-3 min-[900px]:self-start min-[900px]:pt-2"
        data-reveal
      >
        <Mono>Sobre mim</Mono>
      </div>

      {/* Conteúdo */}
      <div className="col-span-full min-[900px]:col-[4/-1]" id="contato" data-reveal>
        <h2 className="max-w-[19ch] min-[720px]:max-w-[22ch] min-[1024px]:max-w-[22ch] text-[clamp(2rem,1.2rem+3vw,3.75rem)] min-[1024px]:text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] font-light tracking-[-0.04em] leading-[1.08] text-strong text-balance">
          Gosto de entender o problema antes de desenhar{" "}
          <span className="text-accent">o que faz sentido.</span>
        </h2>

        <div
          className="
            grid grid-cols-1 gap-x-8 gap-y-3 mt-4.5
            min-[720px]:grid-cols-2 min-[720px]:gap-x-8 min-[720px]:gap-y-5 min-[720px]:mt-6
            min-[1024px]:grid-flow-col min-[1024px]:grid-rows-2 min-[1024px]:gap-x-12 min-[1024px]:gap-y-5 min-[1024px]:mt-7
          "
        >
          <p className="max-w-[60ch] text-[1rem] min-[1024px]:text-lg leading-[1.65] min-[1024px]:leading-[1.6] text-body">
            Sou estudante de Sistemas de Informação na Universidade
            Franciscana (UFN), em Santa Maria, RS. Tenho interesse em
            desenvolvimento de software, design de interfaces e experiência
            do usuário, buscando unir diferentes áreas para criar produtos
            melhores.
          </p>
          <p className="max-w-[60ch] text-[1rem] min-[1024px]:text-[1.0625rem] leading-[1.65] min-[1024px]:leading-[1.6] text-body">
            Meu foco está no desenvolvimento Full Stack e na experiência do
            usuário. Gosto de trabalhar tanto na interface com a qual as
            pessoas interagem quanto na lógica e na estrutura que fazem um
            sistema funcionar.
          </p>
          <p className="max-w-[60ch] text-[1rem] min-[1024px]:text-[1.0625rem] leading-[1.65] min-[1024px]:leading-[1.6] text-body">
            Nos meus projetos, procuro equilibrar qualidade visual,
            usabilidade e organização do código. Acredito que um bom sistema
            vai além de funcionar: ele precisa resolver um problema real, ser
            intuitivo para quem utiliza e ter uma estrutura que facilite sua
            evolução e manutenção.
          </p>
          <p className="max-w-[60ch] text-[1rem] min-[1024px]:text-[1.0625rem] leading-[1.65] min-[1024px]:leading-[1.6] text-body">
            Desenvolver projetos próprios é uma forma de transformar ideias em
            soluções práticas, experimentar tecnologias e aprofundar meus
            conhecimentos. Busco evoluir continuamente, entendendo não apenas
            como desenvolver uma solução, mas também por que determinadas
            escolhas fazem sentido para o produto e para seus usuários.
          </p>
        </div>

        <dl
          className="
            grid grid-cols-1 gap-x-8 gap-y-4 mt-4.5 pt-4 border-t border-border
            min-[720px]:grid-cols-2 min-[720px]:gap-x-8 min-[720px]:mt-4.5
            min-[1024px]:grid-cols-3 min-[1024px]:gap-x-8 min-[1024px]:mt-7 min-[1024px]:pt-4
          "
        >
          {FACTS.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <dt className="mb-1.25 font-mono text-[0.625rem] tracking-widest uppercase text-muted">
                {fact.label}
              </dt>
              <dd className="text-[0.8125rem] min-[1024px]:text-[0.875rem] leading-normal text-strong">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <a
          href={waLink("Olá, Vinicius! Vi seu portfólio e gostaria de conversar.")}
          target="_blank"
          rel="noopener"
          aria-label="Entrar em contato pelo WhatsApp"
          className="
            inline-flex items-center gap-2.5 mt-5 min-[1024px]:mt-7 h-10 px-6 rounded-full
            bg-strong text-bg text-sm font-medium
            transition-[transform,background-color] duration-300 ease-out-expo
            hover:bg-body active:scale-[0.98]
          "
        >
          <WhatsAppIcon className="size-4.25" />
          Vamos conversar
        </a>
      </div>
    </section>
  );
}
