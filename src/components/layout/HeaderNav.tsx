"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Item = { label: string; href: string };

// Seções na ordem em que aparecem na página. O item do menu da seção atual ganha o sublinhado laranja.
// O Processo fica dentro de "Serviços" (continua ativo até o rodapé, que é o "Contato").
const ORDER = ["topo", "projetos", "sobre", "servicos", "contato"];
const idOf = (href: string) => (href === "/" ? "topo" : (href.split("#")[1] ?? ""));

export function HeaderNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && document.getElementById("contato")) {
        current = "contato";
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      {items.map((link) => {
        const current = active === idOf(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "location" : undefined}
            className={`
              relative py-1
              after:absolute after:inset-x-0 after:bottom-0
              after:h-0.5 after:origin-left
              after:transition-transform after:duration-400 after:ease-out-expo
              hover:after:scale-x-100
              ${current ? "after:scale-x-100 after:bg-(--color-highlight)" : "after:scale-x-0 after:bg-strong"}
            `}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
