# 07 — Toolchain and Version Decisions

**Phase:** 2 — Project Foundation
**Status:** Pinned for this foundation

## 1. Runtime decisions

| Tool | Selected version | Reason |
|---|---|---|
| Node.js | 22.22.0 | Maintained LTS line and compatible with Next.js 16 system requirements |
| pnpm | 12.23.0 | Current maintained package manager selected for lockfile reproducibility |
| Next.js | 16.4.6 | Stable maintained framework release compatible with React 19 and static export |
| React | 19.3.1 | Version compatible with the selected Next.js release |
| React DOM | 19.3.1 | Paired exactly with React |
| TypeScript | 5.9.3 | Maintained compiler line; compatible with Next.js and eslint tooling |
| Zod | 4.6.7 | Maintained runtime schema validation |
| Shiki | 4.6.0 | Maintained build-time syntax highlighter |
| gray-matter | 4.0.3 | Small frontmatter parser for the planned Markdown pipeline |
| MDX compiler | @mdx-js/mdx 3.1.1 | Trusted build-time MDX compiler foundation |
| ESLint | 9.39.5 | Supported lint engine for the selected Next.js config |

The exact versions are in `package.json` and `pnpm-lock.yaml`.

## 2. Node pinning

The repository includes `.nvmrc` with `22.22.0`. `package.json` requires Node `>=22.22.0`.

## 3. pnpm reproducibility

The repository declares `packageManager: pnpm@12.23.0`. The lockfile is committed in normal development.

The Corepack shim was not usable in the existing environment due to a broken cache. pnpm was therefore installed through npm as a user-level tool. This is an environment setup issue, not an application dependency decision.

## 4. TypeScript decision

Use strict TypeScript. No `any`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` are enabled. Next.js modified the `tsconfig.json` include list during build to add `.next/dev/types/**/*.ts`; this is framework-generated and acceptable.

## 5. Styling decision

Use CSS custom properties and CSS Modules. Tailwind is intentionally absent from the foundation.

## 6. Content decision

Zod, gray-matter, MDX, remark frontmatter/GFM and Shiki are installed. No content engine, Pagefind index or public article has been implemented in this prompt.

## 7. Package avoidance

Not installed:

- Tailwind CSS;
- Framer Motion;
- Fuse.js;
- Pagefind;
- hosted CMS packages;
- database or ORM packages;
- authentication packages;
- analytics packages;
- UI component frameworks.

## 8. Version maintenance

Before implementation continues:

1. rerun package registry compatibility checks;
2. review `pnpm audit` results;
3. avoid upgrades inside an active prompt unless security-critical;
4. test framework upgrades on a branch or preview build.