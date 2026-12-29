# 33 — Application Folder Structure

**Phase:** 1 — Technical Architecture  
**Status:** Implementation blueprint; no code is created by this document

## 1. Recommended structure

```text
dev-chukwuka/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── loading.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── privacy/page.tsx
│   ├── search/page.tsx
│   ├── writeups/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── research/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── labs/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── ctf/
│   │   ├── page.tsx
│   │   ├── [eventSlug]/page.tsx
│   │   └── [eventSlug]/[challengeSlug]/page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── learning/
│   │   ├── page.tsx
│   │   ├── logs/[slug]/page.tsx
│   │   ├── notes/[slug]/page.tsx
│   │   └── roadmaps/[slug]/page.tsx
│   ├── tools/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── topics/[topicSlug]/page.tsx
│   ├── tags/[tagSlug]/page.tsx
│   ├── archives/[year]/page.tsx
│   └── about/page.tsx
├── content/
│   ├── writeups/
│   ├── research/
│   ├── labs/
│   ├── ctf/events/
│   ├── projects/
│   ├── learning/logs/
│   ├── learning/notes/
│   ├── learning/roadmaps/
│   ├── tools/
│   ├── disclosures/
│   ├── topics/
│   └── about/
├── src/
│   ├── components/
│   │   ├── navigation/
│   │   ├── homepage/
│   │   ├── content/
│   │   ├── metadata/
│   │   ├── search/
│   │   ├── archive/
│   │   ├── docs/
│   │   └── ui/
│   ├── content/
│   │   ├── schemas/
│   │   ├── loader.ts
│   │   ├── compiler.ts
│   │   ├── relationships.ts
│   │   ├── reading-time.ts
│   │   ├── taxonomy.ts
│   │   └── validate.ts
│   ├── lib/
│   │   ├── routes.ts
│   │   ├── search.ts
│   │   ├── seo.ts
│   │   ├── sitemap.ts
│   │   └── dates.ts
│   ├── config/
│   │   ├── site.ts
│   │   ├── navigation.ts
│   │   └── taxonomy.ts
│   └── styles/
│       ├── globals.css
│       ├── tokens.css
│       └── prose.css
├── public/
│   ├── portraits/
│   ├── images/writeups/
│   ├── images/research/
│   ├── images/labs/
│   ├── images/ctf/
│   ├── images/projects/
│   ├── images/learning/
│   ├── images/diagrams/
│   ├── icons/
│   ├── fonts/
│   └── downloads/
├── scripts/
│   ├── validate-content.ts
│   ├── generate-search.ts
│   ├── check-links.ts
│   ├── check-secrets.ts
│   └── generate-routes.ts
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docs/
│   └── phase-1/
├── content.config.ts
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── package.json
└── pnpm-lock.yaml
```

## 2. Directory responsibilities

### `app/`

Only routing, layouts and route-level data assembly. Pages call the content loader and render typed components. They do not parse files or contain frontmatter logic.

### `content/`

Repository-owned source of truth. Each directory uses one or more matching content schemas. CTF event and challenge filenames follow the explicit hierarchy: event directories contain the event document and challenge Markdown/MDX files.

### `src/components/`

Shared reusable UI. Components are grouped by visitor task rather than by each page. No component is added until at least two content types or one clearly repeated high-value task requires it.

Important groups:

- `navigation`: primary nav, breadcrumbs, footer, previous/next.
- `homepage`: identity, featured evidence, current focus and recent activity.
- `content`: prose, evidence, callouts, revision and provenance blocks.
- `metadata`: provenance, status, difficulty, evidence and disclosure badges.
- `search`: Pagefind input and filter controls.
- `archive`: list rows, filters, pagination and category summaries.
- `docs`: tables, code blocks, callouts and technical diagrams.
- `ui`: minimal primitives such as links and buttons.

### `src/content/`

The only application boundary for reading and validating content. Route files must not call `fs.readdir` or parse Markdown directly.

### `src/lib/`

Framework-independent utilities for URLs, SEO, dates and search document assembly. It must not import Next.js routing internals if a pure helper can be shared with tests.

### `src/config/`

Stable navigation, site identity and taxonomy values. Taxonomy changes require validation and an explicit migration, not ad hoc route values.

### `src/styles/`

Global tokens and typography. Component modules own component-local layout and no hard-coded brand values.

### `public/`

Only redacted, public-safe assets. Private originals remain outside `public/` and preferably outside the public Git repository.

### `scripts/`

Repeatable build and maintenance operations: validation, secret checks, link checks and search setup. Scripts must return non-zero status for blocking failures.

### `tests/`

Vitest or Node test files for schemas/utilities and Playwright for critical end-to-end paths. Unit tests must avoid requiring a running Next.js server unless integration behavior is under test.

## 3. Naming conventions

- Route directories use approved lowercase hyphenated slugs.
- Dynamic route parameters use camelCase when Next.js receives them, for example `eventSlug`.
- Content frontmatter slugs use lowercase hyphenated ASCII.
- Component files use PascalCase: `ArticleMetadata.tsx`.
- Utilities use kebab or camel case consistently within the relevant language convention.
- CSS modules use `.module.css` and semantic class names.

## 4. Boundaries

- Content source files never import application components.
- App routes never define schemas or parse files directly.
- MDX components are allowlisted and server-reviewed.
- Public assets never contain private source metadata.
- The pagefind output is generated, not manually authored.
- Route implementation code should not duplicate an existing section-specific template without justification.

## 5. Files to avoid

Do not create launch folders for:

- `services/` or agency offerings.
- `api/` routes without a runtime requirement.
- `cms/` administration.
- `auth/` or account systems.
- `database/` or migrations.
- `admin/` dashboards.
- `graph/` visualization infrastructure.
- `ai/` summarization services.

These may be introduced only after a real approved requirement.