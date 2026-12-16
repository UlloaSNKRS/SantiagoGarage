"use client";

import { useEffect } from "react";
import { aWhatsAppWeb, esComputador } from "@/lib/enlaceWhatsApp";

/**
 * En el computador, cualquier enlace a wa.me del sitio se abre en WhatsApp Web
 * (en una pestana nueva). En celular y tablet no hace nada.
 */
export default function WhatsAppEscritorio() {
  useEffect(() => {
    if (!esComputador()) return;
    const alHacerClic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='https://wa.me/']") as HTMLAnchorElement | null;
      if (!a) return;
      e.preventDefault();
      window.open(aWhatsAppWeb(a.href), "_blank", "noopener,noreferrer");
    };
    document.addEventListener("click", alHacerClic);
    return () => document.removeEventListener("click", alHacerClic);
  }, []);
  return null;
}
