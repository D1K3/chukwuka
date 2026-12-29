# 44 — Architecture Decisions and Technical Risks

**Phase:** 1 — Technical Architecture  
**Status:** Architecture Decision Records

## ADR-001 — Next.js App Router

**Decision:** use Next.js App Router with React, TypeScript and static export.

**Reason:** it provides a maintained framework, filesystem routing, layouts, server components and metadata APIs while supporting a static artifact. It is a better fit than custom React for route and SEO consistency.

**Alternatives:** Astro, Hugo, Next.js Pages Router.

**Trade-offs:** larger framework surface and upgrade activity than purely static generators.

**Reversibility:** medium. UI components can migrate, but routes/layout APIs require conversion. Static content and schemas should remain framework-independent.

## ADR-002 — Static-first filesystem content

**Decision:** store public content in Markdown/MDX and process it at build time.

**Reason:** content ownership, Git review, disclosure control, reproducible builds and no database. This matches documents 18 and 20.

**Alternatives:** hosted CMS, Contentlayer or Content Collections, database-backed article system.

**Trade-offs:** author experience is CLI/editor-based, and schema tooling must be maintained. It avoids runtime database and authentication risk.

**Reversibility:** high if content schemas/frontmatter remain plain Markdown and route code imports a centralized loader.

## ADR-003 — Zod and custom loader

**Decision:** use Zod plus a repository-maintained loader/compiler rather than Contentlayer for launch.

**Reason:** validation is explicit, dependency surface is smaller and schemas can be tested. It avoids coupling to a potentially less predictable content SDK.

**Alternatives:** Contentlayer, Fumadocs, Content Collections.

**Trade-offs:** custom discovery and build scripts require ownership. That is acceptable for a well-defined set of schemas.

**Reversibility:** medium. Frontmatter can survive migration, but loader APIs require adaptation.

## ADR-004 — Markdown-first, trusted MDX-only

**Decision:** Markdown is the default. MDX is allowed only in repository-authored files and uses an explicit component allowlist.

**Reason:** MDX can execute expressions/imports during compilation. Arbitrary MDX would exceed the threat model of a personal static archive.

**Alternatives:** pure Markdown with HTML disabled, fully enabled MDX.

**Trade-offs:** some rich visual components require a React wrapper or a Markdown shortcode convention.

**Reversibility:** high. Markdown records can remain unchanged if MDX is later removed.

## ADR-005 — Pagefind search

**Decision:** use Pagefind for static browser-side search.

**Reason:** it indexes final HTML, has no application server and keeps search private from a custom backend.

**Alternatives:** Fuse.js, hosted Algolia/Typesense/Elastic service.

**Trade-offs:** index and browser bundle grow with content; hosted search would add richer relevance but also cost/privacy/API dependencies.

**Reversibility:** high at the index/UI boundary. Source content remains independent.

## ADR-006 — Custom CSS Modules

**Decision:** implement the launch with CSS custom properties and CSS Modules.

**Reason:** the brand and typography are specific, and no generic component framework is required. This minimizes runtime packages and preserves exact visual structure.

**Alternatives:** Tailwind, CSS-in-JS, UI frameworks.

**Trade-offs:** utility conventions must be maintained manually.

**Reversibility:** medium. Tailwind could be adopted across components, but this should be a deliberate later migration.

## ADR-007 — Static export and CDN

**Decision:** generate a static export and deploy it to a CDN/static host.

**Reason:** content volume is finite, security risk is lower, delivery is fast and runtime hosting is unnecessary.

**Alternatives:** Vercel server-rendered Next.js, VPS/container, traditional CMS host.

**Trade-offs:** runtime personalization/account features require redesign. That is not a launch need.

**Reversibility:** medium-high. Route code should stay statically compatible until a genuine server requirement appears.

## ADR-008 — Vercel-first hosting

**Decision:** recommend Vercel for launch, with a static export or framework-supported deployment, subject to exact export and cost verification.

**Reason:** maintained Next.js integration, preview deployments and global delivery suit a solo maintainer.

**Alternatives:** Cloudflare Pages, Netlify, GitHub Pages.

**Trade-offs:** vendor coupling and hosting limits. Static output remains portable.

**Reversibility:** high because deployment consumes plain static HTML/assets.

## ADR-009 — No launch analytics

**Decision:** use no behavioral analytics SDK or cookie system for launch.

**Reason:** the platform has no measured requirement for visitor profiling and privacy should remain minimal.

## 2. Technical risk register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Accidental disclosure | Medium | Critical | private-source separation, redaction, status/route validation, final review |
| MDX exploit | Low | Critical | trusted-only MDX, allowlist, no raw HTML or imports |
| Dependency compromise | Medium | High | lockfile, isolated CI, audit, least privilege |
| Framework breaking upgrade | Medium | Medium | pin, preview, upgrade branch and changelog |
| Content schema drift | Medium | High | Zod validation, templates and CI |
| Broken links/redirects | Medium | Medium | build cross-reference checks and redirect tests |
| Search index stale/private | Low/medium | High | Pagefind runs after export and index assertions block deploy |
| CSP breakage | Medium | Medium | preview report, targeted directives, browser tests |
| Performance regression | Medium | Medium | budgets, Lighthouse and route-specific test suites |
| Archive scale build slowdown | Medium | Medium | benchmark, cache, pagination, split build graph |
| Loss of private source | Low | High | encrypted/private backup and repository separation |
| Overengineering | Medium | Medium | explicit deferred list and component addition rule |

## 3. Growth response

At approximately 500–2,000 records:

- paginated static archives;
- Pagefind chunk monitoring;
- build benchmark;
- image asset audit;
- taxonomy cleanup.

Beyond that range:

- evaluate incremental build support;
- consider static search host only with measured need;
- add route-level caching and artifact pruning;
- do not add a database merely to support search.

## 4. Deferred decisions

Defer until measured requirements exist:

- accounts/comments;
- database;
- hosted search;
- API;
- CMS;
- server actions;
- file upload;
- analytics SDK;
- real-time dashboards;
- visual knowledge graph;
- AI generated summaries.

## 5. Difficult-to-reverse choices

- public URL structure;
- content model identifiers;
- canonical topic/tag names;
- frontmatter field semantics;
- disclosure metadata meaning;
- author identity and domain;
- private/public repository split.

These require migration plans before changing.