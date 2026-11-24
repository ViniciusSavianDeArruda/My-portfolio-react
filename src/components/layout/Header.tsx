import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Header() {
  return (
    <header
      className="
        sticky top-0 z-20
        flex items-center justify-between gap-6
        h-16 mx-(--gutter)
        border-b border-strong
        bg-bg/86 backdrop-blur-[10px]
        font-medium tracking-tight text-strong
      "
    >
      <Link href="/" className="font-semibold">
        © {SITE.name}
      </Link>

      <nav
        className="hidden md:flex flex-1 justify-around max-w-160"
        aria-label="Navegação principal"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="
              relative py-1
              after:absolute after:inset-x-0 after:bottom-0
              after:h-px after:bg-strong
              after:scale-x-0 after:origin-left
              after:transition-transform after:duration-400 after:ease-out-expo
              hover:after:scale-x-100
            "
          >
            {link.href === "/#sobre" ? "Sobre mim" : link.label}
          </Link>
        ))}
      </nav>

      <a
        href={SITE.whatsapp.url}
        target="_blank"
        rel="noopener"
        aria-label={SITE.whatsapp.label}
        className="
          inline-flex items-center gap-2 h-10 px-4.5 rounded-full
          bg-strong text-bg text-[0.8125rem] font-semibold tracking-[0.01em] whitespace-nowrap
          transition-[transform,background-color] duration-300 ease-out-expo
          hover:bg-body active:scale-[0.97]
          max-[560px]:w-10 max-[560px]:px-0 max-[560px]:justify-center
        "
      >
        <WhatsAppIcon className="size-4.25 shrink-0" />
        <span className="max-[560px]:sr-only">{SITE.whatsapp.label}</span>
      </a>
    </header>
  );
}
