// ============================================================
// app/page.js — Home
// ------------------------------------------------------------
// Esta es la página de inicio de la web (la carpeta raíz "app/"
// corresponde a la URL "/").
// ============================================================
import Hero from "@/components/home/Hero"
import Servicios from "@/components/home/Servicios";
import Portfolio from "@/components/home/Portfolio"
import Responsive from "@/components/home/Responsive";
import ComoTrabajamos from "@/components/home/ComoTrabajamos";
import Faq from "@/components/home/Faq"
import Faqb from "@/components/home/FaqBubbles"
import CtaFinal from "@/components/home/CtaFinal"


export default function Home() {
  return (
    <main>
      <Hero />
      <Portfolio />
      <Servicios />
      <Responsive />
      <ComoTrabajamos />
      <Faq />
      <CtaFinal />
    </main>
  );
}