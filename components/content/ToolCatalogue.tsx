"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { LoadedContent } from "@/lib/content/loader";

import styles from "./ToolCatalogue.module.css";

const categoryOrder = [
  "Web Application Security",
  "Network Security & Reconnaissance",
  "Reverse Engineering",
  "Network Traffic & API Analysis",
  "Cryptography & Digital Forensics",
  "Exploitation & Security Testing",
];

export function ToolCatalogue({ records }: { records: LoadedContent[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const availableCategories = useMemo(() => {
    const found = new Set(records.map((item) => item.record.category).filter((value): value is string => Boolean(value)));
    return categoryOrder.filter((value) => found.has(value));
  }, [records]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return records.filter((item) => {
      const record = item.record;
      if (category !== "all" && record.category !== category) return false;
      if (!needle) return true;

      const searchable = [
        record.title,
        record.summary,
        record.category,
        ...record.tags,
        ...(record.technologies ?? []),
      ].join(" ").toLowerCase();

      return searchable.includes(needle);
    });
  }, [category, query, records]);

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div className={styles.catalogue}>
      <div className={styles.controls}>
        <label className={styles.searchLabel} htmlFor="tool-search">
          <span>Search tools</span>
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, category or keyword"
          />
        </label>

        <nav className={styles.categories} aria-label="Tool categories">
          <button
            type="button"
            className={category === "all" ? styles.categoryActive : styles.categoryButton}
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
          >
            All tools
          </button>
          {availableCategories.map((value) => (
            <button
              type="button"
              className={category === value ? styles.categoryActive : styles.categoryButton}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
              key={value}
            >
              {value}
            </button>
          ))}
        </nav>
      </div>

      <p className={styles.resultCount} role="status" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "tool" : "tools"}
      </p>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <h2>No matching tools</h2>
          <p>Clear the search or choose a different category.</p>
          <button type="button" onClick={reset}>Reset catalogue</button>
        </div>
      ) : (
        categoryOrder.map((categoryName) => {
          const tools = filtered.filter((item) => item.record.category === categoryName);
          if (!tools.length) return null;

          return (
            <section className={styles.categorySection} id={categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-")} key={categoryName}>
              <header className={styles.categoryHeading}>
                <p>{String(categoryOrder.indexOf(categoryName) + 1).padStart(2, "0")}</p>
                <h2>{categoryName}</h2>
              </header>

              <div className={styles.toolGrid}>
                {tools.map((item) => {
                  const documentation = item.record.references?.[0];

                  return (
                    <article className={styles.toolCard} key={item.route}>
                      <header className={styles.cardHeader}>
                        <p className={styles.status}>USED</p>
                        {documentation ? (
                          <a
                            className={styles.externalLink}
                            href={documentation.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open official documentation for ${item.record.title}`}
                          >
                            Documentation ↗
                          </a>
                        ) : null}
                      </header>
                      <h3>{item.record.title}</h3>
                      <p className={styles.description}>{item.record.summary}</p>
                      {item.record.technologies?.length ? (
                        <p className={styles.technologies}>{item.record.technologies.join(" · ")}</p>
                      ) : null}
                      <Link className={styles.detailLink} href={item.route}>
                        View tool notes
                        <span aria-hidden="true">→</span>
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
