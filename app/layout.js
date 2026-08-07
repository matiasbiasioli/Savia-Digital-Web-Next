import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Footer from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const WHATSAPP_NUMBER = "5491157011071";
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

export const metadata = {
  title: "Savia | Diseño y desarrollo web",
  description: "Diseño y desarrollo de sitios web a medida, tiendas online y automatizaciones.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}>

        {/* ============================================================
    NAVBAR
    ============================================================ */}
        <header className="relative z-50 border-b border-neutral-800">
          <nav className="mx-auto max-w-6xl px-4 py-4 grid grid-cols-[1fr_auto_1fr] items-center">

            {/* Logo, siempre lleva a Inicio */}
            <Link href="/" className="font-bold text-lg tracking-tight justify-self-start">
              SAVIA
            </Link>

            <div className="hidden md:flex items-center gap-6 text-sm text-foreground/70 justify-self-center">
              {/* Ítem explícito "Inicio", además del logo */}
              <Link href="/" className="hover:text-savia-cyan transition-colors">
                Inicio
              </Link>

              {/*
        SERVICIOS con submenú desplegable.

        "group" en el div padre + "group-hover:" en el hijo es un
        patrón de Tailwind para mostrar/ocultar algo al hacer hover,
        SIN escribir JavaScript. 
        "relative" en el padre + "absolute" en el submenú es lo que
        permite que el submenú "flote" sobre el resto del contenido
        sin empujarlo hacia abajo.
      */}
              <div className="relative group">
                <button className="flex items-center gap-1 hover:text-savia-cyan transition-colors cursor-pointer">
                  Servicios
                  {/* Flechita hacia abajo, en SVG puro (sin librería) */}
                  <svg
                    className="w-3 h-3 mt-0.5 transition-transform group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/*
          Submenú oculto por defecto (opacity-0 + invisible),
          que aparece con group-hover.
        */}
                <div className="absolute top-full left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="mt-2 bg-surface border border-surface-border rounded-xl py-2 w-56 shadow-xl">
                    <Link href="/servicios/diseno-web" className="block px-4 py-2 hover:text-savia-cyan hover:bg-surface-border transition-colors">
                      Diseño web
                    </Link>
                    <Link href="/servicios/tiendas-online" className="block px-4 py-2 hover:text-savia-cyan hover:bg-surface-border transition-colors">
                      Tiendas online
                    </Link>
                    <Link href="/servicios/apps-moviles" className="block px-4 py-2 hover:text-savia-cyan hover:bg-surface-border transition-colors">
                      Aplicaciones móviles
                    </Link>
                    <Link href="/servicios/rediseno-web" className="block px-4 py-2 hover:text-savia-cyan hover:bg-surface-border transition-colors">
                      Rediseño web
                    </Link>
                  </div>
                </div>
              </div>

              <Link href="/portafolio" className="hover:text-savia-cyan transition-colors">
                Portfolio
              </Link>
              <Link href="/blog" className="hover:text-savia-cyan transition-colors">
                Blog
              </Link>
              <Link href="/nosotros" className="hover:text-savia-cyan transition-colors">
                Nosotros
              </Link>
              <Link href="/contacto" className="hover:text-savia-cyan transition-colors">
                Contacto
              </Link>
            </div>
            {/* TOGGLE DARK/LIGHT THEME */}
            <div className="flex items-center gap-3 justify-self-end">
              <ThemeToggle />
              {/*BOTÓN DE CONTACTO con ícono de WhatsApp. */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white rounded-full bg-savia-violet px-5 py-2.5 text-sm font-medium hover:bg-savia-violet-dark transition-colors"
              >
                {/* Ícono de WhatsApp en SVG puro. */}
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 01-1.26-4.42c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.74 2.66 4.22 3.73.59.25 1.05.4 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.28z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </nav>
        </header>

        {/* Acá se inserta el contenido de la página actual
            (home, blog, contacto, etc.) */}
        {children}

        <Footer />

      </body>
    </html>
  );
}