# 17 — URL and Routing Strategy

**Phase:** 1 — Information Architecture  
**Status:** Specification only; no implementation

## 1. Routing principles

- URL paths describe content location clearly.
- Primary routes use lowercase, hyphen-separated slugs.
- URLs are stable; titles may change without changing canonical paths.
- Category and tag routes are discovery routes, not required archives for every section.
- CTF events and challenges use an explicit hierarchy.
- One canonical URL exists for each canonical content item.
- Confidential or draft content is never published through a guessed public route.

## 2. Core routes

```text
/
/writeups/
/writeups/[slug]
/research/
/research/[slug]
/labs/
/labs/[slug]
/ctf/
/ctf/[event-slug]
/ctf/[event-slug]/[challenge-slug]
/projects/
/projects/[slug]
/learning/
/learning/logs/[slug]
/learning/notes/[slug]
/learning/roadmaps/[slug]
/tools/
/tools/[slug]
/about/
/search/
/topics/[topic-slug]
/tags/[tag-slug]
/archives/[year]/
/privacy/
```

## 3. Slug conventions

### Format

- Lowercase ASCII characters.
- Hyphens separate words.
- Avoid dates in slugs unless the date is the primary event identity.
- Avoid platform IDs or temporary names when a stable concept name exists.
- Keep slugs short enough to be readable.

### Examples

- `/writeups/jwt-claim-validation-bypass/`
- `/research/api-trust-boundaries/`
- `/labs/password-reset-flow-abuse/`
- `/ctf/cysssa-ctf-2026/hollow-reserve/`
- `/projects/phishguard/`
- `/learning/roadmaps/web-security-foundations/`
- `/tools/request-analyzer/`

### Avoid

- `/writeups/article123/`
- `/ctf/event-2026-11-29/`
- `/learning/learning-note-42/`
- `_underscore` or `%20` spacing.
- Slugs that expose target names or confidential assets unless public disclosure permits it.

## 4. Writeup routes

Writeups use `/writeups/[slug]` because the writeup is a direct publication. Subject categories use filtering or topic routes rather than nested category paths unless a category grows into a major browsing destination.

Recommended:

- `/writeups/api-security/` for a category index.
- `/topics/jwt/` for a canonical concept.

Avoid deeply nested routes such as `/writeups/api-security/authentication/jwt/jwt-algorithm-confusion/` unless the category hierarchy is essential and stable.

## 5. Research routes

Research uses `/research/[slug]` for investigations. `/research/methodology/` is permitted as a method record, but the primary About/Research content should link to it.

Active and completed research should use metadata and index filters rather than different URL roots.

## 6. Lab routes

Labs use `/labs/[slug]`. No route should imply real-world authorization.

Environment details belong in metadata or a lab setup subsection, not in the URL.

## 7. CTF routes

CTF has a required event/challenge hierarchy:

```text
/ctf/[event-slug]/
/ctf/[event-slug]/[challenge-slug]/
```

Do not create a separate `/ctf/challenges/[slug]` route for the same page. Challenge pages can appear in an event's challenge index and remain canonical at the event/challenge path.

## 8. Project routes

Use `/projects/[slug]` for each complete project. A project-specific `/projects/[slug]/changelog/` route is permitted only when release history is substantial. Avoid nested project architecture routes unless the project is large enough to need a documentation structure.

Tool pages use `/tools/[slug]`, even if the tool belongs to a project.

## 9. Learning routes

Learning uses type-specific subpaths:

- `/learning/logs/[slug]`
- `/learning/notes/[slug]`
- `/learning/roadmaps/[slug]`

This prevents log entries from being confused with stable concept notes. Other learning types, such as reading lists, may remain index sections or use canonical topic routes.

## 10. Canonical URLs

- The canonical URL is always the canonical content section path.
- Tag and category pages must not be canonical for individual articles.
- CTF challenge pages use the event/challenge path only.
- Project/tool pages remain separate if they represent distinct content models.
- External publications may have a canonical origin note and link, but the native archive record remains the public record on this platform.
- A page moved in the future must redirect once or for as long as relevant external links exist.

## 11. Category routes

Category routes should be limited and consistent:

- `/writeups/web-app-security/`
- `/writeups/api-security/`
- `/labs/cryptography/`
- `/tools/security-utilities/`

Better: use a shared topic route for canonical concepts:

- `/topics/web-application-security/`
- `/topics/api-security/`

Category routes are optional indexes, not required for every tag.

## 12. Tag routes

Tag routes may use `/tags/[tag-slug]/`. They provide cross-sectional discovery and must not compete with topic routes.

A tag page should collect entries that share a narrow label, for example JWT or MongoDB.

## 13. Archive routes

Recommended:

- `/archives/2026/`
- `/writeups/2026/` if a section-specific year route is needed.

Do not create year routes while publication volume is too small to make them useful.

## 14. Routing behavior

- Trailing slashes should be consistent across all routes.
- 404 pages direct users to search and primary sections.
- Redirects should preserve title and context, not only the old URL.
- Search result URLs do not need to be indexed.
- Filter state may use query parameters rather than duplicate pages.

Examples:

- `/writeups/?topic=api-security&status=public`
- `/ctf/?category=web&year=2026`

## 15. Sitemap and discoverability

The public sitemap should include:

- Primary sections.
- Canonical individual content.
- Canonical topic pages.
- Category archive pages with meaningful content.
- Public CTF event and challenge pages.
- Public roadmap and learning pages if they are intended for discovery.

Do not include:

- Draft records.
- Private research.
- Search result state URLs.
- Internal tag pages with no public content.
- Redacted or unpublished finding routes.

## 16. Slug lifecycle

1. Select a descriptive slug before publication.
2. Preserve it when text or titles change.
3. Log a redirect if the slug changes.
4. Remove internal links to old paths after redirects stabilize.
5. Never recycle a slug to unrelated content.

## 17. Future scalability

The same route structure can support thousands of records. If nested content becomes necessary, add depth only where the visitor has a clear parent-child need. CTF event/challenge is the strongest justified hierarchy. Project documentation may gain subsections only after the project becomes too complex for a single canonical page.
