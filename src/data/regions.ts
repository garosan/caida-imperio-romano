export type RegionId =
  | "britannia"
  | "galia"
  | "hispania"
  | "italia"
  | "africa"
  | "iliria"
  | "asiaMenor"
  | "oriente";

export interface Region {
  id: RegionId;
  nombre: string;
  /** Puntos del polígono en el viewBox del mapa (esquemático, no a escala) */
  points: string;
  /** Posición del texto de la etiqueta */
  label: { x: number; y: number };
}

export const REGIONS: Region[] = [
  {
    id: "britannia",
    nombre: "Britania",
    points: "60,40 140,38 152,108 92,142 48,100",
    label: { x: 95, y: 90 },
  },
  {
    id: "galia",
    nombre: "Galia",
    points: "68,150 222,138 242,228 158,262 78,222",
    label: { x: 150, y: 195 },
  },
  {
    id: "hispania",
    nombre: "Hispania",
    points: "18,258 158,270 148,382 40,402 8,320",
    label: { x: 85, y: 320 },
  },
  {
    id: "italia",
    nombre: "Italia",
    points: "258,238 300,228 322,320 302,400 272,422 250,340 254,270",
    label: { x: 282, y: 300 },
  },
  {
    id: "africa",
    nombre: "África (Norte)",
    points: "100,408 402,398 422,450 78,460",
    label: { x: 250, y: 430 },
  },
  {
    id: "iliria",
    nombre: "Iliria / Grecia",
    points: "330,228 430,218 460,300 400,360 338,330",
    label: { x: 395, y: 280 },
  },
  {
    id: "asiaMenor",
    nombre: "Asia Menor",
    points: "470,228 620,218 640,300 500,320",
    label: { x: 555, y: 265 },
  },
  {
    id: "oriente",
    nombre: "Siria / Egipto",
    points: "618,248 750,258 760,400 598,420 558,338",
    label: { x: 665, y: 330 },
  },
];
