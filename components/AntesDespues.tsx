"use client";
import { useState } from "react";
import Reveal from "@/components/anim/Reveal";
import { TRABAJOS, type Trabajo } from "@/lib/antesDespues";

/** Cuantos trabajos se ven antes de tocar "Ver más" */
/** Cuantos se ven antes de "Ver más": 2 en celular (1 columna) y 4 desde md */
const VISIBLES = 4;
const VISIBLES_CELULAR = 2;

function Foto({ src, alt, etiqueta }: { src: string; alt: string; etiqueta: string }) {
  return (
    <div className="relative h-full overflow-hidden">
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <span
        className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 font-display text-[11px] sm:text-[12px] font-semibold uppercase tracking-[1.5px] px-3 py-1 rounded-full"
        style={etiqueta === "Antes" ? { background: "rgba(22,24,29,0.78)", color: "#fff" } : { background: "#D0021B", color: "#fff" }}
      >
        {etiqueta}
      </span>
    </div>
  );
}

function Tarjeta({ t }: { t: Trabajo }) {
  return (
    <figure className="m-0">
      <div
        className="grid grid-cols-2 gap-[3px] overflow-hidden rounded-[44px] sm:rounded-[64px] h-[260px] sm:h-[320px] lg:h-[340px]"
        style={{ background: "#F1EFEA", border: "2px solid #16181D" }}
      >
        <Foto src={t.antes} alt={`${t.auto} antes de la reparación`} etiqueta="Antes" />
        <Foto src={t.despues} alt={`${t.auto} después de la reparación`} etiqueta="Después" />
      </div>
      <figcaption className="px-4 sm:px-6 pt-4">
        <p className="font-display font-semibold text-[16px] sm:text-[17px]" style={{ color: "#16181D" }}>{t.auto}</p>
        <p className="text-[14px] sm:text-[15px] mt-1 leading-relaxed" style={{ color: "#4B5058" }}>{t.descripcion}</p>
      </figcaption>
    </figure>
  );
}

/** Seccion "Resultados": antes y despues de trabajos reales, 4 y luego "Ver más" */
export default function AntesDespues() {
  const [todos, setTodos] = useState(false);
  if (TRABAJOS.length === 0) return null;
  const lista = todos ? TRABAJOS : TRABAJOS.slice(0, VISIBLES);

  return (
    <section id="trabajos-realizados" className="px-5 sm:px-10 py-16 sm:py-24 scroll-mt-20" style={{ background: "#FAFAF8" }}>
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <p className="font-display text-[13px] font-medium tracking-[3px] uppercase mb-3" style={{ color: "#D0021B" }}>
              Trabajos realizados
            </p>
            <h2 className="font-titular uppercase" style={{ fontWeight: 800, fontSize: "clamp(34px,5vw,60px)", lineHeight: 1, color: "#16181D" }}>
              Resultados
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-10 sm:gap-y-14">
          {lista.map((t, i) => (
            <div key={t.antes} className={!todos && i >= VISIBLES_CELULAR ? "hidden md:block" : undefined}>
              <Tarjeta t={t} />
            </div>
          ))}
        </div>

        {TRABAJOS.length > VISIBLES && (
          <div className="flex justify-end mt-10 sm:mt-12">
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
    </section>
  );
}
