"use client";

import { useState } from "react";

// Recibe la lista de preguntas por prop — cada página pasa
// las suyas, la lógica del acordeón es siempre la misma.
export default function FAQAcordeon({ items, titulo }) {
  const [abierta, setAbierta] = useState(null);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
          Preguntas frecuentes
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 max-w-xl">{titulo}</h2>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-3">
          {items.map((item, i) => {
            const estaAbierta = abierta === i;
            return (
              <div key={item.pregunta} className="border-b border-surface-border pb-3">
                <button
                  onClick={() => setAbierta(estaAbierta ? null : i)}
                  className="w-full flex items-center justify-between py-3 text-left cursor-pointer"
                >
                  <span className="font-medium">{item.pregunta}</span>
                  <svg className={`w-5 h-5 shrink-0 text-savia-cyan transition-transform ${estaAbierta ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ${estaAbierta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="text-foreground/60 text-sm pb-1">{item.respuesta}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}