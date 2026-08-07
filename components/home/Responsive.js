export default function Responsive() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
          Diseño responsive
        </p>
        <h2 className="text-3xl md:text-4xl font-bold max-w-xl">
          Todas las webs que hacemos se adaptan a cualquier pantalla
        </h2>
        <p className="mt-4 text-foreground/60 max-w-md">
          Optimizadas para celular, tablet y escritorio desde el primer día.
        </p>

        {/* Contenedor relativo: los 3 dispositivos se posicionan
            absolutos adentro, superpuestos con distinto tamaño */}
        <div className="relative h-[420px] md:h-[480px] mt-16">

          {/* LAPTOP: el más grande, centrado, atrás */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 w-[70%] max-w-2xl animate-[float_5s_ease-in-out_infinite]"
          >
            <div className="rounded-t-xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-video">
              <img src="/proyectos/magicbox.png" alt="Vista de un proyecto en laptop" className="w-full h-full object-cover object-top" />
            </div>
            {/* "Base" de la laptop, un rectángulo angosto abajo */}
            <div className="h-3 bg-neutral-700 rounded-b-md mx-4" />
          </div>

          {/* TABLET: más chica, a la izquierda, delante de la laptop.
              animationDelay distinto = no se mueven sincronizados */}
          <div
            className="absolute left-0 bottom-0 w-[32%] max-w-[220px] animate-[float_5s_ease-in-out_infinite]"
            style={{ animationDelay: "0.7s" }}
          >
            <div className="rounded-2xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-[3/4]">
              <img src="/proyectos/magicbox.png" alt="Vista de un proyecto en tablet" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          {/* CELULAR: el más chico, a la derecha, adelante de todo */}
          <div
            className="absolute right-0 bottom-0 w-[20%] max-w-[150px] animate-[float_5s_ease-in-out_infinite]"
            style={{ animationDelay: "1.4s" }}
          >
            <div className="rounded-3xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-[9/19]">
              <img src="/proyectos/magicbox.png" alt="Vista de un proyecto en celular" className="w-full h-full object-cover object-top" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}