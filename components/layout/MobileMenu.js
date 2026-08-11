"use client";

import { useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/config";

export default function MobileMenu() {
    const [abierto, setAbierto] = useState(false);

    function cerrar() {
        setAbierto(false);
    }

    return (
        <div className="flex md:hidden">
            {/*
        BOTÓN HAMBURGUESA
      */}
            <button
                onClick={() => setAbierto(!abierto)}
                aria-label="Abrir menú"
                className="relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 cursor-pointer z-50"
            >
                <span
                    className={`block w-6 h-0.5 bg-foreground rounded-full transition-all duration-300 ${abierto ? "rotate-45 translate-y-2" : ""
                        }`}
                />
                <span
                    className={`block w-6 h-0.5 bg-foreground rounded-full transition-all duration-300 ${abierto ? "opacity-0" : "opacity-100"
                        }`}
                />
                <span
                    className={`block w-6 h-0.5 bg-foreground rounded-full transition-all duration-300 ${abierto ? "-rotate-45 -translate-y-2" : ""
                        }`}
                />
            </button>

            {/*
        PANEL DEL MENÚ
      */}
            <div
                className={`fixed inset-0 top-[73px] bg-background z-40 transition-opacity duration-300 ${abierto ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
            >
                <nav className="flex flex-col gap-6 px-6 py-10 text-lg">
                    <Link href="/" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Inicio
                    </Link>
                    <Link href="/servicios/diseno-web" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Diseño web
                    </Link>
                    <Link href="/servicios/tiendas-online" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Tiendas online
                    </Link>
                    <Link href="/servicios/apps-moviles" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Aplicaciones móviles
                    </Link>
                    <Link href="/servicios/rediseno-web" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Rediseño web
                    </Link>
                    <Link href="/portafolio" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Portfolio
                    </Link>
                    <Link href="/blog" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Blog
                    </Link>
                    <Link href="/nosotros" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Nosotros
                    </Link>
                    <Link href="/contacto" onClick={cerrar} className="hover:text-savia-cyan transition-colors">
                        Contacto
                    </Link>
                    <a

                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 rounded-full bg-savia-violet text-white text-center font-medium py-3"
                    >
                        Escribinos por WhatsApp
                    </a>
                </nav>
            </div>
        </div>
    );
}