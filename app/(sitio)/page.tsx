"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import AgendarHora from "@/components/AgendarHora";
import { TEXTO_AGENDA } from "@/lib/agenda";
import Reveal from "@/components/anim/Reveal";
import AntesDespues from "@/components/AntesDespues";
import ResenasGoogle from "@/components/ResenasGoogle";
import Tilt from "@/components/anim/Tilt";
import { GOOGLE_MAPS_URL, FOTO_INICIO, FOTO_INICIO_ENCUADRE } from "@/lib/site";
import { SERVICIOS } from "@/lib/servicios";

/** Check rojo de las garantias del hero */
const Check = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D0021B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 mt-[3px] sm:mt-1">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/** Estrella llena, para la calificacion de Google */
const Estrella = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#D0021B" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
  </svg>
);

const garantias = [
  "Cotización sin costo",
  "Respondemos en menos de 8 horas",
  "Trabajamos con todas las aseguradoras del mercado",
];

const razones = [
  { n: "01", t: "Horno de pintura profesional", d: "Contamos con horno de secado propio. La pintura se cura a temperatura controlada, logrando un acabado de fábrica más resistente, brillante y duradero.", destacado: true },
  { n: "02", t: "Materiales de primer nivel", d: "Trabajamos con pinturas PPG y Glasurit, bajo los mismos estándares de calidad que utilizan los fabricantes europeos." },
  { n: "03", t: "Tecnología especializada", d: "Cabina presurizada, escáner ADAS y laboratorio computarizado de igualación de color para un resultado preciso." },
  { n: "04", t: "Más de 20 años de experiencia", d: "Más de dos décadas de experiencia en la reparación de vehículos, desde modelos de uso diario hasta piezas de colección." },
  { n: "05", t: "Gestión con aseguradoras", d: "Coordinamos presupuestos y peritajes directamente con su compañía de seguros, acompañándolo durante todo el proceso." },
  { n: "06", t: "Facilidades de pago", d: "Aceptamos débito, crédito, transferencia y efectivo, con la opción de pagar en cuotas con tarjeta de crédito.", destacado: true },
];

/** Ancho de la foto del inicio: media pantalla desde lg, pantalla completa antes */
const TAMANOS_FOTO_INICIO = "(min-width: 1024px) 50vw, 100vw";

const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};
/** El titulo es el elemento principal: visible desde el primer pintado (sin
 *  opacidad 0), para que no quede en blanco mientras carga el JavaScript. */
const heroTitulo = {
  hidden: { y: 18 },
  show: { y: 0, transition: { duration: 0.85, ease: [0.21, 0.65, 0.36, 1] as const } },
};
const heroItem = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.21, 0.65, 0.36, 1] as const } },
};

