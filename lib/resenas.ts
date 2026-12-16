/**
 * Reseñas reales del perfil de Google Maps del taller, desde Google Places API (New).
 * Necesita GOOGLE_PLACES_API_KEY en Vercel. GOOGLE_PLACE_ID es opcional: si falta, el
 * local se busca por nombre y direccion (y solo se acepta si la direccion es la del taller).
 * Sin clave (o si Google falla) devuelve null y la seccion de reseñas no se muestra:
 * nunca hay datos inventados.
 * Google entrega como maximo 5 reseñas ("mas relevantes").
 */

export type Resena = {
  autor: string;
  /** Perfil del autor en Google (atribucion que exige Google) */
  urlAutor: string | null;
  foto: string | null;
  estrellas: number;
  /** "marzo de 2026" */
  fecha: string;
  texto: string;
};

export type DatosResenas = {
  calificacion: number;
  total: number;
  /** Donde se ven todas las reseñas en Google Maps */
  url: string | null;
  resenas: Resena[];
};

/** Cada cuanto se vuelven a pedir a Google (12 horas) */
export const REVALIDAR_RESENAS = 43200;

const CAMPOS = "rating,userRatingCount,googleMapsUri,googleMapsLinks,reviews";

type ReviewGoogle = {
  rating?: number;
  publishTime?: string;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

function soloHttps(url: string | undefined): string | null {
  return url && url.startsWith("https://") ? url : null;
}

function fechaLegible(r: ReviewGoogle): string {
  if (r.publishTime) {
    const d = new Date(r.publishTime);
    if (!Number.isNaN(d.getTime())) {
      return new Intl.DateTimeFormat("es-CL", { month: "long", year: "numeric", timeZone: "America/Santiago" }).format(d);
    }
  }
  return r.relativePublishTimeDescription ?? "";
}

/** Busqueda del local en Google cuando no hay GOOGLE_PLACE_ID. */
const BUSQUEDA = "Santiago Garage Desabolladura y Pintura, Ureta Cox 1038, San Miguel";

async function buscarLugar(clave: string): Promise<string | null> {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": clave,
      "X-Goog-FieldMask": "places.id,places.formattedAddress",
    },
    body: JSON.stringify({ textQuery: BUSQUEDA, languageCode: "es", regionCode: "CL" }),
    next: { revalidate: REVALIDAR_RESENAS },
  });
  if (!res.ok) {
    console.error("Reseñas de Google: busqueda del local, respuesta", res.status);
    return null;
  }
  const d = await res.json();
  const lugar = ((d.places ?? []) as { id?: string; formattedAddress?: string }[]).find((p) =>
    /ureta\s*cox\s*1038/i.test(p.formattedAddress ?? "")
  );
  if (!lugar?.id) console.error("Reseñas de Google: no se encontro el local en Ureta Cox 1038");
  return lugar?.id ?? null;
}

export async function obtenerResenas(): Promise<DatosResenas | null> {
  const clave = process.env.GOOGLE_PLACES_API_KEY;
  if (!clave) return null;

  try {
    const lugar = process.env.GOOGLE_PLACE_ID || (await buscarLugar(clave));
    if (!lugar) return null;
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(lugar)}?languageCode=es&regionCode=CL`,
      {
        headers: { "X-Goog-Api-Key": clave, "X-Goog-FieldMask": CAMPOS },
        next: { revalidate: REVALIDAR_RESENAS },
      }
    );
    if (!res.ok) {
      console.error("Reseñas de Google: respuesta", res.status);
      return null;
    }
    const d = await res.json();
    const resenas: Resena[] = ((d.reviews ?? []) as ReviewGoogle[])
      .map((r) => ({
        autor: r.authorAttribution?.displayName?.trim() || "Cliente de Google",
        urlAutor: soloHttps(r.authorAttribution?.uri),
        foto: soloHttps(r.authorAttribution?.photoUri),
        estrellas: Math.max(0, Math.min(5, Math.round(r.rating ?? 0))),
        fecha: fechaLegible(r),
        texto: (r.text?.text ?? r.originalText?.text ?? "").trim(),
      }))
      .filter((r) => r.texto && r.estrellas > 0);

    if (typeof d.rating !== "number" || resenas.length === 0) return null;
    return {
      calificacion: d.rating,
      total: typeof d.userRatingCount === "number" ? d.userRatingCount : 0,
      url: soloHttps(d.googleMapsLinks?.reviewsUri) ?? soloHttps(d.googleMapsUri),
      resenas,
    };
  } catch (e) {
    console.error("Reseñas de Google: error", e);
    return null;
  }
}
