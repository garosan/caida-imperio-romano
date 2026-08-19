"use client";

import { TIMELINE } from "@/data/timeline";

interface TimelineProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function Timeline({ selectedIndex, onSelect }: TimelineProps) {
  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex min-w-max items-center gap-1 px-1">
        {TIMELINE.map((evento, i) => {
          const activo = i === selectedIndex;
          const pasado = i < selectedIndex;
          return (
            <div key={evento.id} className="flex items-center">
              {i > 0 && (
                <div
                  className={`h-0.5 w-8 sm:w-12 transition-colors duration-500 ${
                    pasado || activo ? "bg-amber-600" : "bg-stone-700"
                  }`}
                />
              )}
              <button
                onClick={() => onSelect(i)}
                className="group flex flex-col items-center gap-1.5 focus:outline-none"
                aria-current={activo}
              >
                <span
                  className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                    activo
                      ? "bg-amber-500 border-amber-300 scale-125 shadow-[0_0_8px_rgba(245,158,11,0.7)]"
                      : pasado
                      ? "bg-amber-700 border-amber-600"
                      : "bg-stone-800 border-stone-600 group-hover:border-stone-400"
                  }`}
                />
                <span
                  className={`whitespace-nowrap text-[11px] transition-colors ${
                    activo ? "text-amber-300 font-semibold" : "text-stone-500 group-hover:text-stone-300"
                  }`}
                >
                  {evento.anio}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
