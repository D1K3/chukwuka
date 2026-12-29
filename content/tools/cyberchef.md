---
title: "CyberChef"
slug: "cyberchef"
type: "tool"
status: "published"
summary: "A browser-based data transformation platform for encoding, decoding, parsing and cryptographic analysis."
tags: ["encoding", "data-transformation", "forensics", "analysis"]
topics: ["cryptography", "reverse-engineering"]
difficulty: "beginner"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Cryptography & Digital Forensics"
toolStatus: "active"
language: "JavaScript"
repository: "https://github.com/gchq/CyberChef"
license: "Apache-2.0"
safetyNotes: "Use a local or trusted deployment for sensitive files and data."
visibility: "public"
technologies: ["Encoding", "Parsing", "Cryptography", "Browser"]
references:
  - title: "CyberChef documentation"
    url: "https://github.com/gchq/CyberChef/wiki"
    source: "GCHQ CyberChef"
---

## Purpose

CyberChef provides a visual set of operations for encoding, decoding, parsing, hashing and transforming text or binary data.

## Practical applications

- Converting between Base64, hex and text representations.
- Inspecting structured data formats.
- Performing common cryptographic and hashing operations.
- Building repeatable transformation recipes.
- Supporting forensic triage and CTF-style data analysis.

## How it fits into security research

CyberChef is useful for making transformations visible and repeatable. It helps separate one data format from another when investigating a protocol or artefact.

## Example workflow

Paste a synthetic or redacted encoded value, inspect candidate Base64 or hex operations and verify the output. Save the recipe only if it is useful and does not contain sensitive source data.

## Limitations

It does not establish that a transformation is cryptographically secure or that a decoded value has the intended meaning. Browser and deployment choices also affect where sensitive input is processed.

## Official documentation

See [CyberChef documentation](https://github.com/gchq/CyberChef/wiki).

**Experience:** USED
