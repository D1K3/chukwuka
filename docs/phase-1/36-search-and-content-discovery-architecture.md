# 36 — Search and Content Discovery Architecture

**Phase:** 1 — Technical Architecture  
**Status:** Search specification

## 1. Recommendation

Use Pagefind for launch search. Generate the search index after static HTML export. Pagefind is serverless, privacy-compatible and indexes site text after rendering.

Fuse.js is retained as a fallback only if a very small, non-static interface is later required. A hosted search service is deferred until content volume or advanced relevance creates a demonstrated need.

## 2. Index generation

Build order:

```text
Next.js static export
  -> HTML files are final public pages
  -> Pagefind indexes HTML
  -> static `/pagefind/` assets are emitted
  -> browser loads Pagefind on demand
```

Do not build a second unreviewed JSON index unless a custom filter UI requires metadata not present in HTML attributes.

## 3. Indexed fields

Index visible, public-safe content:

- title;
- summary;
- article body;
- content type;
- category;
- topics;
- tags;
- technologies;
- vulnerability classification;
- difficulty;
- platform/environment;
- provenance;
- evidence/disclosure status;
- publication and update dates.

Exclude from public search:

- draft/private/redacted-sensitive fields;
- private report IDs;
- target names or assets;
- credentials and personal data;
- internal comments;
- hidden navigation text repeated across every page;
- raw MDX implementation markup.

## 4. Filters

Use Pagefind filters for stable facets:

- content type;
- topic;
- category;
- tag;
- difficulty;
- platform;
- year;
- provenance;
- publication status;
- evidence level.

Do not create every possible facet. Filter controls should match the approved taxonomy and render only values with public results.

Filters and free text are combined with AND semantics across facet families and OR semantics within multi-select facets. Query parameters reflect selected filters.

## 5. Ranking

Pagefind handles title/body ranking by default. Improve relevance with:

- `data-pagefind-meta` for title, type and public date;
- clear `<main>` and heading structure;
- summaries at the top of each page;
- no repeated boilerplate in indexable body text;
- public provenance labels;
- canonical article content instead of duplicate cards.

Do not alter ranking claims or promote evidence types solely for SEO. A lab should not rank as a vulnerability merely because it contains a similar phrase.

## 6. Search UI

Search is a static Pagefind shell. Load the search script only when `/search/` is requested or a global trigger is activated. The interface includes:

- labeled input;
- submit/enter behavior;
- active filters;
- result count;
- result title, summary, type and provenance;
- clear/reset control;
- no-result guidance;
- keyboard navigation;
- announced result count through a polite live region.

Do not show a fake loading state or send queries to a server.

## 7. Empty and no-result states

Explain that spelling or filters may be too narrow. Provide:

- clear-all filters action;
- link to primary archives;
- link to topic index;
- suggestions for a broader search.

Do not populate empty results with unrelated promoted content.

## 8. Performance

- load Pagefind index assets on search interaction;
- keep initial page JavaScript independent of search;
- use filter metadata rather than loading every full article in the browser;
- avoid duplicating the search index and a second Fuse index;
- test index size and chunk count against content growth.

Measured launch target: no search library in the initial route bundle. At typical archive size, search interaction and first query should begin in under 1 second on a normal broadband connection. This is a test target, not an inferred Core Web Vital.

## 9. Related content

Use frontmatter exact references first. Generate backlinks and topic lists second. Ranking for related content uses named relation priority:

1. `extends` / `supersedes`;
2. `derived-from` / `demonstrates`;
3. `supports` / `studies`;
4. `uses-tool` / `built-from`;
5. `reported-with`;
6. `references` (shown under sources, not generic recommendation).

The record remains in control of its related items. Never recommend across a confidentiality boundary.

## 10. Taxonomy discovery

- Topics provide canonical concept pages and backlink summaries.
- Tags provide narrow cross-sectional indexes.
- Categories provide section-level subjects.
- Breadcrumbs reflect the canonical location, not every relationship.
- Year archives are optional and generated only for meaningful volume.

## 11. Backlinks

The build calculates backlinks from exact relationships and topic membership. A backlink list should show content type and relation, not a generic “related” label. It must not expose private target names or disallowed work.

## 12. Growth thresholds

At 0–500 records:

- Pagefind static index;
- simple static filters;
- no pagination beyond archive scanning;
- no graph database.

At roughly 500–2,000 records:

- paginated static archives;
- Pagefind chunk monitoring;
- topic/tag route pruning;
- build-time index benchmark.

Beyond 2,000 or if static search latency becomes unacceptable:

- re-evaluate hosted search only after benchmark evidence;
- retain Markdown as source of truth;
- do not introduce runtime APIs solely for search without a performance and privacy decision.

## 13. Search verification

Test:

- title-only and body-only matches;
- category/tag/type filters;
- no-result behavior;
- private/draft exclusion;
- CTF challenge event paths;
- search result canonical URLs;
- keyboard operation;
- mobile layout;
- index count equals public route count where no intentionally excluded search page exists.

Search quality is reviewed against real content, not a synthetic demo corpus.