# 35 — Routing and Page Generation

**Phase:** 1 — Technical Architecture  
**Status:** Routing specification

## 1. Routing decisions

Use Next.js App Router dynamic routes for content pages. Routes are generated from validated public content and match documents 12, 17 and 19 exactly.

Do not create separate routes for every category or status. Use topics and tag indexes plus query-string filters.

## 2. Core routes

| Route | Generation | Template |
|---|---|---|
| `/` | Static | Homepage |
| `/writeups/` | Static + filters | Writeup archive |
| `/writeups/[slug]/` | `generateStaticParams` | Writeup |
| `/research/` | Static + filters | Research archive |
| `/research/[slug]/` | Static params | Research |
| `/labs/` | Static + filters | Lab archive |
| `/labs/[slug]/` | Static params | Lab |
| `/ctf/` | Static | CTF overview |
| `/ctf/[eventSlug]/` | Static params | CTF event |
| `/ctf/[eventSlug]/[challengeSlug]/` | Static params | CTF challenge |
| `/projects/` | Static + filters | Project archive |
| `/projects/[slug]/` | Static params | Project |
| `/learning/` | Static | Learning dashboard |
| `/learning/logs/[slug]/` | Static params | Learning log |
| `/learning/notes/[slug]/` | Static params | Knowledge note |
| `/learning/roadmaps/[slug]/` | Static params | Roadmap |
| `/tools/` | Static + filters | Tool archive |
| `/tools/[slug]/` | Static params | Tool |
| `/topics/[topicSlug]/` | Static params | Canonical topic |
| `/tags/[tagSlug]/` | Static params | Tag discovery |
| `/archives/[year]/` | Static params, only when non-empty | Cross-section year index |
| `/search/` | Static shell or no route | Client-side search interface |
| `/about/` | Static | About |
| `/privacy/` | Static | Privacy/disclosure policy |
| `/404/` | Static framework handling | 404 |

## 3. Homepage

Server-render featured and latest public content from the content graph. No runtime database query. The `featured: true` set is curated, then limited to the approved count. Fallback behavior prevents an empty homepage if no featured item exists.

## 4. Archive generation

Each section archive page loads only public records of that type. Sort by `publishedAt` descending, then `updatedAt`. A search or filter state uses URL query parameters rather than creating duplicate static routes.

Pagination is not required at launch. If content exceeds a chosen archive threshold, add static paginated routes with `?page=` or fixed `/page/2/` routes. Fixed routes are preferred for caching and index clarity; query pagination may remain in UI only.

Archive cards show:

- title;
- summary;
- provenance/status;
- topics;
- date;
- difficulty or reading time where relevant.

## 5. Detail generation

Detail routes call `generateStaticParams()` from public canonical records. Render `notFound()` for missing content or mismatched CTF parents. Set `dynamicParams = false` for static export so an undeployed slug cannot fall through to dynamic rendering.

Each detail page generates:

- title and description;
- canonical URL;
- Open Graph metadata;
- breadcrumb JSON-LD;
- article or technical-article structured data where appropriate;
- revision/updated metadata;
- provenance labels;
- related content and backlinks;
- previous/next only in a meaningful series.

## 6. CTF hierarchy

CTF event and challenge routes are implemented with nested dynamic segments. A challenge page validates its `event` frontmatter against the event slug. The event page indexes only its public challenge children.

Never generate `/ctf/challenges/[slug]/` as a duplicate route.

## 7. Learning routes

Learning subtypes use three explicit subpaths:

- `/learning/logs/[slug]/`
- `/learning/notes/[slug]/`
- `/learning/roadmaps/[slug]/`

Do not merge them into a generic `[type]/[slug]` route unless a shared model creates a real maintenance advantage.

## 8. Category and topic routes

Canonical technical concepts use `/topics/[topicSlug]/`. Category routes may be section-only filters or static indexes with meaningful content, but they must not duplicate topic pages.

Narrow tags use `/tags/[tagSlug]/` and should be present only when public content shares the tag. Individual articles remain canonical in their primary section.

## 9. Archives and years

Cross-section `/archives/[year]/` routes are generated only for years containing public content. Section-specific year routes can be deferred. A year route does not replace section-level archive navigation.

## 10. Search route

The launch can provide `/search/` as a static interface. It contains a Pagefind client loaded on interaction. Filters update local state and query parameters. Search result pages do not generate separate static routes.

`/search/?q=...` may be indexed? This route should be excluded from sitemap and search engine indexing using `noindex, follow` unless the implementation prevents query-state crawling by static hosting.

## 11. 404 and errors

- `not-found.tsx` directs users to primary sections and search.
- `error.tsx` is static-friendly and does not expose build data.
- Missing slug and mismatched parent return 404.
- Errors do not reveal private content names or server paths.
- Loading states preserve layout and avoid fake terminal/search animation.

## 12. Redirects

Maintain a typed migration list for:

- moved or corrected slugs;
- duplicate route consolidation;
- retired tag/topic redirects;
- CTF challenge hierarchy corrections.

Redirects must preserve title/context and remain as long as external links may exist. A changed slug requires a redirect test and internal-link review.

## 13. Canonical URL rules

The canonical is always the primary public route:

- tag/topic/category pages never become the canonical for an article;
- CTF challenge canonical URL uses event/challenge;
- project and tool remain separate if distinct models;
- external publications may link back but do not replace a native canonical record.

Generate canonical URLs from `SITE_URL` rather than request headers.

## 14. Build route order

```text
1. validate public content
2. build canonical record map
3. generate static params
4. resolve relationships
5. generate Next metadata
6. export HTML
7. generate Pagefind index
8. generate sitemap/feed
9. verify route and redirect map
```

No route should depend on client-side JavaScript to become discoverable.