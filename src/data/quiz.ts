export interface PreguntaQuiz {
  id: string;
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: number;
  explicacion: string;
}

export const QUIZ: PreguntaQuiz[] = [
  {
    id: "q1",
    pregunta:
      "¿Qué evento marca tradicionalmente el inicio de la Crisis del Siglo III?",
    opciones: [
      "El saqueo de Roma por Alarico",
      "El asesinato del emperador Alejandro Severo",
      "La fundación de Constantinopla",
      "La división del Imperio entre Honorio y Arcadio",
    ],
    respuestaCorrecta: 1,
    explicacion:
      "En el año 235, el asesinato de Alejandro Severo abrió medio siglo de anarquía militar con decenas de emperadores efímeros.",
  },
  {
    id: "q2",
    pregunta: "¿Qué reforma introdujo el emperador Diocleciano en el 284?",
    opciones: [
      "La Tetrarquía, un gobierno compartido por cuatro líderes",
      "La abolición del Senado romano",
      "El traslado de la capital a Britania",
      "La conversión del Imperio al cristianismo",
    ],
    respuestaCorrecta: 0,
    explicacion:
      "Diocleciano dividió el gobierno entre dos Augustos y dos Césares para administrar mejor un territorio demasiado extenso para un solo emperador.",
  },
  {
    id: "q3",
    pregunta: "¿Por qué es importante la fundación de Constantinopla en el 330?",
    opciones: [
      "Porque fue la primera ciudad romana en África",
      "Porque se convirtió en una nueva capital que desplazó el eje de poder hacia Oriente",
      "Porque allí se firmó la paz con los visigodos",
      "Porque marcó el fin de las invasiones bárbaras",
    ],
    respuestaCorrecta: 1,
    explicacion:
      "Constantino convirtió la antigua Bizancio en Constantinopla, consolidando el peso económico y militar de la mitad oriental del Imperio.",
  },
  {
    id: "q4",
    pregunta:
      "Tras la muerte de Teodosio I en el 395, ¿qué ocurrió con el Imperio?",
    opciones: [
      "Se reunificó bajo un único emperador",
      "Se dividió permanentemente entre sus hijos Honorio y Arcadio",
      "Fue conquistado por los hunos",
      "Trasladó su capital a Cartago",
    ],
    respuestaCorrecta: 1,
    explicacion:
      "Honorio heredó Occidente y Arcadio Oriente. Ambas mitades nunca volvieron a unificarse bajo un solo trono.",
  },
  {
    id: "q5",
    pregunta: "¿Qué pueblo saqueó Roma por primera vez en casi 800 años, en el 410?",
    opciones: ["Los vándalos", "Los hunos", "Los visigodos de Alarico", "Los ostrogodos"],
    respuestaCorrecta: 2,
    explicacion:
      "Alarico I y sus visigodos saquearon Roma en el 410, un golpe simbólico devastador para el prestigio imperial.",
  },
  {
    id: "q6",
    pregunta:
      "¿Qué consecuencia económica tuvo la conquista vándala del norte de África en el 439?",
    opciones: [
      "Occidente perdió su principal fuente de grano e ingresos fiscales",
      "Roma ganó nuevas rutas comerciales hacia Asia",
      "El Imperio de Oriente quebró financieramente",
      "Se abandonó el uso de la moneda romana",
    ],
    respuestaCorrecta: 0,
    explicacion:
      "África era el granero de Roma; su pérdida ante los vándalos de Genserico fue un golpe económico decisivo para Occidente.",
  },
  {
    id: "q7",
    pregunta: "¿Qué ocurrió con la invasión de Atila y los hunos (451-453)?",
    opciones: [
      "Conquistaron Roma de forma definitiva",
      "Fueron contenidos en Galia y, tras devastar Italia, su imperio se disolvió con la muerte de Atila",
      "Se aliaron permanentemente con el Imperio de Occidente",
      "Fundaron un nuevo imperio en Hispania",
    ],
    respuestaCorrecta: 1,
    explicacion:
      "Atila fue frenado en los Campos Cataláunicos y, aunque devastó el norte de Italia, su imperio se derrumbó tras su muerte en 453.",
  },
  {
    id: "q8",
    pregunta:
      "Entre 456 y 470, ¿qué territorios occidentales se perdieron ante visigodos y suevos?",
    opciones: [
      "Britania y Asia Menor",
      "Hispania y gran parte de la Galia",
      "Egipto y Siria",
      "Iliria y Grecia",
    ],
    respuestaCorrecta: 1,
    explicacion:
      "El reino visigodo de Tolosa y los suevos se repartieron el control de Hispania y el sur de la Galia, reduciendo drásticamente el territorio bajo autoridad romana directa.",
  },
  {
    id: "q9",
    pregunta: "¿Qué ocurrió en el año 476, fecha tradicional de la 'caída de Roma'?",
    opciones: [
      "Odoacro depuso al último emperador de Occidente, Rómulo Augústulo",
      "Constantinopla fue conquistada por los otomanos",
      "Roma fue reconquistada por el Imperio de Oriente",
      "Se firmó la paz definitiva con los vándalos",
    ],
    respuestaCorrecta: 0,
    explicacion:
      "El general germano Odoacro depuso a Rómulo Augústulo y no nombró sucesor, poniendo fin formal al Imperio Romano de Occidente.",
  },
  {
    id: "q10",
    pregunta:
      "Tras el 476, ¿qué pasó con la otra mitad del Imperio Romano?",
    opciones: [
      "También desapareció ese mismo año",
      "El Imperio Romano de Oriente (Bizancio) sobrevivió casi mil años más",
      "Se trasladó a Hispania",
      "Fue absorbido por el reino visigodo",
    ],
    respuestaCorrecta: 1,
    explicacion:
      "Mientras Occidente se fragmentaba en reinos germánicos, el Imperio Romano de Oriente, con capital en Constantinopla, perduró hasta 1453.",
  },
];
