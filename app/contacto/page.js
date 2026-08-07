import Button from "@/components/ui/Button";
import FormularioContacto from "@/components/contacto/FormularioContacto";
import CTABanda from "@/components/servicios/CtaBanda";
import { whatsappLink, WHATSAPP_NUMBER } from "@/lib/config";

export const metadata = {
  title: "Contacto | Savia",
  description: "Escribinos y te respondemos a la brevedad. Presupuesto sin cargo.",
};

const preguntasContacto = [
  {
    titulo: "¿Cuánto tardan en responder?",
    texto: "Respondemos en el día. Si tu mensaje llega fuera de horario, lo tomamos al día hábil siguiente.",
  },
  {
    titulo: "¿Qué info conviene mandar primero?",
    texto: "Con contarnos a qué te dedicás y qué necesitás alcanza para arrancar. El resto lo charlamos juntos.",
  },
  {
    titulo: "¿Cómo sigue después del primer mensaje?",
    texto: "Te hacemos algunas preguntas puntuales sobre tu caso y con eso armamos el presupuesto, sin cargo.",
  },
];

export default function ContactoPage() {
  return (
    <main>
      {/* ============ HERO: texto + tarjeta de WhatsApp ============ */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
              Contacto
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Hablar con nosotros es un solo paso
            </h1>
            <p className="mt-6 text-foreground/60 text-lg max-w-md">
              Nada de formularios eternos ni respuestas automáticas: nos
              escribís por WhatsApp, te contesta una persona real y el
              presupuesto es sin cargo.
            </p>
          </div>

          {/* Tarjeta de WhatsApp destacada */}
          <div className="rounded-2xl border border-surface-border bg-surface p-8">
            <p className="flex items-center gap-2 text-xs text-savia-cyan uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-savia-cyan" />
              Respuesta en el día
            </p>
            <p className="mt-4 text-3xl font-bold">{WHATSAPP_NUMBER}</p>
            <p className="mt-3 text-sm text-foreground/60">
              Es el camino más corto. Del otro lado no hay un bot: te
              responde una persona, en el día. Contanos qué necesitás y
              arrancamos por ahí.
            </p>
            <div className="mt-6">
              <Button as="a" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Escribinos por WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ALTERNATIVA: FORMULARIO ============ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
              La alternativa
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              ¿Preferís que te escribamos nosotros?
            </h2>
            <p className="mt-4 text-foreground/60 max-w-md">
              Dejanos estos tres datos y te contactamos nosotros. Tres campos, ni uno más.
            </p>
          </div>

          <FormularioContacto />
        </div>
      </section>

      {/* ============ DATOS DE CONTACTO ============ */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
            Dónde
          </p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl mb-12">
            Nuestros datos, a la vista
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <p className="text-foreground/40 uppercase text-xs tracking-wide mb-1">WhatsApp</p>
              <p className="font-medium">{WHATSAPP_NUMBER}</p>
            </div>
            <div>
              <p className="text-foreground/40 uppercase text-xs tracking-wide mb-1">Mail</p>
              <p className="font-medium">saviadigitalestudio@gmail.com</p>
            </div>
            <div>
              <p className="text-foreground/40 uppercase text-xs tracking-wide mb-1">Zona</p>
              <p className="font-medium">Buenos Aires, Argentina</p>
            </div>
            <div>
              <p className="text-foreground/40 uppercase text-xs tracking-wide mb-1">Horario</p>
              <p className="font-medium">Lun a vie, horario comercial</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PREGUNTAS FRECUENTES (3 columnas, sin acordeón) ============ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
            Antes de escribir
          </p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-xl mb-12">
            Tres cosas que siempre preguntan
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {preguntasContacto.map((p) => (
              <div key={p.titulo}>
                <h3 className="font-semibold">{p.titulo}</h3>
                <p className="mt-2 text-sm text-foreground/60">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanda />
    </main>
  );
}