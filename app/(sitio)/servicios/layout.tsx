import type { Metadata } from "next";
import { compartir } from "@/lib/compartir";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Desabolladura de precisión, pintura al horno (PPG y Glasurit), reparación de plásticos, pulido, diagnóstico digital y gestión de siniestros en San Miguel, Santiago.",
  alternates: { canonical: "/servicios" },
  ...compartir("/servicios", "Servicios | Santiago Garage", "Desabolladura, pintura al horno, plásticos, pulido y gestión de siniestros en San Miguel, Santiago."),
};

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
