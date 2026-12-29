# 09 — Initial Application Structure

**Phase:** 2 — Project Foundation
**Status:** Foundation structure established

## 1. Structure

```text
.
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── page.module.css
│   ├── not-found.tsx
│   └── not-found.module.css
├── components/
├── content/
│   ├── writeups/
│   ├── research/
│   ├── labs/
│   ├── ctf/events/
│   ├── projects/
│   ├── learning/logs/
│   ├── learning/notes/
│   ├── learning/roadmaps/
│   ├── tools/
│   ├── resources/
│   └── topics/
├── lib/
├── schemas/
├── styles/
├── public/
│   ├── images/
│   ├── portraits/
│   └── fonts/
├── docs/
│   ├── phase-1/
│   └── phase-2/
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── package.json
└── pnpm-lock.yaml
```

## 2. Directory responsibilities

- `app/`: Next.js layouts, pages and static route conventions.
- `components/`: future reusable UI; not populated by this foundation prompt.
- `content/`: future Markdown/MDX source and approved content types.
- `lib/`: framework-independent configuration/helpers.
- `schemas/`: Zod schemas and inferred types.
- `styles/`: global styles and design tokens.
- `public/`: only publication-approved public assets.
- `docs/`: Phase 1 and Phase 2 architecture documentation.

## 3. Root layout

The root layout defines language, default metadata, viewport theme color and global style imports.

## 4. Homepage

The homepage is a minimal foundation placeholder. It does not implement the approved final homepage hierarchy.

## 5. Not-found page

The not-found page is semantic and links to the foundation homepage.

## 6. Future additions

Later prompts may add route directories for the approved sitemap, shared components and content loaders. These additions must follow the Phase 1 folder and route decisions.