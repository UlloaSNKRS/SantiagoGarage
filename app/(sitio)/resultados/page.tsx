import type { Metadata } from "next";
import { compartir } from "@/lib/compartir";
import AntesDespues from "@/components/AntesDespues";

export const metadata: Metadata = {
  title: "Resultados",
  description:
    "Antes y después de trabajos reales de desabolladura y pintura en Santiago Garage, San Miguel, Santiago.",
  alternates: { canonical: "/resultados" },
  ...compartir("/resultados", "Resultados: antes y después | Santiago Garage", "Trabajos reales de desabolladura y pintura en nuestro taller de San Miguel, Santiago."),
};

/** Todos los trabajos realizados en una sola pagina */
export default function Resultados() {
  return <AntesDespues completa />;
}
