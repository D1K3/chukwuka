# 30 — Content Architecture Validation

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Purpose

This document closes content architecture quality gates for implementation. It connects schema, frontmatter, template, relationship, publication and search decisions into one acceptance checklist.

## 2. Blocking launch conditions

The content system is ready only when:

- the canonical content type is selected;
- the route matches the sitemap;
- required frontmatter validates;
- required technical sections exist;
- scope/provenance/evidence/disclosure are explicit;
- lab/CTF/learning work cannot be mistaken for original findings;
- topic/tag/category names resolve to controlled values;
- relationships point to public canonical records;
- private/draft material cannot enter routes, sitemap or search;
- assets are public-safe and accessible;
- dates and status values validate;
- no `[REPLACE ME]` placeholder is public.

## 3. Warning conditions

Warnings may identify missing optional metadata, stale updated dates, weak related content, missing social image or missing TOC. Warnings must not be used to bypass blocking safety checks.

## 4. Build sequence

1. discover files;
2. parse and normalize frontmatter;
3. validate schemas;
4. validate required sections;
5. validate taxonomy and relationships;
6. compile Markdown/MDX and highlight code;
7. generate static routes;
8. export HTML;
9. generate sitemap/feed;
10. generate Pagefind;
11. run final public/private assertions.

## 5. Test fixtures

Use fictional, clearly marked fixtures covering public/private records, writeup/lab/CTF distinctions, invalid MDX, broken links, supersession, redaction and missing metadata.

## 6. Handoff to technical architecture

Documents 31–45 define implementation behavior. This document is the content-side acceptance contract: no route or component may weaken a publication, provenance or redaction rule.