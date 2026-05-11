import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  published: boolean;
  content: string;
  readingTime: string;
  headings: Heading[];
};

export type Heading = {
  id: string;
  text: string;
  level: 2 | 3;
};

type PostFrontmatter = {
  title?: string;
  description?: string;
  date?: string;
  tags?: string[];
  published?: boolean;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\u4e00-\u9fa5\s-]/g, "")
    .replace(/\s+/g, "-");
}

function extractHeadings(content: string): Heading[] {
  const headingRegex = /^(##|###)\s+(.+)$/gm;
  const headings: Heading[] = [];
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length as 2 | 3;
    const text = match[2].replace(/[`*_#]/g, "").trim();
    headings.push({
      id: slugify(text),
      text,
      level,
    });
  }

  return headings;
}

async function readPostFile(fileName: string): Promise<Post> {
  const fullPath = path.join(postsDirectory, fileName);
  const source = await fs.readFile(fullPath, "utf8");
  const { content, data } = matter(source);
  const frontmatter = data as PostFrontmatter;
  const slug = fileName.replace(/\.mdx?$/, "");

  return {
    slug,
    title: frontmatter.title ?? slug,
    description: frontmatter.description ?? "",
    date: frontmatter.date ?? new Date().toISOString().slice(0, 10),
    tags: frontmatter.tags ?? [],
    published: frontmatter.published ?? true,
    content,
    readingTime: readingTime(content).text.replace("min read", "分钟阅读"),
    headings: extractHeadings(content),
  };
}

export async function getAllPosts() {
  const files = await fs.readdir(postsDirectory);
  const posts = await Promise.all(
    files.filter((file) => /\.mdx?$/.test(file)).map((file) => readPostFile(file)),
  );

  return posts
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostBySlug(slug: string) {
  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function getAllTags() {
  const posts = await getAllPosts();
  return Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
}
