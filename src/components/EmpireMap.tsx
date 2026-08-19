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

interface MediterraneanGeo {
  type: "FeatureCollection";
  features: RegionFeature[];
  land: GeoJSON.Geometry;
}

const WIDTH = 860;
const HEIGHT = 580;

const LAND_FILL = "#3a4139";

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
  const geo = mediterraneanGeo as unknown as MediterraneanGeo;

  const { path, land, labels } = useMemo(() => {
    const projection = geoMercator().fitExtent(
      [
        [16, 16],
        [WIDTH - 16, HEIGHT - 16],
      ],
      geo as unknown as GeoJSON.FeatureCollection
    );
    const pathGen = geoPath(projection);
    const land = pathGen({ type: "Feature", geometry: geo.land, properties: {} }) ?? undefined;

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

    return { path: pathGen, land, labels };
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
            <stop offset="0%" stopColor="#1c3a48" />
            <stop offset="100%" stopColor="#0a1a22" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="url(#sea)" />

        {/* Neutral backdrop: every landmass in view, so provinces read as real
            geography instead of isolated shapes floating in the sea. */}
        <path d={land} fill={LAND_FILL} stroke="#4d564a" strokeWidth={0.5} />

        {geo.features.map((f) => {
          const region = f.properties.region;
          const perdida = regionesPerdidas.includes(region);
          const esOccidente = OCCIDENTE.includes(region);
          const d = path(f as unknown as GeoJSON.Feature) ?? undefined;

          if (perdida) {
            // Lost provinces sink back into the neutral backdrop — only a dashed
            // "ghost" outline remains, showing where Roman control used to reach.
            return (
              <path
                key={region}
                d={d}
                fill={LAND_FILL}
                stroke="#9a6a3f"
                strokeWidth={1.25}
                strokeDasharray="4 3"
                opacity={0.85}
                className="transition-all duration-700 ease-out"
              />
            );
          }

          const fill = !dividido ? "#c9a86a" : esOccidente ? "#9a6a3f" : "#3f7f92";
          return (
            <path
              key={region}
              d={d}
              fill={fill}
              stroke="#f3e6c8"
              strokeWidth={1}
              opacity={0.95}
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
              fill={perdida ? "#c7ac8f" : "#fdf6e3"}
              className="pointer-events-none select-none transition-opacity duration-700"
              style={{ fontFamily: "serif", paintOrder: "stroke", stroke: "#0a1a22", strokeWidth: 3 }}
            >
              {NOMBRES[region]}
            </text>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-400">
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
          <span
            className="inline-block h-3 w-3 rounded-sm"
            style={{ background: LAND_FILL, boxShadow: "inset 0 0 0 1.5px #9a6a3f" }}
          />
          Territorio perdido
        </span>
      </div>
      <p className="mt-2 text-xs text-stone-500 italic">
        Fronteras aproximadas sobre geografía moderna, con fines ilustrativos.
      </p>
    </div>
  );
}
