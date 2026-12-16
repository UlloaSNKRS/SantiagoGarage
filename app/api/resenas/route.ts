import { NextResponse } from "next/server";
import { obtenerResenas } from "@/lib/resenas";

// Se regenera cada 12 horas (mismo valor que REVALIDAR_RESENAS; Next exige un literal aca)
export const revalidate = 43200;

export async function GET() {
  const datos = await obtenerResenas();
  return NextResponse.json(datos ? { ok: true, ...datos } : { ok: false });
}
