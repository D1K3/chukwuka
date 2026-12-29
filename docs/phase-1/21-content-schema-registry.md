# 21 — Content Schema Registry

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Schema registry

Each content type has one canonical Zod schema. Schemas compose shared fields and add publication-critical fields.

| Type | Route family | Required unique fields |
|---|---|---|
| `writeup` | `/writeups/[slug]/` | provenance, authorizationLevel, evidenceLevel, disclosureStatus, reproducibility |
| `research` | `/research/[slug]/` | researchQuestion, authorizationLevel, evidenceLevel |
| `lab` | `/labs/[slug]/` | environment, authorizationLevel, evidenceLevel, difficulty |
| `ctf-event` | `/ctf/[eventSlug]/` | eventDate, format, participationType |
| `ctf-challenge` | `/ctf/[eventSlug]/[challengeSlug]/` | event, category, difficulty, solveStatus |
| `project` | `/projects/[slug]/` | projectStatus, technologies |
| `learning-log` | `/learning/logs/[slug]/` | logPeriod |
| `knowledge-note` | `/learning/notes/[slug]/` | none beyond base |
| `roadmap` | `/learning/roadmaps/[slug]/` | roadmapStatus |
| `tool` | `/tools/[slug]/` | toolStatus |
| `disclosure` | public summary linked by parent record | disclosureStatus, authorizationLevel, evidenceLevel |
| `topic` | `/topics/[topicSlug]/` | topic definition and start records |

## 2. Shared base fields

Every public record requires `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, and `visibility` according to document 20.

Draft and private records may omit public publication dates, but must retain stable slugs and author/provenance data.

## 3. Schema inheritance

Recommended inheritance:

1. `BaseRecordSchema`.
2. `PublicRecordSchema` for public/scheduled records.
3. `TechnicalRecordSchema` for writeups, research and labs.
4. Type-specific schema selected by a discriminated `type` field.

Zod types are generated from schemas. Schemas must not be duplicated as TypeScript interfaces that can drift.

## 4. Strictness

- unknown frontmatter fields block publication or require an explicit allowlist;
- arrays must contain unique values;
- enum values must use centralized values;
- dates use ISO `YYYY-MM-DD` or RFC 3339 only for a stated event timestamp;
- URLs must use approved protocols;
- placeholder values containing `[REPLACE ME]` cannot enter public builds.

## 5. Implementation ownership

The implementation should retain schema tests, type exports and validation messages in `src/content/schemas/`. Routes must consume loader output rather than parsing frontmatter themselves.

## 6. Deferred schemas

Do not add resource or disclosure-specific standalone public schemas until a real record set requires a canonical resource route. References remain structured objects used across records.