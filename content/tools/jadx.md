---
title: "JADX"
slug: "jadx"
type: "tool"
status: "published"
summary: "A decompiler and static analysis tool for Android application packages and compiled Android code."
tags: ["android", "decompiler", "apk", "mobile-research"]
topics: ["reverse-engineering"]
difficulty: "intermediate"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Reverse Engineering"
toolStatus: "active"
language: "Java"
repository: "https://github.com/skylot/jadx"
license: "Apache-2.0"
safetyNotes: "Analyse applications only when authorized and protect any secrets or user data found during review."
visibility: "public"
technologies: ["Android", "DEX", "APK", "Java/Kotlin"]
references:
  - title: "JADX documentation"
    url: "https://github.com/skylot/jadx/wiki"
    source: "JADX GitHub"
---

## Purpose

JADX converts Android DEX bytecode from APK and related package formats into navigable Java source-like output for static review.

## Practical applications

- Inspecting Android application structure and resources.
- Reviewing data-flow or network-related code.
- Searching decompiled strings and API references.
- Correlating compiled behaviour with runtime observations.
- Supporting authorized mobile application assessments.

## How it fits into security research

JADX reduces the effort needed to locate relevant Android code. The output can guide focused source review and test cases while still requiring runtime verification for confidence.

## Example workflow

Open a lab or authorized APK in JADX, identify network and authentication classes, then compare the compiled logic with configured test accounts and controlled API behaviour.

## Limitations

Decompiled output is approximate and may differ from original source, especially where obfuscation or generated code is present. Resources, native libraries and server behaviour may require additional tools.

## Official documentation

See [JADX documentation](https://github.com/skylot/jadx/wiki).

**Experience:** USED
