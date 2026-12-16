"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TELEFONO_VISIBLE, TEL_URL } from "@/lib/site";

// "Resultados" lleva a los antes y despues del inicio. "Cotizar" va despues de
// Contacto y lleva al formulario de cotizacion, al final de Contacto.
const links = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/#trabajos-realizados", label: "Resultados" },
  { href: "/contacto", label: "Contacto" },
  { href: "/contacto#cotizar", label: "Cotizar" },
];

function IconoTelefono() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  /**
   * En /contacto, "Cotizar" se marca cuando el formulario (#cotizar) ya llego
   * a la mitad de la pantalla o la pagina llego al final; si no, se marca
   * "Contacto". Mientras corre el scroll suave que lleva al formulario no se
   * recalcula, para que la marca no salte de vuelta a "Contacto".
   */
  const [enCotizar, setEnCotizar] = useState(false);
  /** En el inicio, "Resultados" se marca mientras esa seccion cruza la mitad de la pantalla. */
  const [enResultados, setEnResultados] = useState(false);
  const bloqueo = useRef<{ activo: boolean; reloj?: ReturnType<typeof setTimeout> }>({ activo: false });
  /** Congela la marca 1,2 s, lo que dura el scroll suave hasta el formulario. */
  function bloquear() {
    const b = bloqueo.current;
    b.activo = true;
    clearTimeout(b.reloj);
    b.reloj = setTimeout(() => (b.activo = false), 1200);
  }
  useEffect(() => {
    // Solo /contacto e inicio tienen marca por seccion (estaActivo mira la ruta primero)
    if (pathname !== "/contacto" && pathname !== "/") return;
    function revisar() {
      if (bloqueo.current.activo) return;
      const mitad = window.innerHeight / 2;
      if (pathname === "/") {
        const sec = document.getElementById("trabajos-realizados");
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        setEnResultados(r.top <= mitad && r.bottom > mitad);
        return;
      }
      const form = document.getElementById("cotizar");
      if (!form) return;
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setEnCotizar(alFinal || form.getBoundingClientRect().top <= mitad);
    }
    // Estado inicial en el primer cuadro (no dentro del efecto mismo)
    const inicial = requestAnimationFrame(() => {
      if (pathname === "/contacto" && location.hash === "#cotizar") {
        setEnCotizar(true);
        bloquear();
      } else if (pathname === "/" && location.hash === "#trabajos-realizados") {
        setEnResultados(true);
        bloquear();
      } else {
        revisar();
      }
    });
    let pendiente = 0;
    function alMover() {
      cancelAnimationFrame(pendiente);
      pendiente = requestAnimationFrame(revisar);
    }
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    return () => {
      cancelAnimationFrame(inicial);
      cancelAnimationFrame(pendiente);
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
    };
  }, [pathname]);

  function estaActivo(href: string) {
    if (pathname === "/contacto") {
      if (href === "/contacto#cotizar") return enCotizar;
      if (href === "/contacto") return !enCotizar;
    }
    if (pathname === "/") {
      if (href === "/#trabajos-realizados") return enResultados;
      if (href === "/") return !enResultados;
    }
    return pathname === href;
  }

  /**
   * Un link con ancla (#cotizar) a la pagina en que ya se esta: si la
   * direccion ya tenia ese ancla el navegador no se mueve, y el boton parece
   * no funcionar. Aca se baja hasta el destino siempre.
   */
  function irAlAncla(e: React.MouseEvent, href: string) {
    const [ruta, ancla] = href.split("#");
    if (ruta === "/contacto") {
      setEnCotizar(ancla === "cotizar");
      bloquear();
    }
    if (ruta === "/" && pathname === "/") {
      setEnResultados(ancla === "trabajos-realizados");
      bloquear();
    }
    if (!ancla || ruta !== pathname) return; // otra pagina: Next navega y baja solo
    const destino = document.getElementById(ancla);
    if (!destino) return;
    e.preventDefault();
    destino.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
  }
  const [open, setOpen] = useState(false);


  return (
    <nav
      style={{ background: "rgba(250,250,248,0.94)", backdropFilter: "blur(12px)", borderBottom: "1px solid #E8E6E1" }}
      className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-10 h-[76px]"
      aria-label="Navegación principal"
    >
      {/* Escritorio: logo | links al centro | telefono y agendar (columnas laterales iguales) */}
      <div className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] h-full max-w-[1280px] mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 justify-self-start touch-manipulation" onClick={() => setOpen(false)} aria-label="Santiago Garage, inicio">
          <Image src="/logo-nav.png" alt="Santiago Garage" width={172} height={52} className="object-contain h-[46px] max-[359px]:h-[38px] w-auto" priority />
        </Link>

        {/* Escritorio: links centrados */}
        <ul className="hidden lg:flex items-center gap-7 list-none">
          {links.map((l) => {
            const activo = estaActivo(l.href);
            return (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={(e) => irAlAncla(e, l.href)}
                  className="font-display text-[14px] font-medium transition-colors duration-200 pb-1"
                  style={{ color: activo ? "#16181D" : "#6B7280", borderBottom: activo ? "2px solid #D0021B" : "2px solid transparent" }}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Escritorio: telefono (desde xl, para que el centro no se corra) y agendar */}
        <div className="hidden lg:flex items-center justify-self-end gap-6">
          <a href={TEL_URL} className="hidden xl:flex items-center gap-2 font-display font-semibold text-[14px] text-[#16181D] hover:text-[#D0021B] transition-colors">
            <IconoTelefono />
            {TELEFONO_VISIBLE}
          </a>

          <Link
            href="/agendar"
            className="font-display font-semibold text-[14px] px-6 py-3 rounded-lg transition-opacity hover:opacity-90"
            style={{ background: "#D0021B", color: "#fff" }}
          >
            Agendar hora
          </Link>
        </div>

        {/* Movil y tablet: boton Cotizar (siempre visible) y hamburguesa */}
        <div className="lg:hidden flex items-center gap-3">
          <Link
            href="/contacto#cotizar"
            onClick={(e) => {
              setOpen(false);
              irAlAncla(e, "/contacto#cotizar");
            }}
            className="font-display font-semibold text-[14px] px-4 py-2.5 rounded-lg"
            style={{ background: "#D0021B", color: "#fff" }}
          >
            Cotizar
          </Link>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-[5px]"
          >
            <span className="block w-6 h-[2px] transition-transform duration-300" style={{ background: "#16181D", transform: open ? "translateY(7px) rotate(45deg)" : "none" }} />
            <span className="block w-6 h-[2px] transition-opacity duration-200" style={{ background: "#16181D", opacity: open ? 0 : 1 }} />
            <span className="block w-6 h-[2px] transition-transform duration-300" style={{ background: "#16181D", transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </div>

      {/* Menu desplegable */}
      <div
        className="lg:hidden absolute left-0 right-0 top-[76px] overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? 480 : 0, background: "rgba(250,250,248,0.99)", borderBottom: open ? "1px solid #E8E6E1" : "none" }}
      >
        <ul className="flex flex-col list-none px-6 py-4 gap-1">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                onClick={(e) => {
                  setOpen(false);
                  irAlAncla(e, l.href);
                }}
                className="font-display text-[17px] font-medium block py-3"
                style={{ color: estaActivo(l.href) ? "#D0021B" : "#16181D" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-3 mt-1 border-t border-[#E8E6E1]">
            <a href={TEL_URL} className="flex items-center gap-2 font-display font-semibold text-[16px] py-3 text-[#16181D]">
              <IconoTelefono />
              {TELEFONO_VISIBLE}
            </a>
          </li>
          <li className="pt-1">
            <Link
              href="/agendar"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center font-display font-semibold text-[15px] px-6 py-3.5 rounded-lg"
              style={{ background: "#D0021B", color: "#fff" }}
            >
              Agendar hora
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
