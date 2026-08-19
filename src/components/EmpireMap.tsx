"use client";

import { REGIONS, type RegionId } from "@/data/regions";

interface EmpireMapProps {
  regionesPerdidas: RegionId[];
  dividido: boolean;
}

export default function EmpireMap({ regionesPerdidas, dividido }: EmpireMapProps) {
  const occidenteIds: RegionId[] = ["britannia", "galia", "hispania", "italia", "africa"];

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-auto rounded-xl border border-stone-700 bg-[#0f1a24]"
        role="img"
        aria-label="Mapa esquemático del Imperio Romano y su territorio a lo largo del tiempo"
      >
        <rect x="0" y="0" width="800" height="500" fill="#0d1720" />
        {REGIONS.map((region) => {
          const perdida = regionesPerdidas.includes(region.id);
          const esOccidente = occidenteIds.includes(region.id);
          let fill = "#c9a86a";
          if (perdida) {
            fill = "#2a2f36";
          } else if (dividido) {
            fill = esOccidente ? "#8b5e3c" : "#4a7a8c";
          }
          return (
            <g key={region.id}>
              <polygon
                points={region.points}
                fill={fill}
                stroke={perdida ? "#4a4f56" : "#f3e6c8"}
                strokeWidth={perdida ? 1 : 1.5}
                opacity={perdida ? 0.45 : 0.92}
                className="transition-all duration-700 ease-out"
              />
              <text
                x={region.label.x}
                y={region.label.y}
                textAnchor="middle"
                fontSize="13"
                fill={perdida ? "#9aa0a6" : "#fdf6e3"}
                className="pointer-events-none select-none transition-opacity duration-700"
                style={{ fontFamily: "serif" }}
              >
                {region.nombre}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-stone-400">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#c9a86a]" /> Imperio unido
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#8b5e3c]" /> Imperio de Occidente
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#4a7a8c]" /> Imperio de Oriente
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#2a2f36] opacity-60" /> Territorio perdido
        </span>
      </div>
      <p className="mt-2 text-xs text-stone-500 italic">
        Mapa esquemático, no a escala geográfica.
      </p>
    </div>
  );
}
