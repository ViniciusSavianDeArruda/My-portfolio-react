import { PLANS, waLink } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const FEATURED_SLUG = "site-completo";

function CheckIcon() {
  return (
    <span
      className="mt-0.5 size-5 shrink-0 rounded-full border border-border grid place-items-center text-strong"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

export function Plans() {
  return (
    <section
      className="grid grid-cols-1 gap-x-[clamp(24px,3vw,44px)] gap-y-10 pt-8 pb-12 border-t border-strong min-[900px]:grid-cols-3 min-[900px]:items-stretch"
      aria-label="Planos"
    >
      {PLANS.map((plan) => {
        const featured = plan.slug === FEATURED_SLUG;

        return (
          <article
            key={plan.slug}
            data-reveal
            className={`
              relative flex flex-col gap-7 rounded-[20px] bg-surface
              p-[clamp(26px,2.6vw,38px)]
              border transition-shadow duration-300 ease-out-expo
              ${
                featured
                  ? "border-strong ring-1 ring-strong shadow-[0_18px_40px_-18px_rgba(23,23,23,0.28)]"
                  : "border-border"
              }
            `}
          >
            {featured && (
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full bg-strong px-3.5 py-1.5 font-mono text-[0.625rem] tracking-[0.14em] uppercase text-bg whitespace-nowrap">
                Mais popular
              </span>
            )}

            <header className="grid gap-2.5">
              <span className="font-mono text-[0.6875rem] tracking-widest text-muted">
                {plan.number}
              </span>
              <h2 className="m-0 text-[clamp(1.5rem,1rem+1vw,1.875rem)] leading-[1.15] font-medium tracking-[-0.035em] text-strong">
                {plan.name}
              </h2>
              <p className="m-0 max-w-[36ch] text-[0.9375rem] leading-[1.55] text-body">
                {plan.lead}
              </p>
            </header>

            <div className="grid gap-1.5 py-1">
              <p className="m-0 text-[clamp(1.75rem,1.2rem+1.4vw,2.375rem)] font-semibold leading-none tracking-[-0.045em] text-strong">
                Sob consulta
              </p>
              <p className="m-0 font-mono text-[0.625rem] tracking-[0.08em] uppercase text-muted">
                {plan.qualifier} · valor definido em conversa
              </p>
            </div>

            <ul className="grid content-start gap-3.5 m-0 p-0 list-none flex-1">
              {plan.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.9375rem] leading-normal text-body"
                >
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={waLink(plan.whatsappMessage)}
              target="_blank"
              rel="noopener"
              className={`
                group inline-flex w-full items-center justify-center gap-3 min-h-12 px-5.5 py-3 rounded-full
                text-[0.875rem] font-medium whitespace-nowrap
                transition-[transform,background-color,color] duration-300 ease-out-expo active:scale-[0.98]
                ${
                  featured
                    ? "bg-strong text-bg hover:bg-body"
                    : "border border-strong text-strong hover:bg-strong hover:text-bg"
                }
              `}
            >
              <WhatsAppIcon className="size-5 transition-transform duration-250 ease-out-expo group-hover:scale-110" />
              Pedir orçamento
            </a>
          </article>
        );
      })}
    </section>
  );
}
