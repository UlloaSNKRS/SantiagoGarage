/**
 * Credito del desarrollador (Nortia Digital) para el pie de pagina.
 * Reutilizable en otros sitios: variante "oscura" (fondo grafito) y "clara".
 * Solo el nombre «Nortia Digital» es enlace.
 */

type Variante = "clara" | "oscura";

const COLORES: Record<Variante, Record<string, string>> = {
  oscura: {
    "--nc-fondo": "#1F2328",
    "--nc-borde": "rgba(255,255,255,0.12)",
    "--nc-suave": "#A1A9B4",
    "--nc-nombre": "#FFFFFF",
    "--nc-acento": "#7DD3FC",
  },
  clara: {
    "--nc-fondo": "#F8FAFC",
    "--nc-borde": "#E2E8F0",
    "--nc-suave": "#64748B",
    "--nc-nombre": "#16181D",
    "--nc-acento": "#0369A1",
  },
};

export default function NortiaCredit({
  variante = "oscura",
  className = "",
}: {
  variante?: Variante;
  className?: string;
}) {
  return (
    <div
      style={COLORES[variante] as React.CSSProperties}
      className={`mx-auto flex w-fit max-w-full items-center gap-3.5 rounded-[14px] border px-4 py-4 text-left
        bg-[var(--nc-fondo)] border-[var(--nc-borde)] min-[400px]:gap-6 min-[400px]:px-5 sm:gap-8 ${className}`}
    >
      <span className="min-w-0 text-[12.5px] font-normal leading-snug text-[var(--nc-suave)]">
        Diseñado y desarrollado por
      </span>
      <a
        href="https://nortiadigital.cl"
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 whitespace-nowrap rounded-[4px] text-[clamp(20px,6.4vw,24px)] font-bold leading-none tracking-[-0.01em]
          text-[var(--nc-nombre)] underline decoration-transparent decoration-1 underline-offset-[5px]
          transition-colors duration-200 ease-out
          hover:text-[var(--nc-acento)] hover:decoration-[var(--nc-acento)]
          focus-visible:text-[var(--nc-acento)] focus-visible:decoration-[var(--nc-acento)]
          focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nc-acento)]
          motion-reduce:transition-none"
      >
        Nortia Digital
      </a>
    </div>
  );
}
