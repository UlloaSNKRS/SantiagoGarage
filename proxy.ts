import { NextRequest, NextResponse } from "next/server";
import { permitir, ipDesde } from "@/lib/rate-limit";

const MAX_POR_MINUTO = Number(process.env.RATE_LIMIT_MAX ?? 120);

// ——— CORS: solo el propio sitio (y la URL pública en producción) ———
function origenesPermitidos(req: NextRequest): Set<string> {
  const permitidos = new Set<string>([req.nextUrl.origin]);
  const sitio = process.env.NEXT_PUBLIC_SITE_URL;
  if (sitio) permitidos.add(sitio.replace(/\/$/, ""));
  return permitidos;
}

export default async function proxy(req: NextRequest) {
  const ip = ipDesde(req.headers);

  // Límite general por IP
  if (!permitir(`global:${ip}`, MAX_POR_MINUTO, 60_000)) {
    return new NextResponse("Demasiadas solicitudes. Intenta de nuevo en un minuto.", {
      status: 429,
      headers: { "Retry-After": "60", "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  // Los formularios públicos escriben en la base: límite mucho más estricto
  // contra spam. La agenda comparte el contador con el contacto: quien llena
  // la agenda de horas falsas es el mismo que manda solicitudes falsas.
  const ruta = req.nextUrl.pathname;
  if ((ruta === "/api/solicitudes" || ruta === "/api/agenda") && req.method === "POST") {
    if (!permitir(`solicitud:${ip}`, 5, 10 * 60_000)) {
      return NextResponse.json(
        { ok: false, error: "Demasiadas solicitudes seguidas. Intenta en unos minutos." },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }
  }

  const permitidos = origenesPermitidos(req);
  const origin = req.headers.get("origin");

  // Preflight CORS: responde solo a orígenes permitidos
  if (req.method === "OPTIONS" && origin) {
    if (!permitidos.has(origin)) return new NextResponse(null, { status: 403 });
    return new NextResponse(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
        Vary: "Origin",
      },
    });
  }

  // Bloquea métodos de escritura desde orígenes ajenos (anti-CSRF)
  if (origin && !permitidos.has(origin) && req.method !== "GET" && req.method !== "HEAD") {
    return new NextResponse("Origen no permitido", { status: 403 });
  }

  const res = NextResponse.next();
  res.headers.set("X-RateLimit-Limit", String(MAX_POR_MINUTO));

  if (origin && permitidos.has(origin)) {
    res.headers.set("Access-Control-Allow-Origin", origin);
    res.headers.set("Vary", "Origin");
  }
  return res;
}

export const config = {
  // Excluye estáticos: no tiene sentido limitarlos y ensuciarían el conteo
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|txt|xml)$).*)"],
};
