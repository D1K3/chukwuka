# 03 — Technical Architecture Validation

**Phase:** 2 — Implementation Readiness
**Status:** Internally consistent with implementation constraints

## 1. Architecture consistency

The approved stack is compatible:

- Next.js App Router for layouts and routes;
- static export for public HTML;
- strict TypeScript for schema and route types;
- CSS Modules/custom CSS for the brand system;
- local Markdown/MDX and Zod for content;
- build-time Shiki for code;
- Pagefind for static search;
- no database or CMS.

## 2. Static export and dynamic routes

Dynamic paths are compatible only if `generateStaticParams()` enumerates every public record and `dynamicParams` is disabled for static export.

All detail routes derive from validated content, not runtime requests. Draft, private and redacted-sensitive records must not enter the route map.

## 3. MDX limitations

MDX must remain repository-authored and allowlisted. Arbitrary imports, raw HTML, dynamic expressions, environment access and browser globals should be rejected. Markdown is preferred.

Static export and trusted compile-time MDX are compatible. Untrusted MDX upload or runtime compilation is not approved.

## 4. Search limitations

Pagefind must run after the static HTML export. Search is browser-side and static. Search query routes should be excluded from canonical indexing.

Pagefind is compatible with static export but not with search-index generation in a partially exported or server-only build.

## 5. Next.js image optimization

Static export may not rely on runtime Next image optimization. For a pure static host, use a build-supported image pipeline or native responsive images from `public/`.

If `next/image` is retained, the implementation must configure a compatible static loader or local pre-optimization. It must not require a Next server at runtime.

## 6. Metadata generation

App Router metadata is compatible with static route generation. Canonical URLs must use a configured primary domain, not request headers. JSON-LD is build-time static data.

## 7. Hosting

Vercel is the preferred host, but no server features are required. Cloudflare Pages or Netlify are compatible alternatives if static export is preserved. The implementation must verify exact host CSP/header support and output directory behavior.

## 8. Package/version unresolved items

The implementation must choose exact stable versions after a compatibility check. It must not assume historical package versions or Contentlayer APIs. Pin Node, pnpm, Next.js and React before first build.

## 9. Identified conflicts

No direct conflict exists, but one documentation gap requires a lock-down:

- Next.js image optimization must be explicitly static-compatible;
- static MDX compiler packages and Next.js integration must be selected together;
- static export route behavior must be tested, not assumed.

## 10. Validation result

The architecture is internally consistent. Implementation may proceed only after repository foundation and exact launch content decisions are established.