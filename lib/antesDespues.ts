/**
 * Trabajos de la seccion "Resultados" del inicio (antes y despues).
 *
 * Para agregar uno:
 *  1. Subir las dos fotos a public/trabajos/ (nombre-antes.jpg y nombre-despues.jpg).
 *  2. Agregar una entrada aca abajo. Se muestran en este orden: los primeros
 *     4 siempre y el resto al tocar "Ver más".
 */
export type Trabajo = {
  /** Auto, por ejemplo "Nissan Qashqai" */
  auto: string;
  /** Lo que se le hizo, en una frase corta */
  descripcion: string;
  antes: string;
  despues: string;
};

const foto = (n: string) => ({ antes: `/trabajos/${n}-antes.jpg`, despues: `/trabajos/${n}-despues.jpg` });

export const TRABAJOS: Trabajo[] = [
  { auto: "MG ZS EV", descripcion: "Desabolladura y pintura de capot, pintura de tapabarro y parachoque delantero, cambio de airbag y cuadratura.", ...foto("mg-zs-ev") },
  { auto: "Maserati GranTurismo", descripcion: "Reparación y pintura de parachoque delantero, y pulido.", ...foto("maserati") },
  { auto: "Nissan Qashqai", descripcion: "Cuadratura, desabolladura interior de maleta y pintura de portalón, parachoque trasero y costado trasero derecho.", ...foto("nissan-qashqai") },
  { auto: "Changan", descripcion: "Cuadratura, desabolladura de capot, parachoque delantero y tapabarros derecho e izquierdo.", ...foto("changan") },
  { auto: "Audi A6", descripcion: "Reparación y pintura de la parte trasera.", ...foto("audi-a6") },
  { auto: "Nissan Kicks", descripcion: "Desabolladura y pintura de puerta trasera derecha e interior.", ...foto("nissan-kicks") },
  { auto: "Chevrolet N300", descripcion: "Reparación del frontal.", ...foto("chevrolet-n300") },
  { auto: "BMW Z3", descripcion: "Reparación de carrocería y pintura.", ...foto("bmw-z3") },
  { auto: "SUV gris", descripcion: "Desabolladura y pintura de puertas.", ...foto("suv-gris") },
  { auto: "SUV blanco", descripcion: "Desabolladura y pintura de puertas.", ...foto("suv-blanco") },
  { auto: "SUV rojo", descripcion: "Desabolladura y pintura de puerta trasera y tapabarro.", ...foto("suv-rojo") },
  { auto: "Suzuki Grand Vitara", descripcion: "Pintura de techo y capot.", ...foto("suzuki-grand-vitara") },
  { auto: "Llanta MINI", descripcion: "Pintura de llanta en negro brillante.", ...foto("llanta-mini") },
];
