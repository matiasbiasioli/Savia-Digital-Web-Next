import Button from "@/components/ui/Button";
import { whatsappLink } from "@/lib/config";

export default function CTAFinal() {
  return (
    <section className="relative overflow-hidden mx-auto max-w-6xl px-4 py-32 md:py-40 text-center">
      {/* Punto decorativo, como el detalle sutil de la referencia */}
      <div className="absolute top-1/2 right-8 w-3 h-3 rounded-full border-2 border-savia-violet hidden md:block" />

      <h2 className="text-5xl md:text-7xl font-bold tracking-tight max-w-3xl mx-auto">
        Contanos tu proyecto
      </h2>

      <p className="mt-6 text-foreground/60 max-w-lg mx-auto text-lg">
        Escribinos por WhatsApp y en el día tenés respuesta: cómo lo
        encararíamos, en cuánto tiempo y cuánto sale.
      </p>

      <div className="mt-10">
        <Button
          as="a"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg px-8 py-4"
        >
          Escribinos por WhatsApp
        </Button>
      </div>

      <p className="mt-6 text-sm text-foreground/40 tracking-wide">
        SAVIADIGITALESTUDIO@GMAIL.COM
      </p>
    </section>
  );
}