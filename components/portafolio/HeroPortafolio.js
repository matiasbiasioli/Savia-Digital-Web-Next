import { proyectos } from "@/data/proyectos";
import BrowserFrame from "@/components/ui/BrowserFrame";

export default function HeroPortafolio() {
  // Tomamos 3 proyectos reales para el collage del hero
  const [p1, p2, p3] = proyectos;

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24 md:py-32 relative">

        {/* Texto: queda por encima del collage (z-10) y limitado
            en ancho para no chocar con las capturas en desktop */}
        <div className="relative z-10 max-w-lg">
          <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
            Portfolio · En vivo y navegables
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Proyectos.
          </h1>
          <p className="mt-6 text-foreground/60 text-lg">
            Cada marco es una captura real del sitio publicado — pasá el cursor abajo y recorrelo por dentro.
          </p>
        </div>

        {/* Collage: OCULTO en mobile (hidden), visible desde
            desktop grande (xl:block) — en pantallas chicas no hay
            espacio para que esto se vea bien sin tapar el texto */}
        <div className="hidden xl:block">
          {p1 && (
            <div className="absolute top-0 right-0 w-80 animate-[float_6s_ease-in-out_infinite]">
              <BrowserFrame url={new URL(p1.url).hostname} imagen={p1.imagen} alt={p1.nombre} />
              <span className="absolute -top-3 -left-3 text-xs bg-surface border border-surface-border rounded-full px-3 py-1 text-foreground/60">
                ({p1.categoria})
              </span>
            </div>
          )}
          {p2 && (
            <div
              className="absolute top-48 right-64 w-64 animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: "1s" }}
            >
              <BrowserFrame url={new URL(p2.url).hostname} imagen={p2.imagen} alt={p2.nombre} />
            </div>
          )}
          {p3 && (
            <div
              className="absolute -bottom-4 right-10 w-56 animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: "2s" }}
            >
              <BrowserFrame url={new URL(p3.url).hostname} imagen={p3.imagen} alt={p3.nombre} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}