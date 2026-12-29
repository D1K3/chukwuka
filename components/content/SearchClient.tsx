"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import type { LoadedContent } from "@/lib/content/loader";
import styles from "./SearchClient.module.css";

type PagefindResult = { url: string; excerpt: string; meta?: { title?: string }; data: () => Promise<{ url: string; title: string; excerpt: string; meta: Record<string,string> }> };
declare global { interface Window { pagefind?: { search: (query: string, options?: { filters?: Record<string, string> }) => Promise<{ results: PagefindResult[] }> }; } }

export function SearchClient({ records }: { records: LoadedContent[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [topic, setTopic] = useState("all");
  const [pagefindReady, setPagefindReady] = useState(false);
  const [pagefindResults, setPagefindResults] = useState<Array<{ url:string; title:string; excerpt:string }>>([]);

  const types = useMemo(() => Array.from(new Set(records.map((item) => item.record.type))).sort(), [records]);
  const topics = useMemo(() => Array.from(new Set(records.flatMap((item) => item.record.topics))).sort(), [records]);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/pagefind/pagefind.js";
    script.type = "module";
    script.async = true;
    script.onload = () => setPagefindReady(Boolean(window.pagefind));
    script.onerror = () => setPagefindReady(false);
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      return;
    }
    if (!pagefindReady || !window.pagefind) return;

    let cancelled = false;
    const run = async () => {
      const filters: Record<string, string> = {};
      if (type !== "all") filters.type = type;
      if (topic !== "all") filters.topic = topic;
      const found = await window.pagefind!.search(query, Object.keys(filters).length ? { filters } : undefined);
      const detailed = await Promise.all(found.results.slice(0, 20).map((result) => result.data()));
      if (!cancelled) setPagefindResults(detailed.map((item) => ({ url: item.url, title: item.title, excerpt: item.excerpt })));
    };
    void run();
    return () => { cancelled = true; };
  }, [query, pagefindReady, topic, type]);

  const fallback = query.trim()
    ? records.filter((item) => {
        const typeMatches = type === "all" || item.record.type === type;
        const topicMatches = topic === "all" || item.record.topics.includes(topic);
        const textMatches = `${item.record.title} ${item.record.summary} ${item.record.tags.join(" ")} ${item.record.topics.join(" ")} ${item.body}`.toLowerCase().includes(query.trim().toLowerCase());
        return typeMatches && topicMatches && textMatches;
      })
    : [];

  const results = pagefindReady && query.trim()
    ? pagefindResults.map((item) => ({ title: item.title, summary: item.excerpt.replace(/<[^>]+>/g, ""), url: item.url, external: false }))
    : fallback.map((item) => ({
        title: item.record.title,
        summary: item.record.summary,
        url: item.record.externalArticleOnly && item.record.originalPublicationUrl ? item.record.originalPublicationUrl : item.route,
        external: Boolean(item.record.externalArticleOnly && item.record.originalPublicationUrl),
      }));

  const clear = () => {
    setQuery("");
    setType("all");
    setTopic("all");
    setPagefindResults([]);
  };

  return (
    <div className={styles.search}>
      <label htmlFor="archive-search">Search published work</label>
      <div className={styles.inputRow}>
        <input id="archive-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Topic, tool, category or title" />
        {query || type !== "all" || topic !== "all" ? <button type="button" onClick={clear}>Clear</button> : null}
      </div>
      <div className={styles.filters}>
        <label>Content type
          <select value={type} onChange={(event) => { setType(event.target.value); setPagefindResults([]); }}>
            <option value="all">All types</option>
            {types.map((value) => <option value={value} key={value}>{value.replaceAll("-", " ")}</option>)}
          </select>
        </label>
        <label>Topic
          <select value={topic} onChange={(event) => { setTopic(event.target.value); setPagefindResults([]); }}>
            <option value="all">All topics</option>
            {topics.map((value) => <option value={value} key={value}>{value.replaceAll("-", " ")}</option>)}
          </select>
        </label>
      </div>
      <p className={styles.status} role="status" aria-live="polite">{query.trim() ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Enter a term to search published content"}</p>
      {query.trim() && results.length === 0 ? (
        <div className={styles.empty}><h2>No matching records</h2><p>Try a shorter term or broaden the content type and topic filters.</p></div>
      ) : (
        <ol className={styles.results}>{results.map((item) => <li key={item.url}>{item.external ? <a href={item.url} target="_blank" rel="noopener noreferrer"><strong>{item.title}</strong><span>{item.summary}</span></a> : <Link href={item.url}><strong>{item.title}</strong><span>{item.summary}</span></Link>}</li>)}</ol>
      )}
    </div>
  );
}
