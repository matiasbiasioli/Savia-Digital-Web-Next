import Link from "next/link";
import { servicios } from "@/data/servicios";

export default function Servicios() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
        Servicios
      </p>
      <h2 className="text-3xl md:text-4xl font-bold max-w-xl">
        ¿En qué te podemos ayudar?
      </h2>

      {/* 1 columna en mobile, 2 en desktop — 4 tarjetas se leen
          mejor en pares que en una fila de 4 muy apretada */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {servicios.map((servicio) => (
          <Link
            key={servicio.slug}
            href={`/servicios/${servicio.slug}`}
            className="group rounded-xl border border-surface-border bg-surface p-6 hover:border-savia-violet transition-colors"
          >
            <h3 className="text-xl font-semibold group-hover:text-savia-cyan transition-colors">
              {servicio.titulo}
            </h3>
            <p className="mt-2 text-sm text-foreground/60">
              {servicio.descripcion}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}