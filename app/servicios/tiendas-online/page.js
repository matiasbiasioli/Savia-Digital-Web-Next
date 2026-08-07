import Button from "@/components/ui/Button";
import BrowserFrame from "@/components/ui/BrowserFrame";
import Marquee from "@/components/servicios/Marquee";
import GridProyectos from "@/components/servicios/GridProyectos";
import FAQAcordeon from "@/components/servicios/FaqAcordeon";
import CTABanda from "@/components/servicios/CtaBanda";
import { proyectos } from "@/data/proyectos";
import { whatsappLink } from "@/lib/config";

export const metadata = {
  title: "Tiendas Online | Savia",
  description: "Tiendas propias, sin comisión de marketplace, con tus clientes y tus datos.",
};

// Datos de uso único de esta página, directo acá (mismo criterio
// que ya venimos aplicando: sin repetición no hace falta archivo aparte)
const diferencias = [
  { numero: "01", titulo: "Las comisiones", descripcion: "En un marketplace pagás un porcentaje por cada venta, siempre. En tu tienda, esa comisión no existe: vendés y te lo quedás vos." },
  { numero: "02", titulo: "Los datos del cliente", descripcion: "En un marketplace no sabés quién te compró de verdad. En tu tienda, esos contactos son tuyos para siempre." },
  { numero: "03", titulo: "Tu marca", descripcion: "En una plataforma, tu producto se ve igual que el de al lado. En tu tienda, la marca sos vos, de punta a punta." },
  { numero: "04", titulo: "Las reglas del juego", descripcion: "En un marketplace, las reglas las pone la plataforma y pueden cambiar. Tu tienda funciona con tus propias reglas." },
];

const procesoTienda = [
  { numero: "01", titulo: "Nos contás qué vendés", descripcion: "Una charla para entender tu catálogo, cómo cobrás hoy y qué necesitás resolver." },
  { numero: "02", titulo: "Definimos tu tienda", descripcion: "Diseño, estructura, catálogo y cómo se va a ver cada producto." },
  { numero: "03", titulo: "La construimos y cargamos", descripcion: "Armamos la tienda con WooCommerce y configuramos el cobro con Mercado Pago." },
  { numero: "04", titulo: "Abrís tu tienda", descripcion: "Tu tienda queda online, lista para vender y con soporte para lo que necesites." },
];

const faqTiendas = [
  { pregunta: "Ya vendo por Instagram y Mercado Libre, ¿cómo suma una tienda?", respuesta: "Sumás un canal propio, sin comisión ni depender de que la plataforma te muestre o no." },
  { pregunta: "¿Puedo cargar los productos yo?", respuesta: "Sí, la tienda queda armada para que vos mismo puedas cargar y editar productos cuando quieras." },
  { pregunta: "¿Cómo funciona el envío?", respuesta: "Se integra con los medios de envío que uses hoy, o dejamos coordinación manual si preferís." },
  { pregunta: "¿Puedo facturar electrónicamente desde la tienda?", respuesta: "Sí, se puede integrar con AFIP para emitir factura electrónica desde cada venta." },
  { pregunta: "¿Cuántos productos puedo tener?", respuesta: "No hay límite de catálogo, tu tienda crece con tu negocio." },
  { pregunta: "¿Cuánto cuesta tener una tienda online?", respuesta: "Depende del catálogo y lo que necesites integrar. Escribinos y te contamos, sin cargo." },
];

const incluye = [
  "Diseño de tienda con tu identidad de marca",
  "Catálogo de productos ilimitado",
  "Cobro integrado con Mercado Pago",
  "Envíos configurados según tu operatoria",
  "Panel para cargar y editar productos vos mismo",
  "Certificado SSL y hosting incluido el primer año",
  "Optimizada para celular y escritorio",
  "Soporte técnico durante el lanzamiento",
];

