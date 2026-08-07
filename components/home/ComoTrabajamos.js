import { proceso } from "@/data/proceso";

export default function ComoTrabajamos() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
          Cómo trabajamos
        </p>
        <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
          Un proceso simple, de punta a punta
        </h2>

        {/* 1 columna mobile, 4 en desktop */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {proceso.map((paso) => (
            <div key={paso.numero}>
              {/* Número grande y tenue: guía visual sin competir
                  con el título del paso */}
              <p className="text-4xl font-bold text-savia-cyan/40">{paso.numero}</p>
              <h3 className="mt-2 font-semibold">{paso.titulo}</h3>
              <p className="mt-1 text-sm text-foreground/60">{paso.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}