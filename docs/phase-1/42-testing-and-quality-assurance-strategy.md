# 42 — Testing and Quality Assurance Strategy

**Phase:** 1 — Technical Architecture  
**Status:** Testing specification

## 1. Testing stack

Keep the launch stack lean:

- Vitest or Node test runner for unit/integration tests;
- Zod schema tests;
- Playwright for critical end-to-end paths;
- axe-core via Playwright for accessibility;
- Lighthouse/PageSpeed for performance;
- secret/link/security-header scripts in CI;
- React Testing Library only if a nontrivial interactive component justifies DOM behavior tests.

Do not add a separate browser test framework for every component.

## 2. Unit tests

Test:

- all frontmatter schemas;
- enum and date validation;
- slug normalization;
- duplicate slug detection;
- status/visibility behavior;
- reading-time calculation;
- taxonomy normalization;
- relationship validation;
- route generation helpers;
- canonical URL generation;
- metadata title/description fallback;
- reference/link URL parsing;
- safe external-link protocol validation.

Use fixtures for valid and invalid content. Test both minimal valid records and missing/forbidden fields.

## 3. Integration tests

Test:

- Markdown discovery and compilation;
- MDX allowlist behavior;
- CTF event/challenge parent resolution;
- topic/tag/backlink generation;
- archive sorting and filtering;
- sitemap inclusion/exclusion;
- Pagefind document assembly;
- social/SEO metadata generation;
- image and download path validation;
- private/draft exclusion from route maps;
- redirect resolution;
- static export route completeness.

Integration tests use real fixture trees, not mocked `fs.readdir` behavior only.

## 4. End-to-end tests

Critical paths:

- homepage loads and opens writeup/project/about;
- primary navigation works on desktop and mobile;
- archive filters update results;
- search opens, accepts input, displays and opens a result;
- no-result state offers reset/navigation;
- individual writeup renders metadata, code, evidence and related content;
- CTF event opens and challenge route resolves;
- learning roadmap links to a lab or note;
- 404 and redirect behavior;
- privacy page loads;
- JavaScript disabled static content remains readable.

Use stable test attributes only where text/role selectors would be brittle. Prefer accessible role and label selectors.

## 5. Accessibility tests

Automated:

- axe scan for home, archive and detail pages;
- heading order;
- landmark and label checks;
- link/button naming;
- contrast evaluation;
- table/header checks;
- dialog/menu behavior;
- live-region behavior.

Manual:

- keyboard-only navigation;
- mobile menu focus behavior;
- search filter interaction;
- screen reader on article title, metadata and code;
- 200% zoom;
- 320 px layout;
- reduced-motion mode.

## 6. Security tests

- malicious frontmatter title/summary;
- `javascript:` link;
- Markdown raw HTML;
- MDX import/eval/dynamic expression;
- private/draft record in public route/search/sitemap;
- secret scanner on public repository/build;
- public image/download metadata and MIME validation;
- security headers in preview/production;
- dependency audit and lockfile mismatch;
- external image/script policy;
- disclosure fixture with redaction required.

Security tests must block deployment on private/public boundary failures.

## 7. Performance tests

Use representative routes:

- homepage;
- largest archive;
- longest writeup;
- page with code blocks;
- CTF challenge;
- topic page;
- search interface.

Measure:

- LCP;
- INP;
- CLS;
- route JavaScript bytes;
- initial image payload;
- font requests;
- Pagefind interaction and chunk size;
- static output size.

Set budgets in CI where Lighthouse or Playwright tooling supports deterministic thresholds. Do not fail a build on unstable lab-only variance unless the result is clearly repeated.

## 8. Acceptance criteria

Release is blocked when:

- required frontmatter is invalid;
- slug or canonical route duplicates;
- relationship or topic link is broken;
- private/draft/scheduled content is public;
- secret patterns enter build output;
- MDX reject tests fail;
- security headers are missing from primary route;
- critical Playwright path fails;
- serious/critical axe violation remains;
- static HTML is unavailable without JavaScript;
- sitemap contains an invalid record;
- Pagefind excludes public content unexpectedly;
- redirect test fails.

Warnings may include optional metadata or image optimization improvements.

## 9. Test data

Fixtures must be fictional and explicitly labeled as test fixtures. Never use real unauthorized target names or personal details in test assets.

A fixture should cover:

- public and private;
- lab and verified writeup;
- CTF event and challenge;
- project/tool relationship;
- superseded/archived content;
- valid/invalid MDX;
- redacted disclosure;
- broken relationship.

## 10. Maintenance

- run unit/integration tests for every PR;
- run critical E2E on preview;
- run full performance/accessibility before launch and major UI changes;
- update fixtures when a schema changes;
- remove tests for abandoned features rather than accumulating unowned coverage;
- document every security fixture and why it exists.