"use client";

import { useState } from "react";
import { TIMELINE } from "@/data/timeline";
import type { RegionId } from "@/data/regions";
import Timeline from "@/components/Timeline";
import EmpireMap from "@/components/EmpireMap";
import EventDetail from "@/components/EventDetail";
import Quiz from "@/components/Quiz";

type Tab = "historia" | "quiz";

export default function Home() {
  const [tab, setTab] = useState<Tab>("historia");
  const [seleccionado, setSeleccionado] = useState(0);

  const evento = TIMELINE[seleccionado];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 sm:px-6">
      <header className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
          235 – 480 d.C.
        </p>
        <h1 className="mt-1 text-2xl font-bold text-stone-100 sm:text-3xl">
          La Caída del Imperio Romano
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-stone-400">
          Explora la línea de tiempo, observa cómo se fragmentó el territorio en el mapa
          y pon a prueba lo aprendido con el quiz.
        </p>
      </header>

      <nav className="mb-6 flex justify-center gap-2">
        <button
          onClick={() => setTab("historia")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            tab === "historia"
              ? "bg-amber-600 text-stone-950"
              : "border border-stone-700 text-stone-400 hover:bg-stone-800"
          }`}
        >
          Línea de tiempo
        </button>
        <button
          onClick={() => setTab("quiz")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            tab === "quiz"
              ? "bg-amber-600 text-stone-950"
              : "border border-stone-700 text-stone-400 hover:bg-stone-800"
          }`}
        >
          Quiz
        </button>
      </nav>

      {tab === "historia" ? (
        <div className="flex flex-col gap-6">
          <Timeline selectedIndex={seleccionado} onSelect={setSeleccionado} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <EmpireMap
                regionesPerdidas={acumuladoHasta(seleccionado)}
                dividido={evento.dividido}
              />
            </div>
            <div className="lg:col-span-2">
              <EventDetail
                evento={evento}
                onPrev={() => setSeleccionado((i) => Math.max(0, i - 1))}
                onNext={() => setSeleccionado((i) => Math.min(TIMELINE.length - 1, i + 1))}
                hasPrev={seleccionado > 0}
                hasNext={seleccionado < TIMELINE.length - 1}
              />
            </div>
          </div>
        </div>
      ) : (
        <Quiz />
      )}

      <footer className="mt-10 text-center text-xs text-stone-600">
        Contenido con fines educativos, con simplificaciones históricas. Mapa esquemático.
      </footer>
    </div>
  );
}

function acumuladoHasta(indice: number): RegionId[] {
  const perdidas = new Set<RegionId>();
  for (let i = 0; i <= indice; i++) {
    TIMELINE[i].regionesPerdidas.forEach((r) => perdidas.add(r));
  }
  return Array.from(perdidas);
}
