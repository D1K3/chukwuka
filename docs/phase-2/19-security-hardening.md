# 19 — Security Engineering and Platform Hardening

**Phase:** 5 + 6 — Platform Security
**Status:** Implemented where compatible with the static architecture

## Architecture and trust boundaries

- Public content under `content/` is repository-authored and build-time trusted.
- Markdown is compiled at build time through Unified/remark/rehype.
- HTML output is sanitized with `rehype-sanitize` and unsafe raw HTML support is disabled.
- Zod validates frontmatter and content relationships.
- Pagefind indexes only exported public HTML.
- The browser receives static HTML and does not have application server secrets or a runtime API.

## Markdown and MDX controls

- Raw dangerous HTML support is disabled.
- Unsafe link protocols are removed.
- External HTTP(S) links receive `target="_blank"` and `noopener noreferrer`.
- Trusted MDX is rejected for executable imports, browser globals, script/iframe/object/embed elements, event handlers and dangerous URL schemes.
- Code fences continue to use build-time Shiki highlighting and are not executed in the browser.

## Content validation

- Public builds now fail when Zod validation or content relationship validation reports errors.
- Slugs, topics, dates, references and frontmatter fields remain strict.
- External URL fields only accept HTTP, HTTPS or mailto URLs.
- Cover-image paths are restricted to `/images/` and traversal segments are rejected.
- Social links are validated before rendering.

## Static hosting controls

`public/_headers` provides static-host-compatible security headers:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `X-Frame-Options: DENY`

Content-Security-Policy is intentionally not claimed or enforced by Next.js static export configuration. Its deployment depends on the selected CDN or static host and requires testing against Next hydration, fonts and Pagefind assets.

## Dependency and output controls

- pnpm and the lockfile remain the dependency authority.
- `pnpm audit` reports no known vulnerabilities.
- `pnpm security:check` scans authored content and public build output for unsafe HTML, unsafe embedded elements, dangerous URLs and secret-shaped values.
- Private and draft content remains excluded by loader visibility and status rules.

## Known limitations

- A static host may ignore `public/_headers`; hosting-layer verification remains required.
- CSP is not yet enforced because the exact hydration and hosting behavior must be tested without breaking the application.
- Git history can retain deleted or exposed secrets even after source files are corrected.
- The repository is build-time trusted; author-controlled content must continue to be reviewed before publication.
