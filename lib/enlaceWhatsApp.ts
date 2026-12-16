/**
 * En el computador, los enlaces wa.me a veces se quedan en la pagina de WhatsApp
 * sin abrir el chat (sobre todo si no esta instalada la app de escritorio).
 * Ahi conviene ir directo a WhatsApp Web. En celular y tablet se deja wa.me,
 * que abre la app.
 */
export function esComputador(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return false;
  // iPad con iPadOS se presenta como Mac, pero tiene pantalla tactil
  if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return false;
  return true;
}

/** Convierte https://wa.me/NUMERO?text=... en el enlace de WhatsApp Web. */
export function aWhatsAppWeb(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname !== "wa.me") return url;
    const numero = u.pathname.replace(/\D/g, "");
    const web = new URL("https://web.whatsapp.com/send");
    if (numero) web.searchParams.set("phone", numero);
    const texto = u.searchParams.get("text");
    if (texto) web.searchParams.set("text", texto);
    return web.toString();
  } catch {
    return url;
  }
}

/** Enlace de WhatsApp adecuado para el dispositivo actual. */
export function enlaceWhatsApp(url: string): string {
  return esComputador() ? aWhatsAppWeb(url) : url;
}
