"use client";

import { useState } from "react";
import { proyectos } from "@/data/proyectos";

// Categorías únicas, calculadas del propio array de datos —
// así si agregás un proyecto con una categoría nueva, el filtro
// la suma solo, sin tocar este archivo.
const categorias = ["Todos", ...new Set(proyectos.map((p) => p.categoria))];

export default function ProyectosGrid() {
    const [filtro, setFiltro] = useState("Todos");

    const visibles =
        filtro === "Todos" ? proyectos : proyectos.filter((p) => p.categoria === filtro);

    return (
        <div>
            {/* Chips de filtro */}
            <div className="flex flex-wrap gap-2 mb-12">
                {categorias.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFiltro(cat)}
                        className={`rounded-full px-4 py-2 text-sm border transition-colors ${filtro === cat
                                ? "bg-savia-violet border-savia-violet text-white"
                                : "border-surface-border text-foreground/60 hover:border-savia-cyan"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Mismo efecto hover-scroll que en el home */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {visibles.map((proyecto) => (
                    <a
                        key={proyecto.nombre}
                        href={proyecto.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                    >
                        <p className="text-xs text-foreground/40 mb-2 tracking-wide">
                            {new URL(proyecto.url).hostname}
                        </p>
                        <div className="h-80 overflow-hidden rounded-xl border border-surface-border relative">
                            <img
                                src={proyecto.imagen}
                                alt={`Vista previa del proyecto ${proyecto.nombre}`}
                                className="w-full object-cover object-top absolute top-0 left-0 transition-transform duration-[6000ms] ease-linear group-hover:translate-y-[calc(-100%+20rem)]"
                            />
                        </div>
                        <h3 className="mt-4 font-semibold group-hover:text-savia-cyan transition-colors">
                            {proyecto.nombre}
                        </h3>
                        <p className="text-sm text-foreground/60">{proyecto.categoria}</p>
                    </a>
                ))}
            </div>
        </div>
    );
}