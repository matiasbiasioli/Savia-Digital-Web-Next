import Link from "next/link";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";

// Le dice a Next.js, en el build, cuáles son todos los slugs
// posibles — así cada post se genera como HTML estático.
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

// El componente de la página. Recibe "params" (la parte variable
// de la URL), y con el slug busca el post correspondiente.
export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return (
    <main className="bg-background">
      <article className="mx-auto max-w-3xl px-4 py-24 md:py-32">
        <Link href="/blog" className="text-sm text-savia-cyan hover:underline">
          ← Volver al blog
        </Link>

        <div className="flex items-center gap-3 text-xs text-savia-cyan mt-8 mb-4">
          <span className="rounded-full border border-savia-cyan/40 px-3 py-1 uppercase tracking-wide">
            {post.category}
          </span>
          <span className="text-foreground/40">{post.tiempoLectura} min de lectura</span>
          <span className="text-foreground/40">·</span>
          <span className="text-foreground/40">{post.date}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
          {post.title}
        </h1>

        {post.cover && (
          <div className="rounded-2xl overflow-hidden mb-10">
            <img src={post.cover} alt={post.title} className="w-full" />
          </div>
        )}

        <div
          className="prose prose-invert max-w-none prose-headings:font-[family-name:var(--font-heading)]"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>
    </main>
  );
}