# Phase 9 — Maintainer and Publishing Guide

## Add a Content Record

1. Choose the content type: writeup, research, lab, CTF, project, tool or resource.
2. Create a Markdown file in the matching `content/` directory.
3. Copy an existing record with the same content type and preserve the field contract.
4. Use a unique lowercase slug with hyphens.
5. Set `visibility: public` and `status: published` only after publication review.
6. Add verified ISO dates; use `null` rather than inventing a date.
7. Add canonical topics, tags, summary and evidence fields.
8. Use only supported external URLs.
9. Rebuild and run `pnpm check`.

## Add a Writeup

Use `content/writeups/*.md`. Required schema fields are validated by `schemas/content.ts`. Preserve disclosure status, authorization, evidence level, reproducibility and limitations.

## Add a Project or Tool

Use `content/projects/` or `content/tools/`. Public repository and demonstration URLs must use supported HTTP or HTTPS protocols.

## Update the About Page

Edit `app/about/page.tsx` and `app/about/page.module.css`. Add only verified biographical, educational and professional facts. Do not portray learning areas as proven expertise.

## Portrait Integration

Store approved output in `public/portraits/`. Update the About page markup with `next/image` or a static image element appropriate to the chosen asset. Provide accurate alternative text and re-run image, build and responsive checks.

## Search Index

Pagefind runs as part of `pnpm build`. It indexes HTML elements marked `data-pagefind-body`.

To rebuild manually:

```sh
pnpm build
pnpm search:index
```

Do not edit generated `out/pagefind/` files as source.

## Verification

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm security:check
pnpm qa:check
pnpm audit
```

`pnpm check` combines the primary build and safety verification sequence.

## Static Deployment

Build `out/` and publish only that directory. Preserve trailing slashes. Set `NEXT_PUBLIC_SITE_URL` only after the canonical public domain is selected.

## Maintenance Checklist

- review frontmatter after every content addition;
- verify all internal links and Medium references;
- verify duplicate slugs and missing relationships;
- rebuild Pagefind;
- run security and dependency checks;
- test `/search/`, archive pages and representative detail pages;
- inspect mobile navigation and image rendering;
- review hosting headers and CSP behavior;
- retain the previous static deployment for rollback.
