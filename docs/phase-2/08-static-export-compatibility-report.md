# 08 — Static Export Compatibility Report

**Phase:** 2 — Project Foundation
**Status:** Verified for the foundation routes

## 1. Configuration

The app is configured with:

```text
output: "export"
trailingSlash: true
images.unoptimized: true
```

## 2. App Router

App Router static routes work with static export. The generated homepage and framework 404 route were prerendered successfully.

## 3. Dynamic routes

No dynamic route exists in the foundation. Future dynamic routes must call `generateStaticParams()` and set `dynamicParams = false` when deploying as a pure static export.

Draft/private content must never be passed to route generation.

## 4. Trailing slashes

The project uses trailing-slash URLs to match the approved routing convention and static-host behavior.

## 5. 404 behavior

Next.js generated `out/404.html`. A local static server returned HTTP 404 for an unknown path and served the 404 document. Static hosts must preserve this file or use an equivalent fallback convention.

## 6. Images

Native Next.js runtime optimization is disabled. The foundation currently uses no `next/image` component.

Before using optimized images, the implementation must pre-create responsive images or use an approved build-time/static image loader. It must not depend on the Next.js server image optimizer.

## 7. MDX

MDX packages are installed, but no content route or runtime compiler is active. Build-time trusted MDX remains compatible with static export if implemented without dynamic server imports.

MDX must reject:

- arbitrary dynamic imports;
- JavaScript imports of private state;
- raw HTML escape hatches;
- `eval`/global access;
- external script/style components;
- untrusted component props.

## 8. Unsupported features

The foundation introduces none of these:

- API routes;
- middleware-dependent routing;
- server actions;
- authentication;
- runtime image optimization;
- request-dependent rendering;
- database calls;
- CMS or upload APIs;
- dynamic query routes generated at request time.

## 9. Metadata

App Router static metadata rendered successfully. The site currently disables indexing because no canonical domain or final launch content exists.

A real domain must replace placeholder metadata policy before public launch.

## 10. Hosting

The output directory is portable static HTML. Vercel may serve it, and Cloudflare Pages or Netlify remain compatible alternatives. The host must implement security headers and the static 404 convention.

## 11. Verification result

Foundation static export is verified. Dynamic route, Pagefind and full MDX compatibility remain future implementation checks.