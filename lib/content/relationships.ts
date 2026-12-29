import type { LoadedContent } from "./loader";

export function getRelatedRecords(record: LoadedContent, allRecords: LoadedContent[]) {
  const related: Array<{
    relation: "derived-from" | "supports" | "demonstrates" | "uses-tool" | "built-from" | "studies" | "extends" | "supersedes" | "references" | "reported-with";
    target: LoadedContent;
  }> = [];

  for (const reference of record.record.relatedContent ?? []) {
    const target = allRecords.find((item) => item.record.type === reference.type && item.record.slug === reference.slug);
    if (target) related.push({ relation: reference.relation, target });
  }

  if (related.length < 5) {
    const explicitTargets = new Set(related.map((item) => item.target.route));
    const topicMatches = allRecords
      .filter((item) => item.route !== record.route && !item.record.externalArticleOnly && !explicitTargets.has(item.route))
      .map((item) => ({
        item,
        overlap: item.record.topics.filter((topic) => record.record.topics.includes(topic)).length,
      }))
      .filter((entry) => entry.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap || a.item.record.title.localeCompare(b.item.record.title));

    for (const entry of topicMatches) {
      if (related.length >= 5) break;
      related.push({ relation: "studies", target: entry.item });
    }
  }

  return related;
}

export function getBacklinks(record: LoadedContent, allRecords: LoadedContent[]) {
  return allRecords
    .filter((item) => (item.record.relatedContent ?? []).some((relation) => relation.type === record.record.type && relation.slug === record.record.slug))
    .map((item) => ({
      relation: (item.record.relatedContent ?? []).find((relation) => relation.type === record.record.type && relation.slug === record.record.slug)?.relation,
      target: item,
    }));
}
