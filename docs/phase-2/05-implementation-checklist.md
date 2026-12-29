# 05 — Implementation Checklist

**Phase:** 2 — Implementation Readiness
**Status:** Pre-implementation gate

## 1. Repository readiness

- [ ] Initialize Git.
- [ ] Add protected `main` or equivalent default branch.
- [ ] Configure remote/backup.
- [ ] Add `.gitignore`, `.editorconfig` and license where applicable.
- [ ] Separate private research from public repository content.
- [ ] Document commit and review conventions.

## 2. Environment requirements

- [ ] Confirm supported Node.js LTS version.
- [ ] Confirm pnpm version.
- [ ] Pin framework and React versions.
- [ ] Define public/build environment variables.
- [ ] Confirm no public secret is required.
- [ ] Confirm static host and domain account.

## 3. Framework configuration

- [ ] Create Next.js App Router project.
- [ ] Enable strict TypeScript.
- [ ] Configure static export.
- [ ] Disable runtime-only features.
- [ ] Configure generated route params and 404 behavior.
- [ ] Configure canonical site URL.
- [ ] Configure sitemap and robots.

## 4. Design system requirements

- [ ] Create approved CSS tokens.
- [ ] Configure Source Serif 4, IBM Plex Sans and IBM Plex Mono assets.
- [ ] Implement accessible contrast and focus states.
- [ ] Implement root layouts and responsive navigation.
- [ ] Implement archive row/card/table/code patterns.
- [ ] Add reduced-motion support.
- [ ] Avoid the Phase 1 prohibited visual patterns.

## 5. Content infrastructure

- [ ] Create content directories and templates.
- [ ] Implement Zod shared/discriminated schemas.
- [ ] Parse frontmatter.
- [ ] Validate required fields and placeholders.
- [ ] Detect duplicate slugs and broken relationships.
- [ ] Implement reading time and heading extraction.
- [ ] Implement Markdown/MDX compiler.
- [ ] Add build-time Shiki.
- [ ] Add public/draft/private route filtering.

## 6. Route implementation

- [ ] Home.
- [ ] Writeups archive/detail.
- [ ] Research archive/detail.
- [ ] Labs archive/detail.
- [ ] CTF event/challenge.
- [ ] Projects archive/detail.
- [ ] Learning dashboard/log/note/roadmap.
- [ ] Tools archive/detail.
- [ ] About/privacy/search/404.
- [ ] Topics/tags/year routes.
- [ ] Canonical redirect map.

## 7. Component architecture

- [ ] Navigation and footer.
- [ ] Breadcrumb and previous/next.
- [ ] Provenance/evidence/disclosure metadata.
- [ ] Archive controls.
- [ ] Search interface.
- [ ] Related content/backlinks.
- [ ] Technical tables/code/evidence components.
- [ ] Revision/supersession notice.
- [ ] Accessible image and caption component.

## 8. Security requirements

- [ ] Trusted-only MDX allowlist.
- [ ] Reject raw HTML/dynamic imports/eval.
- [ ] Add frontmatter URL/type validation.
- [ ] Add secret and private-content scans.
- [ ] Add public image/download validation.
- [ ] Configure CSP and security headers.
- [ ] Configure HSTS only after domain stability.
- [ ] Run dependency audit.
- [ ] Protect CI and deployment secrets.

## 9. Testing requirements

- [ ] Schema/unit tests.
- [ ] Content loader and relationship integration tests.
- [ ] Static route/build tests.
- [ ] Critical Playwright flows.
- [ ] Axe/accessibility checks.
- [ ] Core Web Vitals/performance checks.
- [ ] Search index public/private assertions.
- [ ] Security fixture tests.
- [ ] 404/redirect tests.

## 10. Deployment requirements

- [ ] Configure static export output.
- [ ] Configure CI build stages.
- [ ] Add preview deployment.
- [ ] Add protected production deployment.
- [ ] Configure domain/HTTPS.
- [ ] Submit sitemap and verify canonical routes.
- [ ] Verify robots and security headers.
- [ ] Verify rollback procedure.
- [ ] Confirm no launch analytics/cookies.

## 11. Future enhancements

- [ ] hosted search reassessment;
- [ ] optional privacy analytics;
- [ ] comments/accounts only after approval;
- [ ] CMS/API/database only after a real requirement;
- [ ] knowledge graph visualization;
- [ ] AI summaries only after source-grounding review.

## 12. Prompt 02 readiness gate

Implementation may start only after:

- Git exists;
- package versions are pinned;
- static export compatibility is confirmed;
- launch content scope is approved;
- real assets/claims are available or placeholder-free empty states are accepted;
- all Phase 1 01–45 and Phase 2 01–05 documents are present.