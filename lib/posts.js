// Lee y procesa los posts del blog desde /content/posts (Markdown)
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "content/posts");

// Lista de posts (solo metadata), para listados
export function getAllPostsMeta() {
  const fileNames = fs.readdirSync(postsDirectory);

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const { data } = matter(fs.readFileSync(fullPath, "utf8"));
    return { slug, title: data.title, date: data.date, excerpt: data.excerpt };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// Un post completo (con HTML ya generado), para la página individual
export async function getPostBySlug(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
  const processed = await remark().use(html).process(content);

  return { slug, title: data.title, date: data.date, contentHtml: processed.toString() };
}

// Todos los slugs, para generateStaticParams del blog
export function getAllSlugs() {
  return fs.readdirSync(postsDirectory).map((f) => f.replace(/\.md$/, ""));
}