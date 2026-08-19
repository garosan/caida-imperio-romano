"use client";

import { useState } from "react";
import { QUIZ } from "@/data/quiz";

export default function Quiz() {
  const [indice, setIndice] = useState(0);
  const [seleccion, setSeleccion] = useState<number | null>(null);
  const [puntaje, setPuntaje] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const [respuestas, setRespuestas] = useState<boolean[]>([]);

  const pregunta = QUIZ[indice];
  const esUltima = indice === QUIZ.length - 1;

  function elegir(opcion: number) {
    if (seleccion !== null) return;
    setSeleccion(opcion);
    const correcta = opcion === pregunta.respuestaCorrecta;
    if (correcta) setPuntaje((p) => p + 1);
    setRespuestas((r) => [...r, correcta]);
  }

  function siguiente() {
    if (esUltima) {
      setTerminado(true);
      return;
    }
    setIndice((i) => i + 1);
    setSeleccion(null);
  }

  function reiniciar() {
    setIndice(0);
    setSeleccion(null);
    setPuntaje(0);
    setTerminado(false);
    setRespuestas([]);
  }

  if (terminado) {
    const porcentaje = Math.round((puntaje / QUIZ.length) * 100);
    let mensaje = "Sigue repasando la línea de tiempo, ¡ya casi lo tienes!";
    if (porcentaje >= 80) mensaje = "¡Excelente! Dominas la caída del Imperio Romano.";
    else if (porcentaje >= 50) mensaje = "Buen trabajo, vas por buen camino.";

    return (
      <div className="rounded-xl border border-stone-700 bg-[#161014]/60 p-6 text-center">
        <h2 className="text-lg font-bold text-stone-100">Resultado final</h2>
        <p className="mt-3 text-4xl font-bold text-amber-500">
          {puntaje} / {QUIZ.length}
        </p>
        <p className="mt-1 text-sm text-stone-400">{porcentaje}% de aciertos</p>
        <p className="mt-4 text-sm text-stone-300">{mensaje}</p>
        <div className="mt-5 flex justify-center gap-1.5">
          {respuestas.map((ok, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${ok ? "bg-emerald-500" : "bg-red-500"}`}
            />
          ))}
        </div>
        <button
          onClick={reiniciar}
          className="mt-6 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-stone-950 transition hover:bg-amber-500"
        >
          Repetir quiz
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-stone-700 bg-[#161014]/60 p-6">
      <div className="flex items-center justify-between text-xs text-stone-500">
        <span>
          Pregunta {indice + 1} de {QUIZ.length}
        </span>
        <span>Aciertos: {puntaje}</span>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-stone-800">
        <div
          className="h-1.5 rounded-full bg-amber-600 transition-all duration-300"
          style={{ width: `${(indice / QUIZ.length) * 100}%` }}
        />
      </div>

      <h2 className="mt-5 text-lg font-semibold text-stone-100">{pregunta.pregunta}</h2>

      <div className="mt-4 flex flex-col gap-2.5">
        {pregunta.opciones.map((opcion, i) => {
          const elegida = seleccion === i;
          const esCorrecta = i === pregunta.respuestaCorrecta;
          let estilo = "border-stone-600 text-stone-300 hover:bg-stone-800";
          if (seleccion !== null) {
            if (esCorrecta) estilo = "border-emerald-500 bg-emerald-950/40 text-emerald-300";
            else if (elegida) estilo = "border-red-500 bg-red-950/40 text-red-300";
            else estilo = "border-stone-700 text-stone-500";
          }
          return (
            <button
              key={i}
              onClick={() => elegir(i)}
              disabled={seleccion !== null}
              className={`rounded-lg border px-4 py-2.5 text-left text-sm transition ${estilo}`}
            >
              {opcion}
            </button>
          );
        })}
      </div>

      {seleccion !== null && (
        <div className="mt-4 rounded-lg bg-stone-800/60 p-3 text-sm text-stone-300">
          {pregunta.explicacion}
        </div>
      )}

      {seleccion !== null && (
        <button
          onClick={siguiente}
          className="mt-5 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-stone-950 transition hover:bg-amber-500"
        >
          {esUltima ? "Ver resultado" : "Siguiente pregunta →"}
        </button>
      )}
    </div>
  );
}
