import PortafolioGrid from "@/components/portafolio/PortafolioGrid";
import HeroPortafolio from "@/components/portafolio/HeroPortafolio";
import CTAFinal from "@/components/home/CtaFinal";

export const metadata = {
  title: "Proyectos | Savia",
  description: "Sitios web y tiendas online que diseñamos y desarrollamos.",
};

export default function ProyectosPage() {
  return (
    <main>
      <HeroPortafolio />
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <PortafolioGrid />
        </div>
      </section>

      <CTAFinal />
    </main>
  );
}