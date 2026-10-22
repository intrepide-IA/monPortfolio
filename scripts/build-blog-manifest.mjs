/**
 * Régénère data/blog-manifest.json à partir du frontmatter des articles
 * (content/blog/posts/*.md). Le slug est toujours le nom du fichier.
 *
 * Usage : node scripts/build-blog-manifest.mjs
 * Lancé automatiquement par GitHub Actions quand un article change (admin /admin).
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = join(ROOT, "content", "blog", "posts");
const MANIFEST_PATH = join(ROOT, "data", "blog-manifest.json");

function toIsoDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value || "").slice(0, 10);
}

const posts = readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((file) => {
    const raw = readFileSync(join(POSTS_DIR, file), "utf8");
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const meta = m ? parse(m[1]) || {} : {};
    return {
      slug: file.replace(/\.md$/, ""),
      title: String(meta.title || ""),
      date: toIsoDate(meta.date),
      excerpt: String(meta.excerpt || ""),
      coverImage: String(meta.coverImage || ""),
      lang: String(meta.lang || "fr"),
      published: meta.published === true || meta.published === "true",
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

writeFileSync(MANIFEST_PATH, JSON.stringify({ posts }, null, 2) + "\n", "utf8");
console.log(`blog-manifest.json : ${posts.length} article(s)`);
