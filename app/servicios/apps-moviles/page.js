import Button from "@/components/ui/Button";
import PhoneFrame from "@/components/ui/PhoneFrame";
import GridProyectos from "@/components/servicios/GridProyectos";
import FAQAcordeon from "@/components/servicios/FaqAcordeon";
import CTABanda from "@/components/servicios/CtaBanda";
import { proyectos } from "@/data/proyectos";
import { whatsappLink } from "@/lib/config";

export const metadata = {
    title: "Aplicaciones Móviles | Savia",
    description: "Apps nativas o híbridas para iOS y Android, pensadas para tu negocio.",
};

// Funcionalidades destacadas, flotando alrededor del celular.
// Cada una con posición y delay propios para el efecto "float"
// desincronizado (mismo criterio que la sección Responsive del home).
const funciones = [
    { texto: "Notificaciones push", pos: "top-4 -left-4 md:-left-12", delay: "0s" },
    { texto: "Funciona offline", pos: "top-1/3 -right-4 md:-right-16", delay: "0.8s" },
    { texto: "iOS & Android", pos: "bottom-24 -left-8 md:-left-20", delay: "1.6s" },
    { texto: "Pagos integrados", pos: "bottom-8 -right-4 md:-right-10", delay: "2.4s" },
];

const beneficios = [
    { titulo: "Rendimiento nativo", descripcion: "La app corre fluida, sin la lentitud de una web abierta desde el navegador — se siente como cualquier app que ya usás." },
    { titulo: "Funciona sin conexión", descripcion: "Lo esencial de tu app sigue disponible aunque el usuario pierda señal, y sincroniza solo cuando vuelve a tener internet." },
    { titulo: "Notificaciones push", descripcion: "Volvé a aparecer en la pantalla de tu usuario cuando lo necesites: una promo, un recordatorio, una novedad." },
    { titulo: "Publicada en las tiendas", descripcion: "Nos encargamos de subir tu app a App Store y Google Play, con todo lo que cada tienda pide para aprobarla." },
];

const procesoApp = [
    { numero: "01", titulo: "Definimos el alcance", descripcion: "Qué funciones necesita tu app y para qué usuario, antes de tocar una pantalla." },
    { numero: "02", titulo: "Diseñamos las pantallas", descripcion: "Cada pantalla pensada para el pulgar, no para el mouse: mobile-first de verdad." },
    { numero: "03", titulo: "Desarrollamos y probamos", descripcion: "Construimos la app y la probamos en dispositivos reales, no solo en simulador." },
    { numero: "04", titulo: "Publicamos en las tiendas", descripcion: "Subimos tu app a App Store y Google Play, gestionando la aprobación de cada una." },
];

const faqApps = [
    { pregunta: "¿La app es nativa o híbrida?", respuesta: "Depende de tu caso: para la mayoría de los negocios, una app híbrida rinde igual de bien y sale más accesible." },
    { pregunta: "¿Funciona en iPhone y Android?", respuesta: "Sí, se desarrolla una sola vez y funciona en ambos sistemas." },
    { pregunta: "¿Puedo actualizarla después de publicada?", respuesta: "Sí, las actualizaciones son parte normal del ciclo de vida de cualquier app." },
    { pregunta: "¿Necesito cuenta de desarrollador en las tiendas?", respuesta: "Sí, se necesita una cuenta en cada tienda a tu nombre; te ayudamos a crearlas si no las tenés." },
    { pregunta: "¿Cuánto tarda la aprobación de las tiendas?", respuesta: "Google Play suele aprobar en horas; App Store puede tardar unos días — depende de cada revisión." },
    { pregunta: "¿Cuánto cuesta una app?", respuesta: "Depende del alcance y las funciones que necesite. Escribinos y te contamos, sin cargo." },
];

export default function AppsMovilesPage() {
    const proyectosApps = proyectos.filter((p) => p.categoria === "Apps móviles");
    const celular = proyectosApps[0]?.imagen || "/proyectos/proyecto-1.png";

    return (
        <main>
            {/* ============ HERO: texto izquierda, celular + funciones derecha ============ */}
            <section className="relative overflow-hidden bg-background">
                <div className="mx-auto max-w-6xl px-4 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
                            Aplicaciones móviles
                        </p>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                            Tu negocio, en el bolsillo de tu cliente
                        </h1>
                        <p className="mt-6 text-foreground/60 text-lg max-w-md">
                            Apps para iOS y Android que tus clientes usan todos los días,
                            no una web más que abren una vez y se olvidan.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Button as="a" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                                Quiero mi presupuesto
                            </Button>
                            <Button as="a" href="#proyectos" variant="secondary">
                                Ver apps reales
                            </Button>
                        </div>
                    </div>

                    {/* Columna derecha: celular centrado dentro de su mitad,
        con las funciones flotando alrededor */}
                    <div className="relative h-[420px] hidden md:flex items-center justify-center">
                        <div className="relative w-56">
                            <PhoneFrame imagen={celular} alt="Vista previa de una app" />

                            {funciones.map((f) => (
                                <div
                                    key={f.texto}
                                    style={{ animationDelay: f.delay }}
                                    className={`absolute ${f.pos} animate-[float_5s_ease-in-out_infinite] bg-surface border border-surface-border rounded-full px-4 py-2 text-sm font-medium shadow-xl whitespace-nowrap`}
                                >
                                    {f.texto}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ BENEFICIOS (4 tarjetas) ============ */}
            <section className="bg-surface">
                <div className="mx-auto max-w-6xl px-4 py-24">
                    <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Por qué una app</p>
                    <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
                        Lo que una web no te puede dar
                    </h2>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {beneficios.map((b) => (
                            <div key={b.titulo} className="rounded-xl border border-surface-border bg-background p-6">
                                <h3 className="font-semibold text-lg">{b.titulo}</h3>
                                <p className="mt-2 text-sm text-foreground/60">{b.descripcion}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ PROYECTOS ============ */}
            <div id="proyectos">
                <GridProyectos
                    categoria="Apps móviles"
                    eyebrow="Apps reales"
                    titulo="Algunas apps que desarrollamos"
                    bajada="Pasá el mouse sobre cualquiera para ver más pantallas."
                />
            </div>

            {/* ============ CÓMO TRABAJAMOS ============ */}
            <section className="bg-background">
                <div className="mx-auto max-w-6xl px-4 py-24">
                    <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Cómo trabajamos</p>
                    <h2 className="text-3xl md:text-5xl font-bold max-w-2xl">
                        De la idea a las tiendas de apps
                    </h2>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
                        {procesoApp.map((paso) => (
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
            <FAQAcordeon items={faqApps} titulo="Lo que todos preguntan antes de arrancar" />
        </main>
    );
}