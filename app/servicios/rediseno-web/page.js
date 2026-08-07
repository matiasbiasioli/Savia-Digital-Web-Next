import Button from "@/components/ui/Button";
import BrowserFrame from "@/components/ui/BrowserFrame";
import GridProyectos from "@/components/servicios/GridProyectos";
import FAQAcordeon from "@/components/servicios/FaqAcordeon";
import CTABanda from "@/components/servicios/CtaBanda";
import { whatsappLink } from "@/lib/config";

export const metadata = {
    title: "Rediseño Web | Savia",
    description: "Renovamos tu web cuidando tu posicionamiento en Google.",
};

const ANTES = "/proyectos/saviadigital.png";
const DESPUES = "/proyectos/rediseno-despues.png";

const senales = [
    { numero: "01", titulo: "Se ve mal en el celular", descripcion: "Textos chicos, botones difíciles de tocar. La mayoría de tus visitas entra desde el teléfono — ahí es donde más pesa." },
    { numero: "02", titulo: "No la podés editar", descripcion: "Cambiar un precio o una foto depende de alguien que no está o tarda semanas. Lo que no se puede tocar, se desactualiza." },
    { numero: "03", titulo: "No aparece o no carga", descripcion: "Tarda en abrir o no figura cuando te buscan por lo que hacés. Una web lenta es casi lo mismo que no tener web." },
    { numero: "04", titulo: "Ya no representa lo que sos", descripcion: "Ofrecés cosas que no están, mostrás trabajos viejos. Quien entra se lleva una idea equivocada de tu negocio." },
];

const incluyeDiagnostico = [
    "Revisamos tu sitio actual: qué se rescata, qué se rehace",
    "Miramos cómo aparecés hoy en Google, para no romper nada al migrar",
    "Relevamos textos y fotos que todavía sirven",
    "Te devolvemos un panorama claro antes de tocar una sola línea",
];

const incluyeRediseno = [
    "Diseño nuevo desde cero, con tu identidad — no una plantilla genérica",
    "Reescribimos el contenido para que cuente lo que sos hoy",
    "Responsive revisado pantalla por pantalla: celular, tablet y escritorio",
    "Estructura pensada para que quien entra encuentre lo que busca",
];

const incluyeMigracion = [
    "Redirecciones para no perder lo que ya ganaste en Google",
    "Tu dominio y tus casillas de mail siguen intactos",
    "La web nueva queda editable, y te enseñamos a usarla",
    "El sitio viejo sigue online hasta el momento del cambio",
];

const procesoRediseno = [
    { numero: "01", titulo: "Diagnóstico", descripcion: "Miramos tu sitio actual con vos: qué funciona, qué quedó viejo, qué posición tenés en Google." },
    { numero: "02", titulo: "Rescate", descripcion: "Separamos lo que sirve — textos, fotos, contenido con historia — para no arrancar de cero." },
    { numero: "03", titulo: "Diseño y contenido", descripcion: "Armamos la web nueva aparte, sin tocar la que está online, con tu identidad." },
    { numero: "04", titulo: "Revisión con vos", descripcion: "La ves funcionando antes de publicar, en desktop y celular. Ajustamos hasta que la sientas tuya." },
    { numero: "05", titulo: "Cambio de llave", descripcion: "Publicamos con las redirecciones hechas. Tu web vieja se apaga recién cuando la nueva ya está andando." },
];

const faqRediseno = [
    { pregunta: "¿Voy a perder mi posicionamiento en Google?", respuesta: "Cuidarlo es central en el trabajo: armamos redirecciones de cada URL vieja a la nueva, para que Google entienda la mudanza." },
    { pregunta: "¿Qué pasa con mi dominio y mis mails?", respuesta: "Quedan intactos. El rediseño cambia la web, no toca lo demás." },
    { pregunta: "¿Sirve el contenido que ya tengo?", respuesta: "En general sí, y lo aprovechamos. Textos y fotos se rescatan y se reescriben para la web nueva." },
    { pregunta: "¿Y si mi web la hizo otra persona o agencia?", respuesta: "No hay problema, es lo más común. Solo necesitamos los accesos y nos encargamos del resto." },
    { pregunta: "¿La puedo editar yo después?", respuesta: "Sí, la web queda armada para que puedas cambiar contenido vos, y te capacitamos para manejarla." },
    { pregunta: "¿Mi web actual sigue online mientras tanto?", respuesta: "Sí, todo el tiempo. La nueva se construye en paralelo, el cambio se hace recién al final." },
];

