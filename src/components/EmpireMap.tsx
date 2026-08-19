"use client";

import { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { RegionId } from "@/data/regions";
import mediterraneanGeo from "@/data/mediterranean.geo.json";

interface EmpireMapProps {
  regionesPerdidas: RegionId[];
  dividido: boolean;
}

interface RegionFeature {
  type: "Feature";
  properties: { region: RegionId };
  geometry: GeoJSON.Geometry;
}

const WIDTH = 860;
const HEIGHT = 580;

const NOMBRES: Record<RegionId, string> = {
  britannia: "Britania",
  galia: "Galia",
  hispania: "Hispania",
  italia: "Italia",
  africa: "África",
  iliria: "Iliria",
  asiaMenor: "Asia Menor",
  oriente: "Oriente",
};

const OCCIDENTE: RegionId[] = ["britannia", "galia", "hispania", "italia", "africa"];

export default function EmpireMap({ regionesPerdidas, dividido }: EmpireMapProps) {
  const geo = mediterraneanGeo as unknown as { features: RegionFeature[] };

  const { path, labels } = useMemo(() => {
    const projection = geoMercator().fitExtent(
      [
        [16, 16],
        [WIDTH - 16, HEIGHT - 16],
      ],
      geo as unknown as GeoJSON.FeatureCollection
    );
    const pathGen = geoPath(projection);

    const labels: Partial<Record<RegionId, [number, number]>> = {};
    for (const f of geo.features) {
      const c = pathGen.centroid(f);
      if (Number.isFinite(c[0]) && Number.isFinite(c[1])) {
        labels[f.properties.region] = c;
      }
    }
    // Nudge a couple of labels that land awkwardly (islands / thin peninsulas)
    if (labels.italia) labels.italia = [labels.italia[0] + 14, labels.italia[1] - 6];
    if (labels.iliria) labels.iliria = [labels.iliria[0] - 6, labels.iliria[1]];

    return { path: pathGen, labels };
  }, [geo]);

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-auto rounded-xl border border-stone-700"
        role="img"
        aria-label="Mapa del Mediterráneo mostrando el territorio del Imperio Romano a lo largo del tiempo"
      >
        <defs>
          <radialGradient id="sea" cx="50%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#17323f" />
            <stop offset="100%" stopColor="#0a1a22" />
          </radialGradient>
          <filter id="paper" x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="0" dy="0" stdDeviation="0.6" floodColor="#000" floodOpacity="0.35" />
          </filter>
        </defs>

        <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="url(#sea)" />

        {geo.features.map((f) => {
          const region = f.properties.region;
          const perdida = regionesPerdidas.includes(region);
          const esOccidente = OCCIDENTE.includes(region);
          let fill = "#c9a86a";
          if (perdida) {
            fill = "#33383f";
          } else if (dividido) {
            fill = esOccidente ? "#9a6a3f" : "#3f7f92";
          }
          const d = path(f as unknown as GeoJSON.Feature) ?? undefined;
          return (
            <path
              key={region}
              d={d}
              fill={fill}
              stroke={perdida ? "#585d64" : "#f3e6c8"}
              strokeWidth={perdida ? 0.6 : 1}
              opacity={perdida ? 0.5 : 0.95}
              filter="url(#paper)"
              className="transition-all duration-700 ease-out"
            />
          );
        })}

        {geo.features.map((f) => {
          const region = f.properties.region;
          const pos = labels[region];
          if (!pos) return null;
          const perdida = regionesPerdidas.includes(region);
          return (
            <text
              key={region}
              x={pos[0]}
              y={pos[1]}
              textAnchor="middle"
              fontSize="13"
              fill={perdida ? "#9aa0a6" : "#fdf6e3"}
              className="pointer-events-none select-none transition-opacity duration-700"
              style={{ fontFamily: "serif", paintOrder: "stroke", stroke: "#0a1a22", strokeWidth: 3 }}
            >
              {NOMBRES[region]}
            </text>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-stone-400">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#c9a86a]" /> Imperio unido
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#9a6a3f]" /> Imperio de Occidente
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#3f7f92]" /> Imperio de Oriente
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#33383f] opacity-60" /> Territorio perdido
        </span>
      </div>
      <p className="mt-2 text-xs text-stone-500 italic">
        Fronteras aproximadas sobre geografía moderna, con fines ilustrativos.
      </p>
    </div>
  );
}
