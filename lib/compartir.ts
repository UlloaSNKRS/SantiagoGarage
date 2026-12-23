import type { Metadata } from "next";

/**
 * Vista previa al compartir un enlace del sitio (WhatsApp, Facebook, X, etc.).
 * Next reemplaza entero el openGraph de la pagina padre cuando una pagina
 * define el suyo, por eso cada pagina usa esta funcion: asi siempre van la
 * imagen, el tipo y la tarjeta grande de X.
 * La imagen mide 1200x630 y pesa menos de 300 KB (lo que pide WhatsApp).
 * Si se cambia la imagen, cambiar tambien el nombre del archivo: WhatsApp
 * guarda la vista previa vieja de cada enlace.
 */
export const IMAGEN_COMPARTIR = {
  url: "/og-santiago-garage.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Santiago Garage: desabolladura y pintura automotriz en Ureta Cox 1038, San Miguel",
};

export function compartir(ruta: string, titulo: string, descripcion: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "es_CL",
      siteName: "Santiago Garage",
      url: ruta,
      title: titulo,
      description: descripcion,
      images: [IMAGEN_COMPARTIR],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: [IMAGEN_COMPARTIR.url],
    },
  };
}
