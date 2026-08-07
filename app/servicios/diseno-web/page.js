import Button from "@/components/ui/Button";
import BrowserFrame from "@/components/ui/BrowserFrame";
import CTABanda from "@/components/servicios/CtaBanda";
import Marquee from "@/components/servicios/Marquee";
import GridProyectos from "@/components/servicios/GridProyectos";
import FAQAcordeon from "@/components/servicios/FaqAcordeon";
import { proyectos } from "@/data/proyectos";
import { whatsappLink } from "@/lib/config";

export const metadata = {
  title: "Diseño Web | Savia",
  description: "Sitios institucionales con identidad propia, responsive y editables.",
};

// Datos de uso único de esta página: quedan acá mismo, no
// necesitan su propio archivo en data/ porque no se reusan
// en ningún otro lado del sitio.
const publicoObjetivo = [
  { titulo: "Instituciones", descripcion: "Tu institución necesita transmitir confianza desde el primer segundo. Una web prolija comunica seriedad antes de que alguien hable con vos." },
  { titulo: "Profesionales", descripcion: "Abogados, médicos, arquitectos: tu experiencia se nota en tu trabajo, pero también tiene que notarse en cómo te presentás online." },
  { titulo: "Emprendimientos", descripcion: "Estás arrancando y cada primera impresión cuenta. Una web propia te separa de la competencia que solo tiene redes sociales." },
  { titulo: "Comercios", descripcion: "Que te encuentren en Google antes que en la esquina. Horarios, ubicación y catálogo, disponibles las 24 horas, sin que nadie tenga que llamarte." },
];

const procesoDisenoWeb = [
  { numero: "01", titulo: "Nos contás tu negocio", descripcion: "Una charla para entender qué hacés, a quién le vendés y qué querés que pase cuando alguien entra a tu web." },
  { numero: "02", titulo: "Definimos la identidad", descripcion: "Elegimos paleta y tipografías para tu marca y armamos la estructura del sitio: qué páginas van y qué cuenta cada una." },
  { numero: "03", titulo: "Diseñamos y escribimos", descripcion: "Construimos la web con nuestro sistema de secciones propias y redactamos los textos. Vos ves avances, no promesas." },
  { numero: "04", titulo: "Revisamos juntos", descripcion: "Te mostramos el sitio terminado, ajustamos lo que haga falta y lo verificamos en computadora y celular." },
  { numero: "05", titulo: "Salís online", descripcion: "Publicamos tu web, te capacitamos para editarla y quedamos cerca para lo que necesites." },
];

const faqDisenoWeb = [
  { pregunta: "¿Qué necesito tener para arrancar?", respuesta: "Con una charla y algo de material tuyo (fotos, textos si tenés) alcanza para arrancar." },
  { pregunta: "¿Y el hosting y el dominio?", respuesta: "De la parte técnica nos encargamos nosotros; solo necesitamos que el dominio esté a tu nombre." },
  { pregunta: "No tengo logo, ¿lo hacen?", respuesta: "Sí, resolvemos también identidad: paleta, tipografías y estructura para que tu web tenga marca propia." },
  { pregunta: "¿Después de publicada la puedo editar yo?", respuesta: "Sí, tu web queda armada para que puedas editar contenido cuando quieras, sin depender de código." },
  { pregunta: "¿Quién escribe los textos?", respuesta: "Nosotros redactamos el texto de cada página a partir de una guía que armamos juntos, vos revisás antes de publicar." },
  { pregunta: "¿Se va a ver bien en el celular?", respuesta: "Sí, siempre. Diseñamos todo pensado para computadora y celular desde el día uno." },
];

export default function DisenoWebPage() {
  // Hasta 5 proyectos reales + un ángulo distinto para cada uno,
  // usado en el collage inclinado del Hero.
  const proyectosHero = proyectos.slice(0, 5);
  const angulos = ["-6deg", "4deg", "-3deg", "7deg", "-8deg"];

  return (
    <main>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
              Diseño web institucional
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Diseño web hecho con oficio
            </h1>
            <p className="mt-6 text-foreground/60 text-lg max-w-md">
              Sitios institucionales desde cero, con identidad propia: paleta,
              tipografías y textos pensados para tu marca.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button as="a" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Quiero mi presupuesto
              </Button>
              <Button as="a" href="#vitrina" variant="secondary">
                Recorré la vitrina
              </Button>
            </div>
          </div>

          <div className="relative h-[420px] hidden md:block">
            {proyectosHero.map((proyecto, i) => (
              <div
                key={proyecto.nombre}
                style={{
                  transform: `rotate(${angulos[i]})`,
                  top: `${i * 15}%`,
                  left: `${(i % 3) * 30}%`,
                }}
                className="absolute w-56 transition-all duration-300 hover:rotate-0 hover:z-20 hover:scale-105"
              >
                <BrowserFrame
                  url={new URL(proyecto.url).hostname}
                  imagen={proyecto.imagen}
                  alt={proyecto.nombre}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PARA QUIÉN ES ============ */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
            Para quién es
          </p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
            Trabajamos con quienes necesitan verse tan bien online como en persona
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {publicoObjetivo.map((item) => (
              <div key={item.titulo} className="rounded-xl border border-surface-border bg-surface p-6">
                <h3 className="font-semibold text-lg">{item.titulo}</h3>
                <p className="mt-2 text-sm text-foreground/60">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VITRINA (marquee 2 filas) ============ */}
      <section id="vitrina" className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 pt-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
            La vitrina
          </p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-3xl">
            Sitios que hicimos, pasando ahora mismo
          </h2>
          <p className="mt-4 text-foreground/60 max-w-lg">
            Capturas reales de sitios nuestros que están online. Hacé click en cualquiera e ingresá para verlo.
          </p>
        </div>
        <Marquee categoria="Diseño web" />
      </section>

      {/* ============ GRID DE PROYECTOS ============ */}
      <GridProyectos
        categoria="Diseño web"
        eyebrow="De cerca"
        titulo="Elegí uno y metete adentro"
        bajada="Pasá el mouse sobre cualquier captura y recorré la página completa, de arriba a abajo, sin salir de acá."
      />

      {/* ============ CÓMO TRABAJAMOS ============ */}
      <section className="bg-background">
        <div className="relative mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
            Cómo trabajamos
          </p>
          <h2 className="text-3xl md:text-5xl font-bold max-w-2xl">
            De la primera charla a tu web online
          </h2>
          <div className="absolute top-24 right-8 w-3 h-3 rounded-full border-2 border-savia-cyan hidden md:block" />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-5 gap-8">
            {procesoDisenoWeb.map((paso) => (
              <div key={paso.numero}>
                <p className="text-sm font-semibold text-savia-cyan">{paso.numero}</p>
                <h3 className="mt-2 font-semibold text-lg">{paso.titulo}</h3>
                <p className="mt-2 text-sm text-foreground/60">{paso.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA BANDA + FAQ ============ */}
      <CTABanda />
      <FAQAcordeon items={faqDisenoWeb} titulo="Lo que todos preguntan antes de arrancar" />
    </main>
  );
}