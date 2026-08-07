import Button from "@/components/ui/Button";
import { whatsappLink } from "@/lib/config";

export default function CTABanda() {
    return (
        // Ancho completo (sin max-w acá, ese va en el div interno),
        // fondo sólido de marca en vez de negro naranja de la referencia
        <section className="bg-savia-violet">
            <div className="mx-auto max-w-6xl px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="font-heading font-semibold text-white text-lg md:text-xl max-w-xl">
                    Contanos tu negocio y te decimos cómo lo encararíamos. Presupuesto sin cargo, respuesta en el día.
                </p>
                <Button
                    as="a"
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white! text-savia-violet! hover:bg-white/90! shrink-0"
                >
                    Escribinos por WhatsApp
                </Button>
            </div>
        </section>
    );
}