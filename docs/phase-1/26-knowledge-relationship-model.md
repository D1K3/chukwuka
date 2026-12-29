# 26 — Knowledge Relationship Model

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Relationship model

Relationships are explicit, directional and named. Generic “related” links are not sufficient for the knowledge graph.

## 2. Approved relation types

| Relation | Meaning |
|---|---|
| `derived-from` | record originated from earlier work |
| `supports` | evidence supports a concept or conclusion |
| `demonstrates` | lab/project shows a concept or behavior |
| `uses-tool` | content uses a specific tool |
| `built-from` | project implements an investigation or result |
| `studies` | item studies a canonical topic |
| `extends` | later item expands an earlier item |
| `supersedes` | replacement for outdated work |
| `references` | source informed the work |
| `reported-with` | findings belong to a coordinated research chain |

## 3. Validation rules

- target content type and slug must exist;
- relation must be meaningful for both types;
- no self-reference;
- no duplicate type/slug/relation triplet;
- public records cannot link to private targets;
- supersession must be acyclic;
- the same page should not duplicate a stronger relation through generic related fields.

## 4. Rendering

Render 1–5 strongly relevant outgoing relationships. Display backlinks as named evidence. References appear in a source section rather than as generic recommendations.

## 5. Build graph

The build creates:

- outgoing relationship index;
- reverse backlink index;
- topic membership index;
- CTF event/challenge hierarchy;
- supersession/revision lookup.

The graph is generated and never stored as a database or public mutable API.