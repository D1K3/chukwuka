# 41 — Development and Deployment Workflow

**Phase:** 1 — Technical Architecture  
**Status:** Workflow specification

## 1. Local setup

Prerequisites:

- supported Node.js LTS version;
- pnpm;
- Git;
- optional Playwright browser dependencies;
- approved VS Code editor settings.

Standard scripts:

```text
pnpm dev              # local Next.js development
pnpm content:check    # schemas, routes, links and redaction checks
pnpm typecheck        # TypeScript compiler
pnpm lint             # code/content lint where applicable
pnpm test             # unit and integration tests
pnpm test:e2e         # browser tests
pnpm build            # static build
pnpm search:index     # Pagefind generation
pnpm preview          # built static output preview
pnpm audit            # dependency audit
```

Do not run application content validation from an interactive browser. It belongs in scripts and CI.

## 2. Environment setup

No required public runtime secret is needed for static export. Any optional environment variable must be documented with purpose and public/build scope.

Rules:

- no secret in `NEXT_PUBLIC_` variables;
- no secret in Git-tracked `.env` files;
- no private report names or target data in environment variables;
- preview builds use public-safe configuration only;
- deployment credentials remain in the host's secret store.

## 3. Content authoring

1. Copy the correct content template.
2. Set canonical slug and provenance.
3. Complete required frontmatter.
4. Add public-safe evidence and references.
5. Run `pnpm content:check`.
6. Preview locally.
7. Commit and open a review/PR if a private or real finding is involved.
8. Merge only after CI passes.

## 4. Git structure

Use a single repository containing application and public content. Private research sources stay outside or in a private repository depending on disclosure policy.

Recommended branches:

- `main`: deployable public state;
- short-lived `feature/*`, `content/*`, `fix/*` or `security/*` branches.

No direct requirement for GitFlow or a release-branch process. Use protected `main` and preview deployments.

## 5. Commit conventions

Use Conventional Commits, for example:

- `feat(content): add API authorization writeup`;
- `fix(seo): correct canonical URL`;
- `docs(phase-1): add security architecture`;
- `chore(deps): update next and react`;
- `test(search): add filter cases`.

Commit messages must not disclose private target names or unpublished findings.

## 6. Pull request workflow

A solo author may use PRs for:

- major architecture changes;
- public disclosure-sensitive content;
- dependency upgrades;
- CSS or navigation changes;
- new content types or schemas.

Lightweight content can merge after local validation and CI. PRs must include a preview URL and checklist.

Required review checklist:

- provenance and authorization;
- disclosure/redaction;
- technical accuracy;
- broken links;
- required metadata;
- mobile/layout check;
- secret scan;
- sitemap/search visibility.

## 7. CI/CD

Recommended CI stages:

1. install with frozen/locked dependencies;
2. secret scan;
3. content validation;
4. TypeScript check;
5. lint;
6. unit/integration tests;
7. static Next.js build;
8. Pagefind indexing;
9. route/sitemap assertions;
10. security header and accessibility smoke tests;
11. deploy preview;
12. run Playwright critical paths;
13. deploy production only after checks pass.

Pull requests from forks receive no production deployment credentials.

## 8. Hosting recommendation

Deploy static output to Vercel for launch if Next.js integration is prioritized. Ensure production is statically exported and no application server/API route is required.

Alternatives:

- Cloudflare Pages: portable static deployment and edge delivery;
- Netlify: similar static workflow;
- GitHub Pages: fallback for lower-cost static export but custom routing/header limitations.

Reject a VPS/container for the launch unless a real server-side requirement appears.

## 9. Domain configuration

- configure the approved primary domain;
- redirect `www` or apex consistently;
- HTTPS certificate and renewal by host;
- no mixed HTTP content;
- set canonical `SITE_URL` in build configuration;
- verify DNS records;
- consider HSTS only after HTTPS is stable for all subdomains.

## 10. Production deployment

A production deploy should:

- build from immutable commit SHA;
- use a lockfile and pinned Node/pnpm version;
- run content and secret checks;
- export static HTML;
- build Pagefind after HTML export;
- deploy atomically where the host supports it;
- verify primary routes;
- verify sitemap and robots;
- run security header test;
- validate 404 and redirects;
- record deployment status.

## 11. Rollback

Keep the previous static deployment available. Rollback should restore a known commit/export rather than modify individual server files.

If content contains unsafe disclosure or sensitive data:

1. remove production route or redeploy redacted build immediately;
2. invalidate CDN cache;
3. remove search index entry/rebuild index;
4. add a redacted summary if permitted;
5. preserve git history private, if the public repository history cannot be safely rewritten;
6. document the correction as a security/content incident.

Do not rewrite Git history by default for normal corrections.

## 12. Maintenance

- dependency audit monthly;
- framework upgrade on release or patch schedule;
- broken-link check monthly or after large content edits;
- content review quarterly for stale findings/tools;
- security-header test before and after domain changes;
- search index rebuild on every content deployment;
- image and public asset review for redaction;
- redirect review every six months;
- archive/restore private content according to disclosure rules.

## 13. Backup and recovery

Git is the primary content and code backup. Mirror the repository to at least one independent private or hosted source if operationally appropriate.

Back up:

- source repository;
- public image/source exports;
- private content outside public build;
- DNS and domain credentials in a secure vault;
- deployment configuration and domain recovery codes;
- known-good lockfile and deployment artifact.

No database backup is required at launch.

## 14. Solo-maintainer acceptance

The workflow is accepted if a single author can:

- write a new Markdown record in under 10 minutes using a template;
- run one content validation command;
- preview a route locally;
- merge and deploy with CI checks;
- roll back without server access;
- review redactions before publication;
- update dependencies in a controlled branch.