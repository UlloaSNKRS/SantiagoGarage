"use client";
import { useRef, useState, useCallback } from "react";
import Reveal from "@/components/anim/Reveal";
import { TRABAJOS, type Trabajo } from "@/lib/antesDespues";

/** Comparador deslizable de una foto antes / despues */
function Comparador({ t }: { t: Trabajo }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) updateFromClientX(e.clientX);
  };
  const onPointerUp = () => { dragging.current = false; };

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden select-none cursor-ew-resize w-full aspect-[4/3]"
      style={{ touchAction: "pan-y", background: "#D9D2C3" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* DESPUÉS — capa base */}
      <img src={t.despues} alt={`${t.auto}, después`} className="absolute inset-0 w-full h-full object-cover" draggable={false} loading="lazy" />
      {/* ANTES — capa superior recortada con clip-path (siempre alineada) */}
      <img
        src={t.antes}
        alt={`${t.auto}, antes`}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false}
        loading="lazy"
      />

      <span className="absolute top-3 left-3 font-display font-semibold text-[11px] tracking-[1px] uppercase px-3 py-1.5 rounded-full pointer-events-none" style={{ background: "rgba(22,24,29,0.85)", color: "#fff", opacity: pos > 20 ? 1 : 0, transition: "opacity .3s" }}>
        Antes
      </span>
      <span className="absolute top-3 right-3 font-display font-semibold text-[11px] tracking-[1px] uppercase px-3 py-1.5 rounded-full pointer-events-none" style={{ background: "#D0021B", color: "#fff", opacity: pos < 80 ? 1 : 0, transition: "opacity .3s" }}>
        Después
      </span>

      {/* Línea + manilla */}
      <div className="absolute top-0 bottom-0 pointer-events-none" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
        <div className="w-[3px] h-full mx-auto" style={{ background: "#fff", boxShadow: "0 0 12px rgba(0,0,0,0.4)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "#fff", boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }}>
          <svg width="18" height="13" viewBox="0 0 24 14" fill="none" stroke="#16181D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 1L1 7l6 6M17 1l6 6-6 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/** Seccion "Antes y después": una tarjeta por auto, con foto y descripcion */
export default function AntesDespues() {
  if (TRABAJOS.length === 0) return null;
  // Con uno o dos trabajos, las tarjetas no quedan estiradas a todo el ancho
  const columnas = TRABAJOS.length === 1 ? "max-w-[640px] mx-auto" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="trabajos-realizados" className="px-5 sm:px-10 py-16 sm:py-20 scroll-mt-20" style={{ background: "#F1EFEA" }}>
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <p className="font-display text-[12px] sm:text-[13px] font-bold tracking-[2.5px] uppercase mb-3" style={{ color: "#D0021B" }}>
              Trabajos realizados
            </p>
            <h2 className="font-display font-bold uppercase" style={{ fontSize: "clamp(32px,4vw,52px)", lineHeight: 1.1, letterSpacing: "-1.5px" }}>
              Antes y <span style={{ color: "#D0021B" }}>después</span>
            </h2>
            <p className="text-[15px] mt-4" style={{ color: "#6B7280" }}>
              Desliza sobre cada foto para comparar.
            </p>
          </div>
        </Reveal>

        <div className={`grid grid-cols-1 gap-5 sm:gap-6 ${columnas}`}>
          {TRABAJOS.map((t, i) => (
            <Reveal key={t.antes} delay={(i % 3) * 0.1} y={40}>
              <article className="h-full rounded-xl sm:rounded-2xl overflow-hidden" style={{ background: "#fff", border: "1px solid #E8E6E1" }}>
                <Comparador t={t} />
                <div className="p-5 sm:p-6">
                  {t.servicio && (
                    <p className="font-display text-[10px] sm:text-[11px] font-semibold tracking-[1px] uppercase mb-1.5" style={{ color: "#9CA3AF" }}>
                      {t.servicio}
                    </p>
                  )}
                  <h3 className="font-display font-semibold text-[18px] sm:text-[20px] mb-1.5" style={{ letterSpacing: "-0.5px", color: "#16181D" }}>
                    {t.auto}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] leading-relaxed" style={{ color: "#6B7280" }}>{t.descripcion}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
