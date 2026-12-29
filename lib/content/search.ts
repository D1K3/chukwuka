import type { LoadedContent } from "./loader";

export function createSearchDocument(item: LoadedContent) {
  const record = item.record;
  return {
    title: record.title,
    summary: record.summary,
    body: item.body,
    type: record.type,
    category: record.category,
    topics: record.topics,
    tags: record.tags,
    difficulty: record.difficulty,
    platform: record.platform,
    technologies: record.technologies,
    provenance: record.provenance,
    evidenceLevel: record.evidenceLevel,
    disclosureStatus: record.disclosureStatus,
    publishedAt: record.publishedAt,
    updatedAt: record.updatedAt,
    url: item.route,
  };
}
