# 25 — Content Template Index

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Template purpose

Templates standardize required metadata and publication-critical sections without enforcing identical prose. The implementation should ship one starter template per content type.

## 2. Required templates

| Template | Location in content | Required evidence blocks |
|---|---|---|
| Writeup | `content/writeups/` | provenance, scope, evidence, reproduction, impact, remediation |
| Research | `content/research/` | question, hypothesis, method, observations, limitations |
| Lab | `content/labs/` | authorization, setup, objective, steps, cleanup |
| CTF event | `content/ctf/events/` | event context, participation, challenges |
| CTF challenge | event challenge file | objective, solve status, method, result |
| Project | `content/projects/` | problem, architecture, implementation, testing |
| Learning log | `content/learning/logs/` | period, activity, difficulty/reflection |
| Knowledge note | `content/learning/notes/` | definition, explanation, example, limits |
| Roadmap | `content/learning/roadmaps/` | objective, phases, milestones, evidence |
| Tool | `content/tools/` | purpose, usage, limitations, safety |
| Disclosure | `content/disclosures/` | scope, authorization, timeline, redaction |
| Topic | `content/topics/` | definition, scope, starting records, references |

## 3. Template placeholders

Placeholders must use `[REPLACE ME]` and never appear in a public build. The template may include comments for required fields and no fictional findings.

## 4. Component variation

Templates may vary diagram, table and code components, but shared provenance and revision components remain consistent.

## 5. Template validation

The build validates required headings or section identifiers, not only frontmatter. Missing safety scope or evidence blocks block technical publication.