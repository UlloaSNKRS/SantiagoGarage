import type { Metadata } from "next";
import AntesDespues from "@/components/AntesDespues";

export const metadata: Metadata = {
  title: "Resultados",
  description:
    "Antes y después de trabajos reales de desabolladura y pintura en Santiago Garage, San Miguel, Santiago.",
  alternates: { canonical: "/resultados" },
};

/** Todos los trabajos realizados en una sola pagina */
export default function Resultados() {
  return <AntesDespues completa />;
}
