/**
 * Trabajos de la seccion "Antes y después" del inicio.
 *
 * Para agregar un auto:
 *  1. Subir las dos fotos a public/trabajos/ (mismo encuadre en las dos,
 *     idealmente horizontales y de al menos 1200 px de ancho).
 *  2. Agregar una entrada aca abajo. Se muestran en este mismo orden.
 */
export type Trabajo = {
  /** Auto, por ejemplo "Range Rover Sport" */
  auto: string;
  /** Lo que se le hizo, en una o dos frases cortas */
  descripcion: string;
  /** Servicio, se muestra como etiqueta (opcional) */
  servicio?: string;
  antes: string;
  despues: string;
};

export const TRABAJOS: Trabajo[] = [
  {
    auto: "Range Rover Sport",
    servicio: "Desabolladura y pintura",
    descripcion: "Reparación del frontal completo.",
    antes: "/trabajos/range-rover-antes.jpg",
    despues: "/trabajos/range-rover-despues.jpg",
  },
];
