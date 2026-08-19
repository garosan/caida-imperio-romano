"use client";

import type { EventoHistorico } from "@/data/timeline";

interface EventDetailProps {
  evento: EventoHistorico;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export default function EventDetail({ evento, onPrev, onNext, hasPrev, hasNext }: EventDetailProps) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-stone-700 bg-[#161014]/60 p-5">
      <span className="text-sm font-semibold tracking-wide text-amber-500">{evento.anio}</span>
      <h2 className="mt-1 text-xl font-bold text-stone-100">{evento.titulo}</h2>
      <p className="mt-2 text-sm font-medium text-stone-300">{evento.resumen}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-400">{evento.detalle}</p>
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={!hasPrev}
          className="rounded-lg border border-stone-600 px-3 py-1.5 text-sm text-stone-300 transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← Anterior
        </button>
        <button
          onClick={onNext}
          disabled={!hasNext}
          className="rounded-lg bg-amber-600 px-3 py-1.5 text-sm font-medium text-stone-950 transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
}
