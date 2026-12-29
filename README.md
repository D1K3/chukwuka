# Dev_Chukwuka Platform

This repository contains the planning and implementation foundation for Dev_Chukwuka's personal cybersecurity research and technical knowledge platform.

## Current state

This repository is a static-export cybersecurity research archive with:

- Next.js App Router pages for the archive, research, writeups, CTF, labs, projects, learning, resources and tools;
- Zod-validated Markdown frontmatter and build-fatal public-content validation;
- topic, tag, timeline, archive filtering and related-content discovery;
- Pagefind browser search;
- sanitized Markdown rendering and validated external URLs;
- static-host security headers and repository output scanning;
- a build-only 404 page and build-required empty-route sentinels for currently empty collections.

Existing public content is preserved and is not replaced by placeholder copy.

## Requirements

- Node.js 22.22.0
- pnpm 12.28.0
- Git

Use `nvm use` when NVM is available.

## Commands

```sh
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm start
pnpm security:check
pnpm qa:check
pnpm check
```

## Static export

`next.config.ts` sets `output: "export"` and `trailingSlash: true`. The production build is written to `out/` and is intended to be served by a static host.

## Content

Public content belongs in `content/` and must follow the schemas and publication rules documented in `docs/phase-1/20-content-architecture-and-documentation-system.md` and `docs/phase-1/21-content-schema-registry.md` through `30-content-architecture-validation.md`.

Private or unpublished research must remain outside the public repository/build.
