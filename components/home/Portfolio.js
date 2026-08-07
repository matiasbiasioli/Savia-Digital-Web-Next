import { proyectos } from "@/data/proyectos";

export default function Portfolio() {
    return (
        <section className="bg-surface">
            <div className="mx-auto max-w-6xl px-4 py-24">
                <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
                    Portfolio
                </p>
                <h2 className="text-3xl md:text-4xl font-bold max-w-3xl">
                    Algunos proyectos en los que trabajamos
                </h2>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {proyectos.filter((p) => p.destacado).map((proyecto) => (
                        <a
                            key={proyecto.nombre}
                            href={proyecto.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block"
                        >
                            {/* URL chica arriba de la imagen — "new URL(...).hostname" saca
      solo el dominio (ej. "saviadigital.com.ar"), sin "https://"
      ni barras finales, directo del dato que ya tenemos */}
                            <p className="text-xs text-foreground/40 mb-2 tracking-wide">
                                {new URL(proyecto.url).hostname}
                            </p>

                            <div className="h-80 overflow-hidden rounded-xl border border-surface-border relative">
                                <img
                                    src={proyecto.imagen}
                                    alt={`Vista previa del proyecto ${proyecto.nombre}`}
                                    className="w-full object-cover object-top absolute top-0 left-0 transition-transform duration-4000 ease-linear group-hover:translate-y-[calc(-100%+20rem)]"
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
        </section>
    );
}