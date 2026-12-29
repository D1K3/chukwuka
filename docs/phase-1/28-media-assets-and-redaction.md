# 28 — Media Assets and Redaction

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Asset classes

- portraits;
- featured images;
- technical screenshots;
- diagrams;
- code evidence exports;
- project images;
- CTF evidence;
- public download artifacts.

## 2. Public paths

Assets are stored by purpose under `public/images/[section]/`, `public/portraits/`, `public/images/diagrams/`, or `public/downloads/`.

Private originals remain outside `public/` and preferably outside the public repository.

## 3. Redaction

Before publication:

- remove credentials and secrets;
- remove personal data;
- remove target names/URLs unless permitted;
- remove private report identifiers;
- strip source metadata;
- verify image text and request headers;
- export a readable lower-resolution copy.

## 4. Alternative text and captions

Every meaningful image requires:

- an alternative description;
- a technical evidence caption where relevant;
- source/environment context;
- disclosure-safe reuse permission.

Decorative images use empty alternative text.

## 5. Downloads

Downloads are allowlisted. They must not contain:

- live exploit automation;
- secrets;
- private target data;
- executable code beyond approved scope;
- nonpublic source or challenge material.

Generated archives and third-party licenses require review.

## 6. Build validation

Block publication for missing files, missing alt text, disallowed MIME or executable extension, private source markers and broken asset references.