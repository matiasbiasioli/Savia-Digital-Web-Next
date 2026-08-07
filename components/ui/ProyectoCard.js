// Tarjeta de proyecto con el efecto hover-scroll. La usan
// Portfolio (home), PortafolioGrid y ahora los servicios —
// en vez de repetir este bloque una tercera vez, lo centralizamos.
export default function ProyectoCard({ proyecto }) {
  return (
    <a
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
  );
}