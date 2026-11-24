import { SITE, waLink } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ServicesCta() {
  return (
    <section
      className="grid grid-cols-1 gap-4 pt-[clamp(40px,5vw,64px)] pb-[clamp(72px,10vw,140px)] border-t border-border min-[720px]:grid-cols-[minmax(0,1fr)_auto] min-[720px]:items-center min-[720px]:gap-x-8 min-[720px]:gap-y-4"
      data-reveal
    >
      <div>
        <p className="inline-flex items-center gap-2.5 mb-2.5 font-mono text-[0.625rem] tracking-[0.14em] uppercase text-muted">
          <i className="size-2 rounded-full bg-strong not-italic" aria-hidden="true" />
          Agenda aberta para novos projetos
        </p>

        <h2 className="m-0 text-[clamp(1.625rem,1rem+1.4vw,2.5rem)] font-medium tracking-[-0.03em] leading-[1.15] text-strong">
          Vamos tirar sua ideia do papel?
        </h2>
      </div>

      <a
        href={waLink("Olá, Vinicius! Vi seus planos e quero conversar sobre um projeto.")}
        target="_blank"
        rel="noopener"
        className="
          justify-self-start inline-flex items-center gap-3 min-h-12 px-5.5 py-3 rounded-full
          bg-strong text-bg text-[0.875rem] font-medium whitespace-nowrap
          transition-[transform,background-color] duration-300 ease-out-expo
          hover:bg-body active:scale-[0.98]
        "
      >
        <WhatsAppIcon className="size-5" />
        {SITE.whatsapp.label}
      </a>
    </section>
  );
}
