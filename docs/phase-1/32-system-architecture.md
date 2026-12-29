# 32 — System Architecture

**Phase:** 1 — Technical Architecture  
**Status:** Architectural specification

## 1. Architecture overview

```text
Repository content files
        |
        v
Discovery + frontmatter parser
        |
        v
Zod schemas + cross-reference validation
        |
        v
Markdown/MDX compiler + Shiki
        |
        v
Typed content graph (build-time)
        |-------------------------------|
        v                               v
Static Next.js routes            Static Pagefind index
        |                               |
        v                               v
Next.js static export ----> CDN ---> Browser
```

The platform is a static-first application with build-time content processing. There is no application database, CMS API or server session at launch.

## 2. Component responsibilities

### Application framework

Next.js provides filesystem routing, layouts, Server Components, static generation and metadata APIs. It also owns image configuration and build output, but application data remains repository-managed.

### UI components

Components are presentation-only. Server Components receive typed content. Interactive components accept serializable props and do not read files or secrets.

### Routing

Routes mirror the approved sitemap. Dynamic segments are generated from validated slugs by `generateStaticParams()`. Unknown routes use `not-found.tsx` and redirects from a controlled migration file.

### Content storage

Markdown/MDX files live in `content/`. Assets live in `public/images/` or `public/downloads/`. Private sensitive source material is outside the public repository and build.

### Content validation

Zod validates frontmatter and required template fields. A build script validates duplicate slugs, relationships, topic/tag directories, references and image paths. Blocking errors stop export.

### Markdown/MDX processing

Markdown is compiled through unified/remark/rehype. MDX is compiled only for trusted repository-authored files, with an explicit component allowlist. Raw HTML and JavaScript-like imports are rejected or transformed safely.

### Search indexing

Pagefind receives the exported HTML and indexes only public content. Content metadata classes provide filters and provenance labels.

### Metadata extraction

Frontmatter is parsed once and shared among routes, feeds, sitemap and search. Generated fields include URL, reading time and normalized status.

### Related-content discovery

Editorial relationships come from exact `type + slug` references. Build scripts create backlink and topic indexes. Recommendations are relevance-reviewed, not generated only by keyword similarity.

### Asset handling

Next.js optimizes eligible public images, while originals remain private if they contain sensitive evidence. Downloads are allowlisted and checked for secrets.

### Syntax highlighting

Shiki runs at build time. Code blocks are pre-rendered as HTML or stable React structures. The browser never evaluates code.

### SEO

The App Router `Metadata` API generates titles, descriptions, canonical URLs and social metadata. Sitemap, robots and JSON-LD are generated from public content.

## 3. Operation boundaries

| Operation | Build time | Runtime | Client |
|---|---|---|---|
| Parse/validate content | Yes | No | No |
| Compile Markdown/MDX | Yes | No | No |
| Generate routes | Yes | Optional fallback | No |
| Generate sitemap/feed | Yes | No | No |
| Related links/backlinks | Yes | No | No |
| Search index | Yes | No | No |
| Search query | No | No | Yes |
| Filters and menus | No | No | Yes |
| Open archive pages | No | CDN | No |
| Analytics, if later enabled | No | No/CDN | Yes minimally |

## 4. Static-generation strategy

Generate the following as static output:

- Home and About.
- All archive and topic pages.
- Individual writeups and research records.
- Labs and CTF events/challenges.
- Projects, tools and learning pages.
- Privacy and 404 pages.
- Sitemap and RSS feed.

Do not require dynamic server rendering. A route can be excluded if `status` is draft/private/scheduled or `visibility` is not public.

## 5. Request flow

1. CDN receives a static route request.
2. Prebuilt HTML is served.
3. React hydration occurs only for interactive islands.
4. Search loads Pagefind assets on demand.
5. Filter state changes local URL/query state and local indexes.
6. No application API receives content requests.

## 6. Build pipeline

A public build executes in this order:

1. Install pinned dependencies.
2. Run secret and generated-file checks.
3. Discover content files.
4. Parse frontmatter and markdown.
5. Validate schemas and required sections.
6. Resolve slugs, topics, tags and relationships.
7. Compile Markdown/MDX and Shiki.
8. Build typed content graph.
9. Run Next.js static export.
10. Generate sitemap, feed and canonical routes.
11. Run Pagefind index generation.
12. Run type, lint, test and accessibility checks.
13. Deploy only after all blocking checks pass.

A failed build must produce a file/field-specific error and block deployment.

## 7. Content graph

```text
Topic ---< related record types >--- Record
  |                                  |
  +--- tag index                     +--- tool/project/lab
                                     +--- named relationship
Record -----> referenced source
Record -----> CTF event (challenge only)
```

The graph is a build artifact. The source of truth remains frontmatter and Markdown files.

## 8. Caching

- Immutable assets use content hashes and long cache lifetimes.
- HTML may use short/revalidated CDN cache because deployments are static.
- Pagefind chunks use immutable hashed filenames where hosting permits.
- Fonts use local assets and immutable or long-lived caching.
- No application-level cache layer is required.

## 9. Deployment output

The build directory contains:

- Static HTML and RSC payload artifacts needed by the framework.
- Optimized static assets.
- `_next/static` hashed bundles.
- Pagefind index assets.
- Sitemap, robots and RSS feed.

If deploying as a pure static export, no Next.js application server or API process is required.

## 10. Failure modes

| Failure | Mitigation |
|---|---|
| Invalid frontmatter | Blocking Zod error before export |
| Broken related link | Blocking cross-reference error |
| Sensitive file staged publicly | Secret scan and public-path allowlist |
| Unsupported MDX import | Trusted rendering allowlist/build rejection |
| Stale search index | Generate Pagefind after HTML export |
| Dynamic route missing from sitemap | Build route list from validated public content |
| CDN serves stale HTML | Deployment-specific purge and immutable asset policy |

## 11. Deferred infrastructure

Do not add a database, queue, worker, API, CMS, account system or storage service until an approved requirement creates a runtime need. A future public evidence API should consume the same static content graph rather than introduce a parallel source of truth.