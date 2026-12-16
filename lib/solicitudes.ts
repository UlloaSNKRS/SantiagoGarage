import "server-only";
import { supabase } from "@/lib/supabase";
import { limpiarTexto, esTelefonoValido, esEmailValido } from "@/lib/sanitize";

export type EstadoSolicitud = "nueva" | "cotizada" | "descartada";

export type Solicitud = {
  id: string;
  creada: string;
  nombre: string;
  telefono: string;
  email: string | null;
  vehiculo: string | null;
  mensaje: string;
  estado: EstadoSolicitud;
  atendida: string | null;
};

export type NuevaSolicitud = Pick<Solicitud, "nombre" | "telefono" | "email" | "vehiculo" | "mensaje">;

/**
 * Valida y limpia lo que llega del formulario publico. Mismas reglas que el
 * formulario en el navegador, pero aqui manda: el navegador se puede saltar.
 */
export function validarSolicitud(
  entrada: unknown
): { ok: true; datos: NuevaSolicitud } | { ok: false; error: string } {
  const e = (entrada && typeof entrada === "object" ? entrada : {}) as Record<string, unknown>;
  const txt = (v: unknown, max: number) => limpiarTexto(typeof v === "string" ? v : "", max);

  const nombre = txt(e.nombre, 80);
  const telefono = txt(e.telefono, 20);
  const email = txt(e.email, 120);
  const vehiculo = txt(e.auto, 60);
  const mensaje = txt(e.mensaje, 600);

  if (!nombre || !telefono || !mensaje) return { ok: false, error: "Faltan datos obligatorios." };
  if (!esTelefonoValido(telefono)) return { ok: false, error: "El teléfono no es válido." };
  if (email && !esEmailValido(email)) return { ok: false, error: "El email no es válido." };

  return { ok: true, datos: { nombre, telefono, email: email || null, vehiculo: vehiculo || null, mensaje } };
}

export async function crearSolicitud(datos: NuevaSolicitud): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const { error } = await sb.from("solicitudes").insert(datos);
  if (error) console.error("[solicitudes] no se pudo guardar:", error.message);
  return !error;
}
