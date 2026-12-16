"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/anim/Reveal";
import type { DatosResenas, Resena } from "@/lib/resenas";

/** Logo oficial "G" de Google (colores de marca) */
function LogoGoogle({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Google" role="img">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Estrellas({ n, size = 15 }: { n: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${n} de 5 estrellas`} role="img">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= n ? "#D0021B" : "#E0DDD6"} aria-hidden="true">
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

function Avatar({ r }: { r: Resena }) {
  const [fallo, setFallo] = useState(false);
  if (r.foto && !fallo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={r.foto}
        alt=""
        width={44}
        height={44}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFallo(true)}
        className="w-11 h-11 rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <span className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center font-display font-bold text-[17px]" style={{ background: "#16181D", color: "#fff" }} aria-hidden="true">
      {r.autor.charAt(0).toUpperCase()}
    </span>
  );
}

function Tarjeta({ r }: { r: Resena }) {
  return (
    <article className="h-full flex flex-col p-6 sm:p-7 rounded-2xl" style={{ background: "#fff", border: "1px solid #E8E6E1", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
      <header className="flex items-center gap-3 mb-4">
        <Avatar r={r} />
        <div className="min-w-0 flex-1">
          {r.urlAutor ? (
            <a href={r.urlAutor} target="_blank" rel="noopener noreferrer" className="block font-display font-semibold text-[15px] truncate hover:underline" style={{ color: "#16181D" }}>
              {r.autor}
            </a>
          ) : (
            <p className="font-display font-semibold text-[15px] truncate" style={{ color: "#16181D" }}>{r.autor}</p>
          )}
          <p className="text-[13px] first-letter:uppercase" style={{ color: "#9CA3AF" }}>{r.fecha}</p>
        </div>
        <LogoGoogle size={18} />
      </header>
      <Estrellas n={r.estrellas} />
      <p className="mt-3 text-[15px] leading-relaxed line-clamp-6" style={{ color: "#4B5058" }}>
        {r.texto}
      </p>
    </article>
  );
}

function Flecha({ dir, onClick, disabled }: { dir: "izq" | "der"; onClick: () => void; disabled: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "izq" ? "Reseñas anteriores" : "Reseñas siguientes"}
      className="w-11 h-11 rounded-full flex items-center justify-center transition-colors text-[#16181D] enabled:hover:bg-[#16181D] enabled:hover:text-white disabled:opacity-30"
      style={{ border: "1px solid #D5D2CC" }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dir === "izq" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
      </svg>
    </button>
  );
}

/**
 * "Lo que dicen nuestros clientes": reseñas reales de Google Maps (via /api/resenas).
 * Carrusel deslizable: 1 tarjeta en celular, 2 en tablet y 3 en escritorio.
 * Si no hay datos de Google la seccion no aparece.
 */
export default function ResenasGoogle() {
  const [datos, setDatos] = useState<DatosResenas | null>(null);
  const pista = useRef<HTMLDivElement>(null);
  const [borde, setBorde] = useState({ inicio: true, fin: false });

  useEffect(() => {
    let vivo = true;
    fetch("/api/resenas")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (vivo && d?.ok && Array.isArray(d.resenas) && d.resenas.length > 0) setDatos(d);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, []);

  function revisarBordes() {
    const el = pista.current;
    if (!el) return;
    setBorde({ inicio: el.scrollLeft <= 4, fin: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }
  useEffect(() => {
    revisarBordes();
    window.addEventListener("resize", revisarBordes);
    return () => window.removeEventListener("resize", revisarBordes);
  }, [datos]);

  function mover(sentido: 1 | -1) {
    const el = pista.current;
    if (!el) return;
    const tarjeta = el.firstElementChild as HTMLElement | null;
    const paso = tarjeta ? tarjeta.offsetWidth + 20 : el.clientWidth;
    el.scrollBy({ left: sentido * paso, behavior: "smooth" });
  }

  if (!datos) return null;
  const calificacion = datos.calificacion.toLocaleString("es-CL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section className="px-5 sm:px-10 py-16 sm:py-20" aria-labelledby="titulo-resenas">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-display text-[12px] sm:text-[13px] font-bold tracking-[2.5px] uppercase mb-3" style={{ color: "#D0021B" }}>
                Reseñas de Google
              </p>
              <h2 id="titulo-resenas" className="font-display font-bold uppercase" style={{ fontSize: "clamp(32px,4vw,52px)", lineHeight: 1.1, letterSpacing: "-1.5px" }}>
                Lo que dicen nuestros <span style={{ color: "#D0021B" }}>clientes</span>
              </h2>
            </div>
            {/* Valoracion general real del perfil */}
            <div className="flex items-center gap-4 shrink-0">
              <LogoGoogle size={36} />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-[28px] leading-none" style={{ color: "#16181D" }}>{calificacion}</span>
                  <Estrellas n={Math.round(datos.calificacion)} size={17} />
                </div>
                {datos.total > 0 && (
                  <p className="text-[13px] mt-1" style={{ color: "#6B7280" }}>
                    Basado en {datos.total.toLocaleString("es-CL")} reseñas
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <div
          ref={pista}
          onScroll={revisarBordes}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Reseñas de clientes"
        >
          {datos.resenas.map((r, i) => (
            <div key={i} className="snap-start shrink-0 w-full md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
              <Tarjeta r={r} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-5">
          {datos.url ? (
            <a
              href={datos.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 font-display font-semibold text-[15px] px-7 py-3.5 rounded-full transition-colors hover:bg-[#16181D] hover:text-white"
              style={{ border: "2px solid #16181D", color: "#16181D" }}
            >
              <LogoGoogle size={18} />
              Ver todas las reseñas en Google
            </a>
          ) : (
            <span />
          )}
          {datos.resenas.length > 1 && (
            <div className="flex items-center gap-3">
              <Flecha dir="izq" onClick={() => mover(-1)} disabled={borde.inicio} />
              <Flecha dir="der" onClick={() => mover(1)} disabled={borde.fin} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
