import type { RegionId } from "./regions";

export interface EventoHistorico {
  id: string;
  anio: string;
  anioOrden: number;
  titulo: string;
  resumen: string;
  detalle: string;
  /** Regiones que se pierden acumulativamente en este punto de la historia */
  regionesPerdidas: RegionId[];
  /** Si el imperio ya está dividido en Occidente/Oriente en este punto */
  dividido: boolean;
}

export const TIMELINE: EventoHistorico[] = [
  {
    id: "crisis-siglo-iii",
    anio: "235 d.C.",
    anioOrden: 235,
    titulo: "Comienza la Crisis del Siglo III",
    resumen:
      "El asesinato del emperador Alejandro Severo abre 50 años de anarquía militar.",
    detalle:
      "Entre el 235 y el 284, cerca de 26 emperadores se suceden en el trono, muchos asesinados o depuestos por sus propias legiones. La inflación, las invasiones germánicas y persas, y las guerras civiles debilitan gravemente la estructura del Imperio, aunque su territorio permanece prácticamente intacto.",
    regionesPerdidas: [],
    dividido: false,
  },
  {
    id: "diocleciano-tetrarquia",
    anio: "284 d.C.",
    anioOrden: 284,
    titulo: "Diocleciano y la Tetrarquía",
    resumen:
      "Diocleciano reforma el Estado y divide el gobierno del Imperio en cuatro.",
    detalle:
      "Para frenar el caos, Diocleciano crea la Tetrarquía: dos emperadores mayores (Augustos) y dos menores (Césares) gobiernan distintas regiones. El territorio sigue unido, pero la idea de un Imperio demasiado grande para un solo hombre queda instalada.",
    regionesPerdidas: [],
    dividido: false,
  },
  {
    id: "constantinopla",
    anio: "330 d.C.",
    anioOrden: 330,
    titulo: "Fundación de Constantinopla",
    resumen: "Constantino traslada el centro de poder hacia Oriente.",
    detalle:
      "Constantino I funda Constantinopla sobre la antigua Bizancio y la convierte en una segunda capital. El eje económico y militar del Imperio empieza a inclinarse hacia el Mediterráneo oriental, mucho más rico y mejor defendido que Occidente.",
    regionesPerdidas: [],
    dividido: false,
  },
  {
    id: "division-395",
    anio: "395 d.C.",
    anioOrden: 395,
    titulo: "División definitiva del Imperio",
    resumen:
      "A la muerte de Teodosio I, el Imperio se reparte entre sus dos hijos.",
    detalle:
      "Honorio recibe Occidente (con capital en Rávena) y Arcadio recibe Oriente (con capital en Constantinopla). Nunca volverán a reunificarse bajo un solo emperador. Occidente, más pobre y expuesto a las fronteras del Rin y el Danubio, quedará en clara desventaja frente a Oriente.",
    regionesPerdidas: [],
    dividido: true,
  },
  {
    id: "saqueo-410",
    anio: "410 d.C.",
    anioOrden: 410,
    titulo: "Saqueo de Roma por Alarico",
    resumen: "Los visigodos toman y saquean la ciudad de Roma.",
    detalle:
      "Por primera vez en casi 800 años, Roma es saqueada por un ejército extranjero: los visigodos liderados por Alarico I. El golpe es más simbólico que militar, pero conmociona a todo el mundo romano y muestra que ni la propia capital histórica está a salvo. Ese mismo año, Roma retira sus legiones de Britania, que queda fuera del control imperial.",
    regionesPerdidas: ["britannia"],
    dividido: true,
  },
  {
    id: "vandalos-africa",
    anio: "439 d.C.",
    anioOrden: 439,
    titulo: "Los vándalos conquistan Cartago",
    resumen: "El norte de África, granero de Roma, cae ante los vándalos.",
    detalle:
      "Liderados por Genserico, los vándalos cruzan desde Hispania y conquistan la rica provincia de África, incluida Cartago. Occidente pierde así una de sus principales fuentes de grano e ingresos fiscales, un golpe económico devastador.",
    regionesPerdidas: ["africa"],
    dividido: true,
  },
  {
    id: "atila",
    anio: "451-453 d.C.",
    anioOrden: 452,
    titulo: "Las invasiones de Atila",
    resumen:
      "Los hunos de Atila devastan Galia e Italia antes de retirarse.",
    detalle:
      "Atila invade la Galia en 451, es contenido en los Campos Cataláunicos por una coalición romano-goda, y al año siguiente arrasa el norte de Italia. Su muerte en 453 disuelve el imperio huno, pero el daño a la ya débil autoridad romana en Occidente es enorme.",
    regionesPerdidas: [],
    dividido: true,
  },
  {
    id: "saqueo-455",
    anio: "455 d.C.",
    anioOrden: 455,
    titulo: "Segundo saqueo de Roma",
    resumen: "Los vándalos de Genserico saquean Roma durante dos semanas.",
    detalle:
      "Genserico navega desde África y saquea Roma de forma mucho más sistemática que Alarico. El prestigio del trono occidental, que ya cambia de manos por golpes militares constantes, queda por el suelo.",
    regionesPerdidas: [],
    dividido: true,
  },
  {
    id: "hispania-perdida",
    anio: "456-470 d.C.",
    anioOrden: 468,
    titulo: "Hispania y Galia se pierden",
    resumen:
      "Visigodos y suevos se reparten Hispania; los visigodos dominan gran parte de Galia.",
    detalle:
      "El reino visigodo de Tolosa expande su control sobre casi toda Hispania y el sur de la Galia, mientras los suevos dominan el noroeste peninsular. Roma conserva apenas un puñado de plazas fuertes y depende cada vez más de generales de origen bárbaro, como Ricimero, para sobrevivir.",
    regionesPerdidas: ["hispania", "galia"],
    dividido: true,
  },
  {
    id: "caida-476",
    anio: "476 d.C.",
    anioOrden: 476,
    titulo: "Odoacro depone a Rómulo Augústulo",
    resumen:
      "El último emperador de Occidente es depuesto: fecha simbólica de la caída de Roma.",
    detalle:
      "El general germano Odoacro depone al joven Rómulo Augústulo y envía las insignias imperiales a Constantinopla, declarando innecesario un emperador separado en Occidente. Se convierte en rey de Italia bajo nominal autoridad del emperador de Oriente. El Imperio Romano de Occidente deja de existir como entidad política; el de Oriente (Bizancio) seguirá en pie casi mil años más.",
    regionesPerdidas: ["italia"],
    dividido: true,
  },
  {
    id: "julio-nepos",
    anio: "480 d.C.",
    anioOrden: 480,
    titulo: "Muerte de Julio Nepos",
    resumen:
      "Muere el último emperador occidental reconocido por Oriente, sin sucesor.",
    detalle:
      "Julio Nepos, depuesto en 475 pero aún reconocido nominalmente por Constantinopla como emperador legítimo, es asesinado en Dalmacia. Con su muerte se extingue toda pretensión de continuidad imperial en Occidente. Solo el Imperio Romano de Oriente, con centro en Constantinopla, perdura.",
    regionesPerdidas: [],
    dividido: true,
  },
];
