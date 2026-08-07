"use client";

import { useState } from "react";
import { faq } from "@/data/faq";

export default function FAQ() {
    // Guarda el ÍNDICE de la pregunta abierta (o null si ninguna)
    const [abierta, setAbierta] = useState(null);

    return (
        <section className="bg-surface">
            <div className="mx-auto max-w-3xl px-4 py-24">
                <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
                    Preguntas frecuentes
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-12">
                    Lo que más nos preguntan
                </h2>

                <div className="space-y-3">
                    {faq.map((item, i) => {
                        const estaAbierta = abierta === i;
                        return (
                            <div key={item.pregunta} className="rounded-xl border border-surface-border bg-surface overflow-hidden">
                                {/* Click alterna: si ya estaba abierta, cierra (null);
                  si no, la abre. Esto asegura solo UNA abierta a la vez */}
                                <button
                                    onClick={() => setAbierta(estaAbierta ? null : i)}
                                    className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-surface-border/50 transition-colors cursor-pointer"
                                >
                                    <span className="font-medium text-lg">{item.pregunta}</span>
                                    <svg
                                        className={`w-5 h-5 shrink-0 text-savia-cyan transition-transform ${estaAbierta ? "rotate-180" : ""}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* grid-rows truco: anima de 0fr a 1fr, algo que
                  height: auto no puede animar directamente */}
                                <div
                                    className={`grid transition-[grid-template-rows] duration-300 ${estaAbierta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-5 pb-4 pt-2 text-foreground/60 text-base">
                                            {item.respuesta}
                                        </p>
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