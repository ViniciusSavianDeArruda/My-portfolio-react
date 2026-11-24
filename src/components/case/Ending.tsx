import { PROJECTS, SITE } from "@/lib/constants";
import { Mono } from "@/components/ui/Mono";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Ending() {
  const next = PROJECTS.find((p) => p.slug === "site-juridico");

  return (
    <div className="max-w-300 mx-auto border-t border-border grid gap-6.5 py-[clamp(28px,4vw,44px)] min-[820px]:grid-cols-[1fr_3fr] min-[820px]:gap-8">
      {/* Next project */}
      {next && (
        <div
          className="grid gap-2 content-start"
          data-reveal
          aria-label={`Próximo projeto: ${next.title}, em desenvolvimento`}
        >
          <Mono>Próximo projeto</Mono>
          <span className="text-[clamp(1.375rem,1.1rem+0.6vw,1.75rem)] font-medium tracking-[-0.03em] leading-[1.2] text-strong">
            {next.title}
          </span>
          <span className="text-[0.8125rem] text-muted">
            Em desenvolvimento
          </span>
        </div>
      )}

      {/* CTA */}
      <section
        className="flex flex-col gap-5 min-[820px]:flex-row min-[820px]:justify-between min-[820px]:items-end"
        data-reveal
      >
        <h2 className="text-[clamp(1.75rem,1.2rem+1.4vw,2.5rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-strong m-0">
          Vamos conversar?
        </h2>

        <a
          href={SITE.whatsapp.url}
          target="_blank"
          rel="noopener"
          className="
            inline-flex items-center gap-3 h-14 px-7 rounded-full
            bg-strong text-bg text-[0.9375rem] font-semibold
            transition-[transform,background-color] duration-300 ease-out-expo
            hover:bg-body active:scale-[0.98]
            shrink-0 w-max
          "
        >
          <WhatsAppIcon className="size-5" />
          {SITE.whatsapp.label}
        </a>
      </section>
    </div>
  );
}
