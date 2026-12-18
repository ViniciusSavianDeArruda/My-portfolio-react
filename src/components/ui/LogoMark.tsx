// Símbolo do logo: dois "V" empilhados, um na cor do texto e outro laranja.
// O mesmo desenho está em src/app/icon.svg (favicon). Para mudar um, mude o outro.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 76" fill="none" aria-hidden="true" className={className} style={{ overflow: "visible" }}>
      <polyline
        points="8,6 42,50 76,6"
        stroke="currentColor"
        strokeWidth="15"
        strokeLinejoin="miter"
        strokeMiterlimit="8"
      />
      <polyline
        points="8,28 42,68 76,28"
        stroke="var(--color-highlight)"
        strokeWidth="15"
        strokeLinejoin="miter"
        strokeMiterlimit="8"
      />
    </svg>
  );
}