export default function TiendasOnlinePage() {
  const proyectosHero = proyectos.filter((p) => p.categoria === "Tienda online").slice(0, 5);
  const angulos = ["-6deg", "4deg", "-3deg", "7deg", "-8deg"];

  return (
    <main>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
              Tiendas online sin comisión
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Tu tienda propia. Sin comisión de marketplace.
            </h1>
            <p className="mt-6 text-foreground/60 text-lg max-w-md">
              Armamos tiendas con WooCommerce que son tuyas de verdad: cobrás
              con Mercado Pago, los datos son tuyos y los clientes también.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button as="a" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Quiero mi presupuesto
              </Button>
              <Button as="a" href="#vitrina" variant="secondary">
                Ver tiendas reales
              </Button>
            </div>
          </div>

          {/*
      Contenedor relativo con altura fija: el "lienzo" donde
      posicionamos los 2 dispositivos superpuestos.
    */}
          <div className="relative h-[420px] hidden md:block">
            {/* LAPTOP: más grande, atrás, centrada-izquierda */}
            <div className="absolute left-0 top-0 w-[85%]">
              <div className="rounded-t-xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-video">
                <img
                  src={proyectosHero[1]?.imagen}
                  alt="Tienda online en escritorio"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="h-3 bg-neutral-700 rounded-b-md mx-6" />
            </div>

            {/* CELULAR: más chico, adelante (por orden en el HTML, no
          necesita z-index), abajo a la derecha */}
            <div className="absolute right-0 bottom-0 w-[30%] max-w-[170px]">
              <div className="rounded-3xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-[9/19] shadow-2xl">
                <img
                  src={proyectosHero[1]?.imagen || proyectosHero[0]?.imagen}
                  alt="Tienda online en celular"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TODO LO QUE INCLUYE ============ */}
<section className="bg-background">
  <div className="mx-auto max-w-6xl px-4 py-24">
    <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
      Qué incluye
    </p>
    <h2 className="text-3xl md:text-4xl font-bold max-w-xl">
      Todo lo que te llevás con tu tienda
    </h2>

    {/* 1 columna mobile, 2 en desktop */}
    <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
      {incluye.map((item) => (
        <li key={item} className="flex items-start gap-3">
          {/* Check en SVG, mismo criterio que otros íconos del
              proyecto: escala prolijo, currentColor hereda el
              color del texto */}
          <svg className="w-5 h-5 shrink-0 text-savia-cyan mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-foreground/80">{item}</span>
        </li>
      ))}
    </ul>
  </div>
</section>

      {/* ============ VENDER SIN ALQUILAR LA VIDRIERA ============ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Para quién es</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Vender online sin alquilar la vidriera de otro
            </h2>
          </div>
          <p className="text-foreground/60 leading-relaxed">
            Cuando vendés en un marketplace, la tienda no es tuya: pagás comisión
            por cada venta y el comprador queda registrado como cliente de la
            plataforma, no tuyo. Con tienda propia, esa vuelta se acorta: el
            cliente compra sobre tu marca, sin intermediario.
          </p>
        </div>
      </section>

      {/* ============ VITRINA (marquee) ============ */}
      <section id="vitrina" className="bg-background">
        <div className="mx-auto max-w-6xl px-4 pt-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">La vitrina</p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
            Tiendas nuestras, vendiendo ahora
          </h2>
          <p className="mt-4 text-foreground/60 max-w-lg">
            Cada marco es una tienda real, capturada como está online hoy.
          </p>
        </div>
        <Marquee categoria="Tienda online" />
      </section>

      {/* ============ LA DIFERENCIA (4 tarjetas) ============ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Tienda propia vs. marketplace</p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
            La diferencia se nota en cada venta
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
            {diferencias.map((item) => (
              <div key={item.numero}>
                <p className="text-sm font-semibold text-savia-cyan">{item.numero}</p>
                <h3 className="mt-2 font-semibold">{item.titulo}</h3>
                <p className="mt-2 text-sm text-foreground/60">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ GRID DE PROYECTOS ============ */}
      <GridProyectos
        categoria="Tienda online"
        eyebrow="De cerca"
        titulo="Elegí una y metete adentro"
        bajada="Pasá el mouse sobre cualquier tienda y recorrela por dentro, como si fueras a comprar."
      />

      {/* ============ CÓMO TRABAJAMOS ============ */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Cómo trabajamos</p>
          <h2 className="text-3xl md:text-5xl font-bold max-w-2xl">
            De la primera charla a la primera venta
          </h2>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
            {procesoTienda.map((paso) => (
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
      <FAQAcordeon items={faqTiendas} titulo="Lo que todos preguntan antes de arrancar" />
    </main>
  );
}