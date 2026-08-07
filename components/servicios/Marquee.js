import { proyectos } from "@/data/proyectos";

function FilaMarquee({ items, animacion, duracion }) {
  const doble = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div className="flex gap-4 w-max" style={{ animation: `${animacion} ${duracion}s linear infinite` }}>
        {doble.map((proyecto, i) => (
          <div key={`${proyecto.nombre}-${i}`} className="w-72 shrink-0 rounded-xl border border-surface-border bg-surface overflow-hidden">
            <img src={proyecto.imagen} alt={proyecto.nombre} className="w-full h-44 object-cover object-top" />
            <p className="px-4 py-3 text-sm font-medium truncate">{proyecto.nombre}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// "categoria" decide QUÉ proyectos se muestran; el resto de la
// lógica (loop infinito, doble fila) es siempre igual.
export default function Marquee({ categoria }) {
  const items = proyectos.filter((p) => p.categoria === categoria);
  return (
    <div className="py-10 space-y-4">
      <FilaMarquee items={items} animacion="marquee" duracion={18} />
      <FilaMarquee items={[...items].reverse()} animacion="marquee-reverse" duracion={18} />
    </div>
  );
}