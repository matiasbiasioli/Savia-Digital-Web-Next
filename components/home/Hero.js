import Link from "next/link";
import Button from "@/components/ui/Button";
import { whatsappLink } from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-savia-violet/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 -right-40 w-96 h-96 bg-savia-cyan/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
        <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
          Diseño & Desarrollo Web
        </p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl">
          Diseñamos tu presencia web para tu marca o proyecto.
        </h1>
        <p className="mt-6 text-lg text-foreground/70 max-w-xl">
          Sitios web a medida, rápidos y pensados para que tu negocio
          se vea tan profesional online como lo es en la vida real.
        </p>

        <div className="mt-10 flex flex-col md:flex-row gap-4">
          <Button as="a" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Escribinos
          </Button>
          <Button as={Link} href="/portafolio" variant="secondary">
            Ver proyectos
          </Button>
        </div>

        <div className="hidden md:flex justify-center mt-20">
          <div className="w-6 h-10 rounded-full border-2 border-foreground/25 flex justify-center pt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-savia-cyan animate-[scroll-dot_1.5s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
    </section>
  );
}