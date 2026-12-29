# 34 — Content Processing and Validation

**Phase:** 1 — Technical Architecture  
**Status:** Content-system specification

## 1. Source of truth

Markdown/MDX files in `content/` are the sole source of article data. Git is the review, recovery and publication history. A build generates route data, metadata, search and static HTML.

No database mirrors content. No public route is exposed for private or draft files.

## 2. Processing pipeline

```text
file discovery
  -> decode UTF-8
  -> parse frontmatter
  -> Zod schema validation
  -> required-section validation
  -> normalize taxonomy and dates
  -> cross-reference resolution
  -> Markdown/MDX compile
  -> Shiki code highlighting
  -> reading time and excerpt generation
  -> route and search document creation
```

Processing must be deterministic. Given the same content and dependency lockfile, output must not vary except for build timestamps that are explicitly excluded from public identity or index keys.

## 3. Discovery

The loader discovers `.md` and `.mdx` files recursively under a content type directory. Content is excluded when:

- the file is draft/private and `visibility` is not public;
- frontmatter status is private;
- a record is explicitly excluded by an allowlist;
- the file is an internal template or test fixture outside public content.

Private content must not enter public JavaScript bundles, route maps or search text.

## 4. Frontmatter extraction

Use `gray-matter` or an equivalent maintained parser, then validate with Zod. YAML date values must be normalized from ISO text rather than trusted JavaScript Date parsing.

Frontmatter rules:

- Unknown fields are rejected except for an explicit schema-specific extension allowlist.
- Null is permitted only for fields documented as not published yet.
- Arrays must contain unique values.
- HTML-like values are treated as text and never injected as raw HTML.
- String limits prevent oversized or malformed metadata.

## 5. Schema design

Create shared fields, then strict content-specific schemas:

- `BaseRecordSchema`: title, slug, type, status, summary, topics, tags, dates, author, provenance, visibility.
- `TechnicalRecordSchema`: authorization, evidence and publication fields where applicable.
- `WriteupSchema`.
- `ResearchSchema`.
- `LabSchema`.
- `CTFEventSchema` and `CTFChallengeSchema`.
- `ProjectSchema`.
- `LearningLogSchema`, `KnowledgeNoteSchema`, `RoadmapSchema`.
- `ToolSchema`.
- `DisclosureSchema`.
- `TopicSchema`.

Discriminated unions should select the schema from `type`. Zod should be the runtime source of truth and exported types should derive from it.

## 6. Required validation

Blocking checks:

- required fields for the content type;
- title, summary and slug length/type;
- valid enum values;
- ISO `YYYY-MM-DD` dates;
- no future `publishedAt` unless status is `scheduled` and permitted;
- unique slug across canonical content;
- unique CTF challenge slug inside its event;
- canonical topic existence;
- valid tags and categories;
- relationship type/value validity;
- relationship target exists and is public, when public linking is intended;
- CTF parent event exists;
- project/tool source URL structure;
- CVSS/CWE or OWASP fields cannot be contradictory or unverified;
- required template sections exist for the content type;
- image and download paths exist;
- image alt text exists for reusable `<img>`/Next image components;
- private/draft data absent from public route lists;
- secret and sensitive-marker scans pass.

Warning checks:

- missing cover image;
- optional references absent;
- no related content;
- stale update date;
- article missing table of contents at the configured length;
- weak evidence level relative to summary;
- roadmap missing milestone evidence.

## 7. Status and visibility

Status and visibility are independent:

- `draft`, `review`, `private`: never public route/search/sitemap.
- `scheduled`: excluded until build date/publishing workflow permits inclusion.
- `published`: public only if visibility is `public` or explicitly `unlisted` with route rules.
- `redacted`: public summary may remain, but sensitive evidence is excluded.
- `archived`: public with replacement or supersession information.

The build must verify that private frontmatter is not imported into public search payloads.

## 8. Slug resolution

1. Require an explicit `slug` in frontmatter; do not silently derive it as the public identity.
2. Normalize for validation: lowercase ASCII, hyphens, no repeated separators.
3. Derive a canonical route from content type and parent event.
4. Validate no duplicate canonical URL.
5. Never recycle a slug.
6. Save URL migrations in a controlled redirect list.

## 9. Taxonomy resolution

Categories, topics and tags are normalized against controlled configuration. Category and topic slugs resolve to canonical pages. Tags resolve to tag indexes but do not define canonical content.

Canonical topic and tag names are configuration-owned. Frontmatter should use slugs only, not display prose. This prevents inconsistent capitalization and duplicate concepts.

## 10. Relationships

Each relationship includes:

```text
{ type: ContentType; slug: string; relation: RelationType }
```

The loader validates:

- target exists;
- relation is approved;
- relation is meaningful for both content types;
- no duplicate relation;
- no self-reference;
- no confidential target public self-link;
- supersession is directional and not cyclic.

Build an index containing outgoing and generated backreferences. Render 1–5 focused related items per page; do not generate a generic unlimited list.

## 11. Reading time

Strip frontmatter, MDX/component markup, code output and reference noise before counting prose. Use an explicit words-per-minute configuration, for example 220 WPM. Compute at build time and expose in metadata. Reading time is advisory and must not alter content.

## 12. Markdown and MDX compilation

For Markdown:

- parse headings and produce an accessible table of contents;
- add heading anchors;
- generate semantic tables;
- apply a strict link policy;
- render fenced code through Shiki;
- add image captions/alternative text through component mappings.

For MDX:

- permit only repository-authored files;
- allow only a version-pinned component allowlist;
- reject dynamic imports, `eval`, global state access and HTML escape hatches;
- require explicit prop types;
- prohibit external script and style components;
- do not pass frontmatter secrets or private user content to components.

## 13. Invalid content handling

A local authoring command prints errors grouped by file and field:

```text
content/labs/example.mdx
  authorizationLevel: required for lab
  references[1].url: invalid URL
```

Development mode may show a clear validation overlay. Production builds fail on blocking errors. Warnings appear in CI but do not publish unsafe content by themselves.

## 14. Authoring convenience

Provide:

- typed starter templates for every content type;
- VS Code snippets or repository templates;
- a single `pnpm content:check` command;
- watch mode for validation if practical;
- frontmatter fields shown in template comments;
- placeholder values that are never publicly built;
- exact example slugs and status values;
- pre-commit/CI validation;
- no interactive dashboard launch dependency.

## 15. CI integration

The CI build runs:

```text
pnpm content:check
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm search:build
```

All blocking scripts run before deployment.