import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { variable } from "@/lib/variables";

/**
 * Envio de correos (avisos de la agenda), desde el buzon del propio taller
 * (cotizaciones.santiago@santiagogarage.cl, en el hosting antiguo).
 *
 * Se manda por el mismo servidor que ya recibe el correo del dominio, que es
 * el que el SPF autoriza: asi no hay que tocar los registros DNS del correo,
 * que si se rompen dejan al taller sin mail.
 */

export function correoConfigurado(): boolean {
  return Boolean(variable("SMTP_HOST") && variable("SMTP_USER") && variable("SMTP_PASSWORD"));
}

export function transporte() {
  const puerto = Number(variable("SMTP_PORT") || 465);
  return nodemailer.createTransport({
    host: variable("SMTP_HOST"),
    port: puerto,
    secure: puerto === 465, // 465 va cifrado de entrada; 587 empieza en claro y sube a TLS
    auth: { user: variable("SMTP_USER"), pass: variable("SMTP_PASSWORD") },
  });
}

/**
 * El logo viaja dentro del correo (adjunto en linea), no como enlace: los
 * correos que cargan imagenes de afuera quedan con el hueco gris hasta que el
 * cliente aprieta "mostrar imagenes".
 */
export async function logoAdjunto() {
  try {
    const archivo = await readFile(path.join(process.cwd(), "public", "logo-nav.png"));
    return { filename: "santiago-garage.png", content: archivo, cid: "logo-taller", contentType: "image/png" };
  } catch {
    return null; // sin logo el correo sale igual, solo sin la imagen
  }
}
