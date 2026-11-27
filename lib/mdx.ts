import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  category: 'Bug Hunt' | 'Build Log' | 'Architecture';
  summary: string;
  readingTime: string;
  tags: string[];
  project?: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

export interface CaseStudyDoc {
  slug: string;
  problem: string;
  solution: string;
  challenges: string[];
  learned: string[];
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');
const WORK_DIR = path.join(process.cwd(), 'content', 'work');

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export async function getAllBlogPosts(): Promise<BlogPostMeta[]> {
  try {
    const entries = await fs.readdir(BLOG_DIR);
    const mdxFiles = entries.filter((file) => file.endsWith('.mdx'));

    const posts = await Promise.all(
      mdxFiles.map(async (file) => {
        const slug = file.replace(/\.mdx$/, '');
        const raw = await fs.readFile(path.join(BLOG_DIR, file), 'utf8');
        const { data, content } = matter(raw);

        return {
          slug,
          title: String(data.title ?? slug),
          date: String(data.date ?? '2026-01-01'),
          category: (data.category as BlogPostMeta['category']) ?? 'Build Log',
          summary: String(data.summary ?? ''),
          readingTime: String(data.readingTime ?? estimateReadingTime(content)),
          tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
          project: data.project ? String(data.project) : undefined,
        } satisfies BlogPostMeta;
      }),
    );

    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, '');
    const filePath = path.join(BLOG_DIR, `${safeSlug}.mdx`);
    const raw = await fs.readFile(filePath, 'utf8');
    const { data, content } = matter(raw);

    return {
      slug: safeSlug,
      title: String(data.title ?? safeSlug),
      date: String(data.date ?? '2026-01-01'),
      category: (data.category as BlogPostMeta['category']) ?? 'Build Log',
      summary: String(data.summary ?? ''),
      readingTime: String(data.readingTime ?? estimateReadingTime(content)),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      project: data.project ? String(data.project) : undefined,
      content,
    };
  } catch {
    return null;
  }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudyDoc | null> {
  try {
    const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, '');
    const filePath = path.join(WORK_DIR, `${safeSlug}.mdx`);
    const raw = await fs.readFile(filePath, 'utf8');
    const { data, content } = matter(raw);

    return {
      slug: safeSlug,
      problem: String(data.problem ?? ''),
      solution: String(data.solution ?? ''),
      challenges: Array.isArray(data.challenges) ? data.challenges.map(String) : [],
      learned: Array.isArray(data.learned) ? data.learned.map(String) : [],
      content,
    };
  } catch {
    return null;
  }
}
