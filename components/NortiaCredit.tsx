/**
 * Credito del desarrollador (Nortia Digital) para el pie de pagina.
 * Reutilizable en otros sitios: variante "clara" para footers claros y
 * "oscura" para footers oscuros. Toda la tarjeta es un unico enlace.
 */

type Variante = "clara" | "oscura";

const COLORES: Record<Variante, Record<string, string>> = {
  clara: {
    "--nc-fondo": "#F8FAFC",
    "--nc-borde": "#E2E8F0",
    "--nc-borde-hover": "#38BDF8",
    "--nc-texto": "#16181D",
    "--nc-suave": "#64748B",
    "--nc-acento": "#0369A1",
    "--nc-foco": "#0369A1",
  },
  oscura: {
    "--nc-fondo": "#1F2328",
    "--nc-borde": "rgba(255,255,255,0.12)",
    "--nc-borde-hover": "#7DD3FC",
    "--nc-texto": "#FFFFFF",
    "--nc-suave": "#A1A9B4",
    "--nc-acento": "#7DD3FC",
    "--nc-foco": "#7DD3FC",
  },
};

export default function NortiaCredit({
  variante = "clara",
  className = "",
}: {
  variante?: Variante;
  className?: string;
}) {
  return (
    <a
      href="https://nortiadigital.cl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Diseño y desarrollo por Nortia Digital. ¿Quieres una web para tu negocio? (abre en una pestaña nueva)"
      style={COLORES[variante] as React.CSSProperties}
      className={`group mx-auto flex w-full max-w-[560px] flex-col items-start gap-3 rounded-[14px] border p-5 text-left
        bg-[var(--nc-fondo)] border-[var(--nc-borde)]
        transition-[border-color,box-shadow] duration-200 ease-out
        hover:border-[var(--nc-borde-hover)] hover:shadow-[0_0_0_1px_var(--nc-borde-hover)]
        focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--nc-foco)]
        motion-reduce:transition-none
        min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between min-[480px]:gap-6 ${className}`}
    >
      <span className="flex min-w-0 flex-col">
        <span className="text-[12.5px] leading-tight text-[var(--nc-suave)]">Diseño y desarrollo por</span>
        <span className="mt-1 text-[19px] font-semibold leading-tight tracking-[-0.01em] text-[var(--nc-texto)]">
          Nortia Digital
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--nc-acento)]">
        ¿Quieres una web para tu negocio?
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        >
          ↗
        </span>
      </span>
    </a>
  );
}
