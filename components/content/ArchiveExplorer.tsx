"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { LoadedContent } from "@/lib/content/loader";
import styles from "./ArchiveExplorer.module.css";

type SortMode = "newest" | "oldest" | "title";

export function ArchiveExplorer({ records }: { records: LoadedContent[] }) {
  const [type, setType] = useState("all");
  const [topic, setTopic] = useState("all");
  const [tag, setTag] = useState("all");
  const [sort, setSort] = useState<SortMode>("newest");

  const types = useMemo(() => Array.from(new Set(records.map((item) => item.record.type))).sort(), [records]);
  const topics = useMemo(() => Array.from(new Set(records.flatMap((item) => item.record.topics))).sort(), [records]);
  const tags = useMemo(() => Array.from(new Set(records.flatMap((item) => item.record.tags))).sort(), [records]);

  const filtered = useMemo(() => {
    const matches = records.filter((item) => {
      const typeMatches = type === "all" || item.record.type === type;
      const topicMatches = topic === "all" || item.record.topics.includes(topic);
      const tagMatches = tag === "all" || item.record.tags.includes(tag);
      return typeMatches && topicMatches && tagMatches;
    });

    return [...matches].sort((a, b) => {
      if (sort === "title") return a.record.title.localeCompare(b.record.title);
      const aDate = a.record.publishedAt ?? "";
      const bDate = b.record.publishedAt ?? "";
      return sort === "oldest" ? aDate.localeCompare(bDate) : bDate.localeCompare(aDate);
    });
  }, [records, sort, tag, topic, type]);

  const updateParams = (nextType: string, nextTopic: string, nextTag: string, nextSort: SortMode) => {
    const params = new URLSearchParams(window.location.search);
    if (nextType === "all") params.delete("type"); else params.set("type", nextType);
    if (nextTopic === "all") params.delete("topic"); else params.set("topic", nextTopic);
    if (nextTag === "all") params.delete("tag"); else params.set("tag", nextTag);
    if (nextSort === "newest") params.delete("sort"); else params.set("sort", nextSort);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  };

  const reset = () => {
    setType("all"); setTopic("all"); setTag("all"); setSort("newest");
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <>
      <div className={styles.controls} aria-label="Archive controls">
        <label>Content type
          <select value={type} onChange={(event) => { setType(event.target.value); updateParams(event.target.value, topic, tag, sort); }}>
            <option value="all">All types</option>
            {types.map((value) => <option value={value} key={value}>{value.replace("-", " ")}</option>)}
          </select>
        </label>
        <label>Topic
          <select value={topic} onChange={(event) => { setTopic(event.target.value); updateParams(type, event.target.value, tag, sort); }}>
            <option value="all">All topics</option>
            {topics.map((value) => <option value={value} key={value}>{value.replaceAll("-", " ")}</option>)}
          </select>
        </label>
        <label>Tag
          <select value={tag} onChange={(event) => { setTag(event.target.value); updateParams(type, topic, event.target.value, sort); }}>
            <option value="all">All tags</option>
            {tags.map((value) => <option value={value} key={value}>{value.replaceAll("-", " ")}</option>)}
          </select>
        </label>
        <label>Sort
          <select value={sort} onChange={(event) => { const value = event.target.value as SortMode; setSort(value); updateParams(type, topic, tag, value); }}>
            <option value="newest">Newest available</option>
            <option value="oldest">Oldest available</option>
            <option value="title">Title</option>
          </select>
        </label>
        <button type="button" onClick={reset}>Reset</button>
      </div>

      <p className={styles.resultCount} role="status" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "record" : "records"}
      </p>

      {filtered.length === 0 ? (
        <div className={styles.empty}><h2>No matching records</h2><p>Clear or broaden the filters to view more work.</p></div>
      ) : (
        <ol className={styles.list}>{filtered.map((item) => (
          <li key={item.route}>
            {item.record.externalArticleOnly && item.record.originalPublicationUrl ? (
              <a className={styles.row} href={item.record.originalPublicationUrl} target="_blank" rel="noopener noreferrer">
                <span className={styles.type}>{item.record.type.replace("-", " ")}</span>
                <span className={styles.main}><strong>{item.record.title}</strong><span>{item.record.summary}</span></span>
                <span className={styles.meta}>{item.record.publishedAt ? item.record.publishedAt : null}<small>{item.record.category ?? item.record.provenance}</small><small>Read Write-up ↗</small></span>
              </a>
            ) : (
              <Link className={styles.row} href={item.route}>
                <span className={styles.type}>{item.record.type.replace("-", " ")}</span>
                <span className={styles.main}><strong>{item.record.title}</strong><span>{item.record.summary}</span></span>
                <span className={styles.meta}>{item.record.publishedAt ? item.record.publishedAt : null}<small>{item.record.category ?? item.record.provenance}</small></span>
              </Link>
            )}
          </li>
        ))}</ol>
      )}
    </>
  );
}
