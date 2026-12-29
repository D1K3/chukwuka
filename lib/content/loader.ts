import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

import { contentSchema, type ContentRecord } from "@/schemas/content";
import { isCanonicalTopic } from "./taxonomy";

export type LoadedContent = {
  record: ContentRecord;
  body: string;
  filePath: string;
  route: string;
  readingTime: number;
};

export type ContentValidationError = {
  filePath: string;
  message: string;
};

export const contentDirectoryMap: Record<ContentRecord["type"], string> = {
  writeup: "content/writeups",
  research: "content/research",
  "ctf-event": "content/ctf/events",
  "ctf-challenge": "content/ctf/events",
  project: "content/projects",
  tool: "content/tools",
  disclosure: "content/disclosures",
  topic: "content/topics",
  resource: "content/resources",
};

async function walk(directory: string): Promise<string[]> {
  const entries = await fs.readdir(directory, { withFileTypes: true }).catch(() => []);
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(fullPath));
    } else if (/\.(md|mdx)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

export function readingTimeFromMarkdown(body: string): number {
  const plainText = body
    .replace(/^---[\s\S]*?---/m, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[#>*_`~[\]()!-]/g, " ");

  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function isPublicRecord(record: ContentRecord): boolean {
  return record.visibility === "public" && record.status === "published";
}

export function contentRoute(record: ContentRecord): string {
  switch (record.type) {
    case "writeup": return `/writeups/${record.slug}/`;
    case "research": return `/research/${record.slug}/`;
    case "ctf-event": return `/ctf/${record.slug}/`;
    case "ctf-challenge": return `/ctf/${record.event}/${record.slug}/`;
    case "project": return `/projects/${record.slug}/`;
    case "tool": return `/tools/${record.slug}/`;
    case "disclosure": return `/disclosures/${record.slug}/`;
    case "topic": return `/topics/${record.slug}/`;
    case "resource": return `/resources/${record.slug}/`;
  }
}

function validIsoDate(value: string | null | undefined): boolean {
  if (!value) return true;
  const match = /^\d{4}-\d{2}-\d{2}$/.exec(value);
  if (!match) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export async function loadContent(options?: { includePrivate?: boolean }): Promise<{
  records: LoadedContent[];
  errors: ContentValidationError[];
}> {
  const includePrivate = options?.includePrivate ?? false;
  const root = process.cwd();
  const directories = Array.from(new Set(Object.values(contentDirectoryMap))).filter((directory) => directory !== "content/disclosures");
  const files: string[] = [];

  for (const directory of directories) {
    files.push(...await walk(path.join(root, directory)));
  }

  const records: LoadedContent[] = [];
  const errors: ContentValidationError[] = [];
  const slugs = new Map<string, string>();

  for (const filePath of files) {
    const source = await fs.readFile(filePath, "utf8");
    const parsed = matter(source);

    const result = contentSchema.safeParse(parsed.data);
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push({
          filePath: path.relative(root, filePath),
          message: `${issue.path.join(".") || "frontmatter"}: ${issue.message}`,
        });
      }
      continue;
    }

    const record = result.data;
    const relativeFile = path.relative(root, filePath);

    if (record.title.includes("[REPLACE ME]") || record.summary.includes("[REPLACE ME]")) {
      errors.push({ filePath: relativeFile, message: "title/summary: placeholder text is not allowed in content" });
      continue;
    }

    if (!validIsoDate(record.publishedAt) || !validIsoDate(record.updatedAt)) {
      errors.push({ filePath: relativeFile, message: "publishedAt/updatedAt: invalid ISO calendar date" });
      continue;
    }

    for (const topic of record.topics) {
      if (!isCanonicalTopic(topic)) {
        errors.push({ filePath: relativeFile, message: `topics: '${topic}' is not a canonical topic` });
      }
    }

    if (record.status === "scheduled" && record.publishedAt) {
      const scheduledDate = new Date(`${record.publishedAt}T00:00:00Z`);
      if (scheduledDate.getTime() <= Date.now()) {
        errors.push({ filePath: relativeFile, message: "publishedAt: scheduled content must use a future date" });
      }
    }

    const canonicalSlug = `${record.type}:${record.slug}`;
    const previousFile = slugs.get(canonicalSlug);
    if (previousFile) {
      errors.push({ filePath: relativeFile, message: `slug: duplicate canonical slug '${record.slug}' from ${previousFile}` });
      continue;
    }
    slugs.set(canonicalSlug, relativeFile);

    if (!includePrivate && !isPublicRecord(record)) continue;

    records.push({
      record,
      body: parsed.content,
      filePath: relativeFile,
      route: contentRoute(record),
      readingTime: record.readingTime ?? readingTimeFromMarkdown(parsed.content),
    });
  }

  for (const item of records) {
    for (const relation of item.record.relatedContent ?? []) {
      const targetExists = records.some((candidate) =>
        candidate.record.type === relation.type && candidate.record.slug === relation.slug,
      );
      if (!targetExists) {
        errors.push({
          filePath: item.filePath,
          message: `relatedContent: missing ${relation.type}:${relation.slug} (${relation.relation})`,
        });
      }
    }
  }

  records.sort((a, b) => {
    const dateA = a.record.publishedAt ?? "";
    const dateB = b.record.publishedAt ?? "";
    return dateB.localeCompare(dateA);
  });

  return { records, errors };
}

export async function loadPublicContent() {
  const result = await loadContent({ includePrivate: false });
  if (result.errors.length > 0) {
    const details = result.errors.map((error) => `${error.filePath}: ${error.message}`).join("\n");
    throw new Error(`Public content validation failed:\n${details}`);
  }
  return result;
}
