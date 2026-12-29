# 22 — Frontmatter Field Contract

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Contract rules

Frontmatter is public only for public records. Hidden/private fields belong outside public repository content or in private source records.

Fields are grouped into:

- identity and publication;
- classification;
- provenance and authorization;
- evidence and disclosure;
- engineering/release metadata;
- relationships and references;
- presentation.

## 2. Required field matrix

| Field | Base | Technical | CTF | Project/Tool | Learning |
|---|---:|---:|---:|---:|---:|
| title/slug/type/status | Required | Required | Required | Required | Required |
| summary/topics/tags/author | Required | Required | Required | Required | Required |
| publishedAt/updatedAt | Public rules | Public rules | Public rules | Public rules | Public rules |
| provenance/visibility | Required | Required | Required | Required | Required |
| authorizationLevel | — | Required where real/authorized | Controlled where relevant | — | — |
| evidenceLevel | — | Required | Required | — | Optional |
| disclosureStatus | — | Required/none | — | — | — |
| reproducibility | — | Writeup required | Optional | Optional | Optional |

## 3. Enum ownership

Implement centralized enums for:

- content type;
- publication status;
- work status;
- visibility;
- difficulty;
- provenance;
- authorization level;
- evidence level;
- disclosure status;
- platform/environment;
- project/tool status;
- CTF solve status.

Display labels may differ from stored slugs but must not be inferred at page code sites.

## 4. Date contract

- public publication dates use `publishedAt: YYYY-MM-DD`;
- update dates use `updatedAt: YYYY-MM-DD`;
- event dates use `eventDate: YYYY-MM-DD`;
- draft records may set `publishedAt: null`;
- future scheduled records require a future valid date;
- date parsing must not depend on locale or machine timezone.

## 5. Relationship contract

Related content is an array of exact objects:

```yaml
relatedContent:
  - type: "lab"
    slug: "[replace-me]"
    relation: "demonstrates"
```

The slug must not be a URL and the relation must come from document 14.

## 6. Missing metadata

- blocking for publication: title, slug, type, status, summary, author, provenance, visibility and required technical fields;
- warning for: cover image, reading time, optional references or weak related links;
- placeholder values never publish;
- generated fields are not hand-maintained if build-time derivation exists.

## 7. Compatibility

Frontmatter remains plain YAML. A future CMS must produce this contract and must not create additional public route semantics.