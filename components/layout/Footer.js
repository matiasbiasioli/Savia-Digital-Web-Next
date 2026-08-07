import Link from "next/link";
import { getAllPostsMeta } from "@/lib/posts";
import { redes } from "@/data/redes";
import { whatsappLink } from "@/lib/config";

export default function Footer() {
    // Traemos los posts reales y nos quedamos con los 2 más nuevos
    const ultimosPosts = getAllPostsMeta().slice(0, 2);

    return (
        <footer className="border-t border-neutral-800 mt-24">
            <div className="mx-auto max-w-6xl px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Marca + descripción + redes, ocupa 2 columnas en desktop */}
                <div className="md:col-span-2">
                    <p className="text-2xl font-bold">SAVIA</p>
                    <p className="mt-4 text-foreground/60 text-sm max-w-xs">
                        Desarrollo web, tiendas online y diseño digital. Hacemos crecer tu negocio.
                    </p>
                    <div className="flex gap-3 mt-6">
                        {redes.map((red) => (
                            <a
                                key={red.nombre}
                                href={red.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={red.nombre}
                                className="w-9 h-9 rounded-full bg-surface border border-surface-border flex items-center justify-center text-xs hover:border-savia-cyan hover:text-savia-cyan transition-colors"
                            >
                                {/* Iniciales como placeholder simple; se puede
                    cambiar por íconos SVG de marca más adelante */}
                                {red.nombre[0]}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Menú principal */}
                <div>
                    <p className="font-semibold mb-4">Menú</p>
                    <div className="flex flex-col gap-2 text-sm text-foreground/60">
                        <Link href="/" className="hover:text-savia-cyan transition-colors">Inicio</Link>
                        <Link href="/servicios" className="hover:text-savia-cyan transition-colors">Servicios</Link>
                        <Link href="/portfolio" className="hover:text-savia-cyan transition-colors">Portfolio</Link>
                        <Link href="/blog" className="hover:text-savia-cyan transition-colors">Blog</Link>
                        <Link href="/contacto" className="hover:text-savia-cyan transition-colors">Contacto</Link>
                    </div>
                </div>

                {/* Posts recientes, traídos del blog real */}
                <div>
                    <p className="font-semibold mb-4">Posts recientes</p>
                    <div className="flex flex-col gap-3 text-sm">
                        {ultimosPosts.map((post) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="text-foreground/60 hover:text-savia-cyan transition-colors"
                            >
                                {post.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Barra de contacto + copyright */}
            <div className="border-t border-neutral-800">
                <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-foreground/50">
                    <p>© {new Date().getFullYear()} Savia — Desarrollo web y diseño digital.</p>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-savia-cyan transition-colors">
                        {new URL(whatsappLink).pathname.replace("/", "")}
                    </a>
                </div>
            </div>
        </footer>
    );
}