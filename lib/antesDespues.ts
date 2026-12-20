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
  /** Lo que se le hizo (texto completo, sin cortes) */
  descripcion: string;
  antes: string;
  despues: string;
};

const foto = (n: string) => ({ antes: `/trabajos/${n}-antes.jpg`, despues: `/trabajos/${n}-despues.jpg` });

export const TRABAJOS: Trabajo[] = [
  { auto: "MG ZS EV", descripcion: "Reparación frontal, pintura de capó, tapabarro y parachoques, cambio de airbag y cuadratura.", ...foto("mg-zs-ev") },
  { auto: "Maserati GranTurismo", descripcion: "Restauración y pintura del parachoques delantero, complementadas con un pulido de terminación para recuperar el brillo y la uniformidad del acabado.", ...foto("maserati") },
  { auto: "Suzuki Vitara", descripcion: "Reparación de impacto trasero, recuperación de portalón y parachoques.", ...foto("suzuki-vitara") },
  { auto: "Nissan Sentra", descripcion: "Restauración de pintura exterior, recuperación del color y brillo.", ...foto("nissan-rojo") },
  { auto: "Toyota Land Cruiser Prado", descripcion: "Restauración de pintura y recuperación estética del sector delantero.", ...foto("toyota-prado-negro") },
  { auto: "Toyota Yaris Cross", descripcion: "Desabolladura y pintura de portalón trasero por impacto.", ...foto("toyota-yaris-cross") },
  { auto: "Chevrolet D-Max", descripcion: "Desabolladura y renovación integral de pintura exterior.", ...foto("chevrolet-dmax") },
  { auto: "Subaru XV", descripcion: "Renovación de pintura y recuperación del acabado delantero.", ...foto("subaru-xv") },
  { auto: "Honda CR-V", descripcion: "Desabolladura y pintura de puerta delantera izquierda.", ...foto("suv-gris") },
  { auto: "Toyota Corolla", descripcion: "Desabolladura y pintura completa de carrocería.", ...foto("toyota-corolla") },
  { auto: "SsangYong Rexton", descripcion: "Desabolladura y pintura de costado trasero derecho y bafle interior.", ...foto("ssangyong-rexton") },
  { auto: "Infiniti Q30", descripcion: "Desabolladura y pintura de ambos tapabarros y reparación y pintura del parachoques delantero.", ...foto("infiniti-q30") },
  { auto: "Toyota Land Cruiser Prado", descripcion: "Desabolladura y pintura completa, recuperando el brillo y acabado exterior.", ...foto("toyota-prado") },
  { auto: "Nissan Qashqai", descripcion: "Cuadratura de carrocería, recuperación del interior del maletero y pintura de portalón, parachoques trasero y costado posterior derecho.", ...foto("nissan-qashqai") },
  { auto: "Changan", descripcion: "Recuperación del frontal mediante cuadratura de carrocería y desabolladura de capó, parachoques delantero y ambos tapabarros.", ...foto("changan") },
  { auto: "Audi A6", descripcion: "Reparación de la carrocería posterior y aplicación de pintura para recuperar la uniformidad y estética del vehículo.", ...foto("audi-a6") },
  { auto: "Nissan Kicks", descripcion: "Desabolladura y pintura de la puerta trasera derecha, incluyendo la recuperación de su sección interior.", ...foto("nissan-kicks") },
  { auto: "Chevrolet N300", descripcion: "Recuperación de la carrocería frontal mediante la reparación de los componentes afectados.", ...foto("chevrolet-n300") },
  { auto: "BMW Z4", descripcion: "Restauración de carrocería y renovación de pintura, preservando las líneas y la estética característica del modelo.", ...foto("bmw-z3") },
  { auto: "Toyota RAV4", descripcion: "Recuperación de puertas mediante desabolladura y pintura, procurando una terminación uniforme con el resto de la carrocería.", ...foto("suv-blanco") },
  { auto: "Toyota RAV4", descripcion: "Desabolladura y pintura de puerta trasera y tapabarro, recuperando la geometría y continuidad visual de ambos paneles.", ...foto("suv-rojo") },
  { auto: "Suzuki Grand Vitara", descripcion: "Renovación de la pintura del techo y capó para recuperar el brillo y la uniformidad del acabado exterior.", ...foto("suzuki-grand-vitara") },
  { auto: "Llanta MINI", descripcion: "Personalización de llanta mediante la aplicación de pintura en negro brillante, otorgándole una apariencia deportiva y elegante.", ...foto("llanta-mini") },
];
