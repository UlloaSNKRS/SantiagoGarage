"use client";
import { useCallback, useEffect, useState } from "react";
import Reveal from "@/components/anim/Reveal";
import { TRABAJOS, type Trabajo } from "@/lib/antesDespues";

/** Cuantos se ven antes de "Ver más": 2 en celular (1 columna) y 4 desde md */
const VISIBLES = 4;
const VISIBLES_CELULAR = 2;

type Lado = "antes" | "despues";

/** Solo en celular (bajo sm) las fotos se amplian al tocarlas */
const esCelular = () => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches;

function Foto({ src, alt, etiqueta, onTocar }: { src: string; alt: string; etiqueta: string; onTocar: () => void }) {
  return (
    <div
      className="relative h-full overflow-hidden cursor-zoom-in sm:cursor-auto"
      onClick={() => esCelular() && onTocar()}
    >
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <span
        className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 font-display text-[11px] sm:text-[12px] font-semibold uppercase tracking-[1.5px] px-3 py-1 rounded-full"
        style={etiqueta === "Antes" ? { background: "rgba(22,24,29,0.78)", color: "#fff" } : { background: "#D0021B", color: "#fff" }}
      >
        {etiqueta}
      </span>
      {/* Indica en celular que se puede ampliar */}
      <span className="sm:hidden absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(22,24,29,0.55)", color: "#fff" }} aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
      </span>
    </div>
  );
}

function Tarjeta({ t, onAmpliar }: { t: Trabajo; onAmpliar: (lado: Lado) => void }) {
  return (
    <figure className="m-0">
      <div
        className="grid grid-cols-2 gap-[3px] overflow-hidden rounded-[16px] sm:rounded-[64px] aspect-[1.23] sm:aspect-auto sm:h-[320px] lg:h-[340px]"
        style={{ background: "#F1EFEA", border: "2px solid #16181D" }}
      >
        <Foto src={t.antes} alt={`${t.auto} antes de la reparación`} etiqueta="Antes" onTocar={() => onAmpliar("antes")} />
        <Foto src={t.despues} alt={`${t.auto} después de la reparación`} etiqueta="Después" onTocar={() => onAmpliar("despues")} />
      </div>
      <figcaption className="px-4 sm:px-6 pt-4">
        <p className="font-display font-bold text-[16px] sm:text-[17px] leading-snug" style={{ color: "#16181D" }}>{t.auto}</p>
        <p className="text-[14px] sm:text-[15px] mt-1.5 leading-relaxed break-words" style={{ color: "#3A3F47" }}>{t.descripcion}</p>
      </figcaption>
    </figure>
  );
}

/** Foto ampliada (celular): pantalla completa con Antes / Después y cerrar */
function Ampliada({ t, lado, onLado, onCerrar }: { t: Trabajo; lado: Lado; onLado: (l: Lado) => void; onCerrar: () => void }) {
  useEffect(() => {
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", tecla);
    };
  }, [onCerrar]);

  return (
    <div className="fixed inset-0 z-[60] flex flex-col" style={{ background: "rgba(10,11,13,0.96)" }} role="dialog" aria-modal="true" aria-label={`${t.auto}, foto ampliada`} onClick={onCerrar}>
      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3" style={{ paddingTop: "max(16px, env(safe-area-inset-top))" }}>
        <p className="font-display font-bold text-[16px] text-white truncate">{t.auto}</p>
        <button type="button" onClick={onCerrar} aria-label="Cerrar" className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.12)", color: "#fff" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </div>
      <div className="flex-1 min-h-0 px-4 flex items-center justify-center">
        <img
          src={lado === "antes" ? t.antes : t.despues}
          alt={`${t.auto} ${lado === "antes" ? "antes" : "después"} de la reparación`}
          className="max-w-full max-h-full object-contain rounded-[16px]"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      <div className="flex justify-center gap-2 px-4 pt-4" style={{ paddingBottom: "max(20px, env(safe-area-inset-bottom))" }} onClick={(e) => e.stopPropagation()}>
        {(["antes", "despues"] as const).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => onLado(l)}
            aria-pressed={lado === l}
            className="font-display font-semibold text-[14px] uppercase tracking-[1.5px] px-6 py-3 rounded-full"
            style={lado === l ? { background: l === "antes" ? "#fff" : "#D0021B", color: l === "antes" ? "#16181D" : "#fff" } : { background: "rgba(255,255,255,0.12)", color: "#fff" }}
          >
            {l === "antes" ? "Antes" : "Después"}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Seccion "Resultados": antes y despues de trabajos reales.
 * En el inicio muestra 4 y luego "Ver más"; con `completa` (pagina /resultados)
 * muestra todos de una vez, sin boton.
 */
export default function AntesDespues({ completa = false }: { completa?: boolean }) {
  const [verMas, setTodos] = useState(false);
  const todos = completa || verMas;
  const [ampliada, setAmpliada] = useState<{ t: Trabajo; lado: Lado } | null>(null);
  // Estable entre renders para que el efecto de Ampliada no se reinicie
  const cerrar = useCallback(() => setAmpliada(null), []);
  if (TRABAJOS.length === 0) return null;
  const lista = todos ? TRABAJOS : TRABAJOS.slice(0, VISIBLES);

  return (
    <section
      id="trabajos-realizados"
      className={completa ? "px-5 sm:px-10 pb-16 sm:pb-24" : "px-5 sm:px-10 pt-16 pb-10 sm:py-24 scroll-mt-20"}
      style={completa ? { background: "#FAFAF8", paddingTop: 132 } : { background: "#FAFAF8" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <p className="font-display text-[13px] font-medium tracking-[3px] uppercase mb-3" style={{ color: "#D0021B" }}>
              Trabajos realizados
            </p>
            {completa ? (
              <h1 className="font-titular uppercase" style={{ fontWeight: 800, fontSize: "clamp(34px,5vw,60px)", lineHeight: 1, color: "#16181D" }}>
                Resultados
              </h1>
            ) : (
              <h2 className="font-titular uppercase" style={{ fontWeight: 800, fontSize: "clamp(34px,5vw,60px)", lineHeight: 1, color: "#16181D" }}>
                Resultados
              </h2>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-10 sm:gap-y-14">
          {lista.map((t, i) => (
            <div key={t.antes} className={!todos && i >= VISIBLES_CELULAR ? "hidden md:block" : undefined}>
              <Tarjeta t={t} onAmpliar={(lado) => setAmpliada({ t, lado })} />
            </div>
          ))}
        </div>

        {!completa && TRABAJOS.length > VISIBLES && (
          <div className="flex justify-center sm:justify-end mt-10 sm:mt-12">
            <button
              type="button"
              onClick={() => setTodos((v) => !v)}
              className="font-display font-semibold text-[15px] sm:text-[16px] px-7 py-3.5 rounded-full transition-colors hover:bg-[#16181D] hover:text-white"
              style={{ border: "2px solid #16181D", color: "#16181D" }}
              aria-expanded={todos}
            >
              {todos ? "Ver menos" : (
                <>
                  <span className="md:hidden">Ver más ({TRABAJOS.length - VISIBLES_CELULAR})</span>
                  <span className="hidden md:inline">Ver más ({TRABAJOS.length - VISIBLES})</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
      {ampliada && (
        <Ampliada
          t={ampliada.t}
          lado={ampliada.lado}
          onLado={(lado) => setAmpliada({ t: ampliada.t, lado })}
          onCerrar={cerrar}
        />
      )}
    </section>
  );
}
