# 31 — Technology Stack Evaluation

**Phase:** 1 — Technical Architecture  
**Status:** Final recommendation; planning only

## 1. Decision summary

| Area | Recommendation | Replaces / avoids |
|---|---|---|
| Framework | Next.js App Router | A custom React build or a database-backed CMS |
| Language | Strict TypeScript | JavaScript-only application code |
| Styling | Custom CSS modules | Tailwind for launch |
| Content | Local Markdown/MDX plus Zod schemas | Contentlayer and a hosted CMS |
| Syntax highlighting | Shiki | Prism runtime bundles or highlight.js |
| Search | Pagefind | Fuse.js and hosted search |
| Animation | CSS and native browser APIs | Framer Motion |
| Hosting | Static-exported Next.js on Vercel or a static host | Server-rendered application hosting |
| Package manager | pnpm | npm/yarn lockfile proliferation |

Versioning is pinned through a lockfile. At implementation, use the latest maintained stable Next.js/React versions satisfying the official Node requirement and re-run upgrade checks before release.

## 2. Frontend framework: Next.js App Router

**Purpose:** routing, layouts, static generation, metadata, image optimization policy, React server/component boundaries and build-time validation.

**Fit:** the approved routes, nested CTF hierarchy and static archive suit App Router. Server Components keep content processing and metadata off the browser. The app can export static HTML and assets while preserving a normal React development model.

**Alternatives:** Astro (simpler static-first rendering), Hugo (excellent static output, weaker React component integration), plain Next.js Pages Router (valid but less aligned with layouts and modern metadata APIs).

**Trade-offs:** Next.js has a larger framework surface and release cadence than Astro or Hugo. That cost is justified because React/TypeScript components, future research tools and App Router layouts provide a maintainable application boundary.

**Recommendation:** Next.js App Router. Use Server Components by default, `use client` only for search, menus, filters and other genuine interactions. Keep an explicit static export decision rather than relying on hosting-specific server features.

Official Next.js documentation consulted: <https://nextjs.org/docs/app/getting-started/installation>. It confirms App Router, TypeScript, static assets and modern Node support. At implementation, install the latest stable compatible release rather than copying a historical package version.

## 3. React and TypeScript

**Purpose:** typed UI composition and a clear client/server boundary.

**Recommendation:** TypeScript strict mode. React follows the version supported by the selected Next.js release.

**Alternatives:** JavaScript reduces initial ceremony but would weaken schema and route safety. React is preferable to framework-specific components from a UI library because the visual system is restrained and custom.

**Rules:** no `any`; typed frontmatter-derived models; type route parameters; typed relationship and search records; test configuration and application code with the TypeScript compiler.

## 4. Styling

**Purpose:** implement the dark editorial brand without large UI dependencies.

**Recommendation:** custom CSS Modules plus a small global design-token stylesheet. Use CSS custom properties for colours, typography, spacing and semantic status colours.

**Tailwind trade-off:** Tailwind provides fast utility composition but duplicates the bespoke visual and component conventions already defined in documents 07–11. A launch migration to utilities can be deferred; custom CSS is more readable for this highly specific editorial system.

**Alternatives:** Tailwind for a future implementation if repeated utility patterns become difficult to maintain. CSS Modules for component isolation. A CSS-in-JS runtime is rejected because it adds client cost and is unnecessary for static pages.

**Long-term constraint:** no visual values are scattered in components. Public design tokens live in `src/styles/tokens.css`, and component CSS consumes them.

## 5. Content processing

**Recommendation:** local files in `content/`, `gray-matter` for frontmatter, `unified/remark/rehype` for Markdown/MDX, Zod for schemas, and a repository build script for discovery and validation.

**Purpose:** Markdown remains portable, Git-reviewable and independent of a CMS. Zod provides runtime validation and the source of error messages. Processed content is generated into in-memory or build-cache objects; no database is required.

**Alternatives:** Contentlayer was evaluated but is not selected: its public project and integration surface increase dependency and maintenance risk, and a small controlled Zod pipeline is easier to pin and migrate. Fumadocs and Content Collections are viable alternatives only if MDX volume creates a repeated need not solved by the lean pipeline. Do not add one during first implementation.

**Markdown vs MDX:** content should use Markdown by default. MDX is permitted only in trusted repository-authored files that are reviewed and built by maintainers. No user/imported MDX is accepted. See the security document for detailed rendering controls.

## 6. Syntax highlighting

**Recommendation:** Shiki for build-time highlighting, version-pinned. Shiki is actively maintained (official repository: <https://github.com/shikijs/shiki>). Render HTML during content processing or generate code components from pre-tokenized data; do not add a runtime highlighter.

**Alternatives:** Prism build-time output avoids heavier TextMate tooling but offers less language fidelity. `highlight.js` is maintained but is less suitable for this project if it runs in the browser.

**Trade-offs:** Shiki build cost can grow. Limit loaded languages/themes, cache output and select from a curated language allowlist.

## 7. Search

**Recommendation:** Pagefind. Official documentation: <https://pagefind.app/docs/>. It indexes the built static HTML, creates a static search bundle and requires no hosted service or server API.

**Why:** Pagefind best matches static export and privacy goals. It supports filters, browser-side query execution and no application database.

**Alternatives:** Fuse.js indexes a generated JSON array in the browser. It is simpler for a few hundred records but loads more JavaScript/data and has limited ranking controls. Hosted search adds cost and privacy/data transfer concerns.

**Launch rule:** add Pagefind after the build creates final HTML. Configure filters for content type, topic, tags and status. Do not index private or draft records.

## 8. Animation

**Recommendation:** CSS transitions and native browser APIs only.

**Framer Motion:** defer until a repeated, stateful interaction needs orchestration that CSS cannot express. It is not justified by the approved motion principles, which allow only subtle feedback and menu transitions.

**Trade-offs:** CSS is more accessible to reduce, easier to test and produces no additional JavaScript by itself.

## 9. Deployment

**Recommendation:** `next export`/static export compatible build deployed to Vercel. Vercel provides previews, global delivery and a simple Next.js workflow, but no server-only features should be required.

**Alternatives:** Cloudflare Pages or Netlify are suitable portable static hosts. GitHub Pages is a viable fallback but may complicate custom routing and Next.js asset configuration. A VPS/container is rejected until server-side requirements emerge.

**Maintained support rule:** pin Node and package versions, enable framework deprecation alerts and test upgrades on a branch or preview deployment.

## 10. Rejected launch dependencies

- Database or ORM.
- Authentication or user accounts.
- Administrative CMS dashboard.
- API gateway or custom backend.
- Runtime analytics SDK for the initial launch.
- Framer Motion as a baseline.
- Hosted AI search or summarization.
- Unnecessary component/UI frameworks.

## 11. Official verification at implementation

Before package selection, verify in the final environment:

1. Next.js stable version and Node minimum.
2. React version compatibility.
3. Static export support and route-generation behavior.
4. Pagefind's output location for the selected Next.js export directory.
5. Shiki language/theme API and Node support.
6. MDX processor APIs and package versions.
7. pnpm lockfile and Node core compatibility.

The final implementation must document exact resolved versions in `package.json` and `pnpm-lock.yaml`.