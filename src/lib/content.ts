import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface GuideMetadata {
  slug: string;
  title: string;
  description: string;
  date: string;
  keywords?: string[];
  category?: string;
  location?: string;
}

export interface Guide extends GuideMetadata {
  contentHtml: string;
}

function guidesDirectory() {
  return path.join(CONTENT_DIR, "guides");
}

export function getAllGuideSlugs(): string[] {
  const dir = guidesDirectory();
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getAllGuides(): GuideMetadata[] {
  const slugs = getAllGuideSlugs();
  return slugs
    .map((slug) => getGuideMeta(slug))
    .filter(Boolean)
    .sort((a, b) => (a!.date > b!.date ? -1 : 1)) as GuideMetadata[];
}

export function getGuideMeta(slug: string): GuideMetadata | null {
  const filePath = path.join(guidesDirectory(), `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? "2024-01-01",
    keywords: data.keywords ?? [],
    category: data.category ?? "MOT Guide",
    location: data.location,
  };
}

export async function getGuide(slug: string): Promise<Guide | null> {
  const filePath = path.join(guidesDirectory(), `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const processed = await remark().use(remarkHtml).process(content);

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? "2024-01-01",
    keywords: data.keywords ?? [],
    category: data.category ?? "MOT Guide",
    location: data.location,
    contentHtml: processed.toString(),
  };
}
