# 11 — Security and Accessibility Baseline

**Phase:** 2 — Project Foundation
**Status:** Baseline established

## 1. Security configuration

The repository includes:

- strict TypeScript;
- exact dependency versions;
- a pnpm lockfile;
- environment-file ignore rules;
- Node build-time dependencies only;
- static export without server-dependent routes;
- no database, authentication, CMS or analytics.

## 2. Environment protection

`.gitignore` excludes `.env`, `.env.*` files except an explicitly allowed example file. No fake credentials or environment file were created.

## 3. MDX baseline

No unrestricted MDX rendering is active. The installed MDX packages are infrastructure only. Future implementation must use repository-authored trusted MDX and an explicit component allowlist.

## 4. External links

The foundation uses Next.js navigation for internal links. No external link conventions or third-party scripts were added.

## 5. Security headers

No hosting-specific header file exists. The eventual static host must configure:

- restrictive CSP;
- HSTS after HTTPS stability;
- `X-Content-Type-Options: nosniff`;
- `Referrer-Policy: strict-origin-when-cross-origin`;
- `Permissions-Policy`;
- CSP `frame-ancestors 'none'`.

## 6. Dependency security

The foundation must run `pnpm audit` before further implementation. CI should fail on blocking dependency or lockfile issues when the project policy is finalized.

## 7. Accessibility baseline

The foundation uses:

- `<html lang="en">`;
- semantic `<main>` and `<section>` elements;
- labelled 404 heading;
- visible `:focus-visible` states;
- `color-scheme: dark`;
- reduced-motion handling;
- 320 px minimum support;
- 17 px mobile body text.

## 8. Responsive foundations

The foundation