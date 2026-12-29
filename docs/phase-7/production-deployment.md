# Phase 7 — Production Deployment Preparation

## Architecture

The project uses Next.js App Router with `output: "export"`, trailing slashes and unoptimized static images. The production build directory is `out/` and Pagefind adds the search index after the Next.js build.

## Build

```sh
nvm use
pnpm install --frozen-lockfile
pnpm check
```

The deployable artifact is `out/` after the build.

## Static Host Requirements

Configure the host to:

- publish `out/` as the document root;
- serve `.html` routes with directory/trailing-slash compatibility;
- serve `_next/static/` with immutable caching where supported;
- serve `/pagefind/` normally;
- route unknown paths to `/404.html` only if the host supports static 404 fallback;
- preserve `/sitemap.xml` and `/robots.txt`.

Do not start `next start` for production. The existing static server is only a local verification tool.

## Canonical URL

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin only after the domain is chosen. Until it is set, the sitemap intentionally contains no entries and robots intentionally omits a sitemap declaration, preventing localhost from leaking into production metadata. Example:

```sh
NEXT_PUBLIC_SITE_URL=https://www.example.com
```

Do not use the local development origin for public metadata or sitemap output.

## Provider Configuration

No provider-specific configuration has been selected. Before deployment, choose Netlify, GitHub Pages, Vercel static output, or another static host and map this document’s requirements to that provider.

## Verification Before Launch

- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`
- `pnpm security:check`
- `pnpm qa:check`
- `pnpm audit`
- Serve `out/` locally and test every public route.
- Test search, navigation, external links, images, fonts and unknown-route handling.
- Inspect browser console and network failures.
- Confirm host header behavior and HTTPS redirect behavior.

## Rollback

Keep the previous `out/` artifact or hosting deployment revision available. To roll back, restore the previous static artifact and CDN/deployment snapshot. Because the architecture has no database or server-side state, most rollback work is limited to static files and host configuration.
