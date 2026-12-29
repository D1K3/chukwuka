# 43 — Implementation Roadmap

**Phase:** 1 — Technical Architecture  
**Status:** Execution-ready plan; no implementation started

## Phase A — Project foundation

**Objectives:** create a clean Next.js/TypeScript repository and implement the reusable visual foundation.

**Tasks:**

- initialize Next.js App Router and TypeScript;
- configure pnpm and exact lockfile;
- create `src/styles/tokens.css` and global/editorial styles;
- implement root layout, metadata and primary navigation shell;
- add font and image configuration;
- create 404, error and loading conventions;
- configure lint, typecheck and static-export settings;
- establish basic component and route documentation.

**Dependencies:** approved brand tokens, sitemap and Next.js version decision.

**Deliverables:** buildable repository, root layout, navigation, design tokens and static output path.

**Completion criteria:** production build succeeds; desktop/mobile navigation is usable; CSS and fonts load locally; no application route is unapproved.

**Risks:** framework upgrade drift, CSS not matching the approved visual model. Mitigate by pinning and reusable token review.

## Phase B — Content infrastructure

**Objectives:** make Markdown the reliable source of truth.

**Tasks:**

- create content directories and starter templates;
- define Zod base and type-specific schemas;
- implement frontmatter parsing and normalization;
- implement slug, date, taxonomy and relationship validation;
- implement Markdown/MDX compiler and Shiki;
- implement the typed content loader and public-record filter;
- implement reading time and heading extraction;
- add content:check and secret/link scripts.

**Dependencies:** Phase A repository; documents 20 and 34.

**Deliverables:** schemas, templates, loader, validation scripts and test fixtures.

**Completion criteria:** invalid content blocks build; public/private status is enforced; duplicate and broken references fail; one real placeholder-free fixture set loads through each schema.

**Risks:** schema complexity or hidden private data. Mitigate with shared fields, strict discriminated unions and public-allowlist tests.

## Phase C — Core website structure

**Objectives:** implement the nine-section sitemap and stable archive patterns.

**Tasks:**

- implement homepage and About;
- implement archive route shell for all primary sections;
- implement content cards and archive rows;
- implement breadcrumbs and 404;
- implement topic and tag indexes;
- implement year archives only if initial content justifies them;
- implement privacy page;
- add canonical, robots and basic metadata.

**Dependencies:** Phase B public content loader.

**Deliverables:** approved primary navigation and all launch routes.

**Completion criteria:** every primary route resolves; no route is duplicated by a category; canonical paths match document 17; static export contains no private route.

**Risks:** route proliferation or visual inconsistency. Mitigate by using archive components and route map validation.

## Phase D — Research documentation experience

**Objectives:** implement the technical article models and evidence components.

**Tasks:**

- implement writeup and research detail templates;
- implement lab, CTF event and challenge templates;
- implement project and tool templates;
- implement learning logs, notes and roadmaps;
- implement topic and resource blocks;
- implement provenance, disclosure, evidence and difficulty metadata;
- implement tables, code, callouts, evidence and revision components;
- implement previous/next and focused related content.

**Dependencies:** Phases B and C; approved launch content set.

**Deliverables:** first-class detail pages for all primary content models.

**Completion criteria:** at least one complete public-safe record from every launch model can render; lab/CTF/provenance labels are clear; no unsupported claims are visually emphasized.

**Risks:** article template overgrowth or unsafe PoC presentation. Mitigate with component addition review and redaction checklist.

## Phase E — Knowledge discovery

**Objectives:** make the archive searchable and interconnected.

**Tasks:**

- configure Pagefind after static export;
- add static search shell and client island;
- index approved fields and filters;
- build related-content and backlink indexes;
- implement topic/tag discovery;
- add filter query state;
- tune no-result and result cards;
- add feed and sitemap discovery links.

**Dependencies:** generated public HTML and content graph.

**Deliverables:** Pagefind index, search UI, filters and relationship sections.

**Completion criteria:** public content is searchable; private/draft content is absent; canonical links and named relationships resolve; search works with JavaScript and static fallback remains usable.

**Risks:** search index drift or too many facets. Mitigate by generating after export and limiting launch filters.

## Phase F — Quality and security

**Objectives:** verify credibility, security, accessibility and performance.

**Tasks:**

- add unit/integration tests;
- add Playwright critical flows;
- add axe accessibility checks;
- implement CSP and security headers;
- run dependency and secret audits;
- run content and image redaction tests;
- optimize images, fonts and JavaScript;
- test Core Web Vitals and responsive layouts;
- add SEO/social structured-data verification.

**Dependencies:** all primary routes and content components.

**Deliverables:** CI quality gates, test suite and launch evidence.

**Completion criteria:** blocking security/content tests pass; representative routes meet budgets; keyboard, mobile and reduced-motion tests pass; privacy/no-analytics behavior is confirmed.

**Risks:** CSP or external asset issues. Mitigate with preview report-only testing and a narrow allowlist.

## Phase G — Deployment and launch

**Objectives:** deliver a stable static production system.

**Tasks:**

- configure domain and static export;
- configure protected branches and CI;
- configure preview and production deploy;
- add sitemap/robots/RSS verification;
- verify redirects and 404;
- perform final content review;
- run production smoke tests;
- publish only the approved launch set;
- record launch and rollback status.

**Dependencies:** all prior phases and verified real content.

**Deliverables:** production domain, static build, deployment workflow and launch checklist.

**Completion criteria:** HTTPS and canonical domain work; public/private routes are correct; sitemap and search are healthy; rollback works; no unverified claims are visible.

**Risks:** last-minute disclosure issue or stale build. Mitigate by final content/repository review and atomic deployment.

## 4. Recommended sequencing

Do not build advanced project visuals before content infrastructure. Minimum first loop:

1. foundation;
2. loader/schema;
3. writeup and archive;
4. one CTF and lab;
5. project/tool;
6. search;
7. security/quality;
8. launch.

Topics and learning pages may be added before advanced filters, but no model should launch without a validation path.

## 5. Deferred capabilities

- accounts/comments;
- CMS dashboard;
- database/API;
- public evidence API;
- AI summaries;
- knowledge graph visualization;
- gamification/leaderboards;
- custom analytics backend;
- hosted search until static Pagefind fails a measured threshold;
- visual timeline or live status systems.

## 6. Solo-maintainer checkpoints

Every phase ends with a deployable slice rather than an indefinite development period. A weekly review should confirm:

- source of truth;
- public/private boundaries;
- route stability;
- content completeness;
- test health;
- dependency state;
- next limited deliverable.