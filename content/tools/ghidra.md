---
title: "Ghidra"
slug: "ghidra"
type: "tool"
status: "published"
summary: "A reverse engineering suite for static binary analysis, decompilation and cross-reference research."
tags: ["reverse-engineering", "decompiler", "binary", "static-analysis"]
topics: ["reverse-engineering", "cryptography"]
difficulty: "advanced"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Reverse Engineering"
toolStatus: "active"
language: "Java"
repository: "https://github.com/NationalSecurityAgency/ghidra"
license: "Apache-2.0"
safetyNotes: "Analyse binaries that are owned or provided for authorized research."
visibility: "public"
technologies: ["Decompilation", "Binary Analysis", "Disassembly"]
references:
  - title: "Ghidra documentation"
    url: "https://ghidra-sre.org/"
    source: "National Security Agency"
---

## Purpose

Ghidra provides a suite of tools for loading, disassembling, decompiling and analysing compiled programs across supported processor architectures.

## Practical applications

- Reviewing function structure and cross-references.
- Reconstructing control flow from compiled code.
- Identifying parser, cryptographic or protocol implementation areas.
- Comparing compiled behaviour with source or protocol documentation.
- Studying malware or binaries only in controlled and authorized environments.

## How it fits into security research

Ghidra supports static reasoning about program behaviour. It is particularly useful when source code is unavailable and the goal is to understand data flow or implementation details before a safe dynamic experiment.

## Example workflow

Import a known lab binary, let Ghidra analyse it, review entry points and cross-references, and document observations with addresses or function names. Verify decompiler output by checking the underlying disassembly.

## Limitations

Decompilation is reconstruction, not source truth. Optimisation, obfuscation, missing symbols and architecture-specific details can make output incomplete or misleading.

## Official documentation

The official project is available at [Ghidra](https://ghidra-sre.org/).

**Experience:** USED
