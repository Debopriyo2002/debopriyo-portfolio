import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** One of the drawings in components/covers.tsx */
  cover: string;
};
export type Post = PostMeta & { body: string };

const folder = path.join(process.cwd(), "content/blog");

/** Every post in content/blog, newest first. Posts with "draft: true" only show while you run the site locally. */
export function getPosts(): Post[] {
  return readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(readFileSync(path.join(folder, file), "utf8"));
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        description: String(data.description),
        date: String(data.date),
        cover: String(data.cover),
        order: Number(data.order ?? 0),
        draft: Boolean(data.draft),
        body: content,
      };
    })
    .filter((post) => !post.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);
}

export const getPost = (slug: string) => getPosts().find((post) => post.slug === slug);

/** "29 December 2026", or "29 Dec 2026" where space is tight. */
export const formatDate = (date: string, month: "long" | "short" = "long") =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month, year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
