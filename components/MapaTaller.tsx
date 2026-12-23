"use client";
/**
 * Mapa propio del taller (pagina Contacto): MapLibre GL JS con el estilo
 * gratuito de OpenFreeMap, sin clave de API. Los colores del mapa se pintan
 * con los de la marca y el marcador es un circulo con el logo del taller que
 * cae con rebote y abre una tarjeta con direccion y horario.
 * La atribucion de OpenFreeMap / OpenStreetMap queda siempre visible (lo exige la licencia).
 */
import { useEffect, useRef, useState } from "react";
import type { Map as MapaML, StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { DIRECCION, GOOGLE_MAPS_URL, HORARIO_VISIBLE, METRO_CERCANO } from "@/lib/site";

/** Ureta Cox 1038, San Miguel [longitud, latitud], segun OpenStreetMap */
export const UBICACION_TALLER: [number, number] = [-70.65128, -33.49792];
/** Estacion Lo Vial, Linea 2 (Gran Avenida), segun OpenStreetMap */
const UBICACION_METRO: [number, number] = [-70.65302, -33.49683];

const ESTILO_URL = "https://tiles.openfreemap.org/styles/positron";

// Paleta de la marca
const C = {
  fondo: "#F4F2EE",
  agua: "#D3DADF",
  verde: "#E3E6DC",
  edificio: "#E9E6E0",
  calle: "#FFFFFF",
  borde: "#E1DDD5",
  principal: "#F2C9CE",
  bordePrincipal: "#E3A3AB",
  texto: "#16181D",
  textoSuave: "#6B7280",
};

const tiene = (id: string, ...p: string[]) => p.some((x) => id.includes(x));

/** Recolorea el estilo Positron con los colores de la marca. */
function pintarEstilo(estilo: StyleSpecification): StyleSpecification {
  const layers = estilo.layers.map((capa) => {
    const l = { ...capa, paint: { ...("paint" in capa ? capa.paint : {}) } } as typeof capa & { paint: Record<string, unknown> };
    const id = l.id.toLowerCase();
    const sl = ("source-layer" in l ? (l["source-layer"] as string) : "") || "";
    if (l.type === "background") l.paint["background-color"] = C.fondo;
    else if (l.type === "fill") {
      if (sl === "water" || tiene(id, "water")) l.paint["fill-color"] = C.agua;
      else if (sl === "park" || tiene(id, "park", "wood", "grass", "landcover", "forest")) l.paint["fill-color"] = C.verde;
      else if (sl === "building" || tiene(id, "building")) l.paint["fill-color"] = C.edificio;
    } else if (l.type === "line") {
      if (sl === "waterway" || tiene(id, "water")) l.paint["line-color"] = C.agua;
      else if (sl === "transportation" && !tiene(id, "railway")) {
        const mayor = tiene(id, "motorway", "trunk", "primary", "major");
        const borde = tiene(id, "casing", "outline");
        l.paint["line-color"] = mayor ? (borde ? C.bordePrincipal : C.principal) : borde ? C.borde : C.calle;
      }
    } else if (l.type === "symbol") {
      l.paint["text-color"] = tiene(id, "water") ? "#7C8A95" : tiene(id, "road", "highway", "street") ? C.textoSuave : C.texto;
      l.paint["text-halo-color"] = C.fondo;
      l.paint["text-halo-width"] = 1.4;
    }
    return l;
  });
  return { ...estilo, layers } as StyleSpecification;
}

function tarjetaHTML() {
  const e = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `
    <div class="sg-tarjeta">
      <p class="sg-tarjeta-etq">Santiago Garage</p>
      <p class="sg-tarjeta-tit">Desabolladura y pintura</p>
      <p class="sg-tarjeta-dato"><span>Dirección</span>${e(DIRECCION)}</p>
      <p class="sg-tarjeta-dato"><span>Horario</span>${e(HORARIO_VISIBLE)}</p>
      <p class="sg-tarjeta-dato"><span>Metro</span>${e(METRO_CERCANO)}</p>
      <a class="sg-tarjeta-btn" href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
    </div>`;
}

export default function MapaTaller() {
  const caja = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    let mapa: MapaML | null = null;
    let cancelado = false;

    async function crear() {
      try {
        const [maplibregl, res] = await Promise.all([
          import("maplibre-gl"),
          fetch(ESTILO_URL),
        ]);
        if (!res.ok) throw new Error("estilo");
        const estilo = pintarEstilo(await res.json());
        if (cancelado || !el) return;

        const m = new maplibregl.Map({
          container: el,
          style: estilo,
          // Centrado entre el taller y el metro, para que se vean los dos
          center: [(UBICACION_TALLER[0] + UBICACION_METRO[0]) / 2, (UBICACION_TALLER[1] + UBICACION_METRO[1]) / 2],
          zoom: 15.5,
          attributionControl: false,
          cooperativeGestures: true,
          locale: {
            "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + rueda del mouse para acercar el mapa",
            "CooperativeGesturesHandler.MacHelpText": "Use ⌘ + rueda del mouse para acercar el mapa",
            "CooperativeGesturesHandler.MobileHelpText": "Use dos dedos para mover el mapa",
            "NavigationControl.ZoomIn": "Acercar",
            "NavigationControl.ZoomOut": "Alejar",
            "NavigationControl.ResetBearing": "Orientar al norte",
          },
        });
        mapa = m;
        m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
        // Atribucion siempre visible, abajo a la izquierda (a la derecha la tapa el boton de WhatsApp)
        m.addControl(new maplibregl.AttributionControl({ compact: false }), "bottom-left");
        m.on("error", () => {});

        // Marcador: circulo con el logo del taller
        const marcador = document.createElement("button");
        marcador.type = "button";
        marcador.className = "sg-marcador";
        marcador.setAttribute("aria-label", "Santiago Garage: ver dirección y horario");
        marcador.innerHTML = `<span class="sg-marcador-cuerpo"><span class="sg-marcador-foto"></span><span class="sg-marcador-punta"></span></span>`;

        const popup = new maplibregl.Popup({ offset: [0, -96], closeButton: true, maxWidth: "280px", className: "sg-popup" })
          .setHTML(tarjetaHTML());

        // Metro Lo Vial
        const metro = document.createElement("div");
        metro.className = "sg-metro";
        metro.setAttribute("role", "img");
        metro.setAttribute("aria-label", "Metro Lo Vial, Línea 2");
        metro.innerHTML = `<span class="sg-metro-m">M</span><span class="sg-metro-txt">Lo Vial <b>L2</b></span>`;
        new maplibregl.Marker({ element: metro, anchor: "left", offset: [-13, 0] })
          .setLngLat(UBICACION_METRO)
          .addTo(m);

        // MapLibre no mueve el mapa para que la tarjeta quepa: al abrirla se centra el taller,
        // un poco mas abajo, para que la tarjeta quede entera arriba del marcador (en celular se cortaba)
        popup.on("open", () => m.easeTo({ center: UBICACION_TALLER, offset: [0, 170], duration: 500 }));

        new maplibregl.Marker({ element: marcador, anchor: "bottom" })
          .setLngLat(UBICACION_TALLER)
          .setPopup(popup)
          .addTo(m);
      } catch {
        if (!cancelado) setError(true);
      }
    }

    // Se carga recien cuando el mapa se acerca a la pantalla (no pesa en la carga inicial)
    const obs = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((x) => x.isIntersecting)) {
          obs.disconnect();
          crear();
        }
      },
      { rootMargin: "300px" },
    );
    obs.observe(el);

    return () => {
      cancelado = true;
      obs.disconnect();
      mapa?.remove();
    };
  }, []);

  return (
    <div className="relative w-full h-full" style={{ minHeight: 560, background: C.fondo }}>
      <div ref={caja} style={{ position: "absolute", inset: 0 }} aria-label="Mapa: Santiago Garage, Ureta Cox 1038, San Miguel" />
      {/* Direccion arriba a la izquierda: abre Google Maps */}
      {!error && (
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3 left-3 z-10 flex items-center gap-2 max-w-[calc(100%-70px)] pl-3 pr-4 py-2.5 rounded-full font-display font-semibold text-[13px] leading-tight transition-colors hover:bg-[#D0021B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D0021B]"
          style={{ background: "#16181D", color: "#fff", boxShadow: "0 6px 18px rgba(22,24,29,.25)" }}
          aria-label={`${DIRECCION}: abrir en Google Maps`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
          </svg>
          <span>Ureta Cox 1038, San Miguel</span>
        </a>
      )}
      {error && (
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6"
        >
          <span className="font-display font-semibold text-[18px]">{DIRECCION}</span>
          <span className="font-display font-semibold text-[13px] px-5 py-3 rounded-full" style={{ background: "#16181D", color: "#fff" }}>
            Abrir en Maps
          </span>
        </a>
      )}
    </div>
  );
}