export default function Inicio() {
  return (
    <>
      {/* HERO: dos columnas, segun el mockup del cliente */}
      {/* Celular: fondo claro y la foto aparte, debajo. Tablet: la foto va de fondo (oscurecida)
          detras del texto. Desde lg vuelven las dos columnas. */}
      <section className="relative grid grid-cols-1 lg:grid-cols-2 lg:min-h-[min(100vh,900px)]" style={{ paddingTop: 76 }}>
        {/* Texto */}
        <div className="relative z-10 flex items-center px-5 sm:px-10 lg:px-12 py-10 sm:py-16 lg:py-20 sm:min-h-[calc(100svh-76px)] lg:min-h-0 bg-[#F1EFEA] sm:bg-transparent lg:bg-[#F1EFEA]">
          <motion.div variants={heroStagger} initial="hidden" animate="show" className="max-w-[600px] flex flex-col sm:block">
            <motion.p variants={heroItem} className="font-display text-[12px] sm:text-[13px] font-bold tracking-[2.5px] uppercase mb-4 lg:mb-5 text-[#D0021B] sm:text-[#FF3347] lg:text-[#D0021B]">
              Taller automotriz · San Miguel
            </motion.p>
            {/* Tres lineas fijas; la mas larga ("Especialistas en") mide ~6,8 veces el
                tamaño de letra, y los clamps (ancho de columna / 8,6) le dejan margen. */}
            <motion.h1
              variants={heroTitulo}
              className="font-titular uppercase mb-4 sm:mb-6 text-[#16181D] sm:text-white lg:text-[#16181D] text-[length:clamp(32px,calc(11.4vw_-_4px),64px)] lg:text-[length:clamp(44px,calc(5.8vw_-_11.5px),68px)]"
              style={{ fontWeight: 800, lineHeight: 0.98 }}
            >
              Especialistas en<br />desabolladura<br />y pintura
            </motion.h1>
            <motion.p variants={heroItem} className="text-[15px] sm:text-[17px] mb-6 sm:mb-8 text-[#4B5058] sm:text-white/85 lg:text-[#4B5058]" style={{ lineHeight: 1.6 }}>
              Más de 20 años de experiencia en reparación de carrocería, pintura al horno y recuperación de vehículos siniestrados.
            </motion.p>
            {/* Entre 1024 y 1279 px la columna no da para los dos botones lado a lado */}
            <motion.div variants={heroItem} className="order-1 sm:order-none flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contacto#cotizar"
                  className="flex items-center justify-center font-display font-semibold text-[15px] px-7 py-4 rounded-lg"
                  style={{ background: "#D0021B", color: "#fff", border: "2px solid #D0021B" }}
                >
                  Cotizar mi reparación
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#trabajos-realizados"
                  className="flex items-center justify-center font-display font-semibold text-[15px] px-7 py-4 rounded-lg transition-colors border-2 border-[#16181D] text-[#16181D] hover:bg-[#16181D] hover:text-white sm:border-white sm:text-white sm:hover:bg-white sm:hover:text-[#16181D] lg:border-[#16181D] lg:text-[#16181D] lg:hover:bg-[#16181D] lg:hover:text-white"
                >
                  Ver trabajos realizados
                </Link>
              </motion.div>
            </motion.div>
            {/* Garantias: una bajo otra en celular, en fila con wrap desde sm */}
            {/* En celular las garantias van debajo del hero, sobre fondo blanco */}
            <motion.ul variants={heroItem} className="hidden sm:flex list-none mt-5 sm:mt-6 flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 text-[14px] sm:text-[16px] leading-snug text-white lg:text-[#16181D]">
              {garantias.map((g) => (
                <li key={g} className="flex items-start gap-2">
                  {Check}
                  <span>{g}</span>
                </li>
              ))}
            </motion.ul>
            {/* Prueba social: calificacion de Google y vehiculos reparados */}
            <motion.div variants={heroItem} className="mb-6 sm:mb-0 sm:mt-7 sm:pt-6 sm:border-t flex flex-row flex-wrap items-center lg:flex-col lg:items-start xl:flex-row xl:items-center gap-x-3 sm:gap-x-6 gap-y-2 sm:gap-y-3 border-white/25 lg:border-[#E0DDD6]">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 sm:gap-2.5 group whitespace-nowrap sm:whitespace-normal"
              >
                <span className="flex items-center gap-0.5 [&>svg]:w-[11px] [&>svg]:h-[11px] sm:[&>svg]:w-[14px] sm:[&>svg]:h-[14px]">
                  {Estrella}{Estrella}{Estrella}{Estrella}{Estrella}
                </span>
                <span className="text-[12px] sm:text-[15px] group-hover:underline text-[#4B5058] sm:text-white/80 lg:text-[#4B5058]">
                  <span className="font-display font-bold text-[15px] sm:text-[20px] mr-1 text-[#16181D] sm:text-white lg:text-[#16181D]">4,7</span>
                  <span className="sm:hidden">en Google</span>
                  <span className="hidden sm:inline">en Google Maps</span>
                  <span className="sr-only"> (de 5 estrellas; abre Google Maps)</span>
                </span>
              </a>
              {/* Separador solo cuando van en fila (mismos cortes que los botones) */}
              <span className="block max-[359px]:hidden lg:hidden xl:block w-px h-5 sm:h-6 bg-[#D5D2CC] sm:bg-white/30 lg:bg-[#D5D2CC]" aria-hidden="true" />
              <p className="text-[12px] sm:text-[15px] whitespace-nowrap sm:whitespace-normal text-[#4B5058] sm:text-white/80 lg:text-[#4B5058]">
                <span className="font-display font-bold text-[15px] sm:text-[20px] mr-1 text-[#16181D] sm:text-white lg:text-[#16181D]">1.000+</span>
                vehículos reparados
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Foto */}
        <div className="hidden sm:block absolute inset-0 top-[76px] lg:relative lg:inset-auto lg:top-auto overflow-hidden" style={{ background: "#16181D" }}>
          {/* next/image entrega la foto en AVIF/WebP y del tamaño justo. Mismo
              `sizes` que la foto del celular, asi el navegador baja un solo archivo. */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
          >
            <Image
              src={FOTO_INICIO}
              alt="Autos en reparación dentro del taller Santiago Garage"
              fill
              sizes={TAMANOS_FOTO_INICIO}
              fetchPriority="high"
              loading="eager"
              className="object-cover"
              style={{ objectPosition: FOTO_INICIO_ENCUADRE }}
            />
          </motion.div>
          {/* Oscurecido para que el texto blanco se lea (solo tablet; en celular la foto va aparte, abajo) */}
          <div className="absolute inset-0 lg:hidden" style={{ background: "linear-gradient(180deg, rgba(14,15,18,0.72) 0%, rgba(14,15,18,0.62) 45%, rgba(14,15,18,0.82) 100%)" }} aria-hidden="true" />
        </div>
      </section>

      {/* Celular: la foto del taller completa, debajo del hero (sin texto encima) */}
      <div className="sm:hidden" style={{ background: "#16181D" }}>
        <div className="relative w-full aspect-[4/3]">
          <Image
            src={FOTO_INICIO}
            alt="Autos en reparación dentro del taller Santiago Garage"
            fill
            sizes={TAMANOS_FOTO_INICIO}
            preload
            className="object-cover"
          />
        </div>
      </div>

      {/* Celular: garantias debajo del hero, sobre fondo blanco */}
      <ul className="sm:hidden list-none px-5 py-6 flex flex-col gap-2.5 text-[15px] leading-snug" style={{ background: "#fff", color: "#16181D", borderBottom: "1px solid #E8E6E1" }}>
        {garantias.map((g) => (
          <li key={g} className="flex items-start gap-2">
            {Check}
            <span>{g}</span>
          </li>
        ))}
      </ul>

      {/* SERVICIOS: los mismos de la página de servicios, sin fotos */}
      <section className="px-5 sm:px-10 pt-10 pb-16 sm:py-20" aria-label="Servicios del taller">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="font-display text-[12px] sm:text-[13px] font-bold tracking-[2.5px] uppercase mb-3" style={{ color: "#D0021B" }}>
                Lo que hacemos
              </p>
              <h2 className="font-display font-bold uppercase" style={{ fontSize: "clamp(32px,4vw,52px)", lineHeight: 1.1, letterSpacing: "-1.5px" }}>
                Nuestros <span style={{ color: "#D0021B" }}>servicios</span>
              </h2>
            </div>
          </Reveal>

          {/* En celular: 2 columnas, solo numero y nombre (la descripcion queda desde sm) */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {SERVICIOS.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.1} y={40}>
                <Link
                  href={`/servicios#${s.slug}`}
                  className="flex flex-col h-full p-4 sm:p-7 rounded-xl sm:rounded-2xl transition-colors hover:border-[#16181D]"
                  style={{ background: "#fff", border: "1px solid #E8E6E1" }}
                >
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-display font-bold text-[13px] sm:text-[15px]" style={{ color: "#D0021B" }}>{s.n}</span>
                    <span className="hidden sm:inline font-display text-[10px] sm:text-[11px] font-semibold tracking-[1px] uppercase" style={{ color: "#9CA3AF" }}>
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[15px] leading-snug sm:leading-normal sm:text-[20px] sm:mb-2" style={{ letterSpacing: "-0.5px", color: "#16181D" }}>
                    {s.name}
                  </h3>
                  <p className="hidden sm:block text-[15px] leading-relaxed line-clamp-2" style={{ color: "#6B7280" }}>{s.resumen}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="flex justify-center mt-10">
              <Link
                href="/servicios"
                className="font-display font-semibold text-[15px] px-7 py-4 rounded-full"
                style={{ border: "1px solid #D5D2CC", color: "#16181D" }}
              >
                Ver el detalle de cada servicio
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section className="px-5 sm:px-10 py-16 sm:py-20" style={{ background: "#F1EFEA" }}>
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="mb-14 text-center">
              <h2 className="font-display font-bold uppercase" style={{ fontSize: "clamp(32px,4vw,52px)", lineHeight: 1.1, letterSpacing: "-1.5px" }}>
                Por qué <span style={{ color: "#D0021B" }}>elegirnos</span>
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {razones.map((r, i) => (
              <Reveal key={r.n} delay={(i % 2) * 0.12} y={50}>
                <Tilt className="h-full">
                  <div className="p-4 sm:p-9 rounded-xl sm:rounded-2xl h-full" style={{ background: r.destacado ? "#16181D" : "#fff", border: r.destacado ? "1px solid #16181D" : "1px solid #E8E6E1", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
                    <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap">
                      <span className="font-display font-bold text-[13px] sm:text-[15px]" style={{ color: "#D0021B" }}>{r.n}</span>
                      {r.destacado && (
                        <span className="font-display text-[9px] sm:text-[11px] font-semibold tracking-[1px] uppercase px-2 sm:px-3 py-0.5 sm:py-1 rounded-full" style={{ background: "#D0021B", color: "#fff" }}>
                          Diferencial
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-semibold text-[16px] sm:text-[21px] mb-2 sm:mb-3" style={{ letterSpacing: "-0.5px", color: r.destacado ? "#fff" : "#16181D" }}>{r.t}</h3>
                    <p className="text-[12.5px] sm:text-[15px] leading-relaxed" style={{ color: r.destacado ? "rgba(255,255,255,0.65)" : "#6B7280" }}>{r.d}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRABAJOS REALIZADOS: antes y despues (id="trabajos-realizados"), despues de "Por qué elegirnos" */}
      <AntesDespues />

      {/* RESEÑAS DE GOOGLE: solo aparece si hay datos reales de Google */}
      <ResenasGoogle />

      {/* AGENDA: en el lugar del antiguo "Escríbenos" */}
      <section id="agendar" className="px-5 sm:px-10 py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-[1000px] mx-auto">
          <Reveal>
            <div className="text-center mb-10 sm:mb-12">
              <p className="font-display text-[13px] font-medium tracking-[3px] uppercase mb-4" style={{ color: "#D0021B" }}>
                Agenda en línea
              </p>
              <h2 className="font-display font-bold uppercase mb-4" style={{ fontSize: "clamp(32px,4vw,52px)", lineHeight: 1.1, letterSpacing: "-1.5px" }}>
                Agenda tu evaluación
              </h2>
              <p className="text-[16px] font-light max-w-[560px] mx-auto" style={{ color: "#6B7280", lineHeight: 1.7 }}>
                {TEXTO_AGENDA}
              </p>
            </div>
          </Reveal>
          <AgendarHora />
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 sm:px-10 py-16 sm:py-24">
        <Reveal y={60}>
          <div className="max-w-[1200px] mx-auto rounded-3xl px-7 sm:px-14 py-12 sm:py-16 flex flex-col items-center text-center gap-7 sm:gap-9 relative overflow-hidden" style={{ background: "#16181D" }}>
            {/* Glow decorativo */}
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(208,2,27,0.25), transparent 70%)" }} />
            <div>
              <p className="font-display text-[13px] font-medium tracking-[3px] uppercase mb-4" style={{ color: "#D0021B" }}>
                ¿Tienes un siniestro o quieres un presupuesto?
              </p>
              <h2 className="font-display font-bold uppercase" style={{ fontSize: "clamp(30px,3.5vw,46px)", lineHeight: 1.15, letterSpacing: "-1px", color: "#fff" }}>
                Cotización <span style={{ color: "#D0021B" }}>gratis</span>
              </h2>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="shrink-0 relative z-10">
              <Link href="/contacto" className="font-display font-semibold text-[15px] px-8 py-4 rounded-full inline-block" style={{ background: "#fff", color: "#16181D" }}>
                Solicitar cotización
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
