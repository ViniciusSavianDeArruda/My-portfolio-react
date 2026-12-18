"use client";

import { useOnceInView } from "@/hooks/useOnceInView";
import { Fragment, useRef, type CSSProperties } from "react";

import { SITE, waLink } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

// "Sobre mim", montado como uma ficha: cada parágrafo ganha um título na margem (uma frase, não um rótulo) e o
// primeiro vira o texto de abertura. O que está entre **duas estrelas** ganha o marcador laranja, que se desenha na entrada.
// Para mudar o texto, edite a lista abaixo. A entrada é CSS (.ab-*, em globals.css), disparada uma vez
// quando o título aparece na tela.

const ENTRIES = [
  {
    label: "Quem eu sou.",
    text: "Sou estudante de **Sistemas de Informação** na Universidade Franciscana (UFN), em Santa Maria, RS, e desenvolvedor Full Stack com **foco em back-end**. Construo aplicações que vão para produção, de ponta a ponta: API, banco de dados, interface e deploy.",
  },
  {
    label: "No que eu foco.",
    text: "Back-end e **APIs REST** com Node.js, TypeScript e Python (FastAPI), com PostgreSQL e Docker. Também desenvolvo as interfaces com React e Tailwind CSS, o que me ajuda a entender o produto completo. Agora estou aprofundando testes automatizados e CI/CD.",
  },
  {
    label: "Como eu trabalho.",
    text: "Gosto de **código organizado**: arquitetura e organização de código, responsabilidades separadas e uma estrutura que facilite a manutenção. Também gosto de resolver problemas de verdade, como investigar um erro que só acontece em produção ou melhorar o tempo de resposta de uma funcionalidade.",
  },
  {
    label: "Por que eu construo.",
    text: "**Projetos próprios** são a forma como mais aprendo. O Facilita OAB nasceu de um problema real e hoje está no ar — e foi construindo ele que aprendi o que a sala de aula não ensina, principalmente sobre deploy, autenticação e usuários de verdade. Quero entender não só como fazer, mas por que cada escolha faz sentido.",
  },
] as const;

const FIRST_NAME = SITE.name.split(" ")[0];
const FACT =
  "Disponível para projetos e oportunidades técnicas em Santa Maria/RS ou remoto. Vamos conversar sobre como posso ajudar a construir sua próxima solução.";

// "texto **destaque** texto" → texto <mark>destaque</mark> texto
function withMarks(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="ab-mark">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  // Dispara quando o topo da seção (o título) acaba de entrar na tela.
  useOnceInView(ref, () => ref.current?.classList.add("in"));

  return (
    <section
      id="sobre"
      className="mx-(--gutter) py-[clamp(72px,10vw,140px)] pb-[clamp(64px,8vw,112px)]"
      aria-label="Sobre"
    >
      <div ref={ref} className="ab max-w-[1160px] mx-auto">
        <p className="mb-4 text-[clamp(1.125rem,1rem+0.7vw,1.625rem)] font-light tracking-[-0.02em] text-muted">
          Oi, eu sou o {FIRST_NAME}.
        </p>
        <h2 className="max-w-[19ch] min-[720px]:max-w-[22ch] text-[clamp(2rem,1.2rem+3vw,3.75rem)] font-light tracking-[-0.04em] leading-[1.08] text-strong text-balance">
          <span className="ab-mk ab-mk--head">
            <span className="ab-hd">
              Gosto de entender o problema antes de desenhar <span className="text-accent">o que faz sentido.</span>
            </span>
          </span>
        </h2>

        <ol className="ab-rows mt-[clamp(32px,4.4vw,64px)] m-0 list-none p-0">
          {ENTRIES.map((entry, i) => (
            <li key={entry.label} style={{ "--k": i } as CSSProperties}>
              <span className="ab-lab">
                <span className="ab-idx">{i + 1}</span>
                {entry.label}
              </span>
              <p
                className={
                  i === 0
                    ? "ab-p max-w-[52ch] text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] leading-[1.4] tracking-[-0.02em] text-strong"
                    : "ab-p max-w-[62ch] text-[1rem] min-[1024px]:text-[1.0625rem] leading-[1.7] text-body"
                }
              >
                {withMarks(entry.text)}
              </p>
            </li>
          ))}

          <li style={{ "--k": ENTRIES.length } as CSSProperties}>
            <span className="ab-lab">
              <span className="ab-idx">{ENTRIES.length + 1}</span>
              Se quiser conversar.
            </span>
            <div className="ab-p flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
              <p className="m-0 max-w-[40ch] text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-strong">{FACT}</p>
              <a
                href={waLink("Olá, Vinicius! Vi seu portfólio e gostaria de conversar.")}
                target="_blank"
                rel="noopener"
                aria-label="Entrar em contato pelo WhatsApp"
                className="
                  group inline-flex h-11 items-center gap-2.5 rounded-full bg-(--color-highlight) px-6
                  text-sm font-semibold text-strong
                  transition-[transform,background-color] duration-300 ease-out-expo
                  hover:bg-[color-mix(in_srgb,var(--color-highlight),black_14%)] active:scale-[0.98]
                "
              >
                <WhatsAppIcon className="size-4.25 transition-transform duration-300 ease-out-expo group-hover:scale-110" />
                Vamos conversar
              </a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
