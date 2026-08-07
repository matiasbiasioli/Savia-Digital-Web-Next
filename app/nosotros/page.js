import Button from "@/components/ui/Button";
import CTABanda from "@/components/servicios/CtaBanda";
import { whatsappLink } from "@/lib/config";

export const metadata = {
  title: "Nosotros | Savia",
  description: "Quiénes somos y cómo trabajamos en Savia.",
};

// Valores/forma de trabajar — contenido de uso único, directo acá
const valores = [
  { titulo: "Trabajo real, no plantillas", descripcion: "Cada proyecto se diseña de cero, con identidad propia — no partimos de una plantilla genérica reciclada." },
  { titulo: "Código, no atajos", descripcion: "Construimos con tecnología moderna, pensada para que tu sitio sea rápido y fácil de mantener a futuro." },
  { titulo: "Comunicación directa", descripcion: "Hablás con la persona que hace el trabajo, no con un intermediario. Sin vueltas." },
  { titulo: "Seguimos después de publicar", descripcion: "El trabajo no termina cuando el sitio sale online — quedamos cerca para lo que necesites después." },
];

// Stack de herramientas que usás — ajustá según lo que corresponda
const herramientas = [
  "Next.js", "React", "Tailwind CSS", "Node.js", "WordPress", "WooCommerce", "Figma",
];

export default function NosotrosPage() {
  return (
    <main>
      {/* ============ HERO ============ */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
          <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
            Nosotros
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl">
            {/* TODO: reemplazar por tu presentación real */}
            Detrás de Savia hay una persona, no un equipo de veinte
          </h1>
          <p className="mt-6 text-foreground/60 text-lg max-w-xl">
            {/* TODO: contá quién sos, hace cuánto hacés esto, y por qué */}
            Diseño y desarrollo cada sitio de punta a punta. Eso significa
            que hablás siempre con la misma persona, del primer mensaje
            hasta que tu web está online.
          </p>
        </div>
      </section>

      {/* ============ LA HISTORIA ============ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
              Cómo empezó
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              De la curiosidad al oficio
            </h2>
          </div>
          <p className="text-foreground/60 leading-relaxed">
            {/* TODO: reemplazar por tu historia real — cómo arrancaste,
                qué te llevó a dedicarte a esto, qué aprendiste en el camino */}
            Savia nació de las ganas de hacer las cosas bien: sitios que no
            solo se vean bien, sino que funcionen rápido, se entiendan fácil
            y ayuden a que el negocio de cada cliente crezca de verdad. Cada
            proyecto nuevo es una oportunidad de mejorar el anterior.
          </p>
        </div>
      </section>

      {/* ============ VALORES / FORMA DE TRABAJAR ============ */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
            Cómo trabajamos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl">
            Lo que no negociamos en ningún proyecto
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {valores.map((v) => (
              <div key={v.titulo} className="rounded-xl border border-surface-border bg-surface p-6">
                <h3 className="font-semibold text-lg">{v.titulo}</h3>
                <p className="mt-2 text-sm text-foreground/60">{v.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HERRAMIENTAS ============ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
            Con qué trabajamos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl mb-10">
            Herramientas que usamos todos los días
          </h2>

          {/* Chips simples, envuelven en varias líneas según el ancho */}
          <div className="flex flex-wrap gap-3">
            {herramientas.map((h) => (
              <span
                key={h}
                className="rounded-full border border-surface-border bg-background px-4 py-2 text-sm text-foreground/70"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl mx-auto">
            ¿Charlamos sobre tu proyecto?
          </h2>
          <p className="mt-4 text-foreground/60 max-w-md mx-auto">
            Contanos qué necesitás y te respondemos a la brevedad.
          </p>
          <div className="mt-8">
            <Button as="a" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Escribinos
            </Button>
          </div>
        </div>
      </section>

      <CTABanda />
    </main>
  );
}