# 29 — Content Search and Discovery

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Discovery model

Discovery uses:

- primary section archives;
- canonical topic pages;
- narrow tag pages;
- meaningful category and year filters;
- Pagefind full-text search;
- named relationships;
- build-generated backlinks;
- breadcrumbs and previous/next for meaningful series.

## 2. Search documents

Index public HTML using title, summary, body, content type, category, topics, tags, technologies, difficulty, platform, provenance, evidence/disclosure state and dates.

Never index private authorization, report IDs or redaction details.

## 3. Filtering

Launch filters should be limited to content type, topic, tag, category, difficulty, year and provenance. Values with no public result are omitted.

## 4. Ranking

Pagefind provides default title/body relevance. Improve result quality with clear headings, summaries and `data-pagefind-meta`, not artificial boost or hidden keyword stuffing.

Search must preserve technical truth: a lab result must not appear like a real finding based on wording alone.

## 5. Related content

Named relationships take precedence over lexical similarity. The build may generate a topic or backlink list, but should not present a generic infinite carousel.

## 6. Search indexing lifecycle

Pagefind runs after static HTML export. CI verifies public route count, private route exclusion and canonical result URLs.