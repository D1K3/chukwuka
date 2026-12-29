# 45 — Final Technical Blueprint

**Phase:** 1 — Complete Technical Architecture  
**Status:** Ready for Phase 1 review; implementation not authorized

## 1. Executive summary

**What we are building:** Dev_Chukwuka's personal cybersecurity research archive and technical knowledge platform. It combines evidence-led writeups, research investigations, controlled labs, CTF records, projects, learning documentation, tools, topics and disclosure-aware publications.

**Who it is for:** security researchers, recruiters, CTF participants, beginners, experienced practitioners and open-source developers. Every route should help a visitor inspect evidence, understand method or follow a safe practice path.

**What makes it different:** the platform distinguishes original findings, authorized work, labs, CTF solves and learning activity. It uses one canonical record for each technical subject and named relationships across sections instead of duplicated articles.

**How content works:** Markdown/MDX source files live in Git. Zod schemas validate frontmatter and required sections. A build-time loader resolves slugs, topics, tags and relationships, compiles prose and syntax highlighting, creates static routes and generates search metadata.

**What powers it:** Next.js App Router, React, strict TypeScript, custom CSS Modules, local Markdown/MDX processing, Zod, Shiki and Pagefind. The launch remains static-first with no database, account system or CMS.

**How security is handled:** raw or untrusted MDX is prohibited, sensitive source material stays private, disclosure status controls public route visibility, and content/dependency/secret validation blocks unsafe deployment. A restrictive CSP and standard security headers protect visitors.

**How it is deployed:** static output is built and indexed by CI, deployed atomically to Vercel or a portable static host, and verified on a preview deployment before production. Git and immutable static exports support rollback.

**How implementation proceeds:** complete Phase A through G as a series of deployable slices, beginning with the foundation and content loader before visual expansion or advanced features.

## 2. Core product architecture

```text
Repository content
  -> discovery/frontmatter
  -> Zod schemas and required sections
  -> Markdown/MDX compiler and Shiki
  -> typed content graph
  -> Next.js static routes
  -> sitemap/feed/metadata
  -> Pagefind index
  -> static CDN deployment
```

Build-time operations own validation, compilation, metadata, relationships and search. Runtime operations are limited to static delivery and browser-side search/filter interaction. No server application API is required.

## 3. Approved platform decisions

- retain the nine primary destinations;
- preserve the sitemap and canonical URL strategy;
- keep one canonical record for every content object;
- use topics for cross-sectional concepts and tags for narrow labels;
- distinguish publication status and work status;
- retain CTF event/challenge hierarchy;
- keep Projects and Tools separate;
- keep Learning process distinct from original findings;
- use responsible-disclosure controls by default;
- keep Resources supporting rather than primary;
- do not add a separate public primary section for disclosures.

## 4. Technology blueprint

| Area | Decision |
|---|---|
| Framework | Next.js App Router |
| Language | Strict TypeScript |
| Styling | CSS custom properties + CSS Modules |
| Content | Markdown/MDX files + Zod loader |
| Syntax | Build-time Shiki |
| Search | Pagefind static index |
| Animation | CSS/native browser behavior |
| Hosting | Static export on Vercel or portable static host |
| Analytics | None at launch |
| Database | None |
| CMS/admin | None |

## 5. Content system

Every record has:

- a canonical type and slug;
- provenance and authorization metadata where relevant;
- evidence/disclosure state;
- summary/topics/tags;
- publication/update dates;
- exact named relationships;
- stable canonical route;
- controlled search and sitemap visibility.

Blocking validation prevents missing metadata, invalid status, duplicate slugs, broken topic/relationship links, unsafe content, private route leakage and unredacted assets.

## 6. Routing blueprint

The platform implements the exact approved roots:

- `/writeups/[slug]/`
- `/research/[slug]/`
- `/labs/[slug]/`
- `/ctf/[eventSlug]/[challengeSlug]/`
- `/projects/[slug]/`
- `/learning/logs/[slug]/`
- `/learning/notes/[slug]/`
- `/learning/roadmaps/[slug]/`
- `/tools/[slug]/`
- `/topics/[topicSlug]/`
- `/tags/[tagSlug]/`
- `/archives/[year]/`

Dynamic routes use build-time params and static export. Search and filters use a static shell plus query/client state.

## 7. Security blueprint

- Markdown-first content;
- trusted repository-authored MDX only;
- component allowlist;
- no raw HTML or arbitrary imports;
- URL and frontmatter validation;
- private-source separation;
- build-time secret and redaction scans;
- static-only public routes;
- CSP and standard security headers;
- dependency audit and pinned lockfile;
- protected production deployment.

## 8. Quality blueprint

Use measurable acceptance criteria:

- LCP ≤ 2.5 seconds;
- INP ≤ 200 ms;
- CLS ≤ 0.1;
- WCAG 2.2 AA target;
- no serious/critical automated accessibility violations;
- keyboard/mobile/reduced-motion operation;
- static HTML usable before JavaScript;
- no private/draft content in public output;
- no search index or sitemap leakage;
- no blocking security header failure.

## 9. Deployment blueprint

CI runs:

- secret/content validation;
- TypeScript and lint;
- unit/integration tests;
- static build;
- Pagefind index;
- route/sitemap assertions;
- accessibility/performance smoke tests;
- preview deployment;
- protected production deployment.

Rollback restores a known static export/commit and rebuilds search if disclosure or route removal is required.

## 10. Implementation order

1. project foundation;
2. content schemas and loader;
3. homepage, navigation and archives;
4. writeup/research/lab/CTF/project models;
5. learning/tool/topic discovery;
6. Pagefind and relationships;
7. security, accessibility, performance and SEO;
8. deployment and launch verification.

The first launch should contain a minimal complete set of real work. It should not contain placeholder findings or fake achievements.

## 11. Essential versus deferred

**Essential launch:** static routes, content validation, all major detail templates, topics, backlinks, Pagefind, provenance, disclosure controls, SEO, accessibility, security headers and CI/CD.

**Deferred:** accounts, comments, CMS, database, API, hosted search, analytics SDK, AI summaries, knowledge graph visualization, gamification and live dashboards.

## 12. Unresolved decisions requiring owner review

- exact launch content set;
- real biography and location detail;
- actual findings that may be public;
- project and CTF records that exist now;
- approved static host/account;
- exact social image strategy;
- whether the implementation should use a custom Next.js static export or framework host output;
- exact Node/pnpm/package versions at implementation time.

These are not implementation blockers for planning, but they must be resolved before the relevant content or deployment work begins.

## 13. Phase 1 validation

### Expected missing documents

The following `20–30` content architecture documents from the earlier prompt sequence are not present:

- `21-` through `30-` were not supplied in the workspace.

Document 20 exists and is the only Content Architecture document generated so far. The technical blueprint is based on it and the approved 01–19 information, plus it explicitly treats 21–30 as missing rather than inventing them.

### Document checklist

Existing 31–45 documents cover:

- technology stack;
- system architecture;
- folder structure;
- content processing;
- routing;
- search;
- threat model;
- performance/accessibility;
- SEO;
- analytics/privacy;
- development/deployment;
- testing;
- implementation roadmap;
- ADRs/risks;
- final blueprint.

## 14. Final instruction

No application code, component, package install, route or implementation task should begin during this planning phase. Stop after review of these documents.
