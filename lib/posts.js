import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "content/posts");

// Cuenta palabras del contenido crudo y estima minutos de lectura
// (200 palabras por minuto es el promedio usado en la industria).
// Se calcula solo, no hace falta que lo escribas a mano en cada post.
function calcularTiempoLectura(contenido) {
  const palabras = contenido.trim().split(/\s+/).length;
  return Math.max(1, Math.round(palabras / 200));
}

export function getAllPostsMeta() {
  const fileNames = fs.readdirSync(postsDirectory);

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));

    return {
      slug,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      cover: data.cover || null,
      category: data.category || "General",
      tiempoLectura: calcularTiempoLectura(content),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
  const processed = await remark().use(html).process(content);

  return {
    slug,
    title: data.title,
    date: data.date,
    cover: data.cover || null,
    category: data.category || "General",
    tiempoLectura: calcularTiempoLectura(content),
    contentHtml: processed.toString(),
  };
}

export function getAllSlugs() {
  return fs.readdirSync(postsDirectory).map((f) => f.replace(/\.md$/, ""));
}