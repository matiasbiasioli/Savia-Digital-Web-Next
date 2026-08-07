import { proyectos } from "@/data/proyectos";
import ProyectoCard from "@/components/ui/ProyectoCard";

// Recibe categoría + los textos, así cada página escribe su
// propio copy sin tocar la lógica del grid en sí.
export default function GridProyectos({ categoria, eyebrow, titulo, bajada }) {
  const items = proyectos.filter((p) => p.categoria === categoria);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">{eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">{titulo}</h2>
        <p className="mt-4 text-foreground/60 max-w-lg">{bajada}</p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((proyecto) => (
            <ProyectoCard key={proyecto.nombre} proyecto={proyecto} />
          ))}
        </div>
      </div>
    </section>
  );
}