# 39 — SEO and Metadata Architecture

**Phase:** 1 — Technical Architecture  
**Status:** SEO specification

## 1. SEO goals

Make real work discoverable without exaggerated descriptions or fabricated achievements. Prioritize useful technical pages, canonical URLs and clear provenance.

## 2. Metadata sources

Metadata comes from validated frontmatter and derived fields. The page does not scrape body text or invent missing metadata.

Required public fields:

- title;
- summary;
- canonical slug;
- type;
- published/updated date;
- topics/tags;
- author;
- provenance;
- visibility/status.

## 3. Page title pattern

Use:

- Section: `Writeups | Dev_Chukwuka`
- Individual: `[Title] | Dev_Chukwuka`
- CTF: `[Challenge] | [Event] | Dev_Chukwuka`
- Project/tool/topic: `[Title] | Dev_Chukwuka`

Titles are content-type aware and capped by an exact generated length policy. The title from frontmatter is not shortened arbitrarily; a documented 55–65 character preference may guide author editing.

## 4. Description pattern

Use `summary` verbatim or a validated synthesized fallback. Summaries describe scope and result, not marketing value. Maximum 160 characters where practical. Missing summaries block publication.

## 5. Canonical URLs

Generate canonical URLs from `SITE_URL` and the canonical route. Never use staging domains or request headers.

- canonical article routes point to the primary section;
- CTF challenge routes point to event/challenge;
- category/tag/topic routes point to their own indexes;
- search URLs use `noindex, follow` and must not appear in the sitemap;
- moved pages redirect to the new canonical URL;
- external reposting uses its own canonical origin and a native platform link.

## 6. Open Graph and social metadata

Generate:

- `og:type`;
- `og:title`;
- `og:description`;
- `og:url`;
- `og:image`;
- `og:site_name`;
- article author/published/modified metadata when applicable.

The launch social image policy is:

- use a content-specific public-safe image if one exists;
- otherwise use a branded 1200×630 fallback;
- never use a real-target evidence screenshot unless explicitly publication-safe;
- use `/images/social/[slug].png` or an approved dynamically generated static fallback.

No social image may imply an achievement or result absent from the article.

## 7. Structured data

Use JSON-LD only where the record is clear:

- `WebSite` and `Organization/Person` on appropriate routes;
- `BreadcrumbList` for deep records;
- `TechArticle` or `Article` for writeups/research/labs/projects;
- `LearningResource` for roadmaps/knowledge notes if the implementation supports a defensible mapping;
- `Dataset` only for an actual downloadable dataset, not security screenshots.

Person claims must use verified frontmatter. Do not include award, bounty or certification claims until factual data exists.

## 8. Sitemap

Generate an XML sitemap containing:

- primary section pages;
- public canonical content;
- public topic pages;
- public meaningful category pages;
- public CTF event/challenge pages;
- public learning roadmaps/notes if intended for discovery;
- public archives with content.

Exclude:

- drafts, private, scheduled and redacted-sensitive records;
- search query URLs;
- tag pages with no public content;
- moved URLs with redirects;
- internal pages;
- duplicate canonical paths.

## 9. Robots.txt

Initial robots policy permits crawling of public content and disallows:

- `/api/` if one exists for no public purpose;
- `/search/?*` query states, using host-supported syntax;
- private preview routes;
- generated internal assets or build manifests.

Do not disallow public content solely to conceal sensitive metadata. Remove sensitive content or change visibility instead.

## 10. Internal linking

Every detailed page has:

- section breadcrumb;
- 1–3 canonical topics;
- 1–5 relevant records;
- source/references;
- event/context link for CTF;
- supersession/correction link when relevant;
- previous/next in a defined series only.

Internal links use descriptive anchor text. Avoid repetitive exact-match “click here” and keyword stuffing.

## 11. Indexing and freshness

Published date and updated date are separate. Search engine `dateModified` is emitted only for verified updates. Major corrections use `revisionReason` and a visible revision section.

Search indexes are rebuilt after content changes. No AI summary replaces a human summary in metadata.

## 12. Content discoverability

Technical articles should lead with:

- precise title;
- a bounded summary;
- provenance and scope;
- an informative heading hierarchy;
- meaningful evidence captions;
- canonical topic links;
- stable references;
- a clear result/lesson.

No cloaking, doorway pages or auto-generated content pages are permitted.

## 13. Search engine verification

At launch:

- submit sitemap to search tools;
- verify canonical domain ownership;
- test rich-result markup with an official validator;
- verify social previews in actual sharing interfaces;
- test robots and redirect behavior;
- confirm private routes return 404 or are not deployed;
- monitor crawl and indexing, not vanity ranking claims.

## 14. Validation failures

Block publication if:

- canonical URL cannot be derived;
- title or summary is missing;
- public route lacks a no-synthetic description;
- social image is missing or points to private evidence;
- sitemap contains private/draft content;
- JSON-LD uses unverified claims;
- canonical page redirects to itself;
- search URL is inadvertently canonical.