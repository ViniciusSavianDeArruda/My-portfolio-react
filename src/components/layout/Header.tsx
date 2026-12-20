import Link from "next/link";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { LogoMark } from "@/components/ui/LogoMark";

export function Header() {
  return (
    <header
      className="
        sticky top-0 z-20
        flex items-center justify-between gap-6
        h-16 mx-(--gutter)
        border-b border-strong
        bg-bg
        before:absolute before:inset-y-0 before:-left-(--gutter) before:-right-(--gutter) before:-z-10 before:bg-bg before:content-['']
        font-medium tracking-tight text-strong
      "
    >
      <Link
        href="/"
        aria-label={`${SITE.name} Desenvolvedor Full Stack, início`}
        className="flex shrink-0 items-center gap-3 min-[400px]:gap-4 text-strong"
      >
        <LogoMark className="h-6 min-[400px]:h-7 w-auto" />
        <span aria-hidden="true" className="h-7 w-px bg-strong/40 max-[399px]:hidden max-[1023px]:min-[768px]:hidden" />
        <span className="flex flex-col max-[1023px]:min-[768px]:hidden" aria-hidden="true">
          <span className="whitespace-nowrap text-[0.9375rem] min-[400px]:text-[1.0625rem] leading-none tracking-[-0.02em] uppercase">
            <span className="font-light">Vinicius</span> <span className="font-bold">Arruda</span>
          </span>
          <span className="mt-1.5 hidden min-[1100px]:block whitespace-nowrap text-[0.625rem] font-medium uppercase leading-none tracking-[0.38em] text-body">
            Desenvolvedor Full Stack
          </span>
        </span>
      </Link>

      <nav
        className="hidden md:flex flex-1 justify-around max-w-160"
        aria-label="Navegação principal"
      >
        <HeaderNav
          items={[{ label: "Início", href: "/" }, ...NAV_LINKS].map((link) => ({
            label: link.href === "/#sobre" ? "Sobre mim" : link.label,
            href: link.href,
          }))}
        />
      </nav>

      <a
        href={SITE.whatsapp.url}
        target="_blank"
        rel="noopener"
        aria-label={SITE.whatsapp.label}
        className="
          inline-flex items-center gap-2 h-10 px-4.5 rounded-full
          bg-(--color-highlight) text-strong text-[0.8125rem] font-semibold tracking-[0.01em] whitespace-nowrap
          transition-[transform,background-color] duration-300 ease-out-expo
          hover:bg-[color-mix(in_srgb,var(--color-highlight),black_14%)] active:scale-[0.97]
          max-[560px]:w-10 max-[560px]:px-0 max-[560px]:justify-center
        "
      >
        <WhatsAppIcon className="size-4.25 shrink-0" />
        <span className="max-[560px]:sr-only">{SITE.whatsapp.label}</span>
      </a>
    </header>
  );
}