export default function RedisenoWebPage() {
    return (
        <main>
            {/* ============ HERO ============ */}
            <section className="bg-background">
                <div className="mx-auto max-w-6xl px-4 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
                            Rediseño web
                        </p>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                            Tu web fue una buena decisión. En su momento.
                        </h1>
                        <p className="mt-6 text-foreground/60 text-lg max-w-md">
                            Los negocios crecen, las webs quedan. Renovamos tu sitio para
                            que vuelva a estar a la altura de lo que hacés hoy, sin perder
                            lo que ya ganaste en Google.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Button as="a" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                                Quiero mi presupuesto
                            </Button>
                            <Button as="a" href="#antes-despues" variant="secondary">
                                Ver el antes y después
                            </Button>
                        </div>
                    </div>

                    {/* 2 tablets superpuestas, mostrando el sitio nuevo */}
                    <div className="relative h-[420px] hidden md:block">
                        <div className="absolute left-0 top-4 w-[60%] max-w-[280px]">
                            <div className="rounded-2xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-[3/4] shadow-2xl">
                                <img src={DESPUES} alt="Sitio rediseñado, vista 1" className="w-full h-full object-cover object-top" />
                            </div>
                        </div>
                        <div className="absolute right-0 bottom-0 w-[60%] max-w-[280px]">
                            <div className="rounded-2xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-[3/4] shadow-2xl">
                                <img src={DESPUES} alt="Sitio rediseñado, vista 2" className="w-full h-full object-cover object-bottom" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ PARA QUIÉN ES ============ */}
            <section className="bg-surface">
                <div className="mx-auto max-w-6xl px-4 py-24">
                    <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Para quién es</p>
                    <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
                        Una web que envejeció no es un error. Dejarla así, sí.
                    </h2>
                    <p className="mt-6 text-foreground/60 max-w-xl leading-relaxed">
                        Cuando armaste tu sitio, era el correcto. El tema es que tu negocio
                        siguió: sumaste servicios, cambiaste el foco, creciste — y la web
                        quedó contando una versión vieja de vos. Rediseñar no es tirar todo
                        y empezar de cero: rescatamos lo que sirve y construimos encima
                        una web que sí te representa.
                    </p>
                </div>
            </section>

            {/* ============ ANTES Y DESPUÉS + SEÑALES ============ */}
            <section id="antes-despues" className="bg-background">
                <div className="mx-auto max-w-6xl px-4 py-24">
                    <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">El antes y después</p>
                    <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
                        Si te pasa alguna de estas cuatro cosas, a tu web le llegó la hora
                    </h2>

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div>
                            <p className="text-xs text-foreground/40 mb-3 tracking-wide uppercase">Antes</p>
                            <div className="rounded-t-xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-video">
                                <img src={ANTES} alt="Sitio antes del rediseño" className="w-full h-full object-cover object-top" />
                            </div>
                            <div className="h-3 bg-neutral-700 rounded-b-md mx-6" />
                        </div>

                        <div>
                            <p className="text-xs text-savia-cyan mb-3 tracking-wide uppercase">Después</p>
                            <div className="rounded-t-xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-video">
                                <img src={DESPUES} alt="Sitio después del rediseño" className="w-full h-full object-cover object-top" />
                            </div>
                            <div className="h-3 bg-neutral-700 rounded-b-md mx-6" />
                        </div>
                    </div>

                    <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
                        {senales.map((s) => (
                            <div key={s.numero}>
                                <p className="text-sm font-semibold text-savia-cyan">{s.numero}</p>
                                <h3 className="mt-2 font-semibold">{s.titulo}</h3>
                                <p className="mt-2 text-sm text-foreground/60">{s.descripcion}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ QUÉ INCLUYE ============ */}
            <section className="bg-surface">
                <div className="mx-auto max-w-6xl px-4 py-24">
                    <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Qué incluye</p>
                    <h2 className="text-3xl md:text-4xl font-bold max-w-xl mb-12">
                        Qué incluye el rediseño
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { titulo: "El diagnóstico", items: incluyeDiagnostico },
                            { titulo: "El rediseño", items: incluyeRediseno },
                            { titulo: "La migración segura", items: incluyeMigracion },
                        ].map((bloque) => (
                            <div key={bloque.titulo}>
                                <h3 className="font-semibold text-lg mb-4">{bloque.titulo}</h3>
                                <ul className="space-y-3">
                                    {bloque.items.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-foreground/70">
                                            <svg className="w-4 h-4 shrink-0 text-savia-cyan mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ PROYECTOS DE ESTA CATEGORÍA ============ */}
            <GridProyectos
                categoria="Rediseño web"
                eyebrow="Cómo se ve"
                titulo="Webs que volvieron a representar a su negocio"
                bajada="Pasá el mouse sobre cualquiera y recorrela por dentro."
            />

            {/* ============ CÓMO TRABAJAMOS ============ */}
            <section className="bg-surface">
                <div className="mx-auto max-w-6xl px-4 py-24">
                    <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">Cómo trabajamos</p>
                    <h2 className="text-3xl md:text-5xl font-bold max-w-2xl">
                        Del sitio viejo al nuevo, sin saltos al vacío
                    </h2>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-5 gap-8">
                        {procesoRediseno.map((paso) => (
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
            <FAQAcordeon items={faqRediseno} titulo="Lo que todos preguntan antes de arrancar" />
        </main>
    );
}