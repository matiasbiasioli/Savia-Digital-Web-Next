import Link from "next/link";
import { getAllPostsMeta } from "@/lib/posts";

export const metadata = {
  title: "Blog | Savia",
  description: "Notas sobre diseño, desarrollo web y estrategia digital.",
};

export default function BlogPage() {
  const posts = getAllPostsMeta();
  const [destacado, ...resto] = posts;

  return (
    <main className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <p className="text-sm font-medium text-savia-cyan mb-4 tracking-wide uppercase">
          Blog
        </p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl">
          Ideas sobre diseño, código y estrategia digital
        </h1>

        {posts.length === 0 ? (
          <p className="mt-16 text-foreground/40">Todavía no hay posts publicados.</p>
        ) : (
          <>
            {/* POST DESTACADO: el más reciente, en formato grande,
                imagen + texto lado a lado */}
            <Link
              href={`/blog/${destacado.slug}`}
              className="group mt-16 grid md:grid-cols-2 gap-8 items-center rounded-2xl border border-surface-border bg-surface overflow-hidden"
            >
              {destacado.cover && (
                <div className="h-64 md:h-full overflow-hidden">
                  <img
                    src={destacado.cover}
                    alt={destacado.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-8">
                <div className="flex items-center gap-3 text-xs text-savia-cyan mb-3">
                  <span className="rounded-full border border-savia-cyan/40 px-3 py-1 uppercase tracking-wide">
                    {destacado.category}
                  </span>
                  <span className="text-foreground/40">{destacado.tiempoLectura} min de lectura</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold group-hover:text-savia-cyan transition-colors">
                  {destacado.title}
                </h2>
                <p className="mt-3 text-foreground/60">{destacado.excerpt}</p>
                <p className="mt-4 text-sm text-foreground/40">{destacado.date}</p>
              </div>
            </Link>

            {/* RESTO DE POSTS: grid más chico, con imagen arriba */}
            {resto.length > 0 && (
              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                {resto.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group block"
                  >
                    {post.cover && (
                      <div className="h-44 rounded-xl overflow-hidden mb-4">
                        <img
                          src={post.cover}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="flex items-center gap-3 text-xs text-savia-cyan mb-2">
                      <span className="rounded-full border border-savia-cyan/40 px-3 py-1 uppercase tracking-wide">
                        {post.category}
                      </span>
                      <span className="text-foreground/40">{post.tiempoLectura} min</span>
                    </div>
                    <h3 className="font-semibold group-hover:text-savia-cyan transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-foreground/60">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}