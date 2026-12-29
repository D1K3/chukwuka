# 27 — Publication and Disclosure Workflow

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Pre-publication checks

Before a record becomes public:

1. identify canonical content type;
2. state scope and authorization;
3. verify evidence and labels;
4. classify as real finding, lab, CTF, learning or project;
5. complete frontmatter and required sections;
6. remove credentials, personal data and target identifiers;
7. verify disclosure permission;
8. run build validation;
9. review local preview;
10. merge/commit/deploy.

## 2. Disclosure rules

A public finding is permitted only when authorization and publication rules allow it. Unresolved details remain private or are presented as a redacted public summary.

Public records must not include:

- confidential target assets;
- unauthorized proof of concept;
- personal data;
- private report identifiers;
- unverified rewards, CVE assignments or severity;
- protected challenge spoilers before permission.

## 3. Public states

- `draft`: incomplete and excluded from public build;
- `review`: complete enough for factual review;
- `scheduled`: approved future publication;
- `published`: public and validated;
- `redacted`: public summary only;
- `archived`: preserved with replacement context;
- `private`: never generated in public route/search output.

## 4. Updates

Substantial updates change `updatedAt`, add `revisionReason`, preserve the canonical slug and add a visible correction/supersession section where needed. Old routes redirect instead of silently disappearing.

## 5. Incident handling

If sensitive content is accidentally published:

1. remove or redeploy the redacted build immediately;
2. rebuild/remove search and sitemap entries;
3. purge CDN cache;
4. preserve private history outside public evidence;
5. add a public-safe correction only if permitted;
6. review the validation gap.

## 6. Solo workflow

No formal committee is required. A personal disclosure review checklist is mandatory for real-world findings and a separate technical review is mandatory for reproduction claims.